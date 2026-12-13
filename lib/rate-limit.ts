import "server-only";
import { headers } from "next/headers";

const buckets = new Map<string, number[]>();
/** Limită simplă per instanță: `max` cereri pe oră, pe IP și pe cheie. */
export async function overLimit(key: string, max = 10) {
  const ip = ((await headers()).get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  const id = `${key}:${ip}`, now = Date.now();
  const list = (buckets.get(id) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= max) return true;
  buckets.set(id, [...list, now]);
  return false;
}
