import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import A11yTool from "@/components/site/tools/A11yTool";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/verificare-accesibilitate";
const TITLE = "Verificare accesibilitate site, gratuit";
const DESC = "Verifică gratuit accesibilitatea site-ului: scor, contrast, texte alternative, etichete de formular și navigare, explicate simplu, cu ce repari întâi.";

export const metadata: Metadata = {
  title: { absolute: "Verificare accesibilitate site gratuită · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Ce verifică instrumentul?", "Scorul de accesibilitate Google Lighthouse, când este disponibil, plus verificările noastre pe codul paginii: limba declarată, mărirea pe telefon, texte alternative la imagini, etichete la câmpurile de formular, nume pentru linkuri și butoane, ordinea titlurilor și textele vagi de tipul „click aici”."],
  ["Este verificarea gratuită?", "Da, fără cont și fără email. Nu salvăm adresa verificată."],
  ["Un scor de 100 înseamnă că site-ul respectă legea?", "Nu neapărat. Verificările automate găsesc o parte din probleme. Conformitatea completă cere și un test manual, de exemplu navigarea doar din tastatură și cu un cititor de ecran."],
  ["Trebuie să fie site-ul meu accesibil prin lege?", "Legea 232/2022 se aplică din 28 iunie 2025 anumitor servicii pentru consumatori, inclusiv comerțului electronic, cu excepția microîntreprinderilor care furnizează servicii. Detalii în articolul nostru despre Legea 232/2022."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/resurse", "Resurse"], [PATH, "Verificare accesibilitate"]]}
      eyebrow="Unealtă gratuită"
      title={<>Verificare accesibilitate site. <span className="dim">Scor și probleme, explicate simplu.</span></>}
      lede="Introdu adresa site-ului și află dacă poate fi folosit de toți vizitatorii: contrast, texte alternative, etichete, navigare. Rezultatul vine în mai puțin de un minut."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Scor de accesibilitate Lighthouse", "Verificare texte alternative", "Verificare etichete formulare", "Verificare linkuri și butoane", "Verificare ordine titluri"]), faqLd(FAQ)]}
    >
      <A11yTool />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>De ce contează accesibilitatea</h2>
        <p>Un site accesibil poate fi folosit și de persoanele care văd slab, folosesc cititoare de ecran sau navighează doar din tastatură. În același timp, e mai ușor de folosit de toată lumea și mai bine înțeles de Google. Pentru unele servicii, cum ar fi comerțul electronic către consumatori, este și o obligație legală. Detalii în <Link className="inl" href="/resurse/accesibilitate-site-legea-232-2022">accesibilitatea site-ului și Legea 232/2022</Link>.</p>
        <h2>Cele mai frecvente probleme</h2>
        <ul>
          <li><strong>Contrast slab</strong> între text și fundal, mai ales text gri deschis pe alb.</li>
          <li><strong>Imagini fără text alternativ</strong>, deci fără descriere pentru cititoarele de ecran.</li>
          <li><strong>Iconițe fără nume</strong>: linkuri spre rețele sociale sau butoane de meniu fără etichetă.</li>
          <li><strong>Câmpuri de formular fără etichetă</strong>, doar cu text în placeholder.</li>
          <li><strong>Mărirea blocată pe telefon</strong> din eticheta viewport.</li>
        </ul>
        <h2>Cum testezi și manual</h2>
        <ol>
          <li>Folosește site-ul doar cu tasta Tab și Enter. Vezi mereu unde te afli?</li>
          <li>Mărește textul din browser la 200%. Pagina rămâne utilizabilă?</li>
          <li>Citește titlurile paginii în ordine. Spun povestea paginii fără restul textului?</li>
        </ol>
        <p>Pentru viteză, SEO și design, fă <Link className="inl" href="/audit">auditul complet al site-ului</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
