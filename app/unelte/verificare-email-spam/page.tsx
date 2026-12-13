import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import CheckTool from "@/components/site/tools/CheckTool";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/verificare-email-spam";
const TITLE = "De ce ajung emailurile mele în spam? Verificare SPF, DKIM, DMARC";
const DESC = "Verifică gratuit setările de email ale domeniului firmei: SPF, DKIM, DMARC și MX. Afli de ce emailurile ajung în spam și ce trebuie reparat.";

export const metadata: Metadata = {
  title: { absolute: "De ce ajung emailurile în spam? Verificare SPF, DKIM, DMARC · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["De ce ajung emailurile mele în spam?", "Cel mai des pentru că domeniul nu dovedește că emailurile vin chiar de la tine. Gmail, Outlook și Yahoo verifică SPF, DKIM și DMARC. Dacă lipsesc sau sunt greșite, emailurile arată ca unele falsificate."],
  ["Ce este SPF?", "O înregistrare DNS care spune ce servere au voie să trimită email în numele domeniului tău. Trebuie să existe una singură."],
  ["Ce este DKIM?", "O semnătură digitală adăugată fiecărui email. Destinatarul verifică semnătura cu cheia publicată în DNS și știe că mesajul nu a fost modificat."],
  ["Ce este DMARC?", "Regula care spune ce se întâmplă cu emailurile care nu trec SPF sau DKIM: sunt doar raportate (p=none), puse în spam (p=quarantine) sau respinse (p=reject)."],
  ["De ce nu găsiți DKIM, deși l-am activat?", "Fiecare furnizor folosește un nume de selector. Verificăm selectorii cei mai folosiți. Dacă al tău are un nume personalizat, DKIM poate exista chiar dacă unealta nu îl găsește."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Verificare email spam"]]}
      eyebrow="Unealtă gratuită"
      title={<>De ce ajung emailurile mele în spam? <span className="dim">Verifică setările domeniului în 10 secunde.</span></>}
      lede="Introdu domeniul firmei sau o adresă de email. Verificăm SPF, DKIM, DMARC și MX și îți spunem pe înțeles ce trebuie reparat."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Verificare SPF", "Verificare DKIM pe selectorii uzuali", "Verificare DMARC și politică", "Verificare MX și furnizor de email"]), faqLd(FAQ)]}
    >
      <CheckTool endpoint="/api/verificare-email" label="Domeniul sau adresa de email" placeholder="firmata.ro sau office@firmata.ro" button="Verifică emailul" note="Citim doar înregistrările DNS publice ale domeniului. Nu trimitem niciun email și nu salvăm adresa."
        cta={<p>Vrei emailul pe domeniu configurat corect, odată cu site-ul? Vezi <Link href="/email-pe-domeniu" className="inl">email pe domeniu</Link>, inclus în abonamentul LUNAR.</p>} />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Cele patru setări care contează</h2>
        <ul>
          <li><strong>MX</strong>: unde primește domeniul emailurile.</li>
          <li><strong>SPF</strong>: cine are voie să trimită în numele tău.</li>
          <li><strong>DKIM</strong>: semnătura care dovedește că mesajul e autentic.</li>
          <li><strong>DMARC</strong>: ce se întâmplă cu emailurile falsificate.</li>
        </ul>
        <p>Din 2024, Gmail și Yahoo cer SPF, DKIM și DMARC pentru expeditorii care trimit multe emailuri. Fără ele, chiar și ofertele trimise manual clienților pot ajunge în spam.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
