import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import CheckTool from "@/components/site/tools/CheckTool";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/verificare-indexare-google";
const TITLE = "De ce nu apare site-ul meu în Google? Verificare indexare";
const DESC = "Verifică gratuit ce împiedică site-ul să apară în Google: noindex, robots.txt, sitemap, adresa canonică, redirecționări, HTTPS și codul paginii.";

export const metadata: Metadata = {
  title: { absolute: "De ce nu apare site-ul meu în Google? Verificare gratuită · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["De ce nu apare site-ul meu în Google?", "Cele mai frecvente cauze sunt tehnice: pagina cere să nu fie indexată (noindex), robots.txt blochează Google, adresa canonică indică spre altă pagină sau site-ul e prea nou. Unealta verifică exact aceste lucruri."],
  ["Cât durează până apare un site nou în Google?", "De obicei câteva zile până la câteva săptămâni. Grăbești procesul dacă adaugi site-ul în Google Search Console, trimiți sitemap-ul și ceri indexarea paginii principale."],
  ["Site-ul e indexat, dar nu apare pe prima pagină. De ce?", "Indexarea înseamnă doar că Google știe de pagină. Poziția depinde de conținut, de cât de bine răspunde căutării, de viteză și de linkurile către site. Pentru asta, fă auditul complet."],
  ["Ce este noindex?", "O instrucțiune care îi spune lui Google să nu afișeze pagina în rezultate. Apare des pe site-uri WordPress lansate cu opțiunea „Descurajează motoarele de căutare” lăsată activă."],
  ["Verificarea înlocuiește Google Search Console?", "Nu. Search Console îți arată exact ce a indexat Google. Unealta găsește rapid problemele tehnice vizibile din afară, fără cont."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Verificare indexare Google"]]}
      eyebrow="Unealtă gratuită"
      title={<>De ce nu apare site-ul meu în Google? <span className="dim">Verifică ce blochează indexarea.</span></>}
      lede="Introdu adresa paginii. Verificăm în câteva secunde dacă Google are voie să o citească și să o afișeze, și îți spunem ce să repari."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Cod de răspuns și redirecționări", "noindex în pagină și în antete", "robots.txt pentru Googlebot", "Sitemap XML", "Adresa canonică", "HTTPS și conținut text"]), faqLd(FAQ)]}
    >
      <CheckTool endpoint="/api/verificare-indexare" label="Adresa paginii" placeholder="firmata.ro sau firmata.ro/servicii" button="Verifică indexarea" note="Verificăm pagina exact cum o vede un robot. Nu salvăm adresa și nu cerem email."
        cta={<p>Pagina se poate indexa, dar nu urcă în Google? <Link href="/audit" className="inl">Fă auditul complet, gratuit</Link>: viteză, SEO și ce merită reparat întâi.</p>} />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Ce verificăm</h2>
        <ul>
          <li><strong>Codul paginii și redirecționările</strong>: Google indexează doar pagini care răspund normal (200).</li>
          <li><strong>noindex</strong>: în eticheta meta robots sau în antetul X-Robots-Tag.</li>
          <li><strong>robots.txt</strong>: dacă blochează Googlebot pe pagina verificată.</li>
          <li><strong>Sitemap</strong>: lista paginilor pe care o citește Google.</li>
          <li><strong>Adresa canonică</strong>: dacă pagina spune că versiunea principală e alta.</li>
          <li><strong>HTTPS și text</strong>: site securizat și conținut vizibil fără JavaScript.</li>
        </ul>
        <h2>Ce faci după ce repari</h2>
        <p>Deschide Google Search Console, verifică adresa cu „Inspectare URL” și cere indexarea. Pentru un site nou, trimite și sitemap-ul. Dacă vrei să înțelegi tot procesul, citește ghidul <Link className="inl" href="/resurse/de-ce-site-ul-nu-aduce-clienti">de ce site-ul nu aduce clienți</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
