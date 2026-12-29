import type { Article } from "./types";

const a: Article = {
  body: `Un audit SEO înseamnă să verifici, punct cu punct, dacă Google poate găsi, înțelege și recomanda paginile site-ului tău. Nu ai nevoie de unelte scumpe ca să-l faci: cu instrumentele gratuite de la Google și cu o listă clară de verificări, un site de prezentare se auditează în una sau două ore.

În ghidul de mai jos ai ordinea corectă a pașilor, ce verifici la fiecare și cum îți dai seama dacă e o problemă reală sau doar zgomot. Dacă vrei rezultatul fără muncă manuală, [auditul de site gratuit LUNAR](/audit) face prima parte în 60 de secunde.

## Ce verifică un audit SEO

Un audit complet are patru părți. Le iei în ordinea asta, pentru că fiecare depinde de cea dinainte:

1. **Indexarea**: Google poate accesa și include paginile în rezultate?
2. **SEO tehnic**: titluri, descrieri, structură, adrese canonice, date structurate, HTTPS.
3. **Viteza și mobilul**: cât de repede se încarcă pagina pe telefon și dacă se folosește ușor.
4. **Conținutul și autoritatea**: răspunde pagina la ce caută oamenii și au alte site-uri motive să o recomande?

Nu are sens să optimizezi textele unei pagini pe care Google nu o indexează. De aceea începi mereu cu indexarea.

## Pasul 1: verifică indexarea

Caută pe Google **site:domeniultau.ro**. Numărul de rezultate e aproximativ, dar îți arată repede dacă lipsesc pagini importante sau dacă apar pagini care nu ar trebui să fie acolo (pagini de test, coșuri, filtre).

Apoi deschide **Google Search Console**, la Indexare, apoi Pagini. Aici vezi exact ce pagini sunt indexate și de ce altele nu sunt. Motivele frecvente:

- **Exclusă de eticheta noindex**: cineva a lăsat setarea de la faza de dezvoltare.
- **Blocată de robots.txt**: fișierul interzice accesul la o secțiune.
- **Duplicat fără canonică selectată de utilizator**: aceeași pagină există la mai multe adrese.
- **Accesată, dar neindexată**: Google a văzut pagina și a considerat-o prea slabă sau prea asemănătoare cu altele.

Verifică și fișierul **domeniultau.ro/robots.txt** și harta site-ului (**sitemap.xml**). Harta trebuie să conțină doar paginile pe care vrei să le vezi în Google și să fie trimisă în Search Console.

> **Regulă simplă** Dacă o pagină care aduce clienți nu e indexată, totul se oprește aici. Repari asta înainte de orice alt pas.

## Pasul 2: SEO tehnic pe fiecare pagină importantă

Ia paginile care contează (prima pagină, serviciile, produsele principale, contactul) și verifică la fiecare:

| Element | Ce verifici | Greșeala frecventă |
|---|---|---|
| Titlul (title) | Unic, cu cuvântul cheie la început, cam 50 până la 60 de caractere | Același titlu pe toate paginile |
| Meta description | Unică, cu beneficiul și un motiv de click, cam 150 de caractere | Lipsește, iar Google alege singur un fragment |
| H1 | Unul singur pe pagină, spune clar despre ce e pagina | Logo-ul sau un slogan pus ca H1 |
| Adresa canonică | Indică versiunea principală a paginii | Indică prima pagină de peste tot |
| HTTPS | Tot site-ul pe https, fără conținut mixt | Imagini sau scripturi încărcate pe http |
| Date structurate | Organization, LocalBusiness, Product sau FAQ, după caz, fără erori | Date copiate de pe alt site, cu informații greșite |
| Imagini | Text alternativ descriptiv, dimensiuni potrivite | Fișiere de câțiva MB urcate direct din telefon |
| Linkuri interne | Paginile importante primesc linkuri din meniu și din text | Pagini de servicii la care nu ajungi decât din căutare |

Datele structurate le verifici cu Testul pentru rezultate îmbogățite de la Google (search.google.com/test/rich-results). Titlurile și descrierile le vezi pe toate odată cu un crawler; [lista de instrumente gratuite](/resurse/instrumente-gratuite-audit-site) îți arată care se potrivește.

## Pasul 3: viteza și varianta de mobil

Google indexează site-urile după varianta de mobil, deci testul se face pe telefon, nu pe desktop. Deschide PageSpeed Insights (pagespeed.web.dev) și uită-te la indicatorii Core Web Vitals:

| Indicator | Ce măsoară | Bun | Slab |
|---|---|---|---|
| LCP | Cât durează până apare conținutul principal | sub 2,5 secunde | peste 4 secunde |
| INP | Cât de repede reacționează pagina la un click | sub 200 ms | peste 500 ms |
| CLS | Cât „sare” pagina în timp ce se încarcă | sub 0,1 | peste 0,25 |

Dacă site-ul are puțin trafic, PageSpeed nu are date reale și îți arată doar testul de laborator. Atunci te uiți la scorul de performanță și la TBT (timpul de blocare), care anunță probleme de reacție. Cauzele și soluțiile le găsești în ghidul despre [de ce se încarcă greu un site](/resurse/de-ce-se-incarca-greu-site-ul).

Pe mobil mai verifici, cu telefonul în mână: textul se citește fără zoom, butoanele se apasă ușor, nimic nu acoperă conținutul (bannere, pop-up-uri, chat).

## Pasul 4: conținutul

Aici auditul devine mai puțin tehnic și mai mult despre clienți. Pentru fiecare pagină importantă, întreabă:

- **Pentru ce căutare vrei să apară?** O pagină, un subiect principal. Dacă două pagini țintesc aceeași căutare, se încurcă între ele.
- **Răspunde complet?** Compară pagina ta cu primele trei rezultate din Google pentru aceeași căutare. Ce explică ele și tu nu?
- **Are dovezi?** Prețuri, exemple, poze reale, recenzii, date de contact. Google și clienții au încredere în pagini concrete.
- **E actualizată?** Prețuri vechi, oferte expirate și ani trecuți în titlu scad încrederea.

Search Console, la Performanță, îți arată căutările pentru care apari deja. Pagini cu multe afișări și puține click-uri au de obicei nevoie de un titlu și o descriere mai bune.

Compară paginile tale cu primele rezultate, după metoda din [analiza site-ului concurenței](/resurse/analiza-site-concurenta).

## Pasul 5: autoritatea și prezența locală

Pentru o firmă locală, două lucruri contează mult:

- **Profilul de companie Google**, completat, cu categorie corectă, program, poze și recenzii. Vezi [ghidul Google Business Profile](/resurse/google-business-profile-ghid).
- **Mențiuni și linkuri** din surse relevante: asociații, furnizori, presa locală, directoare serioase. Câteva linkuri bune valorează mai mult decât sute de linkuri din directoare necunoscute.

Detaliile pentru căutările din orașul tău sunt în [ghidul de SEO local](/resurse/seo-local-ghid).

## Checklist audit SEO

Copiază lista și bifează pe parcurs:

1. Paginile importante apar la căutarea site:domeniultau.ro
2. Search Console e configurat, iar harta site-ului e trimisă
3. Nicio pagină importantă nu are noindex și nu e blocată în robots.txt
4. Fiecare pagină are titlu și meta description unice
5. Un singur H1 pe pagină, clar și relevant
6. Adresele canonice indică versiunea corectă
7. Tot site-ul merge pe HTTPS, iar varianta cu www și cea fără duc la aceeași adresă
8. Paginile vechi sau mutate au redirecționare 301, nu eroare 404
9. Datele structurate trec testul Google fără erori
10. Imaginile au text alternativ și dimensiuni potrivite
11. LCP sub 2,5 secunde și CLS sub 0,1 pe mobil
12. Textul se citește pe telefon fără zoom
13. Fiecare pagină importantă țintește o singură căutare principală
14. Paginile de servicii primesc linkuri interne din meniu și din text
15. Profilul de companie Google este complet și verificat

## Cât de des faci un audit SEO

Pentru un site de prezentare, un audit complet o dată la șase luni e suficient, plus o verificare rapidă după orice schimbare mare: redesign, mutare pe alt hosting, schimbare de platformă. Dacă schimbi furnizorul, citește întâi [cum muți site-ul fără să pierzi trafic](/resurse/schimbi-furnizorul-web-fara-sa-pierzi-trafic).

> **Pe scurt** Pornești de la indexare, apoi SEO tehnic, viteză pe mobil, conținut și autoritate. Prima parte o faci gratuit, în 60 de secunde, cu [auditul de site gratuit](/audit). Pentru restul folosești checklist-ul de mai sus.`,
  faq: [
    ["Cum faci un audit SEO gratuit?", "Folosești Google Search Console pentru indexare, PageSpeed Insights pentru viteză, Testul pentru rezultate îmbogățite pentru datele structurate și un crawler gratuit pentru titluri și linkuri. Sau rulezi auditul gratuit LUNAR, care verifică viteza, SEO-ul tehnic și varianta de mobil în 60 de secunde."],
    ["Cât durează un audit SEO?", "Pentru un site de prezentare cu până la 20 de pagini, una sau două ore, dacă știi ce verifici. Pentru un magazin online cu mii de produse, câteva zile, pentru că problemele apar la nivel de șabloane și filtre."],
    ["Ce e mai important într-un audit SEO?", "Indexarea. Dacă Google nu include pagina în rezultate, titlurile, viteza și conținutul nu mai contează. După indexare vin SEO-ul tehnic, viteza pe mobil și conținutul."],
    ["Pot face singur un audit SEO fără cunoștințe tehnice?", "Da, pentru verificările de bază: indexare, titluri, descrieri, viteză și mobil. Reparațiile pot cere ajutor tehnic, mai ales la viteză și la redirecționări."],
    ["Care e diferența dintre audit SEO și audit de site?", "Auditul SEO se uită la ce vede Google. Un audit de site include și ce vede clientul: design, primul ecran, drumul până la comandă și elementele de încredere. Auditul LUNAR le acoperă pe amândouă."],
  ],
};

export default a;
