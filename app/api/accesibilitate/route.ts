import { NextResponse } from "next/server";
import { headers } from "next/headers";
import { z } from "zod";
import { normalizeUrl } from "@/lib/audit";
import { runA11y } from "@/lib/a11y";

export const maxDuration = 60;

const Body = z.object({ url: z.string().trim().min(4).max(300), website: z.string().optional() });

// Limită simplă per instanță: 10 verificări / oră / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= 10) return true;
  hits.set(ip, [...list, now]);
  return false;
}

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success || parsed.data.website) return NextResponse.json({ error: "Introdu adresa site-ului." }, { status: 400 });
  const url = normalizeUrl(parsed.data.url);
  if (!url) return NextResponse.json({ error: "Adresa nu pare validă. Exemplu: firmata.ro" }, { status: 400 });
  const ip = ((await headers()).get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  if (limited(ip)) return NextResponse.json({ error: "Ai atins limita de 10 verificări pe oră. Încearcă mai târziu." }, { status: 429 });
  try {
    return NextResponse.json(await runA11y(url));
  } catch {
    return NextResponse.json({ error: "Nu am putut deschide site-ul. Verifică adresa sau încearcă din nou în câteva minute." }, { status: 422 });
  }
}
