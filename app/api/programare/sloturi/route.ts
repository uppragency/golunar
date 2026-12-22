import { NextResponse } from "next/server";
import { availability, MAX_DAYS } from "@/lib/booking";
import { anonDb } from "@/lib/booking-run";

export const dynamic = "force-dynamic";

/** Sloturile libere pentru următoarele 14 zile (ora României). */
export async function GET() {
  const now = new Date();
  const to = new Date(now.getTime() + (MAX_DAYS + 2) * 864e5);
  const { data, error } = await anonDb().rpc("booking_busy", { p_from: now.toISOString(), p_to: to.toISOString() });
  if (error) return NextResponse.json({ error: "Nu am putut încărca orele libere." }, { status: 500 });
  const busy = new Set(((data ?? []) as string[]).map((x) => new Date(x).getTime()));
  return NextResponse.json({ days: availability(busy, now) }, { headers: { "Cache-Control": "no-store" } });
}
