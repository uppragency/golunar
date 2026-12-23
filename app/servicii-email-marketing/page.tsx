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
import CountUp from "@/components/site/ga/CountUp";
import StickySteps from "@/components/site/ga/StickySteps";
import Magnetic from "@/components/site/ga/Magnetic";
import Spark from "@/components/site/ga/Spark";
import Faq from "@/components/site/ga/Faq";
import Glossary from "@/components/site/ga/Glossary";
import { hl, rich } from "@/components/site/ga/hl";
import { JsonLd, ORG_ID } from "@/lib/seo";
import { faqLd } from "@/lib/tool-page";
import { SITE_URL } from "@/lib/env";
import { EM, EM_PLANS, EM_PATH as PATH } from "@/lib/email-marketing";

const lei = (n: number) => `${n.toLocaleString("ro-RO", { maximumFractionDigits: 2 })} lei`;
const DESC = `Email marketing administrat pentru magazine online: automatizări care vând singure, campanii lunare și raport cu venitul din email. De la ${EM.from} lei pe lună.`;

export const metadata: Metadata = {
  title: { absolute: `Servicii email marketing pentru magazine online | LUNAR` },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Servicii email marketing · emailuri care aduc comenzi", description: DESC, url: PATH, type: "website", locale: "ro_RO", siteName: "LUNAR" },
  twitter: { card: "summary_large_image", title: "Servicii email marketing · LUNAR", description: DESC },
};

const STEPS: [string, string, string[]][] = [
  ["Verificăm", "Înainte de primul email", ["Livrabilitatea: SPF, DKIM, DMARC și reputația domeniului", "Lista: contacte inactive, duplicate și adrese invalide", "Ce ai trimis până acum și ce a vândut", "Legătura cu magazinul: comenzi, produse, coș"]],
  ["Automatizăm", "Emailurile care vând singure", ["Bun venit pentru abonații noi", "Coș abandonat și produs vizualizat", "Cross-sell după comandă", "Reactivarea clienților inactivi"]],
  ["Trimitem", "Calendar lunar de campanii", ["Între 3 și 5 campanii pe săptămână, pe sezon și ofertă", "Segmente: clienți noi, fideli, inactivi", "Design responsive, pe brandul tău", "Teste A/B pe subiect și pe ora de trimitere"]],
  ["Măsurăm", "Comenzi, nu doar deschideri", ["Venitul și comenzile din fiecare email", "Ce subiecte și oferte vând", "Dezabonări și reclamații sub control", "Raport lunar și planul pe luna următoare"]],
];
const STEP_IC: IconName[] = ["shield", "repeat", "mail", "chart"];

const DOES: [string, string, string][] = [
  ["Automatizări", "Vând fără să trimiți nimic manual", "Bun venit, coș abandonat, produs vizualizat, cross-sell și reactivare. Le configurăm o dată și le optimizăm lunar."],
  ["Newsletter", "Campanii lunare, pe calendar", "Oferte, produse noi, sezon, evenimente. Text, design și trimitere, cu testarea subiectului."],
  ["Segmentare", "Mesajul potrivit pentru fiecare", "Clienți noi, fideli, inactivi, cei care au cumpărat o categorie. Segmentele se actualizează automat."],
  ["Design HTML", "Pe brandul tău, pe orice telefon", "Șabloane responsive care arată la fel în Gmail, Outlook și Apple Mail, cu butoane clare."],
  ["Formulare de abonare", "Lista crește în fiecare zi", "Popup, formular în pagină sau la ieșire, cu un motiv bun să lase adresa."],
  ["Livrabilitate", "Emailurile ajung în inbox", "SPF, DKIM și DMARC corect setate, listă curată și ritm de trimitere care nu te duce în spam."],
];
const DOES_IC: IconName[] = ["repeat", "mail", "layers", "grid", "target", "shield"];

const TM_INVITE = "https://api.themarketer.com/invite/upprmarketing";

/** Capturi din raportarea theMarketer, nemodificate (furnizate de Andrei). */
const SHOTS: { src: string; h: number; t: string; cvr: string; ord: string; rev: string }[] = [
  { src: "tm-campanie-completa", h: 89, t: "Newsletter, toată perioada campaniilor", cvr: "6,45%", ord: "313", rev: "61.131,51 lei" },
  { src: "tm-mai-iulie-2025", h: 132, t: "Newsletter, 1 mai – 18 iulie 2025", cvr: "12,88%", ord: "94", rev: "18.992,10 lei" },
  { src: "tm-mai-2026", h: 128, t: "Newsletter, mai 2026", cvr: "14,15%", ord: "29", rev: "7.172,80 lei" },
  { src: "tm-aprilie-2026", h: 130, t: "Newsletter, aprilie 2026", cvr: "4,42%", ord: "33", rev: "8.516,85 lei" },
  { src: "tm-t1-2026", h: 127, t: "Newsletter, ianuarie – martie 2026", cvr: "6,17%", ord: "70", rev: "17.489,10 lei" },
  { src: "tm-t2-2026", h: 133, t: "Newsletter, aprilie – iunie 2026", cvr: "6,33%", ord: "71", rev: "18.369,30 lei" },
];

const DOES_TAGS: string[][] = [["Bun venit", "Coș abandonat", "Reactivare", "Cross-sell"], ["Calendar lunar", "Teste A/B", "Oferte de sezon"], ["RFM", "Clienți fideli", "Inactivi"], ["Responsive", "Texte", "Verificare înainte de trimitere"], ["Popup", "La ieșire", "În pagină"], ["SPF", "DKIM", "DMARC", "Listă curată"]];

const STACK: [string, string, IconName, string[]][] = [
  ["Recomandări de produse", "Produse potrivite fiecărui client, în emailuri și pe site, după ce a văzut și a cumpărat, nu după lista de bestsellere.", "grid", ["Cross-sell", "Personalizare", "Coș mai mare"]],
  ["Program de loialitate", "Puncte sau niveluri care transformă cumpărătorii de o dată în clienți care revin, configurat și administrat în theMarketer.", "key", ["Puncte", "Niveluri", "Comenzi repetate"]],
  ["Program de recomandare", "Clienții tăi aduc clienți noi, cu reducere pentru amândoi. Cost aproape zero pe client nou.", "refresh", ["Recompensă dublă", "Fără buget de reclame", "Clienți noi"]],
  ["Launcher", "Un singur widget pe site pentru abonare, puncte de loialitate, recomandări și recenzii, ca uneltele să nu se bată pe același colț de ecran.", "layers", ["Un widget", "Abonare pe site", "Recenzii"]],
  ["Notificări push", "Al treilea canal, lângă email și SMS: mesaje scurte în browser, fără inbox și fără număr de telefon.", "bolt", ["Web push", "În timp real", "Reactivare"]],
];

const MONTH: [string, string, string][] = [
  ["01 · Săptămâna 0", "Discuție gratuită", "Ne uităm la ce trimiți acum, găsim unde pierzi cele mai multe vânzări și îți spunem ce reparăm primul."],
  ["02 · Săptămânile 1–2", "Configurare și integrare", "Legăm magazinul, curățăm lista, setăm SPF, DKIM, DMARC și aducem istoricul în theMarketer."],
  ["03 · Săptămânile 2–3", "Automatizările pornesc", "Bun venit, coș abandonat și reactivare. Fiecare e testată înainte să ajungă la un client real."],
  ["04 · Apoi, lunar", "Optimizare continuă", "Campanii, teste A/B și ajustarea automatizărilor, cu raport lunar al comenzilor din email."],
];

const FIT = ["Ai un magazin online sau vinzi des aceluiași client", "Ai cel puțin câteva sute de abonați sau clienți cu email", "Vrei venit din oamenii care te cunosc deja, nu doar trafic nou", "Poți oferi ceva constant: produse noi, oferte, sezon"];
const NOFIT = ["Vinzi o dată la câțiva ani aceluiași client", "Nu ai acordul abonaților pentru emailuri de marketing", "Vrei liste cumpărate sau emailuri trimise în masă către necunoscuți", "Nu ai încă un site unde se poate cumpăra sau cere ofertă"];

const OBJ: [string, string][] = [
  ["Nu deschide nimeni emailurile.", "Deschiderile depind de subiect, de ritm și de livrabilitate. Măsurăm însă comenzile, nu deschiderile: un email cu 17% deschideri poate vinde mai bine decât unul cu 40%."],
  ["Nu vreau să-mi enervez clienții.", "Segmentăm și limităm ritmul pe contact. Cine nu mai deschide de mult primește mai puține emailuri sau o reactivare, nu aceeași ofertă de 4 ori."],
  ["Am încercat și nu a vândut.", "De obicei lipsesc automatizările. La un magazin de bijuterii, automatizările au adus 63% din venitul din email cu doar 16% din emailurile trimise."],
  ["Am o listă mică.", "Începem cu automatizările, care funcționează și cu câteva sute de contacte, și creștem lista prin formulare de abonare."],
  ["Nu am timp să aprob emailuri.", "Îți trimitem calendarul lunar o dată. Aprobi tot dintr-un mesaj, iar automatizările rulează fără tine."],
];

const FAQ: [string, string][] = [
  ["Cât costă serviciile de email marketing?", `Avem 3 abonamente lunare: Start, ${lei(EM_PLANS[0].price)} pe lună, cu 3 campanii pe săptămână; Creștere, ${lei(EM_PLANS[1].price)} pe lună, cu 3 campanii pe săptămână și 3 automatizări; Complet, ${lei(EM_PLANS[2].price)} pe lună, cu până la 5 campanii pe săptămână, toate automatizările și segmentare avansată. Clienții cu website LUNAR au ${Math.round(EM.lunarOff * 100)}% reducere.`],
  ["Ce platformă de email folosiți?", "Lucrăm cel mai des în theMarketer, care se leagă direct de magazinul online pentru comenzi, produse și coș abandonat. Dacă folosești deja altă platformă, discutăm în prima discuție dacă are sens să rămâi pe ea."],
  ["Cine plătește platforma de email?", "Tu, direct la platformă. Contul rămâne pe firma ta, cu toate contactele și istoricul, chiar dacă nu mai lucrăm împreună."],
  ["Ce rezultate pot aștepta?", "Depinde de mărimea listei, de produse și de cât de des cumpără clienții. Nu promitem cifre fixe. În conturile pe care le administrăm, emailul a adus în 2026 peste 80.000 de lei din comenzi atribuite, în 3 magazine."],
  ["Cât de des trimiteți emailuri?", `Între 3 și 5 campanii pe săptămână, după abonament, plus automatizările, care pleacă doar când cineva face o acțiune: se abonează, lasă coșul, cumpără. Ritmul se ajustează după dezabonări și comenzi.`],
  ["Scrieți voi textele și faceți designul?", "Da. Textul, designul, segmentul, ora de trimitere și testele pe subiect sunt incluse. Tu aprobi calendarul și ofertele."],
  ["Respectă emailurile GDPR?", "Trimitem doar către contacte care au acceptat emailuri de marketing, cu link de dezabonare în fiecare email. Nu folosim liste cumpărate."],
  ["Care e perioada minimă?", `${EM.minMonths} luni, ca automatizările și segmentele să strângă date. Apoi renunți lunar.`],
  ["Cum măsurați rezultatele?", "Prin venitul și comenzile atribuite fiecărui email și fiecărei automatizări, plus clicuri și dezabonări. Primești un raport lunar cu ce a vândut și ce schimbăm."],
];

const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "LUNAR", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Email marketing", item: `${SITE_URL}${PATH}` }] };
const service = {
  "@context": "https://schema.org", "@type": "Service", "@id": `${SITE_URL}${PATH}#service`,
  name: "Servicii email marketing pentru magazine online", serviceType: "Email marketing", areaServed: { "@type": "Country", name: "România" },
  provider: { "@id": ORG_ID }, url: `${SITE_URL}${PATH}`, description: DESC,
  offers: EM_PLANS.map((p) => ({ "@type": "Offer", name: `Email marketing ${p.name}`, price: p.price, priceCurrency: "RON", url: `${SITE_URL}${PATH}#preturi`, priceSpecification: { "@type": "UnitPriceSpecification", price: p.price, priceCurrency: "RON", unitText: "lună" } })),
};

const Book = ({ ghost, children = "Programează discuția gratuită" }: { ghost?: boolean; children?: string }) => (
  <BookButton service="email-marketing" source="email-marketing-lp" className={`btn ${ghost ? "btn-ghost" : "btn-accent"}`}><span className="ic"><Arrow /></span>{children}</BookButton>
);
const Next = ({ text }: { text: string }) => (
  <div className="ga-next rv"><p><Icon name="cal" size={18} /><span>{hl(text)}</span></p><Book /></div>
);

export default function EmailMarketingPage() {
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
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">LUNAR</Link> <span aria-hidden="true">/</span> <span aria-current="page">Email marketing</span></nav>
            <h1><span className="eyebrow">Servicii email marketing</span>Emailuri care aduc comenzi, nu doar deschideri.</h1>
            <p className="lede">Pornim automatizările care vând singure, trimitem campanii lunare pe segmente și îți arătăm în fiecare lună câte comenzi și cât venit a adus emailul.</p>
            <div className="ga-ctas"><Book /><a href="#preturi" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi prețurile</a></div>
            <a className="em-partner" href={TM_INVITE} target="_blank" rel="sponsored noopener"><img src="/partners/themarketer-certified-partner.webp" alt="theMarketer Certified Partner" width={160} height={39} /></a>
            <div className="ga-trust"><span><Icon name="key" size={16} />Lista rămâne a ta</span><span><Icon name="repeat" size={16} />Automatizări incluse</span><span><Icon name="file" size={16} />Raport cu venitul din email</span></div>
          </div>
          <div className="ga-vis em-vis" aria-label="Rezultate reale din email, 2026">
            <div className="em-mail">
              <div className="em-mail-h"><span className="em-av">M</span><div><b>Magazinul tău</b><span>Ai uitat ceva în coș?</span></div><time>acum</time></div>
              <p className="em-mail-t">Produsele tale te așteaptă.</p>
              <div className="em-mail-p"><i /><i /></div>
              <span className="em-mail-b">Finalizează comanda</span>
            </div>
            <div className="ga-dash">
              <div className="ga-dash-h"><b>Venit din email, 2026</b><span className="ga-down">3 magazine</span></div>
              <div className="em-big"><CountUp value="80.453" /> <small>lei</small></div>
              <div className="ga-dash-k"><div><span>Comenzi</span><b><CountUp value="257" /></b></div><div><span>Din automatizări</span><b><CountUp value="63%" /></b></div><div><span>Emailuri</span><b><CountUp value="551.037" /></b></div></div>
            </div>
            <div className="ga-chip c1"><Icon name="mail" size={16} />Comandă nouă din email</div>
            <div className="ga-chip c2"><Icon name="repeat" size={16} />Automatizare: coș abandonat</div>
            <p className="ga-vis-note">Cifre din theMarketer, 1 ian. – 22 dec. 2026. „63%” e la magazinul de bijuterii.</p>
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
            <div className="ga-h em-hc rv"><div className="eyebrow">Socoteala s-a schimbat</div><h2>Închiriezi trafic. <span className="em-acc">Relația cu clientul</span> ar trebui să fie a ta.</h2><p className="lede">Fiecare client nou din reclame costă tot mai mult. Între timp, oamenii care ți-au cumpărat deja sunt cel mai ieftin venit pe care îl poți face, dacă vorbești cu ei.</p></div>
            <div className="em-two">
              <article className="em-card leak rv">
                <span className="em-tag bad">Scurgerea</span>
                <h3>Clientul nou costă tot mai mult</h3>
                <p>Platformele de reclame iau mai mult în fiecare an, pe măsură ce intră concurenți noi în licitație. Doar ca să rămâi pe loc, plătești mai mult pe click.</p>
                <div className="em-bars" aria-hidden="true">{[38, 52, 70, 92].map((h, i) => <i key={i} style={{ height: `${h}%` }} />)}</div>
                <small>Ilustrativ: costul unui client nou din reclame, an după an</small>
              </article>
              <article className="em-card eng rv" style={{ transitionDelay: "100ms" }}>
                <span className="em-tag">Motorul</span>
                <h3>Automatizările lucrează în fiecare zi</h3>
                <p>O automatizare bine făcută vinde mult după ce a pornit. Aceeași listă, mai mult venit, aproape fără cost în plus pe email.</p>
                <div className="em-cmp">
                  <div><span>Emailuri trimise</span><div className="em-cmp-b"><i style={{ width: "16%" }} /></div><b>16%</b></div>
                  <div><span>Venit din email</span><div className="em-cmp-b hi"><i style={{ width: "63%" }} /></div><b>63%</b></div>
                </div>
                <small>Cifre reale: partea automatizărilor la OK Lux, în 2026</small>
              </article>
            </div>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h em-hc rv"><div className="eyebrow">Unde se duce traficul</div><h2>Vizitatorul care pleacă fără să lase emailul e <span className="em-acc">trafic plătit și pierdut</span>.</h2><p className="lede">Plătești deja ca oamenii să ajungă pe site: reclame, SEO, recomandări. Fără o cale de a-i păstra, aproape toți se uită o dată și dispar. Fără email, fără telefon, fără a doua șansă.</p></div>
            <div className="em-two">
              <article className="em-card em-flow-c bad rv">
                <span className="em-tag bad">Fără formular de abonare</span>
                <h3>Trafic care intră și pleacă</h3>
                <ol className="em-flow">
                  <li><i><Icon name="eye" size={18} /></i>Vizitatorul ajunge</li>
                  <li><i><Icon name="grid" size={18} /></i>Se uită prin site</li>
                  <li className="lost"><i><Icon name="x" size={18} /></i>Închide pagina</li>
                </ol>
                <p className="em-res bad"><Icon name="x" size={15} />Pierdut. Nu mai ai cum să-l contactezi.</p>
              </article>
              <article className="em-card em-flow-c good rv" style={{ transitionDelay: "100ms" }}>
                <span className="em-tag">Cu formular și automatizări</span>
                <h3>Trafic care intră, comenzi care ies</h3>
                <ol className="em-flow">
                  <li><i><Icon name="eye" size={18} /></i>Vizitatorul ajunge</li>
                  <li className="on"><i><Icon name="target" size={18} /></i>Vede formularul de abonare</li>
                  <li className="on"><i><Icon name="mail" size={18} /></i>Intră în listă</li>
                  <li className="on"><i><Icon name="repeat" size={18} /></i>Primește automatizările</li>
                </ol>
                <p className="em-res good"><Icon name="check" size={15} />Devine client care cumpără.</p>
              </article>
            </div>
            <p className="em-foot rv">Exact asta rezolvă configurarea și automatizările: un formular are sens doar dacă ce urmează după abonare chiar vinde.</p>
          </div>
        </section>

        <section className="ga-sec ga-cases" id="rezultate">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Rezultate</div><h2>Rezultate email marketing. <span className="dim">Cifre din conturile pe care le administrăm.</span></h2></div>
            <div className="ga-cs em-cs">
              <article className="ga-csc rv">
                <div className="ga-csc-top"><span className="pill">Newsletter</span><span className="ga-csc-p">Ianuarie – decembrie 2026</span></div>
                <span className="ga-csc-c">Ana State · cofetărie artizanală</span>
                <h3>178 de comenzi și 45.349 lei din newsletter într-un an.</h3>
                <Spark d={{ v: [17489, 18369, 9491], label: "Venit din newsletter: T1, T2, iulie – decembrie 2026", kind: "bars", good: "up" }} />
                <div className="ga-csc-k"><div><b><CountUp value="178" /></b><span>comenzi</span></div><div><b><CountUp value="45.349 lei" /></b><span>venit atribuit</span></div><div><b><CountUp value="6,13%" /></b><span>comenzi din clicuri</span></div></div>
              </article>
              <article className="ga-csc rv" style={{ transitionDelay: "100ms" }}>
                <div className="ga-csc-top"><span className="pill">Automatizări</span><span className="ga-csc-p">2026</span></div>
                <span className="ga-csc-c">OK Lux · bijuterii handmade</span>
                <h3>Automatizările au adus 63% din venitul din email, cu 16% din emailuri.</h3>
                <Spark d={{ v: [4234, 1148, 890, 675], label: "Venit pe automatizare, ultimele 90 de zile: bun venit, coș abandonat, produse similare, vizită fără cumpărare", kind: "bars", good: "up" }} />
                <div className="ga-csc-k"><div><b><CountUp value="12.506 lei" /></b><span>din automatizări</span></div><div><b><CountUp value="14,04%" /></b><span>comenzi din clicuri</span></div><div><b><CountUp value="52" /></b><span>comenzi din email</span></div></div>
              </article>
            </div>
            <div className="em-shots-h rv"><h3>Direct din raportarea theMarketer.</h3><p>Capturi nemodificate din conturile pe care le administrăm. Conversia e calculată din clicuri, ca în platformă.</p><span className="em-zero"><Icon name="check" size={15} />Toți clienții de mai jos au pornit de la 0 lei din email marketing</span></div>
            <div className="em-shots">
              {SHOTS.map((x, i) => (
                <figure key={x.src} className="em-shot rv" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                  <div className="em-shot-i"><img src={`/email/${x.src}.webp`} alt={`Captură theMarketer: ${x.t}, ${x.ord} comenzi, ${x.rev}`} width={828} height={x.h} loading="lazy" decoding="async" /></div>
                  <figcaption>{x.t}</figcaption>
                  <div className="em-shot-k"><div><b className="g">{x.cvr}</b><span>conversie</span></div><div><b className="v">{x.ord}</b><span>comenzi</span></div><div><b className="o">{x.rev}</b><span>venit</span></div></div>
                </figure>
              ))}
            </div>
            <Next text="Vrei să știi cât poate aduce emailul în magazinul tău? Îți spunem în 20 de minute." />
          </div>
        </section>

        <section className="ga-sec ga-light">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Metoda</div><h2>Cum administrăm email marketingul. <span className="dim">Patru pași, reluați în fiecare lună.</span></h2></div>
            <StickySteps steps={STEPS.map(([t, sub, items], i) => ({ t, s: sub, items: items.map(rich), icon: STEP_IC[i] }))} />
            <Next text="Vezi cum ar arăta planul pentru magazinul tău. Discuția e gratuită." />
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Ce facem</div><h2>Ce include email marketingul. <span className="dim">Tot ce ține de email, de la o echipă.</span></h2></div>
            <div className="ga-types em-does">
              {DOES.map(([t, w, p], i) => <article key={t} className="rv" style={{ transitionDelay: `${i * 70}ms` }}><span className="ga-ic"><Icon name={DOES_IC[i]} /></span><h3>{t}</h3><p className="ga-sub">{w}</p><p>{rich(p)}</p><div className="em-chips">{DOES_TAGS[i].map((c) => <span key={c}>{c}</span>)}</div></article>)}
            </div>
            <p className="ga-swipe" aria-hidden="true">Glisează pentru mai multe →</p>
          </div>
        </section>

        <section className="ga-sec bulb bulb-bl">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Dincolo de email</div><h2>Unelte de creștere, în planul Complet. <span className="dim">Tot din theMarketer, administrate de noi.</span></h2></div>
            <div className="ga-types em-does">
              {STACK.map(([t, p, ic, tags], i) => <article key={t} className="rv" style={{ transitionDelay: `${(i % 3) * 70}ms` }}><span className="ga-ic"><Icon name={ic} /></span><h3>{t}</h3><p>{rich(p)}</p><div className="em-chips">{tags.map((c) => <span key={c}>{c}</span>)}</div></article>)}
            </div>
            <p className="ga-swipe" aria-hidden="true">Glisează pentru mai multe →</p>
          </div>
        </section>

        <section className="ga-sec ga-dots">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Cum începem</div><h2>De la discuția gratuită la automatizări live. <span className="dim">În câteva săptămâni, nu în câteva luni.</span></h2></div>
            <ol className="ga-tl em-tl">
              {MONTH.map(([d, t, p], i) => <li key={d} className={`rv${i === MONTH.length - 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}><i aria-hidden="true" /><span>{d}</span><b>{t}</b><p>{rich(p)}</p></li>)}
            </ol>
          </div>
        </section>

        <section className="ga-sec ga-light ga-prices" id="preturi">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Prețuri</div><h2>Prețuri email marketing. <span className="dim">Abonament lunar, fără procent din vânzări.</span></h2></div>
            <div className="ga-plans em-plans">
              {EM_PLANS.map((p, i) => (
                <article key={p.id} className={`ga-plan${p.hot ? " hot" : ""} rv`} style={{ transitionDelay: `${i * 90}ms` }}>
                  {p.hot ? <span className="pill acc"><span className="d" />Recomandat</span> : <span className="ga-ic"><Icon name={i === 0 ? "mail" : "layers"} /></span>}
                  <h3>{p.name}</h3>
                  <p className="ga-sub">{p.sub}</p>
                  <div className="ga-price"><b>{lei(p.price)}</b><span>{p.per}</span></div>
                  <ul>{p.items.map((x) => <li key={x}><span>{x === "Tot ce include Start" ? <strong>{x}</strong> : rich(x)}</span></li>)}</ul>
                  <Book ghost={!p.hot}>{p.hot ? "Programează discuția gratuită" : `Discutăm planul ${p.name}`}</Book>
                </article>
              ))}
            </div>
            <ul className="ga-notes rv">
              <li><Icon name="cal" size={16} /><span>{hl(`Perioadă minimă de ${EM.minMonths} luni, ca automatizările și segmentele să strângă date. Apoi renunți lunar.`)}</span></li>
              <li><Icon name="key" size={16} /><span>Platforma de email o plătești direct. Contul, lista și istoricul rămân ale tale. Suntem <a className="inl" href={TM_INVITE} target="_blank" rel="sponsored noopener">partener certificat theMarketer</a>.</span></li>
              <li><Icon name="link" size={16} />Clienții cu website LUNAR au {Math.round(EM.lunarOff * 100)}% reducere la orice abonament: Start ajunge la {(EM_PLANS[0].price * (1 - EM.lunarOff)).toLocaleString("ro-RO", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} lei pe lună.</li>
              <li><Icon name="file" size={16} />Prețuri finale, fără TVA adăugat. Factură pe firmă pentru fiecare plată.</li>
            </ul>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-fit">
            <div className="rv"><h2>Pentru cine e. <span className="dim">Și pentru cine nu.</span></h2><p className="lede">Îți spunem direct dacă emailul nu are sens pentru afacerea ta.</p></div>
            <div className="ga-yn">
              <article className="y rv"><h3><span className="ga-ic ok"><Icon name="check" /></span>Merge bine dacă</h3><ul>{FIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="n rv" style={{ transitionDelay: "100ms" }}><h3><span className="ga-ic ban"><Icon name="x" /></span>Nu e momentul dacă</h3><ul>{NOFIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
          </div>
        </section>

        <section className="ga-sec bulb bulb-tr">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Obiecții</div><h2>Ce ne întreabă magazinele înainte să înceapă. <span className="dim">Răspunsuri directe.</span></h2></div>
            <Carousel label="Obiecții și răspunsuri">{OBJ.map(([q, a], i) => <article key={q} className="ga-oc"><span className="ga-oc-n">{String(i + 1).padStart(2, "0")}</span><q>{q}</q><p>{rich(a)}</p></article>)}</Carousel>
          </div>
        </section>

        <section className="ga-cal" id="programare">
          <div className="wrap">
            <div className="ga-cal-t rv">
              <div className="eyebrow">Programare</div>
              <h2>Programează o discuție despre email marketing.</h2>
              <p>Alegi ora care îți convine și primești invitația cu linkul de întâlnire pe email.</p>
              <ul><li>Lista ta, ce trimiți acum și ce vinde</li><li>Ce automatizări pornim primele</li><li>Ce venit din email e realist pentru magazinul tău</li></ul>
            </div>
            <div className="cal-box bk-inline"><BookingWidget service="email-marketing" /></div>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-faq">
            <div className="rv"><div className="eyebrow">Întrebări frecvente</div><h2>Întrebări frecvente despre email marketing.</h2></div>
            <Faq items={FAQ.map(([q, a]) => [q, rich(a)])} />
            <Next text="Nu ți-ai găsit răspunsul? Îl afli în 20 de minute." />
          </div>
        </section>

        <section className="ga-sec ga-seo bulb bulb-bc" aria-labelledby="em-seo-h">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Pe scurt</div><h2 id="em-seo-h">Servicii email marketing pentru magazine online din România.</h2></div>
            <div className="ga-seo-g">
              <article className="rv"><h3>Ce înseamnă email marketing administrat</h3><p>Email marketingul administrat înseamnă că o echipă se ocupă de tot canalul: automatizările care pleacă singure, campaniile lunare, segmentele, designul și raportul cu comenzile din email. Tu aprobi calendarul și ofertele.</p></article>
              <article className="rv"><h3>Cât costă email marketingul</h3><p>Costul are două părți: platforma de email, plătită direct de tine, și administrarea. La LUNAR administrarea costă între {lei(EM_PLANS[0].price)} și {lei(EM_PLANS[2].price)} pe lună, după numărul de campanii și de automatizări.</p></article>
              <article className="rv"><h3>Automatizări sau newsletter</h3><p>Newsletterul aduce vânzări în ziua trimiterii. Automatizările aduc vânzări în fiecare zi, pentru că pleacă exact când clientul face ceva: se abonează, lasă coșul sau cumpără. La un magazin de bijuterii, automatizările au adus 63% din venitul din email.</p></article>
              <article className="rv"><h3>Email și reclame, împreună</h3><p>Reclamele aduc vizitatori noi, emailul îi aduce înapoi. Dacă rulezi și campanii plătite, vezi și <Link href="/promovare-google-ads">administrarea Google Ads</Link>, cu preț fix pe lună.</p></article>
            </div>
          </div>
        </section>
      </main>

      <Sticky><Book /></Sticky>
      <SiteFooter />
    </div>
  );
}
