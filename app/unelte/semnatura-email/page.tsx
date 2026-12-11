import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import EmailSignature from "@/components/site/tools/EmailSignature";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/semnatura-email";
const TITLE = "Generator de semnătură de email pentru firme";
const DESC = "Creează gratuit o semnătură de email profesională pentru Gmail, Outlook și Apple Mail, cu logo, telefon, site și culorile firmei. Copiezi și lipești.";

export const metadata: Metadata = {
  title: { absolute: "Generator semnătură email gratuit pentru firme · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Cum pun semnătura în Gmail?", "În Gmail: Setări, Afișează toate setările, General, Semnătură. Creezi o semnătură nouă, lipești semnătura copiată de aici și salvezi la finalul paginii."],
  ["Cum pun semnătura în Outlook?", "În Outlook: Setări, Corespondență (sau E-mail), Semnături. Adaugi o semnătură nouă, lipești semnătura și o alegi ca implicită pentru mesajele noi."],
  ["Cum pun semnătura în Apple Mail?", "În Mail pe Mac: Setări, Semnături. Adaugi o semnătură, debifezi „Folosește întotdeauna fontul implicit”, lipești semnătura și o asociezi contului."],
  ["De ce logo-ul se pune ca link?", "Imaginile din semnătură se afișează din internet. Logo-ul trebuie să fie publicat pe site-ul tău, ca PNG sau JPG, iar aici pui adresa lui."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/resurse", "Resurse"], [PATH, "Semnătură de email"]]}
      eyebrow="Unealtă gratuită"
      title={<>Generator de semnătură de email. <span className="dim">Profesională în două minute.</span></>}
      lede="Completează datele, alege culoarea firmei și copiază semnătura în Gmail, Outlook sau Apple Mail. Funcționează pe toate, pentru că e construită ca tabel HTML."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Semnătură HTML compatibilă cu Gmail, Outlook și Apple Mail", "Logo și culoarea firmei", "Copiere cu un click"]), faqLd(FAQ)]}
    >
      <EmailSignature />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Ce pui într-o semnătură de firmă</h2>
        <ul>
          <li><strong>Numele și funcția</strong>, ca destinatarul să știe cu cine vorbește.</li>
          <li><strong>Telefonul</strong>, cu link de apel pe mobil.</li>
          <li><strong>Site-ul</strong>, fiecare email devine o trimitere spre el.</li>
          <li><strong>Logo-ul</strong>, mic, fără animații și fără bannere mari.</li>
        </ul>
        <h2>Ce eviți</h2>
        <ul>
          <li>Citate, iconițe pentru fiecare rețea socială și bannere: încarcă greu și ajung des în spam.</li>
          <li>Semnătura ca o singură imagine: nu se poate copia telefonul, iar unii clienți de email blochează imaginile.</li>
        </ul>
        <p>Pune în semnătură și linkul de recenzie Google, generat cu <Link className="inl" href="/unelte/link-recenzii-google">generatorul de link pentru recenzii</Link>. Dacă site-ul spre care trimiți nu convinge, află de ce în <Link className="inl" href="/audit">auditul gratuit</Link>.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
