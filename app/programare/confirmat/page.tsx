import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { Arrow } from "@/components/site/visuals";
import { DURATION_MIN, SERVICES, fmtDayYear, fmtTime, googleCalUrl, type Service } from "@/lib/booking";
import { MEET_URL, WHATSAPP, waUrl } from "@/lib/booking-contact";
import TrackBooking from "./TrackBooking";
import CopyLink from "./CopyLink";

export const metadata: Metadata = { title: "Programare confirmată", robots: { index: false, follow: false } };

export default async function Confirmed({ searchParams }: { searchParams: Promise<{ s?: string; v?: string; n?: string }> }) {
  const q = await searchParams;
  const start = new Date(q.s ?? "");
  const ok = !isNaN(start.getTime());
  const service: Service = q.v === "website" ? "website" : "google-ads";
  const svc = SERVICES[service];
  const end = new Date(start.getTime() + DURATION_MIN * 60000);
  const name = (q.n ?? "").replace(/[^\p{L}\s-]/gu, "").slice(0, 40);
  const title = `LUNAR · ${svc.title}`;
  const gcal = ok ? googleCalUrl({ start, end, title, details: `Link Google Meet: ${MEET_URL}`, location: MEET_URL }) : "";
  const icsUrl = ok ? `/api/programare/ics?s=${encodeURIComponent(start.toISOString())}&v=${service}` : "";

  return (
    <div className="ga ty">
      <SubHeader />
      <main>
        <section className="ga-hero ty-hero">
          <div className="ga-glow" aria-hidden="true" />
          <div className="wrap ty-in">
            {ok && <TrackBooking id={start.toISOString()} service={service} />}
            <span className="ty-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
            <div className="eyebrow">Programare confirmată</div>
            <h1>{name ? `Mulțumim, ${name}!` : "Mulțumim!"} <span className="dim">Discuția e programată cu succes.</span></h1>
            {ok ? (
              <div className="ty-box">
                <div className="ty-when">
                  <span>Când ne vedem</span>
                  <b>{fmtDayYear(start)}</b>
                  <strong>ora {fmtTime(start)}–{fmtTime(end)}</strong>
                  <small>{DURATION_MIN} de minute · ora României</small>
                </div>
                <div className="ty-meet">
                  <span>Link Google Meet</span>
                  <a href={MEET_URL} target="_blank" rel="noopener" className="ty-link">{MEET_URL.replace(/^https?:\/\//, "")}</a>
                  <CopyLink url={MEET_URL} />
                </div>
                <div className="ty-add">
                  <a href={gcal} target="_blank" rel="noopener" className="btn btn-accent"><span className="ic"><Arrow /></span>Adaugă în Google Calendar</a>
                  <a href={icsUrl} className="btn btn-ghost"><span className="ic"><Arrow /></span>Apple Calendar sau Outlook</a>
                </div>
              </div>
            ) : (
              <p className="lede">Ți-am trimis pe email ora și linkul de Google Meet.</p>
            )}
            <div className="ty-next">
              <article><b>1</b><h3>Confirmarea pe email</h3><p>Ți-am trimis ora, linkul de Meet și invitația de calendar. Verifică și folderul Promoții sau Spam.</p></article>
              <article><b>2</b><h3>Memento-uri</h3><p>Primești un email cu o zi, cu 2 ore și cu 10 minute înainte de discuție.</p></article>
              <article><b>3</b><h3>Ce să pregătești</h3><p>Site-ul, serviciile pe care vrei să le promovezi, zona în care lucrezi și bugetul aproximativ.</p></article>
            </div>
            <p className="ty-help">Vrei altă oră sau ai o întrebare? Scrie-ne la <a href="mailto:hello@golunar.ro">hello@golunar.ro</a> sau pe <a href={waUrl("Bună! Am programat o discuție și vreau să schimb ora.")} target="_blank" rel="noopener">WhatsApp, {WHATSAPP}</a>.</p>
            <div className="ty-more">
              <Link href="/promovare-google-ads/studii-de-caz/congres-longevitate">Până atunci, vezi un studiu de caz: 1.161 de conversii în 9 zile <Arrow /></Link>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
