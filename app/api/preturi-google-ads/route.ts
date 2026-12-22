import { NextResponse, after } from "next/server";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { sendEmail, templates, ADMIN_TO } from "@/lib/email";
import { pricesEmail } from "@/lib/booking-emails";
import { syncContact } from "@/lib/contacts";
import { getRef, getSource } from "@/lib/ref";
import { reportError } from "@/lib/report";

const Body = z.object({ email: z.email().max(200), hp: z.string().optional() });

/** Limită simplă per instanță: cel mult 3 cereri pe IP la 10 minute (anti-abuz). */
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now(), win = 10 * 60_000;
  const list = (hits.get(ip) ?? []).filter((t) => now - t < win);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > 3;
}

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Verifică adresa de email." }, { status: 400 });
  const { email, hp } = parsed.data;
  if (hp) return NextResponse.json({ ok: true });
  const ip = (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "anon";
  if (limited(ip)) return NextResponse.json({ error: "Prea multe cereri. Încearcă din nou peste câteva minute." }, { status: 429 });

  const mail = email.trim().toLowerCase();
  const name = mail.split("@")[0].slice(0, 60) || "Vizitator";
  const supabase = await createClient();
  const { error } = await supabase.rpc("submit_lead", {
    p_name: name.length < 2 ? `${name}--` : name, p_email: mail, p_phone: "", p_company: "", p_message: "A cerut prețurile Google Ads din popup-ul de ieșire.",
    p_plan: "", p_source: "preturi-google-ads", p_ref: (await getRef()) ?? "", p_meta: { src: await getSource(), marketing: false },
  });
  if (error) reportError("preturi-google-ads", error);

  const { subject, html } = pricesEmail();
  const sent = await sendEmail({ template: "google_ads_prices", to: mail, subject, html, replyTo: ADMIN_TO });
  if (!sent) {
    return NextResponse.json({ error: "Nu am putut trimite emailul. Încearcă din nou." }, { status: 502 });
  }
  after(async () => {
    await syncContact({ email: mail, name, kind: "lead", marketing: false, tags: ["cerere-preturi-google-ads"] });
    await sendEmail({ template: "admin_lead", to: ADMIN_TO, subject: `Prețuri Google Ads cerute: ${mail}`, html: templates.adminNotice("A cerut prețurile Google Ads (popup de ieșire)", { Email: mail }), replyTo: mail });
  });
  return NextResponse.json({ ok: true });
}
