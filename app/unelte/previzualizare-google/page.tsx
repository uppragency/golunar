import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import SerpPreview from "@/components/site/tools/SerpPreview";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/previzualizare-google";
const TITLE = "Previzualizare în Google: titlu și meta description";
const DESC = "Vezi gratuit cum apar titlul și descrierea paginii tale în Google, pe mobil și pe desktop, cu lungimea în pixeli și sugestii de îmbunătățire.";

export const metadata: Metadata = {
  title: { absolute: "Previzualizare Google: titlu și descriere · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Cât de lung trebuie să fie titlul paginii?", "Google taie titlul după lățimea în pixeli, aproximativ 600 px pe desktop. În practică, înseamnă de obicei 50 până la 60 de caractere. Pune cuvântul cheie și beneficiul la început."],
  ["Cât de lungă trebuie să fie meta description?", "În jur de 150 până la 160 de caractere pe desktop și mai puțin pe mobil. Google poate rescrie descrierea dacă nu se potrivește cu căutarea."],
  ["De ce Google afișează alt titlu decât cel scris de mine?", "Google poate rescrie titlurile prea lungi, repetitive sau care nu descriu bine pagina. Un titlu clar, unic și de lungime potrivită e păstrat mai des."],
  ["Previzualizarea este exactă?", "Este o estimare: folosim fontul și limitele în pixeli pe care le folosesc instrumentele SEO. Google își schimbă periodic afișarea, deci verifică și pagina reală după publicare."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/resurse", "Resurse"], [PATH, "Previzualizare în Google"]]}
      eyebrow="Unealtă gratuită"
      title={<>Previzualizare în Google. <span className="dim">Vezi cum apare pagina ta în rezultate.</span></>}
      lede="Scrie titlul și descrierea paginii și vezi pe loc cum arată pe telefon și pe desktop, cu lungimea în pixeli și ce trebuie scurtat."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Previzualizare pe mobil și desktop", "Lungime în pixeli pentru titlu și descriere", "Sugestii de îmbunătățire"]), faqLd(FAQ)]}
    >
      <SerpPreview />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Cum scrii un titlu bun</h2>
        <ul>
          <li><strong>Serviciul și zona la început</strong>: „Instalator în Voluntari”, nu „Bine ați venit”.</li>
          <li><strong>Un beneficiu concret</strong>: „intervenții în aceeași zi”, „prima lună 4,99 lei”.</li>
          <li><strong>Unic pe fiecare pagină</strong>: două pagini cu același titlu se încurcă între ele.</li>
        </ul>
        <h2>Cum scrii o descriere care aduce click-uri</h2>
        <ul>
          <li>Spune ce primește clientul și de ce să te aleagă.</li>
          <li>Adaugă o dovadă: termen, preț de pornire, garanție.</li>
          <li>Încheie cu o acțiune: sună, programează-te, cere ofertă.</li>
        </ul>
        <p>Vrei să vezi titlurile și descrierile tuturor paginilor? <Link className="inl" href="/audit">Auditul gratuit</Link> le verifică automat, iar ghidul <Link className="inl" href="/resurse/cum-faci-un-audit-seo">cum faci un audit SEO</Link> îți arată ce să mai verifici.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
