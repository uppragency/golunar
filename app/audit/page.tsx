import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import AuditTool from "@/components/site/AuditTool";
import AuditShowcase from "@/components/site/AuditShowcase";
import { SITE_URL } from "@/lib/env";

const TITLE = "Audit site și analiză SEO gratuită, în 60 de secunde";
const DESC = "Analiză SEO gratuită și audit site în 60 de secunde: viteză pe mobil, SEO tehnic și ce repari întâi. În 24 de ore primești analiza completă cu PDF.";

export const metadata: Metadata = {
  title: { absolute: "Audit site gratuit și analiză SEO gratuită · LUNAR" },
  description: DESC,
  alternates: { canonical: "/audit" },
  openGraph: { title: TITLE, description: DESC, url: "/audit", type: "website", locale: "ro_RO", siteName: "LUNAR" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

const FAQ: [string, string][] = [
  ["Auditul de site este cu adevărat gratuit?", "Da. Auditul este gratuit și nu te obligă la nimic. Nu îți faci cont și nu introduci date de card. Ai nevoie doar de adresa site-ului, numele tău și un email unde trimitem raportul."],
  ["Ce verifică auditul de site gratuit?", "Viteza de încărcare pe mobil măsurată cu Google Lighthouse, SEO tehnic (titlu, descriere, H1, canonical, indexare, date structurate, Open Graph), securitatea HTTPS, adaptarea pe telefon și accesibilitatea. Analiza completă din 24 de ore adaugă designul, primul ecran, drumul până la comandă și elementele de încredere."],
  ["Care e diferența dintre audit site și audit SEO?", "Auditul SEO se uită la ce vede Google: indexare, titluri, structură, viteză. Auditul de site include și ce vede clientul: design, lizibilitate, primul ecran și cât de ușor ajunge la comandă sau la cererea de ofertă. Auditul LUNAR le acoperă pe amândouă."],
  ["Cum fac o analiză SEO gratuită a site-ului meu?", "Introdu adresa site-ului în câmpul de sus, apoi numele și emailul. În aproximativ 60 de secunde vezi viteza pe mobil, problemele de SEO tehnic și ce merită reparat întâi. Analiza completă, cu PDF, vine pe email în 24 de ore."],
  ["Cât durează auditul?", "Primele rezultate apar pe pagină în aproximativ 60 de secunde, iar raportul tehnic vine imediat pe email. Analiza completă de design și conversie, cu capturi și PDF, o primești în 24 de ore."],
  ["Ce conține analiza completă din 24 de ore?", "O analiză făcută pe site-ul tău, nu doar scoruri: capturi adnotate de pe telefon și desktop, primul ecran, drumul până la produse sau servicii, lizibilitatea, încrederea și ce vede Google. Primești un PDF cu planul de acțiune, ordonat după impact."],
  ["Funcționează pentru WordPress, Shopify, Wix sau alte platforme?", "Da. Auditul analizează pagina publică, așa cum o vede Google, indiferent de platforma pe care e construit site-ul: WordPress, WooCommerce, Shopify, Wix, Gomag, MerchantPro sau cod propriu."],
  ["Pot face audit SEO gratuit la site-ul concurenței?", "Da. Auditul verifică doar informații publice, deci poți introduce orice adresă. E un mod rapid de a compara viteza și SEO-ul tehnic cu firmele care apar înaintea ta în Google."],
  ["De ce se testează varianta de mobil?", "Google indexează site-urile după versiunea de mobil, iar majoritatea vizitatorilor vin de pe telefon. Un site lent pe mobil pierde clienți și poziții."],
  ["Cât de exact este scorul?", "Scorul de viteză variază cu câteva puncte de la un test la altul, în funcție de server și rețea. Contează zona în care te afli (bun, de îmbunătățit, slab) și problemele listate, nu un punct în plus sau în minus."],
  ["Cât de des ar trebui să fac un audit de site?", "O dată la șase luni pentru un site de prezentare și după orice schimbare mare: redesign, mutare pe alt hosting sau schimbare de platformă."],
];

const GUIDES: [string, string, string][] = [
  ["/resurse/cum-faci-un-audit-seo", "Cum faci un audit SEO pas cu pas", "Ordinea verificărilor și checklist de 15 puncte."],
  ["/resurse/raport-audit-seo-cum-il-citesti", "Cum citești un raport de audit SEO", "Ce înseamnă scorurile și ce repari întâi."],
  ["/resurse/instrumente-gratuite-audit-site", "Instrumente gratuite pentru audit de site", "8 unelte și ce verifici cu fiecare."],
  ["/resurse/cat-costa-un-audit-seo", "Cât costă un audit SEO", "Gratuit sau plătit, prețuri orientative."],
  ["/resurse/analiza-site-concurenta", "Analiza site-ului concurenței", "Cum compari site-ul tău cu cei din Google."],
];

export default function AuditPage() {
  return (
    <PageShell
      crumbs={[["/audit", "Audit site gratuit"]]}
      eyebrow="Audit SEO și design · gratuit"
      title={<>Audit site gratuit. <span className="dim">Află în 60 de secunde cât de bun e site-ul tău.</span></>}
      meta={<a href="#despre-audit" className="au-more"><span>Află mai multe despre audit</span><i aria-hidden="true">↓</i></a>}
      lede="Introdu adresa site-ului și primești pe loc un audit SEO gratuit: viteza pe mobil, SEO tehnic și ce merită reparat întâi. În 24 de ore, pe email, vine analiza completă de design și conversie, cu capturi de pe site-ul tău și PDF."
      jsonLd={[
        {
          "@context": "https://schema.org",
          "@type": "WebApplication",
          "@id": `${SITE_URL}/audit#app`,
          name: "Audit site gratuit LUNAR",
          alternateName: ["Audit SEO gratuit", "Verificare site gratuită", "Analiză SEO gratuită"],
          description: DESC,
          url: `${SITE_URL}/audit`,
          image: `${SITE_URL}/audit/opengraph-image`,
          applicationCategory: "BusinessApplication",
          operatingSystem: "Web",
          browserRequirements: "Necesită un browser modern",
          inLanguage: "ro-RO",
          isAccessibleForFree: true,
          featureList: ["Scor de viteză Google Lighthouse pe mobil", "Core Web Vitals: LCP, TBT, CLS", "Verificare SEO tehnică: titlu, descriere, H1, canonical, indexare, date structurate", "Verificare HTTPS și adaptare pe mobil", "Raport pe email", "Analiză completă de design și conversie, cu capturi și PDF, în 24 de ore"],
          offers: { "@type": "Offer", price: "0", priceCurrency: "RON", availability: "https://schema.org/InStock" },
          provider: { "@id": `${SITE_URL}/#org` },
        },
        { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
      ]}
      ctaTitle={<>Vrei problemele rezolvate, nu doar găsite? <span>Le reparăm în abonament.</span></>}
    >
      <AuditTool />
      <AuditShowcase />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Ce este un audit de site</h2>
        <p>Un audit de site este o verificare a felului în care site-ul tău se încarcă, este înțeles de Google și convinge vizitatorii să te contacteze. Auditul SEO arată ce vede Google: indexarea, titlurile, structura, viteza. Auditul de site adaugă ce vede clientul: designul, primul ecran, încrederea și drumul până la comandă. Auditul LUNAR le face pe amândouă, gratuit.</p>

        <h2>Ce primești din auditul de site gratuit</h2>
        <ul>
          <li><strong>Scor de viteză pe mobil</strong>, măsurat cu Google Lighthouse, plus timpii care contează pentru Google: LCP, TBT și CLS.</li>
          <li><strong>Verificare SEO tehnică</strong>: titlu, meta description, H1, canonical, indexare, Open Graph, date structurate și text alternativ la imagini.</li>
          <li><strong>Lista de priorități</strong>: primele lucruri de reparat, ordonate după impact.</li>
          <li><strong>Raportul pe email</strong>, imediat, ca să-l poți trimite echipei sau furnizorului actual.</li>
          <li><strong>Analiza completă în 24 de ore</strong>: capturi adnotate de pe site-ul tău, design, conversie și SEO, plus un PDF cu planul de acțiune.</li>
        </ul>

        <h2>Analiză SEO gratuită: ce verificăm și ce nu</h2>
        <p>Analiza SEO gratuită acoperă partea tehnică și conținutul paginii pe care o introduci. Este suficientă ca să afli dacă Google poate citi și indexa site-ul și ce îl ține pe loc.</p>
        <ul>
          <li><strong>Verificăm:</strong> indexarea, titlul și descrierea, H1, canonical, datele structurate, textul alternativ, viteza pe mobil și HTTPS.</li>
          <li><strong>Verificăm în analiza din 24 de ore:</strong> claritatea primului ecran, structura paginii și drumul până la cerere.</li>
          <li><strong>Nu verificăm:</strong> pozițiile pe cuvinte cheie, linkurile către site și traficul. Pentru ele ai nevoie de Search Console, explicat în ghidul despre <Link className="inl" href="/resurse/instrumente-gratuite-audit-site">instrumente gratuite de audit</Link>.</li>
        </ul>
        <p>Site-ul nu apare deloc în Google? Începe cu <Link className="inl" href="/unelte/verificare-indexare-google">verificarea indexării</Link>.</p>

        <h2>Audit site gratuit sau audit SEO plătit</h2>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th>Ce compari</th><th>Audit gratuit LUNAR</th><th>Audit SEO plătit</th></tr></thead>
            <tbody>
              <tr><td>Cost</td><td>0 lei</td><td>De la aproximativ 100 € la peste 1.000 €</td></tr>
              <tr><td>Timp până la rezultat</td><td>60 de secunde, analiza completă în 24 de ore</td><td>Câteva zile sau săptămâni</td></tr>
              <tr><td>Viteză și SEO tehnic</td><td>Da</td><td>Da</td></tr>
              <tr><td>Design și conversie</td><td>Da, cu capturi adnotate</td><td>Rar inclus</td></tr>
              <tr><td>Cuvinte cheie și concurență</td><td>Nu</td><td>De obicei, da</td></tr>
              <tr><td>Potrivit pentru</td><td>Site-uri de prezentare, firme mici, prima evaluare</td><td>Magazine mari, migrări, scăderi bruște de trafic</td></tr>
            </tbody>
          </table>
        </div>
        <p>Detalii despre prețuri și când merită un audit plătit găsești în ghidul <Link className="inl" href="/resurse/cat-costa-un-audit-seo">cât costă un audit SEO</Link>.</p>

        <h2>Cum interpretezi rezultatele auditului</h2>
        <p>Scorurile Google Lighthouse merg de la 0 la 100: <strong>90 până la 100 este bun</strong>, <strong>50 până la 89 este de îmbunătățit</strong>, <strong>sub 50 este slab</strong>. La viteză, ținta pe mobil este un LCP sub 2,5 secunde și un CLS sub 0,1. Începe cu problemele marcate urgent, pe paginile care aduc clienți. Ghidul <Link className="inl" href="/resurse/raport-audit-seo-cum-il-citesti">cum citești un raport de audit SEO</Link> explică fiecare indicator.</p>

        <h2>Pentru cine este auditul gratuit</h2>
        <ul>
          <li><strong>Firme cu site de prezentare</strong> care vor să știe de ce nu primesc cereri de ofertă din site.</li>
          <li><strong>Magazine online</strong> pe WordPress, WooCommerce, Shopify, Gomag sau MerchantPro care vor să verifice viteza pe mobil.</li>
          <li><strong>Firme care plătesc un furnizor web</strong> și vor o verificare independentă a site-ului.</li>
          <li><strong>Antreprenori care compară</strong> site-ul propriu cu al concurenței. Vezi <Link className="inl" href="/resurse/analiza-site-concurenta">cum analizezi site-ul concurenței</Link>.</li>
        </ul>

        <h2>Ghiduri despre auditul SEO</h2>
        <ul>
          {GUIDES.map(([href, t, d]) => (<li key={href}><Link className="inl" href={href}>{t}</Link>: {d}</li>))}
        </ul>

        <h2>Întrebări frecvente despre auditul de site</h2>
        {FAQ.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
      </article>
    </PageShell>
  );
}
