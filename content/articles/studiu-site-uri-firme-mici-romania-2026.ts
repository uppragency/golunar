import type { Article } from "./types";

const a: Article = {
  body: `Am măsurat cu Google Lighthouse prima pagină a 20 de site-uri de firme mici din România, analizate prin serviciul nostru de audit gratuit între 27 noiembrie și 11 decembrie 2026. Majoritatea sunt magazine online; restul sunt site-uri de prezentare pentru servicii B2B. Rezultatul e consistent: SEO-ul tehnic de bază e de obicei în regulă, dar viteza pe telefon e problema care costă cele mai multe vânzări.

## Rezultatele pe scurt

| Ce am măsurat | Rezultat |
|---|---|
| Scorul mediu de viteză pe mobil | 52 din 100 (median 51) |
| Site-uri cu viteză bună pe mobil (90 sau peste) | 1 din 20 |
| Site-uri cu viteză slabă pe mobil (sub 50) | 9 din 20 |
| Timpul median până apare conținutul principal (LCP) | 5,7 secunde (ținta Google: sub 2,5) |
| Site-uri peste ținta Google la LCP | 19 din 20 |
| Site-uri peste 4 secunde la LCP | 16 din 20 |
| Scorul median SEO Lighthouse | 100 din 100 |
| Scorul median de accesibilitate | 89 din 100 |
| Site-uri cu text greu de citit (contrast insuficient) | 18 din 20 |

## 1. Viteza pe mobil e problema principală

Doar un site din 20 are un scor de viteză bun pe telefon. Jumătate sunt sub 50, adică în zona pe care Google o consideră slabă. Timpul median până apare conținutul principal e de 5,7 secunde, de peste două ori ținta Google de 2,5 secunde, iar 16 din 20 de site-uri trec de 4 secunde.

Cauzele sunt aceleași aproape peste tot:

- **Pagini grele.** Greutatea mediană a primei pagini e de 2,8 MB, iar 9 din 20 trec de 3 MB. Un caz extrem avea peste 70 MB, din cauza imaginilor neoptimizate.
- **Scripturi care blochează pagina.** Timpul median de blocare a fost de 743 ms, de aproape patru ori pragul de 200 ms considerat bun. Vinovații obișnuiți: chat, pixeli de reclame, pluginuri și slidere.
- **Servere lente.** La 5 din 20 de site-uri, serverul a răspuns în peste 800 ms, înainte ca pagina să înceapă să se încarce.

Vestea bună: stabilitatea vizuală e în regulă. Doar 2 site-uri din 20 „sar” vizibil în timpul încărcării (CLS peste 0,1).

Cum se repară fiecare cauză explicăm în [de ce se încarcă greu site-ul](/resurse/de-ce-se-incarca-greu-site-ul).

## 2. SEO-ul tehnic arată bine în scor, dar are goluri

Scorul SEO Lighthouse are o mediană de 100. Testul nostru, mai strict, găsește însă probleme care nu scad mult scorul, dar contează în rezultatele Google:

| Problemă | Site-uri |
|---|---|
| Imagini cu text alternativ gol sau lipsă | 14 din 20 |
| Meta description lipsă sau cu lungime nepotrivită | 9 din 20 |
| Niciun titlu H1 sau mai multe titluri H1 | 9 din 20 |
| Fără date structurate | 6 din 20 |
| Titlul paginii lipsă sau prea lung | 5 din 20 |
| Fără previzualizare la distribuire (Open Graph) | 3 din 20 |

Doar un site din 20 a trecut toate verificările noastre.

## 3. Accesibilitatea: contrastul e problema universală

Scorul median de accesibilitate e de 89, aparent bun. Dar 18 din 20 de site-uri au text cu contrast insuficient: prețuri în verde deschis sau portocaliu pe alb, text gri pe fundal deschis, etichete colorate greu de citit în lumină puternică. La 13 din 20, există linkuri fără nume, de obicei iconițe de rețele sociale sau coș fără etichetă.

Pentru magazinele online care nu sunt microîntreprinderi, accesibilitatea e și o obligație legală din iunie 2025. Detalii în [accesibilitatea site-ului și Legea 232/2022](/resurse/accesibilitate-site-legea-232-2022).

## 4. Ce am văzut în analizele de design

În analizele complete făcute manual pe aceleași site-uri, aceleași probleme apar iar și iar:

- **Bannerul de cookie-uri acoperă primul ecran.** Am măsurat între 12% și 69% din ecranul telefonului acoperit la prima vizită.
- **Primul ecran nu spune ce vinzi și cui.** Slogan general, carusel care se schimbă singur sau titlu în engleză.
- **Prețurile apar târziu.** La unele magazine, primul preț apare abia după 3 sau 4 ecrane de derulat pe telefon.
- **Formulare care nu funcționează.** Am găsit un formular de cerere de ofertă care nu trimitea nimic.

Exemple anonimizate, cu ce am găsit și ce am recomandat, sunt în [analize de site făcute: 8 exemple](/resurse/analize-site-exemple).

## Platformele folosite

| Platformă | Site-uri |
|---|---|
| WordPress cu WooCommerce | 5 |
| Cod propriu sau altă platformă | 4 |
| PrestaShop | 3 |
| WordPress fără magazin | 2 |
| Gomag | 2 |
| MerchantPro | 2 |
| OpenCart | 1 |
| Nedetectată | 1 |

Problemele de viteză au apărut pe toate platformele. Diferența o face felul în care e construit și întreținut site-ul, nu platforma în sine.

Comparații utile: [LUNAR vs WordPress](/resurse/lunar-vs-wordpress) și [LUNAR vs Wix](/resurse/lunar-vs-wix).

## Metodologie

- **Eșantion:** prima pagină a 20 de site-uri de firme mici din România, pentru care s-a cerut o analiză prin auditul gratuit LUNAR între 27 noiembrie și 11 decembrie 2026. Am exclus site-ul propriu.
- **Măsurare:** Google Lighthouse 13.8, pe 11 decembrie 2026, pe un telefon simulat, cu conexiune mobilă simulată. Rezultatele de laborator pot diferi de cele ale vizitatorilor reali.
- **Verificări SEO proprii:** pe codul HTML al primei pagini, cu aceleași reguli ca în auditul gratuit.
- **Limite:** eșantionul e mic și nu e reprezentativ statistic pentru toate firmele din România. Firmele care cer un audit au, probabil, mai des probleme decât media. Nu publicăm numele site-urilor.

Vom actualiza studiul pe măsură ce eșantionul crește.

## Cum afli unde e site-ul tău

[Auditul de site gratuit](/audit) rulează aceleași verificări pe site-ul tău în 60 de secunde, iar în 24 de ore primești pe email analiza completă, cu capturi și ordinea în care să repari.

> **Pe scurt** Din 20 de site-uri de firme mici analizate, 19 se încarcă prea încet pe telefon, 18 au text greu de citit, iar doar unul a trecut toate verificările SEO. Viteza pe mobil e cea mai mare oportunitate pierdută.`,
  faq: [
    ["Cât de rapide sunt site-urile firmelor mici din România?", "În eșantionul nostru de 20 de site-uri, scorul mediu de viteză pe mobil a fost de 52 din 100, iar timpul median până la afișarea conținutului principal a fost de 5,7 secunde, față de ținta Google de 2,5 secunde. Doar un site a avut un scor bun."],
    ["Care e cea mai frecventă problemă a site-urilor de firme mici?", "Viteza slabă pe telefon, cauzată de pagini grele, scripturi care blochează încărcarea și servere lente. Urmează contrastul insuficient al textului și imaginile fără text alternativ."],
    ["Cum a fost făcut studiul?", "Am măsurat cu Google Lighthouse 13.8, pe 11 decembrie 2026, prima pagină a 20 de site-uri analizate prin auditul gratuit LUNAR, pe un telefon simulat, și am adăugat verificările noastre SEO pe codul paginii."],
    ["Studiul este reprezentativ pentru toate firmele din România?", "Nu. Eșantionul e mic și include firme care au cerut un audit, deci probabil cu mai multe probleme decât media. Rezultatele arată tendințe, nu valori statistice pentru toată piața."],
    ["Cum verific site-ul firmei mele?", "Cu auditul gratuit LUNAR: viteză pe mobil, SEO tehnic și ce repari întâi, în 60 de secunde, plus o analiză completă pe email în 24 de ore."],
  ],
};

export default a;
