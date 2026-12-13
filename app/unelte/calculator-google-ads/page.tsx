import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import AdsCalculator from "@/components/site/tools/AdsCalculator";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/calculator-google-ads";
const TITLE = "Calculator Google Ads: clicuri, clienți și cost pe client";
const DESC = "Calculează gratuit ce aduce bugetul tău de Google Ads: clicuri, cereri de ofertă, clienți noi, cost pe client și venit estimat, în lei.";

export const metadata: Metadata = {
  title: { absolute: "Calculator Google Ads: clicuri, clienți, cost pe client · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Cât buget îmi trebuie pentru Google Ads?", "Cât să aduci suficiente clicuri ca să apară primele cereri. Dacă un click costă 3 lei și site-ul convertește 5%, ai nevoie de circa 60 de lei pentru o cerere. Pornește de la numărul de clienți pe care îl vrei și calculează invers."],
  ["De unde aflu costul pe click?", "Din Planificatorul de cuvinte cheie din contul Google Ads, pentru cuvintele și zona ta. Costul variază mult între domenii și orașe."],
  ["Ce rată de conversie are un site bun?", "Depinde de domeniu și de ofertă. Diferența mare o face site-ul: un site rapid, cu mesaj clar și contact la un click, poate dubla numărul de cereri din același buget."],
  ["Calculul este garantat?", "Nu. Este o estimare pe baza valorilor introduse. Rezultatele reale depind de cuvintele cheie, de anunțuri, de concurență și de site."],
  ["Ce înseamnă „× bugetul”?", "De câte ori venitul estimat acoperă costul campaniei. Sub 1 pierzi bani, peste 1 campania se plătește singură, înainte de alte costuri."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Calculator Google Ads"]]}
      eyebrow="Unealtă gratuită"
      title={<>Calculator Google Ads. <span className="dim">Vezi ce aduce bugetul tău, înainte să-l cheltui.</span></>}
      lede="Introdu bugetul lunar și câteva cifre despre afacerea ta. Calculul îți arată clicurile, cererile, clienții noi și cât te costă fiecare."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Clicuri estimate din buget și CPC", "Cereri și clienți din ratele de conversie", "Cost pe cerere și cost pe client", "Venit estimat și raport față de buget"]), faqLd(FAQ)]}
    >
      <AdsCalculator />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Ce schimbă cel mai mult rezultatul</h2>
        <ul>
          <li><strong>Rata de conversie a site-ului.</strong> De la 2% la 6% înseamnă de trei ori mai mulți clienți, din același buget.</li>
          <li><strong>Cuvintele cheie.</strong> Căutările cu intenție clară („instalator urgent Voluntari”) costă mai mult pe click, dar aduc clienți.</li>
          <li><strong>Măsurarea.</strong> Fără conversii urmărite, Google nu știe ce funcționează și nu poate optimiza.</li>
        </ul>
        <p>Citește și ghidul <Link className="inl" href="/resurse/google-ads-pentru-firme-mici">Google Ads pentru firme mici</Link>. Dacă vrei campania gestionată de noi, <Link className="inl" href="/contact?subiect=altceva">scrie-ne</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
