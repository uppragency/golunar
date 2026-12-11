import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import ReviewLink from "@/components/site/tools/ReviewLink";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/link-recenzii-google";
const TITLE = "Link și cod QR pentru recenzii Google";
const DESC = "Generează gratuit linkul direct de recenzie Google și un cod QR de printat, plus mesaje gata de trimis clienților pe WhatsApp și email.";

export const metadata: Metadata = {
  title: { absolute: "Link și cod QR pentru recenzii Google · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["De unde iau linkul de recenzie Google?", "Din profilul de companie Google: caută numele firmei pe Google cu contul de administrator și alege „Solicită recenzii” (sau „Ask for reviews”). Copiezi linkul scurt și îl lipești aici."],
  ["Ce este Place ID?", "Un cod unic pe care Google îl dă fiecărei locații, care începe de obicei cu ChIJ. Îl poți afla cu Place ID Finder de la Google, dacă nu ai acces la profilul firmei."],
  ["Este gratuit?", "Da. Linkul, codul QR și cardul de printat se generează în browserul tău, fără cont și fără să salvăm ceva."],
  ["Pot oferi o reducere în schimbul unei recenzii?", "Nu. Politicile Google interzic recompensele pentru recenzii. Cere recenzia simplu, imediat după serviciu."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/resurse", "Resurse"], [PATH, "Link recenzii Google"]]}
      eyebrow="Unealtă gratuită"
      title={<>Link și cod QR pentru recenzii Google. <span className="dim">Clienții ajung direct la recenzie.</span></>}
      lede="Lipește linkul din profilul Google sau Place ID-ul firmei și primești linkul direct, codul QR, un card de printat și mesaje gata de trimis."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Link direct de recenzie Google", "Cod QR descărcabil", "Card de printat", "Mesaje pentru WhatsApp și email"]), faqLd(FAQ)]}
    >
      <ReviewLink />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Cum obții linkul, pas cu pas</h2>
        <ol>
          <li>Intră în contul Google care administrează profilul firmei.</li>
          <li>Caută pe Google numele firmei. Panoul de administrare apare deasupra rezultatelor.</li>
          <li>Apasă „Solicită recenzii” și copiază linkul.</li>
          <li>Lipește-l mai sus și descarcă codul QR sau cardul de printat.</li>
        </ol>
        <p>Nu ai acces la profil? Folosește Place ID Finder de la Google: cauți firma pe hartă și copiezi codul care începe cu ChIJ.</p>
        <h2>Unde folosești codul QR</h2>
        <ul>
          <li>Pe un cartonaș la recepție sau la casă.</li>
          <li>Pe factură, bon sau ambalaj.</li>
          <li>În emailul de mulțumire după lucrare.</li>
        </ul>
        <p>Mesaje pentru fiecare situație și regulile Google găsești în <Link className="inl" href="/resurse/cum-ceri-recenzii-google">cum ceri recenzii Google</Link>. Pentru poziția în hartă, vezi și <Link className="inl" href="/resurse/google-business-profile-ghid">ghidul Google Business Profile</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
