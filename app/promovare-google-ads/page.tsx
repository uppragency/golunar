import type { Metadata } from "next";
import Link from "next/link";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import CalEmbed from "@/components/site/CalEmbed";
import AdsCalculator from "@/components/site/tools/AdsCalculator";
import { Arrow } from "@/components/site/visuals";
import { JsonLd } from "@/lib/seo";
import { faqLd } from "@/lib/tool-page";
import { SITE_URL } from "@/lib/env";

const PATH = "/promovare-google-ads";
/** Prețuri finale (LUNAR nu este plătitoare de TVA). Bugetul de reclame se plătește direct la Google. */
const ADS = { bundle: 1280, campaign: 499, setup: 499, minMonths: 3, lunarOff: 0.1, campaignsInBundle: 3 };
const lei = (n: number) => `${n.toLocaleString("ro-RO", { maximumFractionDigits: 2 })} lei`;
const DESC = `Promovare website prin Google Ads: analizăm piața, lansăm campaniile în 5 zile lucrătoare și le ajustăm săptămânal după cereri și apeluri reale. Abonament ${lei(ADS.bundle)} pe lună, până la 3 campanii.`;

export const metadata: Metadata = {
  title: { absolute: "Promovare Google Ads pentru firme · urmărit până la client · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Promovare website prin Google Ads · LUNAR", description: DESC, url: PATH, type: "website" },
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
  ["Am buget mic.", "Cu un buget mic pornim cu o singură campanie Search, pe căutările cu intenția cea mai clară. Calculatorul de mai sus îți arată ce poți aștepta."],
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
  ["Cum începem?", "Programezi o discuție de pe această pagină. Discutăm afacerea, bugetul și obiectivele, apoi primești propunerea de campanii."],
];

const offers = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Promovare website prin Google Ads",
  serviceType: "Administrare campanii Google Ads",
  description: DESC,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": `${SITE_URL}/#org` },
  areaServed: { "@type": "Country", name: "România" },
  offers: [
    { "@type": "Offer", name: "Abonament Google Ads, până la 3 campanii", price: ADS.bundle, priceCurrency: "RON", priceSpecification: { "@type": "UnitPriceSpecification", price: ADS.bundle, priceCurrency: "RON", unitText: "lună" } },
    { "@type": "Offer", name: "Campanie Google Ads", price: ADS.campaign, priceCurrency: "RON", priceSpecification: { "@type": "UnitPriceSpecification", price: ADS.campaign, priceCurrency: "RON", unitText: "lună" } },
    { "@type": "Offer", name: "Configurare analitică și setări tehnice", price: ADS.setup, priceCurrency: "RON" },
  ],
};
const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "LUNAR", item: SITE_URL }, { "@type": "ListItem", position: 2, name: "Google Ads", item: `${SITE_URL}${PATH}` }] };

const Cta = ({ ghost }: { ghost?: boolean }) => (
  <div className="ga-ctas">
    <a href="#programare" className="btn btn-accent"><span className="ic"><Arrow /></span>Programează o discuție</a>
    {ghost && <a href="#preturi" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi prețurile</a>}
  </div>
);

export default function GoogleAdsPage() {
  const save3 = ADS.campaign * 3 - ADS.bundle;
  return (
    <div id="top" className="ga">
      <JsonLd data={[crumbs, offers, faqLd(FAQ)]} />
      <SubHeader />

      <header className="ga-hero dots">
        <div className="wrap">
          <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">LUNAR</Link> <span aria-hidden="true">/</span> <span aria-current="page">Google Ads</span></nav>
          <div className="eyebrow">Promovare website prin Google Ads</div>
          <h1>Fiecare leu din Google Ads, urmărit până la client.</h1>
          <p className="lede">Analizăm piața, lansăm campaniile în 5 zile lucrătoare și le ajustăm în fiecare săptămână după cererile și apelurile reale, nu după clicuri.</p>
          <Cta ghost />
          <ol className="ga-flow" aria-label="Cum lucrăm">
            {STEPS.map(([t, s]) => <li key={t}><b>{t}</b><span>{s}</span></li>)}
          </ol>
        </div>
      </header>

      <main>
        <section className="ga-sec wrap">
          <div className="ga-h"><div className="eyebrow">Ce nu îți promitem</div><h2>Ce nu îți promitem și de ce. <span className="dim">Promisiunile mari din piață costă bani reali.</span></h2></div>
          <div className="ga-np">
            {NOPROMISE.map(([p, a]) => <article key={p}><q>{p.replace(/[„”]/g, "")}</q><p>{a}</p></article>)}
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h"><div className="eyebrow">Metoda</div><h2>Analiză, implementare, campanii, analiză. <span className="dim">Și din nou, în fiecare săptămână.</span></h2></div>
            <div className="ga-steps">
              {STEPS.map(([t, s, items], i) => (
                <article key={t}><span className="ga-n">{i + 1}</span><h3>{t}</h3><p className="ga-sub">{s}</p><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></article>
              ))}
            </div>
          </div>
        </section>

        <section className="ga-sec wrap">
          <div className="ga-h"><div className="eyebrow">Primele 30 de zile</div><h2>Știi din prima zi ce urmează. <span className="dim">Și când.</span></h2></div>
          <ol className="ga-tl">
            {MONTH.map(([d, t, p], i) => <li key={d} className={i === MONTH.length - 1 ? "on" : undefined}><span>{d}</span><b>{t}</b><p>{p}</p></li>)}
          </ol>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h"><div className="eyebrow">Campanii</div><h2>Tipul de campanie potrivit, la momentul potrivit. <span className="dim">Nu toate deodată.</span></h2></div>
            <div className="ga-types">
              {TYPES.map(([t, w, p]) => <article key={t}><h3>{t}</h3><p className="ga-sub">{w}</p><p>{p}</p></article>)}
            </div>
          </div>
        </section>

        <section className="ga-sec wrap" id="preturi">
          <div className="ga-h"><div className="eyebrow">Prețuri</div><h2>Preț fix pe lună. <span className="dim">Fără procent din bugetul de reclame.</span></h2></div>
          <div className="ga-plans">
            <article className="ga-plan">
              <h3>Campanie</h3>
              <p className="ga-sub">Pentru un singur obiectiv clar</p>
              <div className="ga-price"><b>{lei(ADS.campaign)}</b><span>pe lună, pe campanie</span></div>
              <ul>
                <li>O campanie, de orice tip</li>
                <li>Analiză, implementare și optimizare săptămânală</li>
                <li>Raport săptămânal și lunar</li>
                <li>Configurare analitică și setări tehnice: {lei(ADS.setup)}, o singură dată</li>
              </ul>
              <a href="#programare" className="btn btn-ghost"><span className="ic"><Arrow /></span>Discutăm campania</a>
            </article>
            <article className="ga-plan hot">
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
              <a href="#programare" className="btn btn-accent"><span className="ic"><Arrow /></span>Programează o discuție</a>
            </article>
          </div>
          <ul className="ga-notes">
            <li>Perioadă minimă de {ADS.minMonths} luni, ca să avem date reale pentru optimizare. Apoi renunți lunar.</li>
            <li>Bugetul de reclame se plătește direct la Google, cu cardul firmei. Nu luăm procent din el.</li>
            <li>Clienții cu website LUNAR au {Math.round(ADS.lunarOff * 100)}% reducere: {lei(ADS.bundle * (1 - ADS.lunarOff))} pe lună la abonament.</li>
            <li>Prețuri finale, fără TVA adăugat. Factură pe firmă pentru fiecare plată.</li>
          </ul>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h"><div className="eyebrow">Raportări</div><h2>Rapoarte care spun ce am făcut. <span className="dim">Nu doar cifre.</span></h2><p className="lede">Fiecare raport se încheie cu secțiunea „Ce am făcut și de ce”: modificările din cont, motivul lor și ce urmează.</p></div>
            <div className="ga-rep">
              {REPORTS.map(([t, w, items]) => <article key={t}><h3>{t}</h3><p className="ga-sub">{w}</p><ul>{items.map((x) => <li key={x}>{x}</li>)}</ul></article>)}
            </div>
            <figure className="ga-mock" aria-label="Exemplu de raport săptămânal">
              <figcaption><b>Raport săptămânal</b><span>Exemplu cu cifre ilustrative</span></figcaption>
              <div className="ga-kpis">
                {[["Buget cheltuit", "742 lei"], ["Cereri și apeluri", "19"], ["Cost pe cerere", "39 lei"], ["Căutări blocate", "27"]].map(([k, v]) => <div key={k}><span>{k}</span><b>{v}</b></div>)}
              </div>
              <div className="ga-did"><b>Ce am făcut și de ce</b><ul><li>Am blocat 27 de căutări fără intenție de cumpărare („gratuit”, „cursuri”, „angajări”).</li><li>Am mutat 20% din buget pe grupul cu cel mai mic cost pe cerere.</li><li>Am pornit un test cu două titluri noi pentru anunțul principal.</li></ul></div>
            </figure>
          </div>
        </section>

        <section className="ga-sec wrap">
          <div className="ga-h"><div className="eyebrow">Beneficii</div><h2>Ce primești, concret.</h2></div>
          <div className="ga-ben">{BENEFITS.map(([t, p]) => <article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-fit">
            <div><h2>Pentru cine e. <span className="dim">Și pentru cine nu.</span></h2><p className="lede">Îți spunem direct dacă Google Ads nu are sens pentru afacerea ta. E mai ieftin pentru amândoi.</p></div>
            <div className="ga-yn">
              <article className="y"><h3>Merge bine dacă</h3><ul>{FIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
              <article className="n"><h3>Nu e momentul dacă</h3><ul>{NOFIT.map((x) => <li key={x}>{x}</li>)}</ul></article>
            </div>
          </div>
        </section>

        <section className="ga-sec wrap">
          <div className="ga-h"><div className="eyebrow">Înainte de reclame</div><h2>Reclamele aduc oameni. <span className="dim">Site-ul îi transformă în clienți.</span></h2></div>
          <div className="ga-ben ga-ben4">{BEFORE.map(([t, p]) => <article key={t}><h3>{t}</h3><p>{p}</p></article>)}</div>
          <p className="ga-more">Nu știi cum stă site-ul tău? <Link className="inl" href="/audit">Fă auditul gratuit</Link> sau vezi cum arată un <Link className="inl" href="/">website LUNAR</Link>, construit pentru cereri.</p>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h"><div className="eyebrow">Calculator</div><h2>Ce poate aduce bugetul tău. <span className="dim">Estimare în lei, înainte de discuție.</span></h2></div>
            <AdsCalculator />
          </div>
        </section>

        <section className="ga-sec wrap">
          <div className="ga-h"><div className="eyebrow">Obiecții</div><h2>Ce ne întreabă firmele înainte să înceapă. <span className="dim">Răspunsuri directe.</span></h2></div>
          <div className="ga-obj">{OBJ.map(([q, a]) => <article key={q}><q>{q}</q><p>{a}</p></article>)}</div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap ga-combo">
            <div><div className="eyebrow">Website + Google Ads</div><h2>Site și reclame, de la aceeași echipă. <span className="dim">Cu {Math.round(ADS.lunarOff * 100)}% reducere la Google Ads.</span></h2></div>
            <div><p className="lede">Când site-ul și campaniile sunt făcute de aceeași echipă, nu mai există „problema e la ei”. Dacă pagina pierde cereri, o reparăm direct, din îmbunătățirile lunare incluse în abonamentul de website.</p><Link href="/" className="btn btn-ghost"><span className="ic"><Arrow /></span>Vezi abonamentele de website</Link></div>
          </div>
        </section>

        <section className="ga-sec wrap ga-faq">
          <div><div className="eyebrow">Întrebări frecvente</div><h2>Întrebări despre Google Ads.</h2></div>
          <div>{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <section className="ga-cal" id="programare">
          <div className="wrap">
            <div className="ga-cal-t">
              <div className="eyebrow">Programare</div>
              <h2>Programează o discuție despre Google Ads.</h2>
              <p>Alegi ora care îți convine și primești invitația cu linkul de întâlnire pe email.</p>
              <ul><li>Afacerea ta, bugetul și obiectivele</li><li>Ce campanii au sens și cât costă o cerere în domeniul tău</li><li>Ce urmează în primele 30 de zile</li></ul>
            </div>
            <CalEmbed calLink="golunar/romovare-google-ads" ns="romovare-google-ads" source="google-ads-lp" />
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
