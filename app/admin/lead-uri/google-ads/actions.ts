"use server";

import { revalidatePath } from "next/cache";
import { Resend } from "resend";
import { requireAdmin } from "@/lib/session";
import { anonDb } from "@/lib/booking-run";
import { reportError } from "@/lib/report";

/** Anulează în Resend emailurile deja programate (memento-uri sau follow-up). */
async function cancelScheduled(bookingId: string, followupOnly: boolean) {
  const secret = process.env.CRON_SECRET, key = process.env.RESEND_API_KEY;
  if (!secret || !key) return;
  const db = anonDb();
  const { data } = await db.rpc("booking_scheduled_ids", { p_secret: secret, p_booking: bookingId, p_followup_only: followupOnly });
  const resend = new Resend(key);
  for (const r of (data ?? []) as { id: string; resend_id: string }[]) {
    try { await resend.emails.cancel(r.resend_id); await db.rpc("booking_mark", { p_secret: secret, p_id: r.id, p_status: "cancelled" }); }
    catch (e) { reportError("booking-cancel", e); }
  }
}

export async function setBookingStatus(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id"));
  const status = String(form.get("status"));
  if (!["booked", "done", "no_show", "cancelled"].includes(status)) return;
  await s.supabase.from("bookings").update({ status }).eq("id", id);
  if (status === "cancelled") {
    await s.supabase.from("booking_emails").update({ status: "cancelled", updated_at: new Date().toISOString() }).eq("booking_id", id).eq("status", "pending");
    await cancelScheduled(id, false);
  }
  revalidatePath("/admin/lead-uri/google-ads");
}

export async function toggleFollowup(form: FormData) {
  const s = await requireAdmin();
  const id = String(form.get("id"));
  const stop = form.get("stop") === "1";
  await s.supabase.from("bookings").update({ followup_stopped_at: stop ? new Date().toISOString() : null }).eq("id", id);
  if (stop) {
    await s.supabase.from("booking_emails").update({ status: "cancelled", updated_at: new Date().toISOString() }).eq("booking_id", id).eq("status", "pending").in("kind", ["post", "n1", "n2", "n3", "n4"]);
    await cancelScheduled(id, true);
  } else {
    await s.supabase.from("booking_emails").update({ status: "pending", updated_at: new Date().toISOString() }).eq("booking_id", id).eq("status", "cancelled").in("kind", ["post", "n1", "n2", "n3", "n4"]).gt("send_at", new Date().toISOString());
  }
  revalidatePath("/admin/lead-uri/google-ads");
}
