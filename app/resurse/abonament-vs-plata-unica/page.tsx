import type { Metadata } from "next";
import ResourceShell from "@/components/site/ResourceShell";
import CostCalculator from "@/components/site/CostCalculator";
import Link from "next/link";
import { resourceBySlug } from "@/lib/resources";
import { LAUNCH } from "@/lib/discount";
import { PLANS } from "@/lib/plans";

const RATE = 5.09; // același curs orientativ ca în CostCalculator
const lei = (n: number) => `${Math.round(n).toLocaleString("ro-RO")} lei`;
const Y = [1, 2, 3];
const once = (dev: number, perYear: number) => Y.map((y) => (dev + perYear * y) * RATE);
const essential = Y.map((y) => LAUNCH.ron + PLANS.essential.ron * (12 * y - 1));
const growth = Y.map((y) => PLANS.growth.ron * 12 * y);
const SCENARIOS: { h: string; p: string; rows: [string, number[]][]; end: string }[] = [
  { h: "Exemplul 1: site simplu, fără modificări", p: "Un site făcut cu 800 € o singură dată, cu 180 € pe an pentru hosting și domeniu. Nu schimbi nimic după lansare și nu plătești mentenanță.", rows: [["Plată unică", once(800, 180)], ["Abonament Esențial", essential]], end: "În primul an, abonamentul costă mai puțin. Din al doilea an, plata unică iese mai ieftin. Dacă site-ul rămâne neschimbat ani la rând, alege plata unică sau oprește abonamentul după 12 plăți, când site-ul e al tău." },
  { h: "Exemplul 2: site personalizat, cu modificări lunare", p: "Un site de 2.500 €, cu 180 € pe an pentru hosting, 360 € pe an pentru mentenanță și două ore de modificări pe lună, la 35 € pe oră.", rows: [["Plată unică", once(2500, 180 + 360 + 2 * 35 * 12)], ["Abonament Creștere", growth]], end: "Aici abonamentul costă mai puțin în toți cei trei ani, iar diferența cea mai mare este în primul, când plata unică cere toată suma de dezvoltare." },
];

const r = resourceBySlug("abonament-vs-plata-unica")!;
export const metadata: Metadata = {
  title: r.metaTitle,
  description: r.metaDesc,
  alternates: { canonical: `/resurse/${r.slug}` },
  openGraph: { title: r.title, description: r.metaDesc, type: "article", url: `/resurse/${r.slug}`, publishedTime: r.updated, modifiedTime: r.updated },
};

const FAQ: [string, string][] = [
  ["Abonamentul este mai scump decât plata unică?", "Depinde de cât modifici site-ul după lansare. Dacă nu schimbi nimic timp de trei ani, plata unică iese de obicei mai ieftin. Dacă faci modificări lunare, plătești mentenanță și hosting separat, abonamentul ajunge la un cost total apropiat sau mai mic, fără investiție inițială."],
  ["Ce se întâmplă cu site-ul după 12 plăți?", "La LUNAR, după 12 plăți website-ul devine al tău. Poți continua abonamentul pentru hosting, mentenanță și îmbunătățiri sau poți cere codul-sursă și să-l muți."],
  ["Pot opri abonamentul înainte de 12 plăți?", "Da, după perioada minimă a planului: 3 luni la Esențial, 2 la Creștere și 1 la Partener. Dacă te oprești înainte de 12 plăți, site-ul nu trece în proprietatea ta, decât dacă răscumperi ratele rămase."],
  ["Un site în rate este același lucru cu un site pe abonament?", "La LUNAR, da. Plătești lunar, fără avans, iar după 12 plăți site-ul este al tău. La alți furnizori, abonamentul poate însemna doar închiriere, fără transferul proprietății. Întreabă înainte să semnezi."],
  ["Pot plăti integral de la început?", "Da. Poți răscumpăra oricând ratele rămase, la valoarea lunară curentă, iar transferul proprietății se face în 15 zile lucrătoare."],
];

export default function Page() {
  return (
    <ResourceShell r={r} faq={FAQ}>
      <article className="article">
        <p>Când compari oferte de website, prețul de pe ofertă e doar prima linie. Costul real include hosting, domeniu, actualizări de securitate, backup și fiecare modificare pe care o ceri după lansare. Pe 3 ani, aceste costuri pot depăși prețul inițial al site-ului.</p>
        <p>Calculatorul de mai jos pornește de la valori orientative pentru un site de prezentare în România. Mută cursoarele pe cifrele din oferta ta.</p>
      </article>

      <CostCalculator />

      <article className="article">
        <h2>Două exemple calculate</h2>
        <p>Sume orientative, la un curs de 5,09 lei pentru un euro, fără TVA la varianta cu plată unică.</p>
        {SCENARIOS.map((s) => (
          <div key={s.h}>
            <h3>{s.h}</h3>
            <p>{s.p}</p>
            <div className="tbl-wrap"><table>
              <thead><tr><th>Varianta</th><th>După 1 an</th><th>După 2 ani</th><th>După 3 ani</th></tr></thead>
              <tbody>{s.rows.map(([n, v]) => <tr key={n}><td>{n}</td>{v.map((x, i) => <td key={i}>{lei(x)}</td>)}</tr>)}</tbody>
            </table></div>
            <p>{s.end}</p>
          </div>
        ))}
      </article>

      <article className="article">
        <h2>Ce intră în costul unui site cu plată unică</h2>
        <ul>
          <li><strong>Dezvoltarea</strong>: designul și programarea, plătite la început sau în 2–3 tranșe.</li>
          <li><strong>Hosting, domeniu și certificat SSL</strong>: se plătesc anual, de multe ori la alt furnizor.</li>
          <li><strong>Mentenanța</strong>: actualizări de securitate, backup, verificarea formularelor. Fără ea, un site WordPress devine vulnerabil în câteva luni.</li>
          <li><strong>Modificările</strong>: o pagină nouă, prețuri actualizate, o secțiune pentru o campanie. Se facturează la oră sau pe proiect.</li>
          <li><strong>Refacerea</strong>: după 3–4 ani, majoritatea site-urilor cu plată unică arată învechit și se refac de la zero.</li>
        </ul>

        <h2>Când are sens plata unică</h2>
        <ul>
          <li>Ai bugetul disponibil acum și nu te încurcă să-l blochezi într-un singur proiect.</li>
          <li>Site-ul este o carte de vizită care nu se schimbă: aceleași servicii, aceleași prețuri, ani la rând.</li>
          <li>Ai pe cineva în echipă care face actualizările și mentenanța.</li>
        </ul>

        <h2>Când are sens abonamentul</h2>
        <ul>
          <li>Vrei site-ul live acum, fără o investiție de câteva mii de euro.</li>
          <li>Faci schimbări des: campanii, servicii noi, prețuri, pagini pentru Google Ads.</li>
          <li>Vrei un singur furnizor responsabil pentru tot: design, hosting, securitate, SEO.</li>
          <li>Vrei un cost lunar previzibil, care intră direct pe cheltuieli.</li>
        </ul>

        <div className="callout"><b>Regula simplă</b><p>Dacă estimezi peste o oră de modificări pe lună, compară întotdeauna costul pe 3 ani, nu prețul de pe ofertă.</p></div>

        <h2>Ce verifici într-un contract de abonament</h2>
        <ul>
          <li><strong>Proprietatea:</strong> după câte plăți devine site-ul al tău și ce primești efectiv, cod sau doar conținut.</li>
          <li><strong>Domeniul:</strong> să fie înregistrat pe firma ta din prima zi. Vezi <Link className="inl" href="/resurse/cum-inregistrezi-un-domeniu-ro">cum înregistrezi un domeniu .ro</Link>.</li>
          <li><strong>Modificările incluse:</strong> câte pe lună și ce înseamnă o modificare.</li>
          <li><strong>Ieșirea:</strong> perioada minimă, preavizul și costul de răscumpărare.</li>
        </ul>
        <p>Condițiile noastre sunt pe pagina <Link className="inl" href="/site-pe-abonament">site pe abonament</Link>. Pentru varianta privită ca plată în rate, vezi <Link className="inl" href="/site-in-rate">site în rate</Link>, iar pentru magazine, <Link className="inl" href="/magazin-online-in-rate">magazin online în rate</Link>. Toate sumele sunt la <Link className="inl" href="/preturi">prețuri</Link>.</p>

        <h2>Întrebări frecvente</h2>
        {FAQ.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
      </article>
    </ResourceShell>
  );
}
