import type { Article } from "./types";

const a: Article = {
  body: `Textele decid dacă un vizitator te sună sau închide pagina. Un design frumos cu texte generice („suntem o echipă tânără și dinamică”) pierde în fața unui site simplu care spune clar ce faci, pentru cine și cât costă. Mai jos ai regulile de bază și modele de copiat pentru fiecare pagină.

## Trei reguli înainte să scrii

1. **Scrie pentru client, nu despre tine.** Clientul vrea să afle ce primește. „Reparăm centrala în aceeași zi” bate „Avem 15 ani de experiență în domeniul instalațiilor”.
2. **Fii concret.** Cifre, termene, prețuri, zone. „Lansare în 10 zile lucrătoare” bate „livrare rapidă”.
3. **Un singur pas următor.** Fiecare pagină se termină cu același buton: sună, programează-te, cere ofertă.

## Modelul pentru primul ecran

Primul ecran răspunde în cinci secunde la patru întrebări: ce faci, pentru cine, unde și ce trebuie să facă vizitatorul acum.

> **Model** Titlu: „[Serviciul] în [orașul / zona], [beneficiul principal]”. Subtitlu: „[Pentru cine], [dovada principală]”. Buton: „[Acțiunea]”.

Exemple:

- „Instalator în Voluntari, intervenții în aceeași zi.” Subtitlu: „Pentru case și apartamente, cu garanție la manoperă.” Buton: „Sună acum”.
- „Cabinet stomatologic în Militari Residence.” Subtitlu: „Tratamente, implanturi și albire, cu programare în aceeași săptămână.” Buton: „Programează-te”.

## Modelul pentru o pagină de serviciu

1. **Ce problemă rezolvi**, în limbajul clientului.
2. **Ce include serviciul**, ca listă.
3. **Cât durează** și **cât costă orientativ**.
4. **Cum decurge**, în 3 sau 4 pași.
5. **Dovezi**: o lucrare, o recenzie, o certificare.
6. **Întrebări frecvente** despre serviciu.
7. **Butonul** de acțiune.

Structuri gata adaptate găsești pe paginile pentru [avocați](/site-avocat), [contabili](/site-firma-contabilitate) și [saloane](/site-salon-infrumusetare).

## Modelul pentru pagina Despre noi

Clientul citește această pagină ca să afle dacă are încredere în tine. Pune:

- Cine ești, cu nume și poză reală.
- De când lucrezi și câte lucrări sau clienți ai avut.
- Ce te diferențiază, într-o frază.
- Datele firmei: denumire, CUI, sediu.

## Modelul pentru întrebări frecvente

Adună întrebările pe care le primești la telefon. Fiecare răspuns are 2 sau 3 propoziții, începe cu răspunsul direct și se termină cu un detaliu util. Întrebările frecvente ajută și în Google, și în răspunsurile AI, unde oamenii întreabă exact așa. Vezi [cum apari în ChatGPT](/resurse/cum-apari-in-chatgpt).

## Expresii de evitat

| În loc de | Scrie |
|---|---|
| Servicii de calitate | Garanție 2 ani la manoperă |
| Prețuri competitive | De la 150 lei, prețul final după evaluare |
| Echipă de profesioniști | 4 tehnicieni autorizați ANRE |
| Soluții personalizate | Îți facem oferta în 24 de ore, după poze |
| Nu ezitați să ne contactați | Sună acum la 07xx xxx xxx |

## Textele și SEO

Folosește cuvintele pe care le folosesc clienții, nu jargonul tău. Pune serviciul și zona în titlul paginii, în primul paragraf și într-un subtitlu, natural, fără să le repeți forțat. O pagină, un subiect principal.

## Cine scrie textele

Tu știi cel mai bine ce faci; un om care scrie pentru web știe cum să o spună scurt. Varianta care merge cel mai bine: textele de pornire vin de la cel care face site-ul, pe baza brief-ului, iar tu corectezi detaliile. Așa lucrăm la LUNAR, iar brief-ul îl pregătești cu ajutorul ghidului [cum pregătești brief-ul unui website](/resurse/cum-pregatesti-brief-ul-unui-website).

> **Pe scurt** Scrie pentru client, fii concret și pune un singur pas următor pe fiecare pagină. Folosește modelele de mai sus pentru primul ecran, servicii, Despre noi și întrebări frecvente.`,
  faq: [
    ["Cum scriu textele pentru site-ul firmei?", "Scrii pentru client, nu despre firmă, cu detalii concrete (prețuri, termene, zone) și un singur pas următor pe fiecare pagină. Începi cu primul ecran: ce faci, pentru cine, unde și ce trebuie să facă vizitatorul."],
    ["Ce scriu pe prima pagină a site-ului?", "Un titlu cu serviciul, zona și beneficiul principal, un subtitlu cu dovada principală și un buton de acțiune. Apoi serviciile, dovezile, întrebările frecvente și contactul."],
    ["Cât text trebuie să aibă o pagină de serviciu?", "Cât e nevoie ca să răspundă la întrebările clientului: ce include, cât durează, cât costă, cum decurge și ce garanții ai. De obicei între 300 și 800 de cuvinte."],
    ["Pot folosi ChatGPT pentru textele site-ului?", "Da, ca punct de plecare. Textele trebuie apoi completate cu detalii reale despre firma ta (prețuri, zone, lucrări), altfel sună generic și nu conving."],
    ["Textele influențează poziția în Google?", "Da. Google afișează paginile care răspund cel mai bine la căutare. Textele clare, cu serviciul și zona, ajută la poziționare și la conversie."],
  ],
};

export default a;
