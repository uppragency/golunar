import { DURATION_MIN, ics, SERVICES, type Service } from "@/lib/booking";
import { MEET_URL } from "@/lib/booking-contact";

/** Fișier de calendar pentru Apple Calendar și Outlook. Datele vin din link (ora aleasă). */
export async function GET(req: Request) {
  const u = new URL(req.url);
  const start = new Date(u.searchParams.get("s") || "");
  if (isNaN(start.getTime())) return new Response("Dată invalidă", { status: 400 });
  const v = (u.searchParams.get("v") as Service) || "google-ads";
  const svc = SERVICES[v] ?? SERVICES["google-ads"];
  const end = new Date(start.getTime() + DURATION_MIN * 60000);
  const body = ics({ uid: `${start.getTime()}-${v}`, start, end, title: `LUNAR · ${svc.title}`, details: `Link Google Meet: ${MEET_URL}`, location: MEET_URL });
  return new Response(body, { headers: { "Content-Type": "text/calendar; charset=utf-8", "Content-Disposition": 'attachment; filename="discutie-lunar.ics"', "Cache-Control": "no-store" } });
}
