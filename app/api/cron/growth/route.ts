import { NextResponse } from "next/server";
import { runBilling } from "@/lib/billing";
import { createClient as createAnon } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { renderGrowth, type GrowthJob } from "@/lib/growth-emails";
import { unsubLinks } from "@/lib/unsub";
import { reportError, rpcRetry } from "@/lib/report";
import { flushBookingEmails } from "@/lib/booking-run";

export const maxDuration = 60;

/** Recuperare checkout abandonat + nurturing. Apelat de pg_cron la 15 minute cu Authorization: Bearer CRON_SECRET. */
export async function POST(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) return NextResponse.json({ error: "forbidden" }, { status: 403 });
  const db = createAnon(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
  const { data, error } = await rpcRetry(() => db.rpc("growth_queue", { p_secret: secret }));
  if (error) { reportError("cron-growth", error); return NextResponse.json({ error: error.message }, { status: 500 }); }

  const stats: Record<string, number> = {};
  for (const j of (data ?? []) as GrowthJob[]) {
    const un = unsubLinks(j.email);
    const mail = renderGrowth(j, un.page);
    const id = await sendEmail({ template: j.kind, to: j.email, subject: mail.subject, html: mail.html, headers: un.headers });
    stats[j.kind] = (stats[j.kind] ?? 0) + (id ? 1 : 0);
  }
  // Facturare Oblio: proforme, facturi, emailuri și reluarea erorilor.
  const billing = await runBilling().catch((e) => { reportError("cron-billing", e); return null; });
  // Programări: memento-uri și follow-up după discuție.
  const bookings = await flushBookingEmails().catch((e) => { reportError("cron-bookings", e); return null; });
  return NextResponse.json({ ok: true, sent: stats, billing, bookings });
}
