"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Arrow } from "./visuals";
import { LeadModal } from "./LeadModal";
import { CITY_LINKS, INDUSTRY_LINKS } from "@/lib/landing-links";
import { PAYEE } from "@/lib/bank";

const RES_LINKS: [href: string, label: string][] = [
  ["/audit", "Audit site gratuit"],
  ["/unelte", "Unelte gratuite"],
  ["/garantii", "Garanții"],
  ["/migrare-website", "Migrare gratuită"],
  ["/resurse/cat-costa-un-site-de-prezentare", "Cât costă un site"],
  ["/resurse/studiu-site-uri-firme-mici-romania-2026", "Studiu site-uri firme mici 2026"],
  ["/resurse/cum-apari-in-chatgpt", "Cum apari în ChatGPT"],
  ["/lunar-vs-agentie-vs-ai", "LUNAR vs agenție vs AI"],
  ["/tehnologii", "Tehnologii"],
  ["/resurse", "Toate resursele →"],
];

function addWorkdays(d: Date, n: number) {
  const x = new Date(d);
  while (n > 0) {
    x.setDate(x.getDate() + 1);
    const w = x.getDay();
    if (w && w !== 6) n--;
  }
  return x;
}

/** Footer „Eclipsă”. When onLead is not given, it opens its own lead modal. */
export default function SiteFooter({ onLead }: { onLead?: () => void }) {
  const [launch, setLaunch] = useState("—");
  const [lead, setLead] = useState(false);
  const [allInd, setAllInd] = useState(false);
  const [allCity, setAllCity] = useState(false);
  const [allRes, setAllRes] = useState(false);
  const wordRef = useRef<HTMLDivElement>(null);
  const openLead = onLead ?? (() => setLead(true));

  useEffect(() => {
    setLaunch(addWorkdays(new Date(), 10).toLocaleDateString("ro-RO", { weekday: "long", day: "numeric", month: "long" }));
    const el = wordRef.current;
    if (!el) return;
    const fit = () => {
      el.style.fontSize = "100px";
      el.style.fontSize = `${(100 * (document.documentElement.clientWidth - 40)) / el.scrollWidth}px`;
    };
    fit();
    document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);

  return (
    <>
      <footer className="fb">
        <div className="fb-sky" aria-hidden="true" /><div className="fb-stars" aria-hidden="true" /><div className="fb-moon" aria-hidden="true" />
        <div className="wrap">
          <div className="fb-cta">
            <div className="fb-card">
              <div className="eyebrow">Dacă începi azi</div>
              <h2 style={{ marginTop: 18 }}>Online pe <span>{launch}</span></h2>
              <p className="fb-guar">Începi cu 4,99 lei în prima lună. Garanție: dacă întârziem lansarea, luna următoare e gratuită.</p>
              <div className="tl-track fb-track">
                <div className="bar" /><div className="fill" />
                {[["0%", "ZIUA 1", "Brief"], ["33.3%", "ZIUA 4", "Design"], ["66.6%", "ZIUA 7", "Dezvoltare"], ["100%", "ZIUA 10", "Lansare"]].map(([l, d, e]) => (
                  <div className="m on" style={{ left: l }} key={d}><span>{d}</span><b /><em>{e}</em></div>
                ))}
              </div>
            </div>
            <div className="fb-card hot">
              <h2>Începe website-ul tău. <span>Fără investiție inițială.</span></h2>
              <Link className="fb-btn" href="/?comanda=1"><span className="ic"><Arrow /></span>Comandă website cu 4,99 lei</Link>
              <button className="fb-sec" onClick={openLead}>sau programează o discuție gratuită de 20 min</button>
            </div>
          </div>
          <div className="fb-cols">
            <div>
              <Link href="/" className="logo logo-mark" aria-label="LUNAR, pagina principală"><i /></Link>
              <p>Website-ul tău, mai bun lună de lună. Al tău după 12 plăți.</p>
              <a className="fb-mail" href="mailto:hello@golunar.ro">hello@golunar.ro</a>
              <div className="fb-social">
                <a href="https://www.instagram.com/golunar.ro" target="_blank" rel="noopener" aria-label="LUNAR pe Instagram">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" /></svg>
                </a>
                <a href="https://www.facebook.com/golunar.ro" target="_blank" rel="noopener" aria-label="LUNAR pe Facebook">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z" /></svg>
                </a>
              </div>
            </div>
            <div>
              <h6>Explorează</h6>
              <Link href="/#proces">Proces</Link><Link href="/portofoliu">Portofoliu</Link><Link href="/promovare-google-ads">Promovare Google Ads</Link><Link href="/servicii-email-marketing">Email marketing</Link><Link href="/mentenanta-website">Mentenanță website</Link><Link href="/intrebari-frecvente">Întrebări frecvente</Link>
              <Link href="/cum-lucram">Cum lucrăm</Link><Link href="/contact">Contact</Link>
            </div>
            <div>
              <h6>Resurse</h6>
              {RES_LINKS.map(([href, label], i) => <Link key={href} href={href} className={i > 5 && !allRes ? "fb-x" : undefined}>{label}</Link>)}
              <button type="button" className="fb-more" aria-expanded={allRes} onClick={() => setAllRes((v) => !v)}>{allRes ? "Arată mai puțin" : "Afișează toate"}</button>
            </div>
            <div>
              <h6>Website pentru</h6>
              {INDUSTRY_LINKS.map(([slug, label], i) => <Link key={slug} href={`/${slug}`} className={i > 5 && !allInd ? "fb-x" : undefined}>{label}</Link>)}
              <button type="button" className="fb-more" aria-expanded={allInd} onClick={() => setAllInd((v) => !v)}>{allInd ? "Arată mai puțin" : "Afișează toate"}</button>
            </div>
            <div>
              <h6>Creare site</h6>
              {CITY_LINKS.map(([slug, label], i) => <Link key={slug} href={`/${slug}`} className={i > 5 && !allCity ? "fb-x" : undefined}>{label}</Link>)}
              <button type="button" className="fb-more" aria-expanded={allCity} onClick={() => setAllCity((v) => !v)}>{allCity ? "Arată mai puțin" : "Afișează toate"}</button>
            </div>
            <div><h6>Cont</h6><Link href="/cont">Contul meu</Link><Link href="/#abonamente">Începe proiectul</Link><Link href="/cont/cereri">Cere o îmbunătățire</Link><Link href="/cont/recomanda">Recomandă și câștigă</Link></div>
          </div>
        </div>
        <div className="fb-word" ref={wordRef} aria-hidden="true"><span className="go">GO</span><span>LUNAR</span></div>
        <div className="fb-legal">
          <div className="wrap">
            <p className="fb-co">© {new Date().getFullYear()} LUNAR este un serviciu {PAYEE.name}<br />CIF {PAYEE.cif} · {PAYEE.regCom}</p>
            <nav><Link href="/legal/termeni">Termeni</Link><Link href="/legal/confidentialitate">Confidențialitate</Link><Link href="/legal/cookies">Cookie-uri</Link><button type="button" className="ck-link" onClick={() => window.dispatchEvent(new Event("lunar:cookies"))}>Preferințe cookie</button></nav>
            <a className="fb-anpc" href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener noreferrer" aria-label="ANPC: Soluționarea alternativă a litigiilor (se deschide într-o filă nouă)"><img src="/anpc-sal.webp" width={250} height={64} alt="ANPC, Soluționarea alternativă a litigiilor" loading="lazy" decoding="async" /></a>
          </div>
        </div>
      </footer>
      {!onLead && <LeadModal open={lead} onClose={() => setLead(false)} plan="growth" />}
    </>
  );
}
