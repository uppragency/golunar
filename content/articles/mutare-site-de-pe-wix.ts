import type { Article } from "./types";

const a: Article = {
  body: `Wix e un loc bun de pornire, dar mulți proprietari ajung la limitele lui: viteză medie pe mobil, costuri care cresc cu fiecare aplicație, SEO greu de controlat sau pur și simplu lipsa timpului pentru a-l întreține singuri. Partea delicată la mutare nu e site-ul nou, ci păstrarea clienților și a pozițiilor din Google. Mai jos ai pașii corecți.

## Ce trebuie să știi înainte

- **Site-ul Wix nu se exportă ca fișiere.** Conținutul (texte, poze, produse, articole) se preia, dar designul se refac pe noua platformă.
- **Domeniul e al tău**, chiar dacă l-ai cumpărat prin Wix. Îl poți transfera sau îl poți îndrepta spre noul site.
- **Abonamentul Wix** îl oprești doar după ce site-ul nou e live și verificat.

## Pasul 1: inventarul paginilor

Notează toate adresele importante de pe site-ul Wix, mai ales cele care aduc vizite din Google. În Search Console, la Performanță, vezi paginile cu cele mai multe click-uri. Adresele Wix au forme specifice, de exemplu:

- articole de blog: /post/numele-articolului
- produse: /product-page/numele-produsului

Fiecare dintre ele trebuie să ducă, după mutare, spre pagina echivalentă de pe noul site.

## Pasul 2: preluarea conținutului

Salvează textele, pozele la rezoluție mare, lista de produse (Wix permite exportul produselor în CSV), articolele și contactele din formulare. Copiază și titlurile și descrierile SEO ale paginilor importante.

## Pasul 3: construirea site-ului nou

Folosește ocazia ca să îmbunătățești: viteză pe mobil, primul ecran, pagini pe servicii, prețuri și dovezi. Păstrează însă temele paginilor care aduc trafic, ca Google să găsească același conținut la noile adrese.

## Pasul 4: redirecționările 301

Partea cea mai importantă. Fiecare adresă veche importantă primește o redirecționare permanentă (301) spre adresa nouă. Fără ele, linkurile vechi și pozițiile din Google duc spre pagini de eroare. Redirecționările se configurează pe noul site, pentru că după mutarea domeniului, Wix nu mai servește nimic.

## Pasul 5: mutarea domeniului

- **Dacă domeniul e cumpărat prin Wix**: îl transferi la un registrar sau îl îndrepți spre noul site prin setările DNS.
- **Dacă domeniul e la alt registrar**: schimbi doar înregistrările DNS.

Atenție la email: dacă ai adrese de email pe domeniu, păstrează înregistrările MX, altfel nu mai primești mesaje.

## Pasul 6: după lansare

- Trimite noua hartă a site-ului în Search Console.
- Verifică zilnic, în prima săptămână, erorile 404 și redirecționările.
- Testează formularele.
- Actualizează linkul site-ului în profilul Google și pe rețelele sociale.
- Abia apoi oprește abonamentul Wix.

## Cât durează și cât costă

Un site de prezentare se mută de obicei în una sau două săptămâni. La LUNAR, migrarea e gratuită: preluăm conținutul, facem redirecționările și lansăm site-ul nou în 10 zile lucrătoare. Detalii în [migrare website](/migrare-website) și comparația completă în [LUNAR vs Wix](/resurse/lunar-vs-wix).

> **Pe scurt** Fă inventarul adreselor, preia conținutul, construiește site-ul nou, configurează redirecționările 301, mută domeniul fără să pierzi emailul și oprește Wix doar după ce totul e verificat.

Dacă vrei și un design nou odată cu mutarea, vezi [redesign site](/redesign-site).

Mutarea este inclusă la un [website pe abonament](/website-pe-abonament). Dacă muți un magazin, vezi [magazin online pe abonament](/magazin-online-pe-abonament).
`,
  faq: [
    ["Pot muta site-ul de pe Wix pe altă platformă?", "Da, dar nu ca fișiere: conținutul (texte, poze, produse, articole) se preia, iar designul se refac pe noua platformă."],
    ["Pierd pozițiile din Google dacă plec de pe Wix?", "Nu, dacă faci redirecționări 301 de la adresele vechi spre cele noi și păstrezi conținutul paginilor care aduc trafic."],
    ["Domeniul cumpărat prin Wix este al meu?", "Da. Îl poți transfera la alt registrar sau îl poți îndrepta spre noul site prin setările DNS."],
    ["Pot exporta produsele din Wix?", "Da, Wix permite exportul produselor într-un fișier CSV, care se poate importa pe noua platformă."],
    ["Când opresc abonamentul Wix?", "După ce site-ul nou e live, redirecționările funcționează, formularele trimit mesaje și emailul pe domeniu merge."],
  ],
};

export default a;
