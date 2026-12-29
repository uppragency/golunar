import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import ContactForm from "@/components/site/ContactForm";
import { PAYEE } from "@/lib/bank";
import { SITE_URL } from "@/lib/env";
import { ORG_ID, faqLd } from "@/lib/seo";

const DESC = "Contact LUNAR, creare website pe abonament: formular, email și datele firmei. Scrie-ne pentru o ofertă sau o întrebare. Răspundem în cel mult o zi lucrătoare.";

export const metadata: Metadata = {
  title: { absolute: "Contact LUNAR: ofertă website și întrebări" },
  description: DESC,
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact · LUNAR", description: DESC, url: "/contact", type: "website" },
};

const FAQ: [string, string][] = [
  ["Ce scriu în mesaj ca să primesc o ofertă?", "Ce face firma, în ce localitate lucrezi, adresa site-ului actual dacă există și ce vrei să obții: cereri de ofertă, programări sau vânzări. Trei sau patru rânduri ajung."],
  ["În cât timp răspundeți?", "În cel mult o zi lucrătoare, de luni până vineri, pe adresa de email din formular."],
  ["Trebuie să ne întâlnim ca să începem?", "Nu. Lucrăm online cu firme din toată țara. Dacă vrei să discutăm înainte, stabilim o întâlnire pe Google Meet."],
  ["Unde trimit o cerere de modificare pentru site-ul meu?", "Din contul tău LUNAR, la secțiunea Cereri. Acolo vezi și stadiul fiecărei modificări."],
];

export default function ContactPage() {
  return (
    <PageShell
      crumbs={[["/contact", "Contact"]]}
      eyebrow="Contact"
      title={<>Scrie-ne. <span className="dim">Răspundem în cel mult o zi lucrătoare.</span></>}
      lede="Alege subiectul, apoi lasă-ne un mesaj. Pentru un website nou, spune-ne ce face firma ta și dacă ai deja un site."
      jsonLd={[{ "@context": "https://schema.org", "@type": "ContactPage", name: "Contact LUNAR", url: `${SITE_URL}/contact`, inLanguage: "ro-RO", about: { "@id": ORG_ID } }, faqLd(FAQ)]}
      cta={false}
    >
      <div className="ct-grid">
        <ContactForm />
        <aside className="ct-side">
          <div className="ct-box">
            <h3>Email</h3>
            <a href="mailto:hello@golunar.ro">hello@golunar.ro</a>
            <p>Răspuns în cel mult o zi lucrătoare, de luni până vineri.</p>
          </div>
          <div className="ct-box">
            <h3>Ești deja client?</h3>
            <p>Cererile de modificare, plățile și facturile sunt în <a href="/cont">contul tău LUNAR</a>.</p>
          </div>
          <div className="ct-box">
            <h3>Date firmă</h3>
            <p>{PAYEE.name}<br />CIF {PAYEE.cif} · {PAYEE.regCom}<br />{PAYEE.address}</p>
          </div>
        </aside>
      </div>
      <article className="article" style={{ marginTop: 64 }}>
        <h2>Cum decurge după ce ne scrii</h2>
        <ol>
          <li>Citim mesajul și ne uităm la site-ul actual, dacă ai unul.</li>
          <li>Îți răspundem cu planul potrivit și costul lunar, sau cu întrebările care lipsesc.</li>
          <li>Dacă mergem mai departe, completezi brief-ul, iar site-ul se lansează în 10 zile lucrătoare de la conținutul complet.</li>
        </ol>
        <h2>Poate găsești răspunsul mai repede</h2>
        <ul>
          <li><Link className="inl" href="/preturi">Prețuri</Link>: planurile, ce include fiecare și costul pe 12 luni.</li>
          <li><Link className="inl" href="/audit">Audit gratuit</Link>: verifici site-ul actual în 60 de secunde.</li>
          <li><Link className="inl" href="/promovare-google-ads">Promovare Google Ads</Link>, <Link className="inl" href="/servicii-email-marketing">email marketing</Link> și <Link className="inl" href="/mentenanta-website">mentenanță WordPress</Link>.</li>
          <li><Link className="inl" href="/intrebari-frecvente">Întrebări frecvente</Link> despre abonament, proprietate și domeniu.</li>
        </ul>
        <h2>Întrebări despre contact</h2>
        {FAQ.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
      </article>
    </PageShell>
  );
}
