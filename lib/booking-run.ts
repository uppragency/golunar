import "server-only";
import { createClient as createAnon } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";
import { sendEmail } from "@/lib/email";
import { renderBooking, MEET_URL, type BookingJob } from "@/lib/booking-emails";
import { ics, SERVICES } from "@/lib/booking";
import { unsubLinks } from "@/lib/unsub";
import { reportError } from "@/lib/report";

export const anonDb = () => createAnon(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });

/**
 * Pune în Resend emailurile scadente ale programărilor. Memento-urile se programează imediat (până la 29 de zile înainte),
 * follow-up-ul (post, n1–n4) doar cu 20 de minute înainte, ca oprirea din admin să funcționeze.
 */
export async function flushBookingEmails(only?: string) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return { error: "no secret" };
  const db = anonDb();
  const { data, error } = await db.rpc("booking_due", { p_secret: secret, p_horizon_minutes: 20, p_only: only ?? null });
  if (error) { reportError("booking-due", error); return { error: error.message }; }
  const stats: Record<string, number> = {};
  for (const j of (data ?? []) as BookingJob[]) {
    const follow = ["post", "n1", "n2", "n3", "n4"].includes(j.kind);
    const un = follow ? unsubLinks(j.email) : null;
    const mail = renderBooking(j, un?.page);
    const at = new Date(j.send_at).getTime();
    const scheduledAt = at > Date.now() + 90_000 ? new Date(at).toISOString() : undefined;
    const attachments = j.kind === "confirm"
      ? [{ filename: "discutie-lunar.ics", contentType: "text/calendar", content: Buffer.from(ics({ uid: j.booking_id, start: new Date(j.starts_at), end: new Date(j.ends_at), title: `LUNAR · ${(SERVICES[j.service] ?? SERVICES["google-ads"]).title}`, details: `Link Google Meet: ${MEET_URL}`, location: MEET_URL })).toString("base64") }]
      : undefined;
    const id = await sendEmail({ template: `booking_${j.kind}`, to: j.email, subject: mail.subject, html: mail.html, headers: un?.headers, scheduledAt, attachments });
    await db.rpc("booking_mark", { p_secret: secret, p_id: j.id, p_status: id ? (scheduledAt ? "scheduled" : "sent") : "failed", p_resend_id: id });
    stats[j.kind] = (stats[j.kind] ?? 0) + (id ? 1 : 0);
  }
  return stats;
}
