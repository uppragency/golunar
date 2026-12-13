import { NextResponse } from "next/server";
import { z } from "zod";
import { normalizeUrl } from "@/lib/audit";
import { indexCheck } from "@/lib/checks";
import { overLimit } from "@/lib/rate-limit";

export const maxDuration = 30;
const Body = z.object({ url: z.string().trim().min(4).max(300), website: z.string().optional() });

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success || parsed.data.website) return NextResponse.json({ error: "Introdu adresa." }, { status: 400 });
  const target = normalizeUrl(parsed.data.url);
  if (!target) return NextResponse.json({ error: "Adresa nu pare validă. Exemplu: firmata.ro" }, { status: 400 });
  if (await overLimit("verificare-indexare", 20)) return NextResponse.json({ error: "Ai atins limita de 20 de verificări pe oră. Încearcă mai târziu." }, { status: 429 });
  try {
    return NextResponse.json(await indexCheck(target));
  } catch {
    return NextResponse.json({ error: "Nu am putut face verificarea. Verifică adresa sau încearcă din nou în câteva minute." }, { status: 422 });
  }
}
