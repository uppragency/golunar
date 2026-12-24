import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { Arrow } from "@/components/site/visuals";
import { DURATION_MIN, SERVICES, fmtDayYear, fmtTime, googleCalUrl, type Service } from "@/lib/booking";
import { MEET_URL, WHATSAPP, waUrl } from "@/lib/booking-contact";
import TrackBooking from "./TrackBooking";
import CopyLink from "./CopyLink";
import Reveal from "@/components/site/ga/Reveal";
import CaseCard from "@/components/site/ga/CaseCard";
import { getCase } from "@/lib/case-studies";

/** Agenda celor 20 de minute, pe serviciu. */
const AGENDA: Record<Service, [string, string, string][]> = {
  "google-ads": [
    ["Minutele 1–5", "Afacerea ta", "Ce vinzi, unde lucrezi, cine sunt clienții și de unde vin azi cererile."],
    ["Minutele 5–12", "Piața în Google", "Ce caută oamenii în domeniul tău, ce face concurența și cât costă un click."],
    ["Minutele 12–17", "Planul", "Ce campanii au sens, bugetul recomandat și costul estimat pe cerere."],
    ["Minutele 17–20", "Pașii următori", "Prețul, ce se întâmplă în primele 30 de zile și răspunsurile la întrebările tale."],
  ],
  mentenanta: [
    ["Minutele 1–5", "Site-ul tău", "Pe ce platformă e, cine l-a făcut și ce rol are în afacere."],
    ["Minutele 5–12", "Verificarea", "Ne uităm împreună la versiuni, pluginuri, certificat, viteză și formulare."],
    ["Minutele 12–17", "Riscurile", "Ce e urgent, ce poate aștepta și cum arată primul audit."],
    ["Minutele 17–20", "Pașii următori", "Prețul, ce se întâmplă în prima lună și răspunsurile la întrebările tale."],
  ],
  "email-marketing": [
    ["Minutele 1–5", "Magazinul tău", "Ce vinzi, cât de des cumpără clienții și de unde vin abonații."],
    ["Minutele 5–12", "Lista și emailurile", "Ce trimiți acum, ce automatizări rulează și ce lipsește."],
    ["Minutele 12–17", "Planul", "Automatizările de pornit primele, calendarul de campanii și ce venit e realist."],
    ["Minutele 17–20", "Pașii următori", "Prețul, ce se întâmplă în prima lună și răspunsurile la întrebările tale."],
  ],
  website: [
    ["Minutele 1–5", "Afacerea ta", "Ce vinzi, cui și ce rol trebuie să aibă site-ul."],
    ["Minutele 5–12", "Site-ul", "Ce ai acum sau ce îți dorești, ce funcționează și ce pierde cereri."],
    ["Minutele 12–17", "Planul", "Paginile, funcțiile și abonamentul potrivit."],
    ["Minutele 17–20", "Pașii următori", "Termenul de lansare, prețul și răspunsurile la întrebările tale."],
  ],
};
/** Studiul de caz recomandat după obiectivul ales în formular (indexul din SERVICES.goals). */
const CASE_BY_GOAL = ["as-dental-implanturi", "congres-longevitate", "congres-longevitate", "as-dental-implanturi", "as-dental-implanturi"];

export const metadata: Metadata = { title: "Programare confirmată", robots: { index: false, follow: false } };

export default async function Confirmed({ searchParams }: { searchParams: Promise<{ s?: string; v?: string; n?: string; g?: string }> }) {
  const q = await searchParams;
  const start = new Date(q.s ?? "");
  const ok = !isNaN(start.getTime());
  const service: Service = q.v === "website" || q.v === "email-marketing" || q.v === "mentenanta" ? q.v : "google-ads";
  const svc = SERVICES[service];
  const end = new Date(start.getTime() + DURATION_MIN * 60000);
  const name = (q.n ?? "").replace(/[^\p{L}\s-]/gu, "").slice(0, 40);
  const title = `LUNAR · ${svc.title}`;
  const gcal = ok ? googleCalUrl({ start, end, title, details: `Link Google Meet: ${MEET_URL}`, location: MEET_URL }) : "";
  const gi = Number.parseInt(q.g ?? "", 10);
  const rec = getCase(CASE_BY_GOAL[gi >= 0 && gi < CASE_BY_GOAL.length ? gi : 0])!;
  const icsUrl = ok ? `/api/programare/ics?s=${encodeURIComponent(start.toISOString())}&v=${service}` : "";

  return (
    <div className="ga ty">
      <Reveal />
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
            <div className="ty-agenda">
              <div className="ty-sh"><div className="eyebrow">Agenda</div><h2>Ce urmează în cele {DURATION_MIN} de minute.</h2></div>
              <ol className="ga-tl ty-tl">
                {AGENDA[service].map(([d, t, p], i) => <li key={d} className={`rv${i === AGENDA[service].length - 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}><i aria-hidden="true" /><span>{d}</span><b>{t}</b><p>{p}</p></li>)}
              </ol>
            </div>
            <div className="ty-next">
              <article><b>1</b><h3>Confirmarea pe email</h3><p>Ți-am trimis ora, linkul de Meet și invitația de calendar. Verifică și folderul Promoții sau Spam.</p></article>
              <article><b>2</b><h3>Memento-uri</h3><p>Primești un email cu o zi, cu 2 ore și cu 10 minute înainte de discuție.</p></article>
              <article><b>3</b><h3>Ce să pregătești</h3><p>{service === "website" ? "Site-ul actual, dacă ai, câteva site-uri care îți plac și ce vrei să vândă site-ul." : service === "email-marketing" ? "Platforma de email pe care o folosești, mărimea listei și câteva emailuri trimise recent, dacă ai." : service === "mentenanta" ? "Adresa site-ului, cine l-a făcut și, dacă ai, accesul de administrator. Nu ni-l trimite pe email: îl cerem în siguranță după discuție." : "Site-ul, serviciile pe care vrei să le promovezi, zona în care lucrezi și bugetul aproximativ."}</p></article>
            </div>
            <p className="ty-help">Vrei altă oră sau ai o întrebare? Scrie-ne la <a href="mailto:hello@golunar.ro">hello@golunar.ro</a> sau pe <a href={waUrl("Bună! Am programat o discuție și vreau să schimb ora.")} target="_blank" rel="noopener">WhatsApp, {WHATSAPP}</a>.</p>
            {service === "google-ads" && (
              <div className="ty-rec">
                <div className="ty-sh"><div className="eyebrow">Până atunci</div><h2>Un studiu de caz potrivit pentru tine. <span className="dim">Cifre reale, din cont.</span></h2></div>
                <CaseCard c={rec} className="rv" />
              </div>
            )}
            {service === "website" && (
              <div className="ty-more">
                <Link href="/">Până atunci, vezi abonamentele de website <Arrow /></Link>
              </div>
            )}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
