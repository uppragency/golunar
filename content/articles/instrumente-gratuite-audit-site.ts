import type { Article } from "./types";

const a: Article = {
  body: `Pentru un audit de site complet nu ai nevoie de abonamente scumpe. Opt instrumente gratuite acoperă aproape tot ce verifică o agenție: indexarea, SEO-ul tehnic, viteza, mobilul, datele structurate și linkurile. Diferența o face ordinea în care le folosești și ce cauți în fiecare.

Mai jos ai fiecare unealtă, la ce e bună și unde se oprește versiunea gratuită.

## Pe scurt: ce unealtă pentru ce

| Instrument | Ce verifici | Limita versiunii gratuite |
|---|---|---|
| Auditul de site gratuit LUNAR | Viteză, SEO tehnic, mobil, plus analiză de design și conversie | O adresă pe rând |
| Google Search Console | Indexare, căutări reale, erori, Core Web Vitals | Doar site-urile tale, verificate |
| PageSpeed Insights | Viteză pe mobil și desktop, date reale și de laborator | O pagină pe rând |
| Lighthouse (în Chrome) | Performanță, SEO, accesibilitate, bune practici | O pagină pe rând |
| Testul pentru rezultate îmbogățite | Date structurate și eligibilitatea pentru rezultate speciale | O pagină pe rând |
| Screaming Frog SEO Spider | Titluri, descrieri, H1, erori 404, redirecționări pe tot site-ul | Maximum 500 de URL-uri |
| Bing Webmaster Tools | Indexare în Bing, scanare de site, cuvinte cheie | Doar site-urile tale |
| Ahrefs Webmaster Tools | Audit tehnic și linkuri externe către site | Doar site-urile tale, verificate |

Pe lângă acestea, vezi și [uneltele gratuite LUNAR](/unelte) pentru indexare, accesibilitate și email.

## 1. Auditul de site gratuit LUNAR

[Auditul de site gratuit](/audit) e cel mai rapid punct de pornire: introduci adresa și primești pe loc scorurile Google Lighthouse pe mobil, verificarea SEO tehnică (titlu, descriere, H1, canonical, indexare, date structurate, HTTPS) și lista cu ce merită reparat întâi. În 24 de ore primești pe email și analiza completă: capturi adnotate de pe site-ul tău, primul ecran, drumul până la comandă și un PDF cu planul de acțiune.

**Bun pentru:** o imagine de ansamblu în 60 de secunde, explicată pe înțeles, fără să instalezi nimic.

## 2. Google Search Console

Singura sursă cu date reale de la Google despre site-ul tău. Îl configurezi o dată, verificând domeniul, apoi urmărești:

- **Indexare, apoi Pagini**: ce pagini sunt în Google și de ce lipsesc celelalte.
- **Performanță**: căutările pentru care apari, afișări, click-uri și poziția medie.
- **Experiență, apoi Core Web Vitals**: paginile lente, grupate pe tipuri de probleme.
- **Inspecția adresei URL**: cum vede Google o anumită pagină și dacă e indexată.

**Bun pentru:** orice audit. Fără Search Console, restul uneltelor doar estimează.

## 3. PageSpeed Insights

La pagespeed.web.dev introduci o adresă și primești două rezultate: datele reale de la vizitatori din ultimele 28 de zile (dacă site-ul are suficient trafic) și un test de laborator pe un telefon simulat. Pentru Google contează datele reale; testul de laborator te ajută să găsești cauza.

**Bun pentru:** viteza pe mobil și lista concretă de imagini și scripturi care încetinesc pagina. Detalii despre ce înseamnă fiecare indicator găsești în ghidul [de ce se încarcă greu site-ul](/resurse/de-ce-se-incarca-greu-site-ul).

## 4. Lighthouse, direct în Chrome

Același motor ca PageSpeed Insights, rulat din browserul tău: click dreapta pe pagină, Inspectează, apoi tab-ul Lighthouse. Util pentru pagini care nu sunt publice încă sau sunt protejate cu parolă.

**Bun pentru:** testarea unei versiuni noi înainte de lansare.

## 5. Testul pentru rezultate îmbogățite

La search.google.com/test/rich-results verifici dacă datele structurate ale unei pagini (Organization, LocalBusiness, Product, FAQ, Article) sunt citite corect de Google. Pentru o validare generală Schema.org, fără reguli Google, există și validator.schema.org.

**Bun pentru:** să confirmi că recenziile, prețurile sau datele firmei sunt înțelese corect.

## 6. Screaming Frog SEO Spider

Un program care parcurge site-ul ca un motor de căutare și îți arată într-un tabel toate paginile, cu titlu, descriere, H1, cod de răspuns și redirecționări. Versiunea gratuită analizează până la 500 de URL-uri, suficient pentru aproape orice site de prezentare.

**Bun pentru:** titluri duplicate, descrieri lipsă, pagini 404 și lanțuri de redirecționări, pe tot site-ul odată.

## 7. Bing Webmaster Tools

Echivalentul Search Console pentru Bing, cu o funcție de scanare a site-ului care listează probleme SEO tehnice. Bing contează și pentru unele asistente AI care folosesc rezultatele lui. Se poate importa direct din Search Console.

**Bun pentru:** o a doua opinie tehnică și vizibilitate în afara Google. Vezi și [cum apari în ChatGPT](/resurse/cum-apari-in-chatgpt).

## 8. Ahrefs Webmaster Tools

Gratuit pentru site-urile pe care le verifici ca proprietar. Îți arată ce site-uri trimit linkuri către tine și rulează un audit tehnic periodic.

**Bun pentru:** linkurile externe, singura parte a auditului pe care Google nu o arată complet.

## În ce ordine le folosești

1. **Auditul gratuit LUNAR** pentru imaginea de ansamblu și priorități.
2. **Search Console** pentru indexare și căutări reale.
3. **PageSpeed Insights** pe primele cinci pagini ca trafic.
4. **Screaming Frog** pentru titluri, descrieri și erori pe tot site-ul.
5. **Testul pentru rezultate îmbogățite** pe prima pagină și pe paginile de servicii.
6. **Ahrefs Webmaster Tools** pentru linkuri, o dată pe trimestru.

Pașii detaliați, cu ce verifici la fiecare, sunt în ghidul [cum faci un audit SEO](/resurse/cum-faci-un-audit-seo).

> **Atenție** Uneltele găsesc probleme, nu le prioritizează pentru afacerea ta. O imagine prea mare pe prima pagină contează mai mult decât zece avertismente pe pagini pe care nu intră nimeni. Ghidul despre [cum citești un raport de audit](/resurse/raport-audit-seo-cum-il-citesti) te ajută să alegi ce repari întâi.`,
  faq: [
    ["Care este cel mai bun instrument gratuit pentru audit de site?", "Nu există unul care să facă tot. Google Search Console e obligatoriu pentru date reale despre indexare și căutări. Pentru o imagine de ansamblu rapidă, explicată pe înțeles, auditul de site gratuit LUNAR verifică viteza, SEO-ul tehnic și mobilul în 60 de secunde."],
    ["Pot face audit SEO gratuit fără să instalez nimic?", "Da. Auditul LUNAR, PageSpeed Insights, Search Console și Testul pentru rezultate îmbogățite rulează în browser. Doar Screaming Frog se instalează pe calculator."],
    ["Câte pagini analizează gratuit Screaming Frog?", "Versiunea gratuită analizează până la 500 de URL-uri pe o rulare, suficient pentru majoritatea site-urilor de prezentare. Licența plătită ridică limita și deblochează setări avansate."],
    ["Mai există testul Google pentru site optimizat pentru mobil?", "Nu. Google a retras testul separat pentru mobil. Varianta de mobil o verifici acum cu Lighthouse sau PageSpeed Insights, pe setarea de mobil."],
    ["Pot verifica gratuit site-ul altei firme?", "Da, cu uneltele care nu cer verificarea proprietății: auditul LUNAR, PageSpeed Insights, Lighthouse, Testul pentru rezultate îmbogățite și Screaming Frog. Search Console, Bing Webmaster Tools și Ahrefs Webmaster Tools funcționează doar pentru site-urile tale."],
  ],
};

export default a;
