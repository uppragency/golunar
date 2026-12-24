import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import BookingWidget from "@/components/site/booking/BookingWidget";
import BookButton from "@/components/site/booking/BookButton";
import { Arrow } from "@/components/site/visuals";
import { Icon, type IconName } from "@/components/site/ga/Icons";
import Reveal from "@/components/site/ga/Reveal";
import Sticky from "@/components/site/ga/Sticky";
import Carousel from "@/components/site/ga/Carousel";
import StickySteps from "@/components/site/ga/StickySteps";
import Magnetic from "@/components/site/ga/Magnetic";
import Faq from "@/components/site/ga/Faq";
import Glossary from "@/components/site/ga/Glossary";
import RiskCheck from "@/components/site/ga/RiskCheck";
import { hl, rich } from "@/components/site/ga/hl";
import { JsonLd, ORG_ID } from "@/lib/seo";
import { faqLd } from "@/lib/tool-page";
import { SITE_URL } from "@/lib/env";
import { MT, MT_ITEMS, MT_PATH as PATH } from "@/lib/mentenanta";

const lei = (n: number) => `${n.toLocaleString("ro-RO")} lei`;
const DESC = `Mentenanță și securitate pentru site-uri WordPress și alte CMS-uri: actualizări sigure, backup, monitorizare non-stop și raport lunar. ${lei(MT.price)} pe lună, fără perioadă minimă.`;

export const metadata: Metadata = {
  title: { absolute: "Mentenanță website WordPress și securitate | LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Mentenanță și securitate website · LUNAR", description: DESC, url: PATH, type: "website", locale: "ro_RO", siteName: "LUNAR" },
  twitter: { card: "summary_large_image", title: "Mentenanță și securitate website · LUNAR", description: DESC },
};

const STEPS: [string, string, string[]][] = [
  ["Verificăm", "Audit complet înainte de orice", ["Backup complet, înainte să atingem ceva", "Versiunea WordPress, tema și fiecare plugin", "Conturi de administrator, parole, permisiuni", "Viteză, formulare, certificat SSL"]],
  ["Securizăm", "Închidem ușile deschise", ["Actualizările întârziate, aplicate în siguranță", "Pluginuri nefolosite sau abandonate, scoase", "Firewall, limită la încercările de logare, autentificare în doi pași", "Backup automat păstrat în afara serverului"]],
  ["Supraveghem", "Non-stop, nu doar când se strică", ["Monitorizare: afli în minute dacă site-ul cade", "Scanare de securitate periodică", "Expirarea certificatului și a domeniului", "Formularele verificate lunar"]],
  ["Raportăm", "Știi ce s-a făcut, fără jargon", ["Ce am actualizat și ce am verificat", "Probleme găsite și cum le-am rezolvat", "Ce recomandăm pentru luna următoare", "Raport lunar pe email"]],
];
const STEP_IC: IconName[] = ["search", "shield", "eye", "file"];

const DOES: [string, string, string, IconName, string[]][] = [
  ["Actualizări sigure", "Fără site căzut după update", "WordPress, tema și pluginurile, actualizate cu backup înainte și verificare după. Dacă ceva se strică, revenim imediat la versiunea anterioară.", "refresh", ["WordPress", "Teme", "Pluginuri", "Revenire rapidă"]],
  ["Backup automat", "O copie de rezervă, mereu", "Copii automate ale fișierelor și bazei de date, păstrate în afara serverului, ca să poată fi folosite exact când serverul are o problemă.", "layers", ["Fișiere", "Bază de date", "În afara serverului"]],
  ["Monitorizare non-stop", "Afli înaintea clienților", "Verificăm automat că site-ul răspunde. Dacă nu, primim alertă și intervenim, în loc să afli după zile de la un client.", "eye", ["Uptime", "Alerte", "Domeniu și SSL"]],
  ["Securitate", "Ușile închise pentru roboți", "Firewall, limită la încercările de logare, autentificare în doi pași și scanare de securitate. Pluginurile abandonate le scoatem.", "shield", ["Firewall", "Scanare", "2FA", "SSL"]],
  ["Viteză și formulare", "Site-ul face ce trebuie", "Verificăm lunar că formularele trimit mesajele și urmărim viteza, ca site-ul să nu încetinească odată cu fiecare plugin nou.", "bolt", ["Formulare", "Viteză", "Core Web Vitals"]],
  ["Raport lunar", "Ce s-a făcut, pe înțeles", "Un email lunar cu ce am actualizat, ce am verificat, ce probleme am găsit și ce recomandăm. Fără jargon.", "file", ["Lunar", "Pe email", "Recomandări"]],
];

const MONTH: [string, string, string][] = [
  ["01 · Ziua 1", "Backup și acces", "Primim accesul în siguranță și facem un backup complet, înainte de orice modificare."],
  ["02 · Săptămâna 1", "Audit", "Versiuni, pluginuri, conturi, securitate, viteză și formulare. Îți trimitem ce am găsit."],
  ["03 · Săptămâna 2", "Securizare", "Actualizările întârziate, aplicate în siguranță, pluginurile inutile scoase, monitorizarea pornită."],
  ["04 · Apoi, lunar", "Mentenanță continuă", "Actualizări, backup, monitorizare și raport lunar. Tu te ocupi de afacere."],
];

const FIT = ["Ai un site pe WordPress, WooCommerce, Joomla sau alt CMS", "Site-ul aduce cereri, comenzi sau programări", "Nu ai pe nimeni care să-l actualizeze lunar", "Vrei să afli de probleme înaintea clienților"];
const NOFIT = ["Site-ul e făcut și administrat de LUNAR: mentenanța e deja inclusă în abonament", "Site-ul nu mai e folosit și nu aduce nimic", "Vrei modificări de design sau pagini noi: acelea se ofertează separat", "Nu poți oferi acces de administrator la site și găzduire"];

const OBJ: [string, string][] = [
  ["Site-ul merge, de ce să plătesc mentenanță?", "Site-urile se strică în tăcere: un plugin vechi cu o breșă cunoscută, un formular care nu mai trimite, un certificat expirat. Mentenanța le prinde înainte să coste."],
  ["Firma de găzduire face backup.", "De multe ori, pe același server cu site-ul. Dacă serverul are o problemă sau site-ul e spart, dispare și copia. Noi păstrăm backup-ul separat."],
  ["Pot apăsa singur pe Actualizează.", "Poți, dar un update de plugin poate strica site-ul. Noi facem backup înainte, verificăm după și revenim imediat dacă ceva nu merge."],
  ["Site-ul meu e mic, cine să-l atace?", "Atacurile sunt automate: roboții caută orice site cu un plugin vulnerabil, indiferent de mărime. Site-urile mici sunt cele mai des neîngrijite."],
  ["Nu vreau să dau acces cuiva.", "Lucrăm cu un cont de administrator separat, pe numele LUNAR, pe care îl poți șterge oricând. Parolele nu circulă pe email."],
];

const FAQ: [string, string][] = [
  ["Cât costă mentenanța unui site WordPress?", `${lei(MT.price)} pe lună, preț final, fără perioadă minimă. Include actualizări, backup, monitorizare, securitate, verificarea formularelor și a vitezei și raportul lunar.`],
  ["Ce platforme acceptați?", "În principal WordPress și WooCommerce. Lucrăm și cu Joomla și alte CMS-uri; în discuția gratuită verificăm dacă site-ul tău se potrivește."],
  ["Ce se întâmplă dacă un update strică site-ul?", "Facem backup înainte de fiecare actualizare. Dacă ceva nu merge după update, revenim la versiunea anterioară și rezolvăm problema înainte să reîncercăm."],
  ["Ce faceți dacă site-ul este spart?", "Dacă se întâmplă cât timp e în mentenanță, restaurăm din backup și închidem breșa. Pentru un site deja spart înainte să începem, curățarea se ofertează separat, după audit."],
  ["Includeți modificări de conținut sau design?", "Mentenanța acoperă actualizările, securitatea și verificările. Modificările de texte, pagini noi sau design le ofertăm separat, înainte să lucrăm."],
  ["Am site făcut de LUNAR. Am nevoie de asta?", "Nu. La site-urile LUNAR, găzduirea, actualizările, backup-ul și monitorizarea sunt deja incluse în abonament."],
  ["Cum ne dați acces la site?", "Ne creezi un cont de administrator separat, pe care îl poți șterge oricând. Pentru găzduire, ne dai acces de la panoul firmei de hosting. Parolele nu se trimit pe email."],
  ["Care e perioada minimă?", "Nu există. Plătești lunar și renunți oricând, cu anunț înainte de luna următoare."],
  ["Al cui rămâne site-ul?", "Tu. Site-ul, domeniul, găzduirea și backup-urile rămân ale tale. Când renunți, îți predăm ultimul backup."],
];

const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "LUNAR", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Mentenanță website", item: `${SITE_URL}${PATH}` }] };
const service = {
  "@context": "https://schema.org", "@type": "Service", "@id": `${SITE_URL}${PATH}#service`,
  name: "Mentenanță și securitate website", serviceType: "Mentenanță website WordPress", areaServed: { "@type": "Country", name: "România" },
  provider: { "@id": ORG_ID }, url: `${SITE_URL}${PATH}`, description: DESC,
  offers: { "@type": "Offer", name: "Mentenanță și securitate website", price: MT.price, priceCurrency: "RON", url: `${SITE_URL}${PATH}#preturi`, priceSpecification: { "@type": "UnitPriceSpecification", price: MT.price, priceCurrency: "RON", unitText: "lună" } },
};

const Book = ({ ghost, children = "Programează verificarea gratuită" }: { ghost?: boolean; children?: string }) => (
  <BookButton service="mentenanta" source="mentenanta-lp" className={`btn ${ghost ? "btn-ghost" : "btn-accent"}`}><span className="ic"><Arrow /></span>{children}</BookButton>
);
const Next = ({ text }: { text: string }) => (
  <div className="ga-next rv"><p><Icon name="cal" size={18} /><span>{hl(text)}</span></p><Book /></div>
);

const STATUS: [IconName, string, string][] = [
  ["refresh", "Actualizări", "14 din 14 la zi"],
  ["layers", "Backup", "Azi, 03:00 · în afara serverului"],
  ["shield", "Scanare de securitate", "Curat"],
  ["key", "Certificat SSL", "Valabil încă 71 de zile"],
  ["mail", "Formulare", "Testate pe 1 decembrie"],
];

export default function MentenantaPage() {
  return (
    <div id="top" className="ga">
      <JsonLd data={[crumbs, service, faqLd(FAQ)]} />
      <Reveal />
      <Magnetic />
      <Glossary />
      <SubHeader />

      <header className="ga-hero">
        <div className="ga-glow" aria-hidden="true" />
        <div className="wrap ga-hero-in">
          <div className="ga-hero-t">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">LUNAR</Link> <span aria-hidden="true">/</span> <span aria-current="page">Mentenanță website</span></nav>
            <h1><span className="eyebrow">Mentenanță și securitate website</span>Site-ul tău, la zi și în siguranță. În fiecare lună.</h1>
            <p className="lede">Actualizăm WordPress, tema și pluginurile cu backup înainte, păstrăm copiile în afara serverului, urmărim site-ul non-stop și îți trimitem un raport lunar pe înțeles.</p>
            <div className="ga-ctas"><Book /><a href="#test" className="btn btn-ghost"><span className="ic"><Arrow /></span>Testează-ți site-ul</a></div>
            <div className="ga-trust"><span><Icon name="coin" size={16} />{lei(MT.price)} pe lună</span><span><Icon name="cal" size={16} />Fără perioadă minimă</span><span><Icon name="key" size={16} />Site-ul rămâne al tău</span></div>
          </div>
          <div className="ga-vis mt-vis" aria-label="Exemplu de panou de mentenanță">
            <div className="ga-dash mt-dash">
              <div className="ga-dash-h"><b>firma.ro</b><span className="mt-ok"><i />Online</span></div>
              <ul className="mt-st">{STATUS.map(([ic, t, v], i) => <li key={t} style={{ animationDelay: `${0.4 + i * 0.25}s` }}><span className="ga-ic"><Icon name={ic} size={16} /></span><div><b>{t}</b><span>{v}</span></div><em aria-hidden="true"><Icon name="check" size={14} /></em></li>)}</ul>
              <div className="mt-up"><span>Disponibilitate, ultimele 30 de zile</span><div className="mt-up-b" aria-hidden="true">{Array.from({ length: 30 }, (_, i) => <i key={i} className={i === 17 ? "w" : ""} />)}</div></div>
            </div>
            <div className="ga-chip c1"><Icon name="shield" size={16} />Încercare de logare blocată</div>
            <div className="ga-chip c2"><Icon name="refresh" size={16} />Plugin actualizat, backup făcut</div>
            <p className="ga-vis-note">Exemplu ilustrativ al verificărilor lunare.</p>
          </div>
        </div>
        <div className="wrap">
          <ol className="ga-flow" aria-label="Cum lucrăm">
            {STEPS.map(([t, s], i) => <li key={t} className="rv" style={{ transitionDelay: `${i * 90}ms` }}><span className="ga-ic"><Icon name={STEP_IC[i]} /></span><b>{t}</b><span>{s}</span></li>)}
          </ol>
        </div>
      </header>

      <main>
        <section className="ga-sec">
          <div className="wrap">
            <div className="ga-h em-hc rv"><div className="eyebrow">Ce se întâmplă în tăcere</div><h2>Un site nesupravegheat nu se strică dintr-odată. <span className="em-acc">Se strică pe nevăzute.</span></h2><p className="lede">Nimeni nu primește o alertă când un plugin rămâne în urmă sau un formular nu mai trimite. Afli când un client îți spune că nu te-a putut contacta, sau când site-ul afișează o pagină de avertizare.</p></div>
            <div className="em-two">
              <article className="em-card em-flow-c bad rv">
                <span className="em-tag bad">Fără mentenanță</span>
                <h3>Problemele se adună</h3>
                <ol className="em-flow">
                  <li><i><Icon name="refresh" size={18} /></i>Pluginuri rămase în urmă</li>
                  <li><i><Icon name="search" size={18} /></i>Un robot găsește breșa</li>
                  <li className="lost"><i><Icon name="x" size={18} /></i>Site spart sau căzut</li>
                </ol>
                <p className="em-res bad"><Icon name="x" size={15} />Cereri pierdute, reparație scumpă.</p>
              </article>
              <article className="em-card em-flow-c good rv" style={{ transitionDelay: "100ms" }}>
                <span className="em-tag">Cu mentenanță lunară</span>
                <h3>Problemele se prind la timp</h3>
                <ol className="em-flow">
                  <li className="on"><i><Icon name="layers" size={18} /></i>Backup înainte</li>
                  <li className="on"><i><Icon name="refresh" size={18} /></i>Actualizare verificată</li>
                  <li className="on"><i><Icon name="eye" size={18} /></i>Monitorizare non-stop</li>
                  <li className="on"><i><Icon name="file" size={18} /></i>Raport lunar</li>
                </ol>
                <p className="em-res good"><Icon name="check" size={15} />Site la zi, cereri care ajung.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="ga-sec ga-band" id="test">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Test rapid</div><h2>Cât de expus e site-ul tău? <span className="dim">Șase întrebări, 30 de secunde.</span></h2></div>
            <RiskCheck />
          </div>
        </section>

        <section className="ga-sec ga-light">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Metoda</div><h2>Cum facem mentenanța. <span className="dim">Patru pași, reluați în fiecare lună.</span></h2></div>
            <StickySteps steps={STEPS.map(([t, sub, items], i) => ({ t, s: sub, items: items.map(rich), icon: STEP_IC[i] }))} />
            <Next text="Vezi ce am găsi pe site-ul tău. Verificarea e gratuită și durează 20 de minute." />
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Ce include</div><h2>Ce include mentenanța website. <span className="dim">Tot ce ține site-ul la zi și în siguranță.</span></h2></div>
            <div className="ga-types em-does">
              {DOES.map(([t, w, p, ic, tags], i) => <article key={t} className="rv" style={{ transitionDelay: `${(i % 3) * 70}ms` }}><span className="ga-ic"><Icon name={ic} /></span><h3>{t}</h3><p className="ga-sub">{w}</p><p>{rich(p)}</p><div className="em-chips">{tags.map((c) => <span key={c}>{c}</span>)}</div></article>)}
            </div>
            <p className="ga-swipe" aria-hidden="true">Glisează pentru mai multe →</p>
          </div>
        </section>

        <section className="ga-sec ga-dots">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Cum începem</div><h2>De la discuția gratuită la un site supravegheat. <span className="dim">În prima săptămână.</span></h2></div>
            <ol className="ga-tl em-tl">
              {MONTH.map(([d, t, p], i) => <li key={d} className={`rv${i === MONTH.length - 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}><i aria-hidden="true" /><span>{d}</span><b>{t}</b><p>{rich(p)}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="ga-sec ga-light ga-prices" id="preturi">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Preț</div><h2>Preț mentenanță website. <span className="dim">Un abonament, tot inclus, fără perioadă minimă.</span></h2></div>
            <div className="ga-plans">
              <article className="ga-plan hot rv">
                <span className="pill acc"><span className="d" />Pentru WordPress și alte CMS-uri</span>
                <h3>Mentenanță și securitate</h3>
                <p className="ga-sub">Site-ul la zi, în siguranță, cu raport lunar</p>
                <div className="ga-price"><b>{lei(MT.price)}</b><span>pe lună, preț final</span></div>
                <ul>{MT_ITEMS.map((x) => <li key={x}><span>{rich(x)}</span></li>)}</ul>
                <Book />
              </article>
              <article className="ga-plan rv" style={{ transitionDelay: "100ms" }}>
                <span className="ga-ic"><Icon name="key" /></span>
                <h3>Ai site LUNAR?</h3>
                <p className="ga-sub">Mentenanța e deja inclusă</p>
                <div className="ga-price"><b>0 lei</b><span>în plus față de abonament</span></div>
                <ul>
                  <li><span>Găzduire, actualizări, backup și monitorizare, incluse</span></li>
                  <li><span>Îmbunătățiri lunare, după abonament</span></li>
                  <li><span>Site-ul tău e pe WordPress? Îl putem muta gratuit pe LUNAR</span></li>
                </ul>
                <Link href="/migrare-website" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi migrarea gratuită</Link>
              </article>
            </div>
            <ul className="ga-notes rv">
              <li><Icon name="cal" size={16} /><span>Fără perioadă minimă. Plătești lunar și renunți oricând, cu anunț înainte de luna următoare.</span></li>
              <li><Icon name="key" size={16} /><span>Site-ul, domeniul, găzduirea și backup-urile rămân ale tale. Găzduirea o plătești în continuare direct.</span></li>
              <li><Icon name="file" size={16} /><span>Modificările de conținut, paginile noi și curățarea unui site deja spart se ofertează separat, înainte să lucrăm.</span></li>
            </ul>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-fit">
            <div className="rv"><h2>Pentru cine e. <span className="dim">Și pentru cine nu.</span></h2><p className="lede">Îți spunem direct dacă nu ai nevoie de mentenanță.</p></div>
            <div className="ga-yn">
              <article className="y rv"><h3><span className="ga-ic ok"><Icon name="check" /></span>Merge bine dacă</h3><ul>{FIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="n rv" style={{ transitionDelay: "100ms" }}><h3><span className="ga-ic ban"><Icon name="x" /></span>Nu ai nevoie dacă</h3><ul>{NOFIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
          </div>
        </section>

        <section className="ga-sec bulb bulb-tr">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Obiecții</div><h2>Ce ne întreabă firmele înainte să înceapă. <span className="dim">Răspunsuri directe.</span></h2></div>
            <Carousel label="Obiecții și răspunsuri">{OBJ.map(([q, a], i) => <article key={q} className="ga-oc"><span className="ga-oc-n">{String(i + 1).padStart(2, "0")}</span><q>{q}</q><p>{rich(a)}</p></article>)}</Carousel>
          </div>
        </section>

        <section className="ga-cal" id="programare">
          <div className="wrap">
            <div className="ga-cal-t rv">
              <div className="eyebrow">Programare</div>
              <h2>Programează o verificare gratuită a site-ului.</h2>
              <p>Alegi ora care îți convine și primești invitația cu linkul de întâlnire pe email.</p>
              <ul><li>Ne uităm împreună la site, pluginuri și securitate</li><li>Ce e urgent și ce poate aștepta</li><li>Cum arată prima lună de mentenanță</li></ul>
            </div>
            <div className="cal-box bk-inline"><BookingWidget service="mentenanta" /></div>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-faq">
            <div className="rv"><div className="eyebrow">Întrebări frecvente</div><h2>Întrebări frecvente despre mentenanța website.</h2></div>
            <Faq items={FAQ.map(([q, a]) => [q, rich(a)])} />
            <Next text="Nu ți-ai găsit răspunsul? Îl afli în 20 de minute." />
          </div>
        </section>

        <section className="ga-sec ga-seo bulb bulb-bc" aria-labelledby="mt-seo-h">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Pe scurt</div><h2 id="mt-seo-h">Mentenanță website WordPress pentru firme din România.</h2></div>
            <div className="ga-seo-g">
              <article className="rv"><h3>Ce înseamnă mentenanța unui site</h3><p>Mentenanța website înseamnă tot ce ține site-ul funcțional și sigur după lansare: actualizarea platformei, a temei și a pluginurilor, backup-ul, monitorizarea, securitatea și verificarea formularelor. Fără ea, un site se învechește în tăcere.</p></article>
              <article className="rv"><h3>Cât costă mentenanța WordPress</h3><p>La LUNAR, mentenanța și securitatea unui site WordPress sau pe alt CMS costă {lei(MT.price)} pe lună, preț final, fără perioadă minimă. Găzduirea o plătești în continuare direct firmei de hosting.</p></article>
              <article className="rv"><h3>De ce contează actualizările</h3><p>Cele mai multe site-uri WordPress sparte nu sunt atacate țintit: roboți automați caută pluginuri cu breșe deja cunoscute. Un site actualizat lunar, cu backup separat, închide cea mai mare parte din aceste uși.</p></article>
              <article className="rv"><h3>Mentenanță sau site nou</h3><p>Dacă site-ul e vechi sau greu de întreținut, poate fi mai ieftin să-l refaci. Vezi <Link href="/migrare-website">migrarea gratuită pe LUNAR</Link>, unde mentenanța e inclusă în abonament.</p></article>
            </div>
          </div>
        </section>
      </main>

      <Sticky><Book /></Sticky>
      <SiteFooter />
    </div>
  );
}
