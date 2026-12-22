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
import { CASES } from "@/lib/case-studies";
import GoogleReviews from "@/components/site/ga/GoogleReviews";
import { JsonLd } from "@/lib/seo";
import { faqLd } from "@/lib/tool-page";
import { SITE_URL } from "@/lib/env";
import { ORG_ID } from "@/lib/seo";

const PATH = "/promovare-google-ads";
/** Prețuri finale (LUNAR nu este plătitoare de TVA). Bugetul de reclame se plătește direct la Google. */
const ADS = { bundle: 1280, campaign: 499, setup: 399, minMonths: 3, lunarOff: 0.1, campaignsInBundle: 3 };
const lei = (n: number) => `${n.toLocaleString("ro-RO", { maximumFractionDigits: 2 })} lei`;
const DESC = `Administrare Google Ads pentru firme: campanii live în 5 zile, optimizare săptămânală și rapoarte clare. Preț fix de la ${lei(ADS.campaign)}/lună, fără procent din buget.`;

export const metadata: Metadata = {
  title: { absolute: `Promovare Google Ads pentru firme, de la ${ADS.campaign} lei/lună | LUNAR` },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Promovare Google Ads pentru firme · fiecare leu urmărit până la client", description: DESC, url: PATH, type: "website", locale: "ro_RO", siteName: "LUNAR" },
  twitter: { card: "summary_large_image", title: "Promovare Google Ads pentru firme · LUNAR", description: DESC },
};

const STEPS: [string, string, string[]][] = [
  ["Analizăm", "Înainte să cheltuim un leu", ["Piața, concurența și ce anunțuri rulează ea", "Cuvintele cheie, volumul de căutări și costul pe click", "Site-ul: viteză, mesaj, formulare, butoane de contact", "Ce măsori azi și ce lipsește"]],
  ["Implementăm", "Live în 5 zile lucrătoare", ["Măsurarea conversiilor: formulare, apeluri, WhatsApp, comenzi", "Structura campaniilor și a grupurilor de anunțuri", "Anunțuri, extensii și cuvinte cheie negative", "Zone, program și buget, setate pe afacerea ta"]],
  ["Rulăm campaniile", "Verificate zilnic în primele 14 zile", ["Căutările reale care declanșează anunțurile", "Blocăm imediat termenii care consumă bani fără clienți", "Ajustăm licitările, zonele și orele", "Testăm variante de anunțuri"]],
  ["Analizăm și ajustăm", "În fiecare săptămână", ["Ce aduce cereri primește buget", "Ce nu aduce se oprește sau se schimbă", "Raport săptămânal pe email și raport lunar complet", "Plan pentru luna următoare, pe cifre"]],
];

const NOPROMISE: [string, string][] = [
  ["„Te punem pe prima poziție garantat.”", "Poziția o decid licitația, relevanța și bugetul, nu o agenție. Noi urmărim costul pe client, nu locul anunțului."],
  ["„De trei ori mai mulți clienți în prima lună.”", "Primele săptămâni sunt de învățare. Îți spunem dinainte cât durează și ce vei vedea în fiecare etapă."],
  ["„Mii de vizitatori la buget mic.”", "Traficul ieftin e de obicei trafic irelevant. Raportăm cereri și apeluri, nu clicuri și afișări."],
  ["„Lasă pe noi, nu trebuie să știi nimic.”", "Vezi totul: contul e al tău, iar fiecare raport spune ce am schimbat și de ce."],
];

const MONTH: [string, string, string][] = [
  ["Zilele 1–2", "Analiza", "Piață, concurență, cuvinte cheie, cost estimat pe click și auditul site-ului. Primești planul campaniilor."],
  ["Zilele 3–5", "Implementarea", "Măsurarea conversiilor, campaniile, anunțurile și extensiile. Campaniile pornesc."],
  ["Zilele 6–14", "Învățarea", "Verificăm zilnic căutările, blocăm ce nu e relevant și ajustăm licitările."],
  ["Ziua 15", "Prima optimizare", "Prima rundă mare de ajustări, pe datele reale strânse."],
  ["Ziua 30", "Primul raport lunar", "Ce a mers, ce am oprit, cât a costat o cerere și planul pentru luna a doua."],
];

const TYPES: [string, string, string][] = [
  ["Search", "Anunțuri text în rezultatele Google", "Pentru oamenii care caută deja ce vinzi. Aici începe aproape orice cont."],
  ["Performance Max", "Search, YouTube, Display, Gmail și Maps într-o campanie", "Pentru magazine online și pentru conturi cu conversii măsurate corect."],
  ["Remarketing", "Anunțuri pentru cei care ți-au vizitat site-ul", "Readuce vizitatorii care nu au cerut ofertă la prima vizită."],
  ["Campanii locale", "Apeluri și vizite din zona ta", "Pentru clinici, saloane, service-uri și orice afacere cu clienți din apropiere."],
  ["YouTube", "Video înainte sau în timpul clipurilor", "Pentru notorietate și remarketing, după ce Search-ul merge."],
];

const REPORTS: [string, string, string[]][] = [
  ["Săptămânal", "Email, luni dimineața", ["Bugetul cheltuit", "Cereri, apeluri și mesaje", "Costul unei cereri", "Ce am schimbat și ce urmează"]],
  ["Lunar", "Raport complet și dashboard", ["Rezultate față de luna trecută", "Căutările care au adus clienți și cele blocate", "Bugetul pe campanii și testele de anunțuri", "Recomandări pentru luna următoare"]],
  ["Oricând", "Acces direct", ["Dashboard live cu cifrele la zi", "Acces complet la contul Google Ads", "Istoricul modificărilor din cont"]],
  ["Trimestrial", "Revizuirea strategiei", ["Ce extindem și ce oprim", "Cum se schimbă bugetul", "Campanii noi, dacă datele o susțin"]],
];

const BENEFITS: [string, string][] = [
  ["Vezi unde merge fiecare leu", "Costul unei cereri și al unui apel, pe campanie și pe cuvânt cheie."],
  ["Pornești repede", "Analiză în 2 zile, campanii live în 5 zile lucrătoare."],
  ["Plătești doar munca", "Preț fix pe lună. Nu luăm procent din bugetul de reclame."],
  ["Contul rămâne al tău", "Contul Google Ads și datele sunt pe firma ta, inclusiv după ce pleci."],
  ["Măsurare corectă", "Formulare, apeluri, WhatsApp și comenzi, configurate de la început."],
  ["Site și reclame, aceeași echipă", "Dacă problema e pe pagină, o reparăm noi, nu doar o semnalăm."],
];

const FIT: string[] = ["Ai un serviciu sau produs pe care oamenii îl caută în Google", "Poți răspunde repede la cereri și apeluri", "Ai un buget de reclame de cel puțin 1.500 lei pe lună", "Vrei cifre reale, nu doar trafic"];
const NOFIT: string[] = ["Vinzi ceva ce nimeni nu caută încă (atunci merge mai bine social media)", "Ai nevoie de clienți garantați din prima săptămână", "Nu ai cum să preiei cererile primite", "Site-ul nu are cum să primească o cerere sau un apel"];
const BEFORE: [string, string][] = [
  ["Un site rapid pe telefon", "Fiecare secundă în plus scade cererile din același buget."],
  ["Conversii măsurate", "Fără ele, Google optimizează pe clicuri. Configurarea o facem noi."],
  ["O ofertă clară", "De ce tu, cât costă, ce primește clientul, într-un singur ecran."],
  ["Un mod rapid de contact", "Telefon, WhatsApp sau formular scurt, vizibile pe telefon."],
];

const OBJ: [string, string][] = [
  ["Am încercat Google Ads și n-a mers.", "De cele mai multe ori nu reclamele n-au mers, ci măsurarea, cuvintele cheie prea largi sau pagina. Începem cu analiza contului vechi și îți spunem concret ce n-a funcționat."],
  ["Google doar îmi ia banii.", "Google încasează pentru clicuri, nu pentru clienți. De aceea blocăm căutările irelevante din prima zi și urmărim costul pe cerere, nu pe click."],
  ["Agenția ia comision din buget.", "Noi nu. Plătești bugetul direct la Google, cu cardul firmei, iar nouă un preț fix pe lună."],
  ["Nu știu ce face agenția în cont.", "Ai acces complet la cont, raport săptămânal cu modificările făcute și istoricul din Google Ads, unde se vede fiecare schimbare."],
  ["Mă leagă cu un contract lung.", `Perioada minimă e de ${ADS.minMonths} luni, cât îi trebuie unui cont să strângă date reale. După aceea renunți lunar.`],
  ["Am buget mic.", "Cu un buget mic pornim cu o singură campanie Search, pe căutările cu intenția cea mai clară. În discuție îți spunem ce poți aștepta de la bugetul tău."],
  ["Concurența are buget mai mare.", "Bugetul mare nu câștigă automat. Câștigă relevanța: anunțuri mai bune, pagină mai bună și căutări alese atent, unde concurența risipește bani."],
  ["Clicurile sunt false sau de la concurență.", "Google filtrează clicurile invalide și le rambursează. Noi urmărim zonele, orele și căutările suspecte și le excludem."],
  ["Pot să-l fac singur.", "Poți. Diferența o fac orele de verificare zilnică, măsurarea corectă și experiența cu conturi din domenii diferite. Fără ele, învățarea se plătește din bugetul de reclame."],
  ["Cât durează până văd rezultate?", "Primele cereri vin de obicei în primele săptămâni. Campaniile ajung la un cost stabil după 4–8 săptămâni de date, de aceea perioada minimă e de 3 luni."],
  ["Al cui e contul dacă plec?", "Al tău. Contul e creat pe firma ta sau rămâne cel existent, iar noi avem doar acces de administrare."],
  ["Facebook e mai ieftin.", "Pe Facebook întrerupi oamenii din scroll. În Google ajungi la cei care caută deja serviciul tău. Clicul e mai scump, dar intenția e mult mai mare."],
  ["SEO e gratuit, de ce să plătesc reclame?", "SEO durează luni până aduce trafic. Google Ads aduce cereri din prima săptămână. Cele mai bune conturi le folosesc pe amândouă."],
  ["Site-ul meu e bun, problema e la reclame.", "Poate. Verificăm amândouă în analiza de început. Dacă vrei să știi dinainte, fă auditul gratuit al site-ului."],
];

const FAQ: [string, string][] = [
  ["Cât costă promovarea prin Google Ads?", `Abonamentul costă ${lei(ADS.bundle)} pe lună și include până la ${ADS.campaignsInBundle} campanii și configurarea tehnică. Separat, o campanie costă ${lei(ADS.campaign)} pe lună, plus ${lei(ADS.setup)} o singură dată pentru configurare. Prețurile sunt finale, fără TVA adăugat.`],
  ["Bugetul de reclame e inclus?", "Nu. Bugetul îl plătești direct la Google, cu cardul firmei. Noi primim doar prețul lunar pentru administrare."],
  ["Ce buget recomandați?", "De la 1.500 lei pe lună pentru o campanie Search locală. Bugetul exact îl stabilim după analiză, în funcție de costul pe click din domeniul tău."],
  ["Ce înseamnă o campanie?", "Un tip de campanie Google Ads (de exemplu Search, Performance Max sau remarketing), cu grupurile de anunțuri, cuvintele cheie și setările ei."],
  ["Ce include configurarea tehnică?", "Google Analytics 4, Google Tag Manager, conversiile din Google Ads pentru formulare, apeluri, WhatsApp și comenzi, modul de consimțământ pentru cookie-uri și legătura cu Search Console."],
  ["De ce perioada minimă e de 3 luni?", "Campaniile au nevoie de date reale ca să poată fi optimizate. În prima lună se învață, în a doua și a treia se văd costurile stabile."],
  ["Am deja un cont Google Ads. Îl folosim?", "Da. Îl analizăm, păstrăm istoricul și refacem doar ce nu funcționează."],
  ["Garantați un număr de clienți?", "Nu, și nici nu te poate garanta altcineva cinstit. Garantăm procesul: analiză, implementare în 5 zile lucrătoare, verificări zilnice la început și raport săptămânal."],
  ["Am reducere dacă am site făcut de LUNAR?", `Da, ${Math.round(ADS.lunarOff * 100)}% la abonamentul de Google Ads sau la campaniile separate, cât timp abonamentul pentru website e activ.`],
  ["Lucrați și cu site-uri făcute de altcineva?", "Da. Dacă site-ul are probleme care scad cererile, ți le spunem în analiză și îți propunem cum le rezolvi."],
  ["Ce face concret o agenție de Google Ads?", "Analizează piața și cuvintele cheie, configurează măsurarea conversiilor, construiește campaniile și anunțurile, verifică zilnic căutările reale, blochează termenii care consumă bani fără clienți și mută bugetul pe ce aduce cereri. La LUNAR primești și rapoarte săptămânale și lunare cu ce s-a schimbat în cont și de ce."],
  ["Cât costă un click în Google Ads?", "Depinde de domeniu, zonă și concurență. În studiul nostru de caz pentru Congresul Internațional de Longevitate, costul mediu a fost de 0,20 lei pe click, iar în Search de 0,83 lei. În domenii competitive, cum sunt serviciile medicale sau juridice, un click poate costa mult mai mult. Îți spunem estimarea pentru domeniul tău în analiză."],
  ["Lucrați cu firme din toată țara?", "Da. Lucrăm online cu firme din toată România, iar campaniile pot fi setate pe un oraș, un județ, toată țara sau și în străinătate. Discuțiile au loc pe Google Meet."],
  ["Cum începem?", "Programezi o discuție de pe această pagină. Discutăm afacerea, bugetul și obiectivele, apoi primești propunerea de campanii."],
];

const offers = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${SITE_URL}${PATH}#service`,
  name: "Promovare și administrare Google Ads",
  alternateName: ["Agenție Google Ads", "Administrare campanii Google Ads", "Promovare website prin Google Ads"],
  serviceType: "Administrare campanii Google Ads",
  category: "Publicitate online",
  description: DESC,
  url: `${SITE_URL}${PATH}`,
  image: `${SITE_URL}${PATH}/opengraph-image`,
  provider: { "@id": ORG_ID },
  availableChannel: { "@type": "ServiceChannel", serviceUrl: `${SITE_URL}${PATH}#programare`, availableLanguage: "ro" },
  areaServed: { "@type": "Country", name: "România" },
  offers: [
    { "@type": "Offer", name: "Abonament Google Ads, până la 3 campanii", price: ADS.bundle, priceCurrency: "RON", priceSpecification: { "@type": "UnitPriceSpecification", price: ADS.bundle, priceCurrency: "RON", unitText: "lună" } },
    { "@type": "Offer", name: "Campanie Google Ads", price: ADS.campaign, priceCurrency: "RON", priceSpecification: { "@type": "UnitPriceSpecification", price: ADS.campaign, priceCurrency: "RON", unitText: "lună" } },
    { "@type": "Offer", name: "Configurare analitică și setări tehnice", price: ADS.setup, priceCurrency: "RON" },
  ],
};
const caseList = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Studii de caz Google Ads LUNAR",
  itemListElement: CASES.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.title, url: `${SITE_URL}${PATH}/studii-de-caz/${c.slug}` })),
};
const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "LUNAR", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Google Ads", item: `${SITE_URL}${PATH}` }] };

const Book = ({ ghost, children = "Programează discuția gratuită" }: { ghost?: boolean; children?: string }) => (
  <BookButton source="google-ads-lp" className={`btn ${ghost ? "btn-ghost" : "btn-accent"}`}><span className="ic"><Arrow /></span>{children}</BookButton>
);
const Next = ({ text }: { text: string }) => (
  <div className="ga-next rv"><p><Icon name="cal" size={18} />{text}</p><Book /></div>
);

/** Grafic mic (linie sau bare) pentru cardurile cu studii de caz. */
const Spark = ({ d }: { d: (typeof CASES)[number]["spark"] }) => {
  const max = Math.max(...d.v), min = d.kind === "line" ? Math.min(...d.v) * 0.85 : 0;
  const W = 300, H = 64;
  const pts = d.v.map((v, i) => [(i / (d.v.length - 1)) * W, H - 6 - ((v - min) / (max - min)) * (H - 14)]);
  return (
    <figure className="ga-spk" aria-label={d.label}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {d.kind === "line" ? (
          <>
            <path className="ga-spk-a" d={`M0 ${H} L${pts.map((p) => p.join(" ")).join(" L")} L${W} ${H} Z`} />
            <path className="ga-spk-l" d={`M${pts.map((p) => p.join(" ")).join(" L")}`} />
          </>
        ) : (
          d.v.map((v, i) => { const bw = W / d.v.length; const h = Math.max(3, (v / max) * (H - 8)); return <rect key={i} x={i * bw + bw * 0.18} y={H - h} width={bw * 0.64} height={h} rx="3" className={v === max ? "hi" : ""} />; })
        )}
      </svg>
      <figcaption>{d.label}</figcaption>
    </figure>
  );
};

const Cta = ({ ghost }: { ghost?: boolean }) => (
  <div className="ga-ctas">
    <Book />
    {ghost && <a href="#preturi" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi prețurile</a>}
  </div>
);

const STEP_IC: IconName[] = ["search", "rocket", "pulse", "chart"];
const TYPE_IC: IconName[] = ["search", "layers", "repeat", "pin", "play"];
const REP_IC: IconName[] = ["mail", "file", "eye", "cal"];
const BEN_IC: IconName[] = ["coin", "bolt", "target", "key", "gauge", "link"];
const BEF_IC: IconName[] = ["gauge", "chart", "target", "phone"];
const BLOCKED = ["instalator gratuit", "cursuri instalator", "angajări instalator", "instalator salariu", "cum repar singur robinetul", "instalator diy", "piese instalații second hand", "instalator job străinătate"];
const WINNING = ["instalator urgent voluntari", "instalator non stop ilfov", "desfundare canalizare preț", "montaj centrală termică", "instalator autorizat chiajna", "schimbare boiler preț", "reparație țeavă spartă", "instalator sector 6"];

export default function GoogleAdsPage() {
  const save3 = ADS.campaign * 3 - ADS.bundle;
  return (
    <div id="top" className="ga">
      <JsonLd data={[crumbs, offers, caseList, faqLd(FAQ)]} />
      <Reveal />
      <Magnetic />
      <SubHeader />

      <header className="ga-hero">
        <div className="ga-glow" aria-hidden="true" />
        <div className="wrap ga-hero-in">
          <div className="ga-hero-t">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">LUNAR</Link> <span aria-hidden="true">/</span> <span aria-current="page">Google Ads</span></nav>
            <h1><span className="eyebrow">Promovare și administrare Google Ads</span>Fiecare leu din Google Ads, urmărit până la client.</h1>
            <p className="lede">Analizăm piața, lansăm campaniile în 5 zile lucrătoare și le ajustăm în fiecare săptămână după cererile și apelurile reale, nu după clicuri.</p>
            <Cta ghost />
            <div className="ga-trust"><span><Icon name="key" size={16} />Contul e al tău</span><span><Icon name="coin" size={16} />Fără procent din buget</span><span><Icon name="file" size={16} />Raport în fiecare săptămână</span></div>
          </div>
          <div className="ga-vis" aria-label="Exemplu ilustrativ: anunț și rezultate">
            <div className="ga-serp">
              <div className="ga-serp-bar"><Icon name="search" size={16} /><span>instalator urgent voluntari</span></div>
              <div className="ga-ad">
                <p className="ga-ad-s"><b>Sponsorizat</b> · firma-ta.ro</p>
                <p className="ga-ad-t">Instalator autorizat în Voluntari · Intervenție în 60 de minute</p>
                <p className="ga-ad-d">Program non-stop, preț confirmat înainte de intervenție. Sună acum sau cere ofertă online.</p>
                <div className="ga-ad-l"><span>Sună acum</span><span>Cere ofertă</span><span>Prețuri</span></div>
              </div>
            </div>
            <div className="ga-dash">
              <div className="ga-dash-h"><b>Cost pe cerere</b><span className="ga-down">−41% în 8 săptămâni</span></div>
              <svg viewBox="0 0 300 90" className="ga-spark" aria-hidden="true">
                <defs><linearGradient id="gaf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF5B1F" stopOpacity=".35" /><stop offset="1" stopColor="#FF5B1F" stopOpacity="0" /></linearGradient></defs>
                <path className="ga-spark-a" d="M0 12 L43 22 L86 34 L129 44 L171 54 L214 60 L257 66 L300 70 L300 90 L0 90 Z" fill="url(#gaf)" />
                <path className="ga-spark-l" d="M0 12 L43 22 L86 34 L129 44 L171 54 L214 60 L257 66 L300 70" fill="none" stroke="#FF5B1F" strokeWidth="3" strokeLinecap="round" />
              </svg>
              <div className="ga-dash-k"><div><span>Cereri</span><b><CountUp value="19" /></b></div><div><span>Apeluri</span><b><CountUp value="11" /></b></div><div><span>Căutări blocate</span><b><CountUp value="27" /></b></div></div>
            </div>
            <div className="ga-chip c1"><Icon name="mail" size={16} />Cerere nouă din formular</div>
            <div className="ga-chip c2"><Icon name="phone" size={16} />Apel, 3 minute</div>
            <p className="ga-vis-note">Exemplu ilustrativ</p>
          </div>
        </div>
        <div className="wrap">
          <ol className="ga-flow" aria-label="Cum lucrăm">
            {STEPS.map(([t, s], i) => <li key={t} className="rv" style={{ transitionDelay: `${i * 90}ms` }}><span className="ga-ic"><Icon name={STEP_IC[i]} /></span><b>{t}</b><span>{s}</span></li>)}
          </ol>
        </div>
      </header>

      <main>
        <section className="ga-sec ga-red">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Ce nu îți promitem</div><h2>Ce nu îți promitem și de ce. <span className="dim">Promisiunile mari din piață costă bani reali.</span></h2></div>
            <div className="ga-np">
              {NOPROMISE.map(([p, a], i) => <article key={p} className="rv" style={{ transitionDelay: `${i * 80}ms` }}><span className="ga-ic ban"><Icon name="ban" /></span><q>{p.replace(/[„”]/g, "")}</q><p><Icon name="check" size={16} />{a}</p></article>)}
            </div>
            <Next text="Vrei să știi ce poți aștepta realist în domeniul tău? Îți spunem în 20 de minute." />
          </div>
        </section>

        <section className="ga-terms" aria-label="Exemple de căutări">
          <div className="wrap ga-terms-h rv"><h2>Asta face optimizarea săptămânală. <span className="dim">Banii pleacă de pe căutările care nu vând spre cele care vând.</span></h2><p className="ga-vis-note">Exemple de căutări pentru o firmă de instalații</p></div>
          <div className="ga-mq"><div className="ga-mq-t">{[...BLOCKED, ...BLOCKED].map((t, i) => <span key={i} className="no"><Icon name="ban" size={15} />{t}</span>)}</div></div>
          <div className="ga-mq rev"><div className="ga-mq-t">{[...WINNING, ...WINNING].map((t, i) => <span key={i} className="yes"><Icon name="check" size={15} />{t}</span>)}</div></div>
        </section>

        <section className="ga-sec ga-cases" id="studii-de-caz">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Studii de caz</div><h2>Studii de caz Google Ads. <span className="dim">Campanii reale, cifre din cont.</span></h2></div>
            <div className="ga-cs">{CASES.map((c, i) => (
              <Link key={c.slug} href={`/promovare-google-ads/studii-de-caz/${c.slug}`} className="ga-csc rv" style={{ transitionDelay: `${i * 100}ms` }}>
                <div className="ga-csc-top"><span className="pill">{c.type}</span><span className="ga-csc-p">{c.period}</span></div>
                <span className="ga-csc-c">{c.project}</span>
                <h3>{c.title}</h3>
                <Spark d={c.spark} />
                <div className="ga-csc-k">{c.card.map((k) => <div key={k.l}><b><CountUp value={k.v} /></b><span>{k.l}</span></div>)}</div>
                <span className="ga-csc-cta">Citește studiul de caz <span className="ic"><Arrow /></span></span>
              </Link>
            ))}</div>
          </div>
        </section>

        <GoogleReviews />

        <section className="ga-sec ga-light">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Metoda</div><h2>Cum administrăm Google Ads. <span className="dim">Patru pași, reluați în fiecare săptămână.</span></h2></div>
            <StickySteps steps={STEPS.map(([t, sub, items], i) => ({ t, s: sub, items, icon: STEP_IC[i] }))} />
            <Next text="Vezi cum ar arăta planul pentru afacerea ta. Discuția e gratuită." />
          </div>
        </section>

        <section className="ga-sec ga-dots">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Primele 30 de zile</div><h2>Știi din prima zi ce urmează. <span className="dim">Și când.</span></h2></div>
            <ol className="ga-tl">
              {MONTH.map(([d, t, p], i) => <li key={d} className={`rv${i === MONTH.length - 1 ? " on" : ""}`} style={{ transitionDelay: `${i * 90}ms` }}><i aria-hidden="true" /><span>{d}</span><b>{t}</b><p>{p}</p></li>)}
            </ol>
            <Next text="Poți începe chiar săptămâna aceasta." />
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Campanii</div><h2>Tipuri de campanii Google Ads. <span className="dim">La momentul potrivit, nu toate deodată.</span></h2></div>
            <div className="ga-types">
              {TYPES.map(([t, w, p], i) => <article key={t} className="rv" style={{ transitionDelay: `${i * 70}ms` }}><span className="ga-ic"><Icon name={TYPE_IC[i]} /></span><h3>{t}</h3><p className="ga-sub">{w}</p><p>{p}</p></article>)}
            </div>
            <p className="ga-swipe" aria-hidden="true">Glisează pentru mai multe →</p>
          </div>
        </section>

        <section className="ga-sec ga-glowsec" id="preturi">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Prețuri</div><h2>Prețuri Google Ads. <span className="dim">Fix pe lună, fără procent din buget.</span></h2></div>
            <div className="ga-plans">
              <article className="ga-plan rv">
                <span className="ga-ic"><Icon name="target" /></span>
                <h3>Campanie</h3>
                <p className="ga-sub">Pentru un singur obiectiv clar</p>
                <div className="ga-price"><b>{lei(ADS.campaign)}</b><span>pe lună, pe campanie</span></div>
                <ul>
                  <li>O campanie, de orice tip</li>
                  <li>Analiză, implementare și optimizare săptămânală</li>
                  <li>Raport săptămânal și lunar</li>
                  <li>Configurare analitică și setări tehnice: {lei(ADS.setup)}, o singură dată</li>
                </ul>
                <Book ghost>Discutăm campania</Book>
              </article>
              <article className="ga-plan hot rv" style={{ transitionDelay: "100ms" }}>
                <span className="pill acc"><span className="d" />Recomandat</span>
                <h3>Abonament Google Ads</h3>
                <p className="ga-sub">Pentru un cont complet</p>
                <div className="ga-price"><b>{lei(ADS.bundle)}</b><span>pe lună, până la {ADS.campaignsInBundle} campanii</span></div>
                <ul>
                  <li>Până la {ADS.campaignsInBundle} campanii: Search, Performance Max, remarketing și altele</li>
                  <li><span><strong>Configurarea tehnică inclusă</strong> (economisești {lei(ADS.setup)})</span></li>
                  <li>Verificare zilnică în primele 14 zile, apoi optimizare săptămânală</li>
                  <li>Raport săptămânal, lunar, dashboard live și revizuire trimestrială</li>
                  <li>Cu {lei(save3)} pe lună mai puțin decât 3 campanii separate</li>
                </ul>
                <Book />
              </article>
            </div>
            <ul className="ga-notes rv">
              <li><Icon name="cal" size={16} />Perioadă minimă de {ADS.minMonths} luni, ca să avem date reale pentru optimizare. Apoi renunți lunar.</li>
              <li><Icon name="coin" size={16} />Bugetul de reclame se plătește direct la Google, cu cardul firmei. Nu luăm procent din el.</li>
              <li><Icon name="link" size={16} />Clienții cu website LUNAR au {Math.round(ADS.lunarOff * 100)}% reducere: {lei(ADS.bundle * (1 - ADS.lunarOff))} pe lună la abonament.</li>
              <li><Icon name="file" size={16} />Prețuri finale, fără TVA adăugat. Factură pe firmă pentru fiecare plată.</li>
            </ul>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Raportări</div><h2>Rapoarte Google Ads. <span className="dim">Ce am făcut și de ce, nu doar cifre.</span></h2><p className="lede">Fiecare raport se încheie cu secțiunea „Ce am făcut și de ce”: modificările din cont, motivul lor și ce urmează.</p></div>
            <div className="ga-rep-g">
              <div className="ga-rep">
                {REPORTS.map(([t, w, items], i) => <article key={t} className="rv" style={{ transitionDelay: `${i * 70}ms` }}><span className="ga-ic"><Icon name={REP_IC[i]} /></span><h3>{t}</h3><p className="ga-sub">{w}</p><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></article>)}
              </div>
              <figure className="ga-rcard rv">
                <div className="ga-rcard-top"><span className="pill">Raport Google Ads</span><span className="ga-csc-p">16–24 septembrie 2026</span></div>
                <span className="ga-csc-c">Congresul Internațional de Longevitate</span>
                <h3>Rezultate principale</h3>
                <p className="ga-rcard-sub">Campanii de promovare pentru pagina congresului, 9 zile</p>
                <div className="ga-rcard-k">
                  {[["186.359", "afișări"], ["7.677", "clicuri"], ["4,12%", "CTR"], ["0,20 lei", "CPC mediu"], ["1.161", "conversii reale"], ["15,12%", "rată de conversie"], ["1,33 lei", "cost per conversie"], ["1.542 lei", "cost total"]].map(([v, l], i) => (
                    <div key={l} className={i === 4 ? "hi" : ""}><b><CountUp value={v} /></b><span>{l}</span></div>
                  ))}
                </div>
                <figcaption>Cifre dintr-un raport real trimis clientului. Fiecare raport se încheie cu „Ce am făcut și de ce”.</figcaption>
              </figure>
            </div>
            <Next text="Îți arătăm un raport complet în discuție." />
          </div>
        </section>

        <section className="ga-sec bulb bulb-tr">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Beneficii</div><h2>Ce primești, concret. <span className="dim">Din administrarea Google Ads.</span></h2></div>
            <div className="ga-ben">{BENEFITS.map(([t, p], i) => <article key={t} className="rv" style={{ transitionDelay: `${(i % 3) * 80}ms` }}><span className="ga-ic"><Icon name={BEN_IC[i]} /></span><h3>{t}</h3><p>{p}</p></article>)}</div>
            <p className="ga-swipe" aria-hidden="true">Glisează pentru mai multe →</p>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-fit">
            <div className="rv"><h2>Pentru cine e. <span className="dim">Și pentru cine nu.</span></h2><p className="lede">Îți spunem direct dacă Google Ads nu are sens pentru afacerea ta. E mai ieftin pentru amândoi.</p></div>
            <div className="ga-yn">
              <article className="y rv"><h3><span className="ga-ic ok"><Icon name="check" /></span>Merge bine dacă</h3><ul>{FIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="n rv" style={{ transitionDelay: "100ms" }}><h3><span className="ga-ic ban"><Icon name="x" /></span>Nu e momentul dacă</h3><ul>{NOFIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
            <Next text="Nu ești sigur dacă ți se potrivește? Îți spunem direct, fără obligații." />
          </div>
        </section>

        <section className="ga-sec bulb bulb-bl">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Înainte de reclame</div><h2>Reclamele aduc oameni. <span className="dim">Site-ul îi transformă în clienți.</span></h2></div>
            <div className="ga-before">
              <div className="ga-phone rv" aria-hidden="true"><div className="ga-phone-s"><img src="/portfolio/as-dental-mobile.webp" alt="" width={542} height={1149} loading="lazy" decoding="async" /></div></div>
              <div className="ga-ben ga-ben2">{BEFORE.map(([t, p], i) => <article key={t} className="rv" style={{ transitionDelay: `${i * 80}ms` }}><span className="ga-ic"><Icon name={BEF_IC[i]} /></span><h3>{t}</h3><p>{p}</p></article>)}</div>
            </div>
            <p className="ga-more rv">Nu știi cum stă site-ul tău? <Link className="inl" href="/audit">Fă auditul gratuit</Link> sau vezi cum arată un <Link className="inl" href="/">website LUNAR</Link>, construit pentru cereri.</p>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Obiecții</div><h2>Ce ne întreabă firmele înainte să înceapă. <span className="dim">Răspunsuri directe.</span></h2></div>
            <Carousel label="Obiecții și răspunsuri">{OBJ.map(([q, a], i) => <article key={q} className="ga-oc"><span className="ga-oc-n">{String(i + 1).padStart(2, "0")}</span><q>{q}</q><p>{a}</p></article>)}</Carousel>
            <Next text="Ai altă întrebare? Pune-o direct în discuție." />
          </div>
        </section>

        <section className="ga-sec ga-glowsec">
          <div className="wrap ga-combo">
            <div className="rv"><div className="eyebrow">Website + Google Ads</div><h2>Site și reclame, de la aceeași echipă. <span className="dim">Cu {Math.round(ADS.lunarOff * 100)}% reducere la Google Ads.</span></h2><p className="lede">Când site-ul și campaniile sunt făcute de aceeași echipă, nu mai există „problema e la ei”. Dacă pagina pierde cereri, o reparăm direct, din îmbunătățirile lunare incluse în abonamentul de website.</p><Link href="/" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi abonamentele de website</Link></div>
            <div className="ga-stack rv" aria-label="Site-uri construite de LUNAR">
              {[["jona-clinic", "Jona Clinic"], ["identical-lab", "iDentical Lab"], ["dinamo", "Dinamo București"]].map(([s, n]) => (
                <figure key={s}><div className="ga-brw"><i /><i /><i /></div><img src={`/portfolio/${s}-thumb.webp`} alt={`Site-ul ${n}, realizat de LUNAR`} width={800} height={500} loading="lazy" /></figure>
              ))}
            </div>
          </div>
        </section>

        <section className="ga-cal" id="programare">
          <div className="wrap">
            <div className="ga-cal-t rv">
              <div className="eyebrow">Programare</div>
              <h2>Programează o discuție despre Google Ads.</h2>
              <p>Alegi ora care îți convine și primești invitația cu linkul de întâlnire pe email.</p>
              <ul><li>Afacerea ta, bugetul și obiectivele</li><li>Ce campanii au sens și cât costă o cerere în domeniul tău</li><li>Ce urmează în primele 30 de zile</li></ul>
            </div>
            <div className="cal-box bk-inline"><BookingWidget service="google-ads" /></div>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-faq">
            <div className="rv"><div className="eyebrow">Întrebări frecvente</div><h2>Întrebări frecvente despre Google Ads.</h2></div>
            <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
            <Next text="Nu ți-ai găsit răspunsul? Îl afli în 20 de minute." />
          </div>
        </section>

        <section className="ga-sec ga-seo bulb bulb-bc" aria-labelledby="ga-seo-h">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Pe scurt</div><h2 id="ga-seo-h">Administrare Google Ads pentru firme din România.</h2></div>
            <div className="ga-seo-g">
              <article className="rv"><h3>Ce înseamnă administrarea Google Ads</h3><p>Administrarea Google Ads înseamnă munca continuă din contul de reclame: alegerea cuvintelor cheie, scrierea anunțurilor, măsurarea conversiilor, blocarea căutărilor irelevante și mutarea bugetului pe campaniile care aduc cereri. La LUNAR o facem săptămânal, cu un preț fix pe lună și fără procent din bugetul de reclame.</p></article>
              <article className="rv"><h3>Cât costă promovarea pe Google</h3><p>Costul are două părți: bugetul de reclame, plătit direct la Google, și administrarea. La noi administrarea costă {lei(ADS.campaign)} pe lună pentru o campanie sau {lei(ADS.bundle)} pe lună pentru până la {ADS.campaignsInBundle} campanii, cu configurarea tehnică inclusă. Pentru o estimare a bugetului folosește <Link href="/unelte/calculator-google-ads">calculatorul Google Ads</Link>.</p></article>
              <article className="rv"><h3>Agenție, freelancer sau singur</h3><p>Poți rula singur o campanie Search simplă, iar <Link href="/resurse/google-ads-pentru-firme-mici">ghidul nostru Google Ads pentru firme mici</Link> îți arată pașii. O agenție aduce verificare zilnică, măsurare corectă și experiență din mai multe domenii, ca în <Link href={`${PATH}/studii-de-caz/congres-longevitate`}>studiul de caz cu 1.161 de conversii în 9 zile</Link> sau în cel pentru <Link href={`${PATH}/studii-de-caz/as-dental-implanturi`}>o clinică dentară cu 286 de cereri într-un an</Link>.</p></article>
              <article className="rv"><h3>Ce urmărim: cereri, nu clicuri</h3><p>Raportăm costul pe cerere, apelurile, formularele și comenzile, nu doar afișări și clicuri. Dacă pagina pe care ajung oamenii pierde cereri, o vezi în <Link href="/audit">auditul gratuit al site-ului</Link>. Campaniile video și YouTube intră tot aici, ca în <Link href={`${PATH}/studii-de-caz/documentar-stiri-juridice`}>studiul de caz cu 705.578 de vizualizări</Link>.</p></article>
            </div>
          </div>
        </section>

      </main>

      <Sticky><Book /></Sticky>
      <SiteFooter />
    </div>
  );
}
