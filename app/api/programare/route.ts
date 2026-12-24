import { NextResponse, after } from "next/server";
import { z } from "zod";
import { DURATION_MIN, isValidSlot, MAX_DAYS, SERVICES } from "@/lib/booking";
import { anonDb, flushBookingEmails } from "@/lib/booking-run";
import { adminBooking } from "@/lib/booking-emails";
import { sendEmail, ADMIN_TO } from "@/lib/email";
import { syncContact } from "@/lib/contacts";
import { getRef, getSource } from "@/lib/ref";
import { reportError } from "@/lib/report";
import { fmtWhen } from "@/lib/booking";

const Body = z.object({
  service: z.enum(["google-ads", "website", "email-marketing", "mentenanta"]).default("google-ads"),
  start: z.string().max(40),
  name: z.string().trim().min(2).max(120),
  email: z.email().max(200),
  phone: z.string().trim().min(9).max(40),
  company: z.string().trim().max(160).optional().default(""),
  website: z.string().trim().max(300).optional().default(""),
  goal: z.string().trim().max(200).optional().default(""),
  budget: z.string().trim().max(80).optional().default(""),
  notes: z.string().trim().max(2000).optional().default(""),
  marketing: z.boolean().optional().default(false),
  hp: z.string().optional(), // honeypot
});

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Verifică numele, emailul și telefonul." }, { status: 400 });
  const d = parsed.data;
  if (d.hp) return NextResponse.json({ ok: true, start: d.start });
  if (d.phone.replace(/\D/g, "").length < 9) return NextResponse.json({ error: "Lasă-ne un număr de telefon valid." }, { status: 400 });
  const secret = process.env.CRON_SECRET;
  if (!secret) return NextResponse.json({ error: "Programările sunt temporar indisponibile. Scrie-ne la hello@golunar.ro." }, { status: 503 });

  const db = anonDb();
  const now = new Date();
  const { data: busyRows } = await db.rpc("booking_busy", { p_from: now.toISOString(), p_to: new Date(now.getTime() + (MAX_DAYS + 2) * 864e5).toISOString() });
  const busy = new Set(((busyRows ?? []) as string[]).map((x) => new Date(x).getTime()));
  if (!isValidSlot(d.start, busy, now)) return NextResponse.json({ error: "Ora aleasă nu mai e liberă. Alege altă oră.", taken: true }, { status: 409 });

  const start = new Date(d.start), end = new Date(start.getTime() + DURATION_MIN * 60000);
  const { data, error } = await db.rpc("booking_create", {
    p_secret: secret,
    p: { service: d.service, starts_at: start.toISOString(), ends_at: end.toISOString(), name: d.name, email: d.email, phone: d.phone, company: d.company, website: d.website, goal: d.goal, budget: d.budget, notes: d.notes, marketing: d.marketing, ref: (await getRef()) ?? "", meta: { src: await getSource(), marketing: d.marketing, service: d.service } },
  });
  if (error) { reportError("booking-create", error); return NextResponse.json({ error: "Nu am putut salva programarea. Încearcă din nou." }, { status: 500 }); }
  if ((data as { error?: string })?.error === "taken") return NextResponse.json({ error: "Cineva tocmai a ales această oră. Alege altă oră.", taken: true }, { status: 409 });
  const id = (data as { id: string }).id;

  // Confirmarea și memento-urile pleacă acum (programate în Resend); notificarea internă la hello@ cu copie.
  await flushBookingEmails(id).catch((e) => reportError("booking-flush", e));
  after(async () => {
    const job = { booking_id: id, service: d.service, starts_at: start.toISOString(), ends_at: end.toISOString(), name: d.name, email: d.email, phone: d.phone, company: d.company, website: d.website, goal: d.goal, budget: d.budget, notes: d.notes };
    await sendEmail({ template: "admin_booking", to: ADMIN_TO, subject: `Programare ${SERVICES[d.service].short}: ${d.company || d.name} · ${fmtWhen(start, end)}`, html: adminBooking(job), replyTo: d.email });
    await syncContact({ email: d.email, name: d.name, phone: d.phone, kind: "lead", marketing: d.marketing, tags: [`programare-${d.service}`] });
  });
  return NextResponse.json({ ok: true, id, start: start.toISOString() });
}
