import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { createAdminClient } from "@/lib/supabase/admin";

// Măsurare fără cookie-uri: nu salvăm IP, user agent sau alt identificator persistent.
const t = (n: number) => z.string().max(400).transform((v) => v.replace(/[^\p{L}\p{N} ._/:+-]/gu, "").slice(0, n));
const Body = z.object({
  n: z.enum(["page_view", "audit_start", "audit_submit"]),
  p: t(120),
  sid: t(16),
  src: z.object({ s: t(60), m: t(40), c: t(80), l: t(80) }).partial().optional(),
  mob: z.boolean().optional(),
});

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|pagespeed|monitor|curl|wget|python|scan/i;

export async function POST(req: Request) {
  const ua = (await headers()).get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });
  const parsed = Body.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return new NextResponse(null, { status: 204 });
  const d = parsed.data;
  const db = createAdminClient();
  if (db) {
    await db.from("site_events").insert({
      name: d.n, path: d.p, sid: d.sid,
      s: d.src?.s ?? "", m: d.src?.m ?? "", c: d.src?.c ?? "", landing: d.src?.l ?? "",
      device: d.mob ? "mobile" : "desktop",
    });
  }
  return new NextResponse(null, { status: 204 });
}
