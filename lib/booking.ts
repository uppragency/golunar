// Programări proprii: programul, sloturile și formatarea datelor în ora României. Fără dependențe, folosit și în browser.

export const TZ = "Europe/Bucharest";
export const DURATION_MIN = 20;
/** Pauză obligatorie după fiecare discuție. */
export const BUFFER_MIN = 10;
/** Sloturile pornesc la fiecare 30 de minute: 20 de minute discuție + 10 minute pauză. */
export const STEP_MIN = DURATION_MIN + BUFFER_MIN;
export const MIN_NOTICE_MIN = 180;
export const MAX_DAYS = 14;

/** Program pe zile (0 = duminică). Ore locale, [start, sfârșit). */
export const HOURS: Record<number, [number, number] | null> = {
  1: [9, 13], 2: [9, 13],
  3: [12, 16], 4: [12, 16], 5: [12, 16],
  6: [12, 15], 0: [12, 15],
};
/** Zile fără programări (YYYY-MM-DD). */
export const CLOSED: string[] = ["2026-12-25", "2026-12-26", "2027-01-01", "2027-01-02"];

export type Service = "google-ads" | "website" | "email-marketing" | "mentenanta";
export const SERVICES: Record<Service, { title: string; short: string; goals: string[]; ask: "budget" | "website" | "list" | "cms" }> = {
  "google-ads": {
    title: "Discuție gratuită despre promovare Google Ads",
    short: "Google Ads",
    goals: ["Mai multe cereri și apeluri", "Vânzări în magazinul online", "Promovare pentru un eveniment", "Am deja campanii și vreau rezultate mai bune", "Încă nu știu, vreau o părere"],
    ask: "budget",
  },
  website: {
    title: "Discuție gratuită despre website-ul tău",
    short: "Website",
    goals: ["Website nou", "Refacere site existent", "Magazin online", "Mai multe cereri din site", "Încă nu știu, vreau o părere"],
    ask: "website",
  },
  "email-marketing": {
    title: "Discuție gratuită despre email marketing",
    short: "Email marketing",
    goals: ["Mai multe comenzi din lista de abonați", "Automatizări: bun venit, coș abandonat", "Am o listă, dar nu trimit nimic", "Vreau să încep de la zero", "Încă nu știu, vreau o părere"],
    ask: "list",
  },
  mentenanta: {
    title: "Discuție gratuită despre mentenanța site-ului",
    short: "Mentenanță website",
    goals: ["Site-ul nu mai e actualizat de mult", "Vreau backup și monitorizare", "Site-ul a fost spart sau are probleme", "Site-ul e lent", "Încă nu știu, vreau o verificare"],
    ask: "cms",
  },
};
/** Platforma site-ului (pentru mentenanță; se salvează în câmpul „budget”). */
export const CMS = ["WordPress", "WooCommerce", "Joomla", "Alt CMS", "Nu știu"];
/** Mărimea listei de abonați (pentru email marketing; se salvează în câmpul „budget”). */
export const LISTS = ["Nu am încă listă", "Sub 1.000 de contacte", "1.000 – 5.000", "5.000 – 20.000", "Peste 20.000"];
export const BUDGETS = ["Sub 1.500 lei pe lună", "1.500 – 3.000 lei", "3.000 – 7.500 lei", "Peste 7.500 lei", "Nu știu încă"];

/** Offsetul (minute) al fusului orar față de UTC la un moment dat. */
function tzOffset(utcMs: number, tz = TZ) {
  const f = new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", second: "2-digit" });
  const p = Object.fromEntries(f.formatToParts(new Date(utcMs)).map((x) => [x.type, x.value]));
  const asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour, +p.minute, +p.second);
  return (asUtc - utcMs) / 60000;
}

/** Ora locală din România (zi + oră) → moment UTC. */
export function zoned(day: string, h: number, m = 0) {
  const [y, mo, d] = day.split("-").map(Number);
  const guess = Date.UTC(y, mo - 1, d, h, m);
  let t = guess - tzOffset(guess) * 60000;
  t = guess - tzOffset(t) * 60000;
  return new Date(t);
}

/** Ziua locală (YYYY-MM-DD) pentru un moment. */
export function localDay(d: Date) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}
export const weekday = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay();
export const addDays = (day: string, n: number) => { const t = new Date(`${day}T12:00:00Z`); t.setUTCDate(t.getUTCDate() + n); return t.toISOString().slice(0, 10); };

/** Toate sloturile posibile ale unei zile, după program (fără să țină cont de ocupate). */
export function daySlots(day: string) {
  const h = HOURS[weekday(day)];
  if (!h || CLOSED.includes(day)) return [];
  const out: Date[] = [];
  for (let min = h[0] * 60; min + DURATION_MIN <= h[1] * 60; min += STEP_MIN) out.push(zoned(day, Math.floor(min / 60), min % 60));
  return out;
}

/** Un slot e ocupat dacă se suprapune cu o discuție existentă sau cu pauza de 10 minute de după ea (și invers). */
const GAP_MS = (DURATION_MIN + BUFFER_MIN) * 60000;
function clashes(t: number, busy: Set<number>) {
  for (const b of busy) if (Math.abs(t - b) < GAP_MS) return true;
  return false;
}

/** Sloturile libere în fereastra permisă, grupate pe zile. */
export function availability(busy: Set<number>, now = new Date()) {
  const first = localDay(now);
  const minStart = now.getTime() + MIN_NOTICE_MIN * 60000;
  const out: Record<string, string[]> = {};
  for (let i = 0; i <= MAX_DAYS; i++) {
    const day = addDays(first, i);
    const free = daySlots(day).filter((s) => s.getTime() >= minStart && !clashes(s.getTime(), busy)).map((s) => s.toISOString());
    if (free.length) out[day] = free;
  }
  return out;
}

export function isValidSlot(iso: string, busy: Set<number>, now = new Date()) {
  const t = new Date(iso);
  if (isNaN(t.getTime())) return false;
  const day = localDay(t);
  return (availability(busy, now)[day] ?? []).includes(t.toISOString());
}

const ro = (d: Date, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("ro-RO", { timeZone: TZ, ...o }).format(d);
export const fmtTime = (d: Date) => ro(d, { hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
export const fmtDay = (d: Date) => ro(d, { weekday: "long", day: "numeric", month: "long" });
export const fmtDayYear = (d: Date) => ro(d, { weekday: "long", day: "numeric", month: "long", year: "numeric" });
export const fmtWhen = (start: Date, end: Date) => `${fmtDayYear(start)}, ${fmtTime(start)}–${fmtTime(end)}`;

const icsDate = (d: Date) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");

/** Link „Adaugă în Google Calendar”. */
export function googleCalUrl({ start, end, title, details, location }: { start: Date; end: Date; title: string; details: string; location: string }) {
  const q = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${icsDate(start)}/${icsDate(end)}`, details, location, ctz: TZ });
  return `https://calendar.google.com/calendar/render?${q}`;
}

/** Fișier .ics (Apple Calendar, Outlook). */
export function ics({ uid, start, end, title, details, location, organizer = "hello@golunar.ro" }: { uid: string; start: Date; end: Date; title: string; details: string; location: string; organizer?: string }) {
  const esc = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");
  return [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//LUNAR//Programari//RO", "CALSCALE:GREGORIAN", "METHOD:PUBLISH",
    "BEGIN:VEVENT", `UID:${uid}@golunar.ro`, `DTSTAMP:${icsDate(new Date())}`, `DTSTART:${icsDate(start)}`, `DTEND:${icsDate(end)}`,
    `SUMMARY:${esc(title)}`, `DESCRIPTION:${esc(details)}`, `LOCATION:${esc(location)}`, `URL:${location}`, `ORGANIZER;CN=LUNAR:mailto:${organizer}`,
    "BEGIN:VALARM", "TRIGGER:-PT10M", "ACTION:DISPLAY", "DESCRIPTION:Discuția cu LUNAR începe în 10 minute", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR",
  ].join("\r\n");
}
