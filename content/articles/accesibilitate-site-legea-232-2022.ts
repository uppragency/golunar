import type { Article } from "./types";

const a: Article = {
  body: `Din 28 iunie 2025, în România se aplică Legea nr. 232/2022 privind cerințele de accesibilitate pentru produse și servicii. Legea transpune Directiva europeană (UE) 2019/882, cunoscută ca European Accessibility Act. Pentru multe firme, întrebarea e simplă: se aplică și site-ului meu? Mai jos ai pe cine vizează legea, cine e scutit și ce înseamnă concret un site accesibil.

Acest articol oferă informații generale, nu consultanță juridică. Pentru situația firmei tale, verifică textul legii sau un avocat.

## Ce servicii vizează legea

Legea se aplică anumitor servicii furnizate consumatorilor după 28 iunie 2025, printre care:

- **serviciile de comerț electronic** (magazine online, platforme de vânzare către consumatori);
- serviciile bancare destinate consumatorilor;
- serviciile de comunicații electronice;
- cărțile electronice și serviciile de acces la media audiovizuală;
- anumite elemente ale serviciilor de transport de pasageri, inclusiv site-urile și aplicațiile.

Pentru aceste servicii, cerințele privesc și site-urile web și aplicațiile mobile prin care sunt furnizate.

## Cine este scutit

Microîntreprinderile care furnizează servicii sunt exceptate de la cerințele legii. Prin microîntreprindere se înțelege, în linii mari, o firmă cu mai puțin de 10 angajați și o cifră de afaceri anuală (sau un bilanț) de cel mult 2 milioane de euro.

Există și excepții pentru anumite conținuturi, de exemplu conținutul media preînregistrat sau documentele publicate înainte de 28 iunie 2025.

## Se aplică site-ului meu de prezentare?

| Situație | Se aplică legea? |
|---|---|
| Site de prezentare, fără vânzare online către consumatori | De regulă nu intră în serviciile enumerate |
| Magazin online B2C, firmă care nu e microîntreprindere | Da |
| Magazin online B2C, microîntreprindere | Scutită de cerințe, dar accesibilitatea rămâne recomandată |
| Vânzare doar către firme (B2B) | Legea privește serviciile pentru consumatori |

Chiar dacă firma ta e scutită, un site accesibil e mai ușor de folosit de toată lumea și mai bine înțeles de Google.

## Ce înseamnă concret un site accesibil

Standardul folosit în practică este WCAG (Web Content Accessibility Guidelines). Cele mai frecvente probleme pe care le găsim:

1. **Contrast slab** între text și fundal, mai ales text gri deschis pe alb.
2. **Imagini fără text alternativ**, deci fără descriere pentru cititoarele de ecran.
3. **Butoane și linkuri fără nume clar**, de tipul „click aici” sau iconițe fără etichetă.
4. **Formulare fără etichete** la câmpuri.
5. **Navigare imposibilă din tastatură**: meniuri sau ferestre care nu pot fi folosite fără mouse.
6. **Text prea mic** sau care nu se poate mări.
7. **Lipsa structurii**: titluri folosite doar pentru aspect, nu în ordine logică.

## Cum verifici accesibilitatea site-ului

- Rulează [verificarea gratuită de accesibilitate](/unelte/verificare-accesibilitate): primești un scor și problemele explicate simplu.
- Încearcă să folosești site-ul doar cu tastatura (Tab, Enter).
- Mărește textul din browser la 200% și vezi dacă pagina rămâne utilizabilă.

Auditul complet al site-ului, cu viteză și SEO, îl găsești la [audit site gratuit](/audit).

## Ce faci dacă legea se aplică firmei tale

1. Fă un inventar al problemelor, pornind de la o verificare automată.
2. Repară întâi coșul și checkout-ul: acolo se pierd cele mai multe comenzi.
3. Publică o declarație de accesibilitate pe site, cu modul în care clienții pot raporta probleme.
4. Verifică din nou după fiecare schimbare importantă de design.

> **Pe scurt** Legea 232/2022 se aplică din 28 iunie 2025 serviciilor enumerate, inclusiv comerțului electronic către consumatori, iar microîntreprinderile care furnizează servicii sunt scutite. Indiferent de obligație, un site accesibil vinde mai bine și e mai bine înțeles de Google.

Vezi și restul cerințelor în [obligațiile legale ale site-ului firmei](/resurse/obligatii-legale-site-firma). Dacă site-ul nu mai poate fi corectat, compară cu un [redesign](/redesign-site).
`,
  faq: [
    ["Ce este Legea 232/2022?", "Este legea care transpune în România Directiva (UE) 2019/882 privind cerințele de accesibilitate pentru produse și servicii (European Accessibility Act). Se aplică produselor și serviciilor vizate, furnizate după 28 iunie 2025."],
    ["Se aplică legea accesibilității magazinelor online?", "Da, serviciile de comerț electronic către consumatori sunt incluse, cu excepția microîntreprinderilor care furnizează servicii."],
    ["Ce firme sunt scutite de Legea 232/2022?", "Microîntreprinderile care furnizează servicii, adică, în linii mari, firmele cu mai puțin de 10 angajați și cu o cifră de afaceri anuală sau un bilanț de cel mult 2 milioane de euro."],
    ["Site-ul meu de prezentare trebuie să fie accesibil?", "Un site de prezentare fără vânzare online către consumatori nu intră de regulă în serviciile enumerate de lege. Accesibilitatea rămâne recomandată, pentru clienți și pentru Google."],
    ["Cum verific dacă site-ul meu este accesibil?", "Cu o verificare automată (scorul de accesibilitate Lighthouse), cu un test de navigare doar din tastatură și cu mărirea textului la 200%."],
  ],
};

export default a;
