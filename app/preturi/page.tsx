import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { ADDONS, ANNUAL_OFF, PLANS, type PlanCode } from "@/lib/plans";
import { LAUNCH, allFeatures } from "@/lib/discount";
import { faqLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/env";

/** Pagina de prețuri. Fără link din header, footer sau homepage: găsită prin Google, sitemap și articole. */
const PATH = "/preturi";
const DESC = `Prețuri LUNAR: website pe abonament de la ${PLANS.essential.ron} lei pe lună, preț final, prima lună 4,99 lei. Ce include fiecare plan, costul pe 12 luni și ce se întâmplă după.`;

export const metadata: Metadata = {
  title: { absolute: `Prețuri website pe abonament, de la ${PLANS.essential.ron} lei pe lună · LUNAR` },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: "Prețuri LUNAR: website pe abonament", description: DESC, url: PATH, type: "website" },
};

const CODES: PlanCode[] = ["essential", "growth", "partner"];
const fmt = (n: number) => n.toLocaleString("ro-RO", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
const year = (c: PlanCode) => (c === "essential" ? LAUNCH.ron + PLANS[c].ron * 11 : PLANS[c].ron * 12);
const annual = (c: PlanCode) => Math.round(PLANS[c].ron * 12 * (1 - ANNUAL_OFF) * 100) / 100;
const pct = Math.round(ANNUAL_OFF * 100);

const FAQ: [string, string][] = [
  ["Se adaugă TVA la prețuri?", "Nu. LUNAR nu este plătitoare de TVA, așa că prețul afișat este prețul final de pe factură."],
  ["Există taxă de creare sau avans?", `Nu. Designul, textele și dezvoltarea sunt incluse în abonament. Pentru clienții noi, prima lună pe planul Esențial costă ${fmt(LAUNCH.ron)} lei.`],
  ["Ce se întâmplă după cele 12 plăți?", "Website-ul devine al tău și semnăm procesul-verbal de transfer. Poți rămâne la noi cu mentenanța și îmbunătățirile lunare sau îl poți muta. La cerere, îți predăm codul-sursă și fișierele în cel mult 15 zile lucrătoare."],
  ["Pot schimba planul mai târziu?", "Da. Scrie-ne din portal sau din pagina de contact și stabilim trecerea pe alt plan, de la următoarea plată."],
  ["Cât costă plata anuală?", `Plătești 12 luni o dată, cu ${pct}% reducere, iar website-ul devine al tău imediat după plată. Reducerea anuală nu se cumulează cu alte coduri.`],
  ["Ce costuri mai pot apărea?", "Doar cele pe care le alegi: opțiunile suplimentare din tabel sau servicii ale altor furnizori, cum ar fi licențele Google Workspace sau comisioanele procesatorului de plăți la un magazin online."],
  ["Pot renunța oricând?", `După perioada minimă (${PLANS.essential.minMonths} luni la Esențial, ${PLANS.growth.minMonths} la Creștere, o lună la Partener) anulezi oricând, cu efect la finalul lunii plătite.`],
];

const offersLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Website pe abonament LUNAR",
  description: DESC,
  url: `${SITE_URL}${PATH}`,
  provider: { "@id": `${SITE_URL}/#org` },
  areaServed: { "@type": "Country", name: "România" },
  offers: CODES.map((c) => ({
    "@type": "Offer", name: `Plan ${PLANS[c].name}`, price: PLANS[c].ron, priceCurrency: "RON",
    priceSpecification: { "@type": "UnitPriceSpecification", price: PLANS[c].ron, priceCurrency: "RON", unitText: "lună" },
  })),
};

const ADDON_DESC: [keyof typeof ADDONS, string][] = [
  ["local", "Profil Google Business optimizat lunar: postări, poze, răspunsuri la recenzii."],
  ["ai", "Optimizare pentru ChatGPT, Gemini și Perplexity, cu raport lunar. Inclusă în Creștere și Partener."],
  ["lang", "Website-ul într-o limbă în plus, cu SEO pe limba respectivă."],
  ["brand", "Logo, culori, fonturi și mini-ghid de brand. Se plătește 12 luni."],
];

export default function PricesPage() {
  return (
    <PageShell
      crumbs={[[PATH, "Prețuri"]]}
      eyebrow="Prețuri"
      title={<>Prețuri clare, lunare. <span className="dim">Fără avans, fără TVA adăugat, al tău după 12 plăți.</span></>}
      lede={`Alegi un abonament lunar care include designul, dezvoltarea, găzduirea, mentenanța și îmbunătățirile. Pentru clienții noi, prima lună pe Esențial costă ${fmt(LAUNCH.ron)} lei.`}
      meta={<><span className="pill acc"><span className="d" />Prima lună {fmt(LAUNCH.ron)} lei</span><span className="pill">Preț final</span><span className="pill">Al tău după 12 plăți</span></>}
      jsonLd={[offersLd, faqLd(FAQ)]}
    >
      <article className="article">
        <h2>Ce include fiecare plan</h2>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th scope="col">Plan</th><th scope="col">Preț pe lună</th><th scope="col">Perioadă minimă</th><th scope="col">Ce include</th></tr></thead>
            <tbody>
              {CODES.map((c) => (
                <tr key={c}>
                  <th scope="row">{PLANS[c].name}</th>
                  <td><b>{fmt(PLANS[c].ron)} lei</b>{c === "essential" ? <><br /><small>prima lună {fmt(LAUNCH.ron)} lei</small></> : null}</td>
                  <td>{PLANS[c].minMonths === 1 ? "o lună" : `${PLANS[c].minMonths} luni`}</td>
                  <td>{allFeatures(c).map((f, i) => (i && /^[A-ZĂÂÎȘȚ][a-zăâîșț]/.test(f) ? f[0].toLowerCase() + f.slice(1) : f)).join(", ")}.</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>În toate planurile: design personalizat, domeniu .ro înregistrat pe firma ta, găzduire în Uniunea Europeană, certificat SSL, backup zilnic, monitorizare la fiecare 10 minute și factură pe firmă pentru fiecare plată.</p>

        <h2>Cât plătești în primele 12 luni</h2>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th scope="col">Plan</th><th scope="col">Plată lunară, 12 luni</th><th scope="col">Plată anuală, −{pct}%</th></tr></thead>
            <tbody>
              {CODES.map((c) => (
                <tr key={c}>
                  <th scope="row">{PLANS[c].name}</th>
                  <td>{fmt(year(c))} lei{c === "essential" ? <><br /><small>cu prima lună la {fmt(LAUNCH.ron)} lei</small></> : null}</td>
                  <td>{fmt(annual(c))} lei<br /><small>o singură plată</small></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Pentru comparație, un site de prezentare făcut de o agenție clasică costă de obicei câteva mii de lei la început, plus găzduire și mentenanță separat. Detaliile sunt în ghidul <Link className="inl" href="/resurse/cat-costa-un-site-de-prezentare">cât costă un site de prezentare</Link>.</p>

        <h2>Opțiuni suplimentare</h2>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th scope="col">Opțiune</th><th scope="col">Preț pe lună</th><th scope="col">Ce face</th></tr></thead>
            <tbody>
              {ADDON_DESC.map(([k, d]) => (
                <tr key={k}><th scope="row">{ADDONS[k].name}</th><td>{fmt(ADDONS[k].ron)} lei</td><td>{d}</td></tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Ce se întâmplă după cele 12 plăți</h2>
        <ul>
          <li><strong>Website-ul devine al tău.</strong> Semnăm procesul-verbal de transfer, iar domeniul e deja pe firma ta din prima zi.</li>
          <li><strong>Rămâi la noi, dacă vrei.</strong> Abonamentul continuă cu găzduirea, mentenanța și îmbunătățirile lunare.</li>
          <li><strong>Sau îl muți.</strong> La cerere, îți predăm codul-sursă și fișierele în cel mult 15 zile lucrătoare.</li>
        </ul>

        <div className="callout"><b>Începe cu prima lună la {fmt(LAUNCH.ron)} lei</b><p>Alegi planul, comanzi online în 2 minute și lansăm în 10 zile lucrătoare de la brief. <Link className="inl" href="/#abonamente">Alege abonamentul</Link> sau <Link className="inl" href="/contact?subiect=anual">întreabă de plata anuală</Link>.</p></div>

        <h2>Întrebări despre prețuri</h2>
        {FAQ.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
        <p>Vezi și <Link className="inl" href="/garantii">garanțiile LUNAR</Link> și <Link className="inl" href="/website-4-99-lei">oferta de 4,99 lei</Link>.</p>
      </article>
    </PageShell>
  );
}
