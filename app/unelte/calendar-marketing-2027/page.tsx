import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/site/PageShell";
import { ToolFooter, faqLd } from "@/lib/tool-page";
import { SITE_URL } from "@/lib/env";

const PATH = "/unelte/calendar-marketing-2027";
const TITLE = "Calendar de marketing 2027 pentru firme mici din România";
const DESC = "Calendarul de marketing 2027: sărbători legale, zile comerciale (1 Martie, 8 Martie, Paște, Black Friday, Crăciun) și sezoanele pe industrii, cu ce pregătești.";

export const metadata: Metadata = {
  title: { absolute: "Calendar de marketing 2027 pentru firme mici · LUNAR" },
  description: DESC,
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESC, url: PATH, type: "article" },
};

/** [dată, zi, eveniment, tip, ce pregătești]. Sărbătorile legale: Codul muncii; Paștele ortodox 2027: 2 mai. */
type Row = [string, string, string, "legal" | "comercial", string];
const ROWS: [string, Row[]][] = [
  ["Ianuarie", [
    ["1–2 ianuarie", "vineri–sâmbătă", "Anul Nou", "legal", "Program de sărbători afișat pe site și în profilul Google."],
    ["6–7 ianuarie", "miercuri–joi", "Boboteaza și Sfântul Ioan", "legal", "Mesaje de La mulți ani pentru clienții cu numele Ion și Ioana."],
    ["24 ianuarie", "duminică", "Ziua Unirii Principatelor", "legal", "Postare de brand. Pică duminică, fără zi liberă în plus."],
  ]],
  ["Februarie", [
    ["14 februarie", "duminică", "Valentine's Day", "comercial", "Oferte pentru cupluri: restaurante, florării, saloane, bijuterii. Începe cu 2 săptămâni înainte."],
    ["24 februarie", "miercuri", "Dragobete", "comercial", "A doua ocazie de cadouri în aceeași lună, cu accent local."],
  ]],
  ["Martie", [
    ["1 martie", "luni", "Mărțișor", "comercial", "Cadouri pentru clienți și colege. Comenzile încep la jumătatea lui februarie."],
    ["8 martie", "luni", "Ziua Femeii", "comercial", "Vârf pentru florării, saloane, restaurante și cadouri. Campania pornește din 25 februarie."],
    ["28 martie", "duminică", "Paștele catolic", "comercial", "Relevant pentru clienți catolici și pentru firme din vestul țării."],
  ]],
  ["Aprilie–mai", [
    ["30 aprilie", "vineri", "Vinerea Mare", "legal", "Începutul minivacanței de Paște: program redus anunțat din timp."],
    ["1 mai", "sâmbătă", "Ziua Muncii", "legal", "Pică în minivacanța de Paște. Turism și pensiuni: campanii din martie."],
    ["2–3 mai", "duminică–luni", "Paștele ortodox", "legal", "Vârf pentru cofetării, carmangerii, florării, cadouri și turism. Campania pornește la începutul lui aprilie."],
    ["2 mai", "duminică", "Ziua Mamei", "comercial", "Coincide cu Paștele în 2027: combină mesajele, nu le separa."],
    ["9 mai", "duminică", "Ziua Tatălui", "comercial", "Ocazie de cadouri mai puțin aglomerată de concurență."],
  ]],
  ["Iunie", [
    ["1 iunie", "marți", "Ziua Copilului", "legal", "Oferte pentru familii: jucării, educație, restaurante, activități."],
    ["20–21 iunie", "duminică–luni", "Rusaliile", "legal", "Weekend prelungit: turism și evenimente în aer liber."],
  ]],
  ["Iulie–august", [
    ["15 august", "duminică", "Adormirea Maicii Domnului", "legal", "Mesaj pentru clientele cu numele Maria. Pică duminică."],
    ["august", "", "Pregătirea școlii", "comercial", "Rechizite, haine, after-school, cursuri. Campaniile pornesc din a doua jumătate a lui iulie."],
  ]],
  ["Septembrie–octombrie", [
    ["septembrie", "", "Începutul anului școlar", "comercial", "Grădinițe, after-school și cursuri: înscrierile se decid în august și septembrie."],
    ["31 octombrie", "duminică", "Halloween", "comercial", "Evenimente, cafenele, cofetării, decor."],
  ]],
  ["Noiembrie–decembrie", [
    ["noiembrie", "", "Black Friday", "comercial", "La marii retaileri, de obicei într-o vineri de la jumătatea lunii. În SUA, 26 noiembrie 2027. Pregătește oferta și lista de emailuri din octombrie."],
    ["29 noiembrie", "luni", "Cyber Monday", "comercial", "A doua șansă pentru comenzi online, cu ofertă diferită."],
    ["30 noiembrie", "marți", "Sfântul Andrei", "legal", "Zi liberă în timpul săptămânii. Mesaj pentru Andrei și Andreea."],
    ["1 decembrie", "miercuri", "Ziua Națională", "legal", "Postare de brand. Punte posibilă pentru turism și evenimente."],
    ["6 decembrie", "luni", "Moș Nicolae", "comercial", "Cadouri mici, dulciuri, jucării."],
    ["25–26 decembrie", "sâmbătă–duminică", "Crăciunul", "legal", "Vârful anului pentru cadouri, restaurante și evenimente. Ultima zi de livrare garantată, anunțată clar pe site."],
    ["31 decembrie", "vineri", "Revelion", "comercial", "Rezervări pentru restaurante și pensiuni, deschise din octombrie."],
  ]],
];

const SEASONS: [string, string][] = [
  ["Clinici stomatologice și medicale", "Ianuarie (bugete noi și decizii de început de an) și septembrie. Vara, programările scad."],
  ["Instalatori și electricieni", "Aer condiționat: aprilie–iunie. Centrale și încălzire: septembrie–noiembrie."],
  ["Construcții și renovări", "Cererile cresc din martie, iar ofertele pentru sezonul următor se decid toamna."],
  ["Saloane de înfrumusețare", "Înainte de 8 Martie, de Paște, în sezonul nunților (mai–septembrie) și în decembrie."],
  ["Restaurante și catering", "Evenimente de firmă și petreceri în decembrie, terase vara, rezervări de Revelion din octombrie."],
  ["Pensiuni și turism", "Minivacanțele de Paște și Rusalii, vara și sezonul de iarnă. Campaniile încep cu 6–8 săptămâni înainte."],
  ["Grădinițe și after-school", "Înscrieri primăvara pentru toamnă și din nou în august–septembrie."],
  ["Contabilitate", "Declarația unică (termen 25 mai), situațiile financiare anuale și firmele noi de la început de an."],
  ["Magazine online", "Black Friday, Crăciun, 8 Martie și Paște. Octombrie e luna în care se construiește lista de emailuri."],
];

const FAQ: [string, string][] = [
  ["Câte zile libere legale sunt în 2027?", "17 zile de sărbătoare legală, conform Codului muncii. Opt dintre ele pică în weekend, inclusiv 1 Mai, prima zi de Paște, prima zi de Rusalii, 15 august și ambele zile de Crăciun."],
  ["Când este Paștele în 2027?", "Paștele ortodox este pe 2 mai 2027, iar cel catolic pe 28 martie 2027. Vinerea Mare (30 aprilie), 1 Mai și Paștele formează o minivacanță de patru zile."],
  ["Cu cât timp înainte încep o campanie?", "Pentru zilele de cadouri, cu 2–3 săptămâni înainte. Pentru Black Friday, Crăciun și turism, cu 6–8 săptămâni înainte: oferta, paginile și lista de emailuri trebuie gata înainte de vârful de căutări."],
  ["Ce fac pe site înainte de o sărbătoare?", "Actualizezi programul în site și în profilul Google, adaugi o pagină sau o secțiune cu oferta, verifici viteza pe telefon și termenul de livrare, dacă vinzi online."],
];

const ld = { "@context": "https://schema.org", "@type": "Article", headline: TITLE, description: DESC, inLanguage: "ro-RO", datePublished: "2026-12-13", dateModified: "2026-12-13", url: `${SITE_URL}${PATH}`, author: { "@id": `${SITE_URL}/#org` }, publisher: { "@id": `${SITE_URL}/#org` } };

export default function Page() {
  return (
    <PageShell
      crumbs={[["/unelte", "Unelte"], [PATH, "Calendar de marketing 2027"]]}
      eyebrow="Resursă gratuită"
      title={<>Calendar de marketing 2027. <span className="dim">Toate datele care contează pentru o firmă mică, cu ce pregătești și când.</span></>}
      lede="Sărbătorile legale, zilele comerciale și sezoanele pe industrii din 2027, într-un singur loc. Salvează pagina și planifică ofertele din timp."
      meta={<><span className="pill acc"><span className="d" />Actualizat decembrie 2026</span><span className="pill">17 sărbători legale</span></>}
      jsonLd={[ld, faqLd(FAQ)]}
    >
      <article className="article">
        {ROWS.map(([month, rows]) => (
          <section key={month}>
            <h2>{month} 2027</h2>
            <div className="tbl-wrap">
              <table>
                <thead><tr><th scope="col">Data</th><th scope="col">Ocazia</th><th scope="col">Ce pregătești</th></tr></thead>
                <tbody>
                  {rows.map(([d, day, ev, kind, tip]) => (
                    <tr key={d + ev}>
                      <td><b>{d}</b>{day ? <><br /><small>{day}</small></> : null}</td>
                      <td>{ev}{kind === "legal" ? <><br /><small>zi liberă legală</small></> : null}</td>
                      <td>{tip}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
        <h2>Sezoanele pe industrii</h2>
        <div className="tbl-wrap">
          <table>
            <thead><tr><th scope="col">Domeniu</th><th scope="col">Când cresc cererile</th></tr></thead>
            <tbody>{SEASONS.map(([a, b]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="callout"><b>Regula de bază</b><p>Pagina de ofertă trebuie să fie online înainte ca oamenii să înceapă să caute, nu în ziua sărbătorii. Google are nevoie de câteva zile să o indexeze, iar reclamele au nevoie de câteva zile să învețe.</p></div>
        <p>Pentru planul complet pe an, citește <Link className="inl" href="/resurse/plan-marketing-online-2027">planul de marketing online pentru 2027</Link>. Datele sărbătorilor legale sunt cele din Codul muncii, iar data Paștelui ortodox este cea anunțată de Patriarhia Română.</p>
        <ToolFooter faq={FAQ} current={PATH} />
      </article>
    </PageShell>
  );
}
