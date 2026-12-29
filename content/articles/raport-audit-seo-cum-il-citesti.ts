import type { Article } from "./types";

const a: Article = {
  body: `Ai primit un raport de audit SEO cu scoruri colorate, zeci de avertismente și termeni ca LCP, canonical sau CLS. Întrebarea reală e simplă: ce repari întâi și ce poate aștepta? Majoritatea rapoartelor nu răspund la asta, pentru că listează tot cu aceeași importanță.

Ghidul de mai jos te învață să citești orice raport, de la o agenție, dintr-o unealtă sau din [auditul de site gratuit LUNAR](/audit), și să-l transformi într-o listă scurtă de acțiuni.

## Cele patru scoruri, explicate

Aproape orice raport pornește de la scorurile Google Lighthouse, pe o scară de la 0 la 100:

| Scor | Ce măsoară | Ce înseamnă pentru tine |
|---|---|---|
| Performanță | Cât de repede se încarcă și reacționează pagina pe mobil | Clienții pleacă dacă așteaptă |
| SEO | Elementele tehnice de bază pentru Google | Google te înțelege sau nu |
| Accesibilitate | Contrast, texte alternative, etichete la butoane | Toți vizitatorii pot folosi site-ul |
| Bune practici | HTTPS, erori în cod, biblioteci vechi | Site sigur și întreținut |

Pragurile Google sunt aceleași la toate: **90 până la 100 e bun**, **50 până la 89 e de îmbunătățit**, **sub 50 e slab**.

Două lucruri de știut:

- **Scorul de performanță variază** cu câteva puncte de la un test la altul, în funcție de server și rețea. Nu te agăța de 87 față de 91. Contează zona în care ești și problemele listate.
- **Un SEO de 100 nu înseamnă că ești pe prima pagină.** Înseamnă doar că elementele tehnice de bază sunt la locul lor. Conținutul și autoritatea nu intră în acest scor.

## Indicatorii de viteză

Sub scorul de performanță găsești indicatorii care contează pentru Google:

- **LCP**: cât durează până apare conținutul principal. Bun sub 2,5 secunde. De obicei e vina unei imagini mari sau a unui server lent.
- **CLS**: cât sare pagina în timpul încărcării. Bun sub 0,1. Apare când imaginile, fonturile sau bannerele nu au spațiu rezervat.
- **TBT**: cât timp e blocată pagina de scripturi. Bun sub 200 ms în testul de laborator. Îl cauzează scripturile externe: chat, pixeli, pluginuri.
- **INP**: cât de repede răspunde pagina la click-uri, măsurat la vizitatori reali. Bun sub 200 ms. Apare doar dacă site-ul are suficient trafic.

Dacă vrei să înțelegi cauzele în detaliu, ghidul [de ce se încarcă greu site-ul](/resurse/de-ce-se-incarca-greu-site-ul) le ia pe rând.

## Cum ordonezi problemele

Pune fiecare problemă din raport în una din trei categorii, după două întrebări: **împiedică Google sau clientul?** și **pe ce pagini apare?**

### Urgent: repari în aceeași săptămână

- Pagini importante cu **noindex** sau blocate în robots.txt.
- Site-ul fără **HTTPS** sau cu avertisment de securitate în browser.
- **Erori 404** pe pagini care aveau trafic sau linkuri.
- **LCP peste 4 secunde** pe prima pagină sau pe paginile de servicii.
- Formularul de contact sau butonul de comandă **nu funcționează** pe mobil.

### Important: repari în luna asta

- Titluri sau descrieri **lipsă ori duplicate** pe paginile principale.
- Mai multe **H1** sau niciunul.
- **Adrese canonice** greșite.
- **Imagini neoptimizate** pe paginile cu trafic.
- Lipsa **datelor structurate** pentru firmă (Organization sau LocalBusiness).

### De îmbunătățit: când ai timp

- Texte alternative lipsă la imagini decorative.
- Avertismente de contrast minore.
- Biblioteci JavaScript vechi care nu produc erori.
- Probleme pe pagini fără trafic și fără rol în vânzări.

> **Regula care contează** O problemă pe prima pagină și pe paginile de servicii valorează mai mult decât aceeași problemă pe zece pagini pe care nu intră nimeni. Verifică în Search Console, la Performanță, care pagini aduc afișări și click-uri, și începe cu ele.

## Avertismente pe care le poți ignora

Uneltele automate raportează uneori lucruri care nu te afectează:

- **„Meta description prea lungă”** cu câteva caractere. Google o scurtează sau o rescrie oricum.
- **„Pagină cu prea puțin text”** la pagina de contact sau la cele legale.
- **„Linkuri externe fără nofollow”** către furnizori, parteneri sau surse. E normal să ai linkuri externe.
- **„H2 lipsă”** pe pagini foarte scurte.
- **Diferențe mici de scor** între două teste făcute la câteva minute distanță.

## Cum transformi raportul în acțiuni

1. **Scrie maximum 10 probleme**, doar din categoriile urgent și important.
2. **Pentru fiecare, notează pagina**, problema și rezultatul așteptat. Exemplu: „Prima pagină, imaginea din primul ecran are 3 MB, LCP 5,2 s. Ținta: sub 2,5 s.”
3. **Estimează efortul**: o oră, o zi, o săptămână.
4. **Începe cu ce e urgent și rapid.** Apoi ce e important și rapid.
5. **Refă testul după reparații** și păstrează rapoartele, ca să vezi evoluția.

Dacă lista conține probleme care țin de platformă (o temă grea care nu se poate optimiza, lipsa variantei de mobil, o structură de adrese greșită), reparațiile pot costa mai mult decât un site nou. Ghidul [cât costă un audit SEO](/resurse/cat-costa-un-audit-seo) explică și când merită să refaci decât să repari.

> **Pe scurt** Citești scorurile pe zone (bun, de îmbunătățit, slab), nu la punct. Împarți problemele în urgent, important și de îmbunătățit, începi cu paginile care aduc trafic și refaci testul după fiecare rundă. Un [audit site gratuit](/audit) îți dă deja problemele ordonate după importanță.

Pentru un site WordPress, o parte din listă intră la [mentenanță lunară](/mentenanta-website).
`,
  faq: [
    ["Ce scor SEO e bun într-un audit?", "Pe scara Google Lighthouse, 90 până la 100 e bun, 50 până la 89 e de îmbunătățit, sub 50 e slab. Un scor SEO de 100 arată doar că elementele tehnice de bază sunt corecte, nu că site-ul e pe prima pagină."],
    ["De ce diferă scorul de viteză de la un test la altul?", "Testul de laborator rulează pe un server, cu o rețea simulată, iar rezultatul variază cu câteva puncte. Contează zona în care te afli și problemele listate, nu un punct în plus sau în minus."],
    ["Ce repar primul dintr-un raport de audit SEO?", "Ce împiedică Google sau clientul pe paginile care aduc trafic: pagini importante neindexate, lipsa HTTPS, erori 404 pe pagini cu trafic, încărcare foarte lentă pe mobil și formulare care nu funcționează."],
    ["Ce înseamnă LCP, CLS și TBT în raport?", "LCP e timpul până apare conținutul principal (bun sub 2,5 secunde). CLS măsoară cât sare pagina la încărcare (bun sub 0,1). TBT e timpul în care scripturile blochează pagina (bun sub 200 ms în testul de laborator)."],
    ["Pot ignora unele avertismente din raport?", "Da. Descrieri cu câteva caractere prea lungi, pagini de contact cu puțin text sau linkuri externe normale nu afectează poziția în Google. Concentrează-te pe problemele de pe paginile care aduc clienți."],
  ],
};

export default a;
