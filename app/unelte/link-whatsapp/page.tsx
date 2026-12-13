import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import WhatsAppLink from "@/components/site/tools/WhatsAppLink";
import { ToolFooter, faqLd, toolLd } from "@/lib/tool-page";

const PATH = "/unelte/link-whatsapp";
const TITLE = "Generator de link WhatsApp cu mesaj, cod QR și buton pentru site";
const DESC = "Creează gratuit linkul WhatsApp al firmei, cu mesaj precompletat, cod QR de printat și butonul plutitor gata de pus pe site.";

export const metadata: Metadata = {
  title: { absolute: "Generator link WhatsApp, cod QR și buton pentru site · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "website" },
};

const FAQ: [string, string][] = [
  ["Cum fac un link de WhatsApp?", "Linkul are forma wa.me/ urmat de număr în format internațional, fără plus, spații sau zero în față. Pentru 0722 123 456 devine wa.me/40722123456. Unealta îl construiește automat și adaugă mesajul."],
  ["Funcționează și cu WhatsApp Business?", "Da. Linkul deschide conversația cu numărul, indiferent dacă folosești WhatsApp sau WhatsApp Business."],
  ["Unde pun codul QR?", "Pe vitrină, pe tejghea, pe cărți de vizită, pe flyere sau pe mașina firmei. Clientul scanează și îți scrie direct, cu mesajul deja completat."],
  ["Cum adaug butonul pe site?", "Copiezi codul și îl lipești înainte de </body> sau într-un bloc HTML personalizat în WordPress, Wix sau Shopify. Butonul apare în colțul ales, pe toate paginile."],
  ["Numărul meu este salvat?", "Nu. Totul se generează în browserul tău și nimic nu ajunge la noi."],
];

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Link WhatsApp"]]}
      eyebrow="Unealtă gratuită"
      title={<>Generator de link WhatsApp. <span className="dim">Cu mesaj gata scris, cod QR și buton pentru site.</span></>}
      lede="Scrie numărul firmei și mesajul cu care vrei să te contacteze clienții. Primești pe loc linkul, codul QR și butonul plutitor."
      jsonLd={[toolLd(TITLE, DESC, PATH, ["Link wa.me cu mesaj precompletat", "Cod QR descărcabil", "Cod HTML pentru buton plutitor"]), faqLd(FAQ)]}
    >
      <WhatsAppLink />
      <article className="article" style={{ marginTop: 64 }}>
        <h2>De ce să pui WhatsApp pe site</h2>
        <ul>
          <li><strong>Mai puțin efort pentru client</strong>: un mesaj e mai ușor decât un apel sau un formular, mai ales pe telefon.</li>
          <li><strong>Mesajul precompletat</strong> îți spune de unde vine clientul și ce vrea.</li>
          <li><strong>Măsurabil</strong>: clicurile pe buton se pot urmări ca o conversie în Google Analytics sau Google Ads.</li>
        </ul>
        <p>Pe site-urile LUNAR, butonul de WhatsApp și urmărirea clicurilor sunt incluse. Vezi și <Link className="inl" href="/unelte/link-recenzii-google">linkul pentru recenzii Google</Link>, la fel de util pe aceeași tejghea.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
