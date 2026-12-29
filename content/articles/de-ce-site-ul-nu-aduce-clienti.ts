import type { Article } from "./types";

const a: Article = {
  body: `Ai un site, dar telefonul nu sună și formularul e gol. De cele mai multe ori nu e o singură problemă, ci două sau trei care se adună. Mai jos ai cele 9 cauze pe care le găsim cel mai des în analizele noastre, cum îți dai seama dacă le ai și ce repari întâi.

## 1. Google nu te găsește

Dacă paginile importante nu sunt indexate sau nu țintesc ce caută clienții, nu ai vizitatori. Caută pe Google „site:domeniultau.ro” și verifică în Search Console ce pagini sunt indexate. Pașii compleți sunt în [cum faci un audit SEO](/resurse/cum-faci-un-audit-seo).

## 2. Site-ul se încarcă greu pe telefon

Vizitatorii de pe mobil pleacă dacă pagina nu apare în câteva secunde. Ținta Google e ca, pe mobil, conținutul principal să apară în sub 2,5 secunde. Cauzele obișnuite sunt imaginile prea mari și scripturile externe. Vezi [de ce se încarcă greu site-ul](/resurse/de-ce-se-incarca-greu-site-ul).

## 3. Primul ecran nu spune ce faci

Vizitatorul decide în câteva secunde dacă e în locul potrivit. Un slogan vag, o poză de stoc și un meniu lung îl fac să plece. Primul ecran trebuie să spună ce faci, pentru cine, unde și ce trebuie să facă acum. Ai modele în [cum scrii textele pentru site](/resurse/cum-scrii-textele-pentru-site).

## 4. Nu există un pas următor clar

Un buton „Contact” în meniu nu e suficient. Fiecare pagină trebuie să se termine cu o acțiune: sună, programează-te, cere ofertă. Pe mobil, telefonul și WhatsApp trebuie să fie la un deget distanță tot timpul.

## 5. Nu ai prețuri

Clienții care nu găsesc niciun preț orientativ sună la firma care îl afișează. Nu trebuie lista completă: prețuri de pornire și factorii care schimbă prețul sunt suficiente.

Ca exemplu, vezi cum sunt prezentate [prețurile noastre](/preturi).

## 6. Lipsesc dovezile

Recenzii, lucrări cu poze reale, certificări, ani de activitate, datele firmei. Fără ele, un site nou arată ca orice alt site. Strânge recenzii cu mesajele din [cum ceri recenzii Google](/resurse/cum-ceri-recenzii-google).

## 7. Formularul nu funcționează

Pare evident, dar îl găsim des: formulare care nu trimit nimic, emailuri care ajung în spam, numere de telefon greșite. Trimite un test din fiecare formular o dată pe lună.

## 8. Site-ul arată vechi sau nesigur

Lipsa HTTPS, design de acum zece ani, informații expirate (oferte vechi, an trecut în footer) scad încrederea. Clientul se întreabă dacă firma mai există.

## 9. Nu măsori nimic

Dacă nu știi câte cereri vin din site și de pe ce pagini, nu știi ce să repari. Urmărește formularele, apelurile și click-urile pe WhatsApp în Google Analytics.

Două exemple de campanii măsurate până la programare: [implanturi dentare](/promovare-google-ads/studii-de-caz/as-dental-implanturi) și [servicii juridice](/promovare-google-ads/studii-de-caz/documentar-stiri-juridice).

## Ce repari întâi

| Ordine | Problemă | De ce |
|---|---|---|
| 1 | Formulare și telefon care nu merg (7) | Pierzi clienți care deja vor să te contacteze |
| 2 | Primul ecran și pasul următor (3, 4) | Cel mai mare efect, cel mai mic efort |
| 3 | Viteza pe mobil (2) | Pierzi vizitatori înainte să vadă ceva |
| 4 | Prețuri și dovezi (5, 6) | Transformă vizitele în cereri |
| 5 | Google și măsurarea (1, 9) | Aduce mai mulți vizitatori și îți arată ce funcționează |

## Află în 60 de secunde unde ești

[Auditul de site gratuit](/audit) verifică viteza pe mobil, SEO-ul tehnic și problemele de bază, iar în 24 de ore primești pe email o analiză completă, cu capturi de pe site-ul tău și ordinea în care să repari.

> **Pe scurt** Un site care nu aduce clienți are de obicei o combinație de probleme: nu e găsit, e lent, nu spune clar ce faci, nu are pas următor, prețuri sau dovezi. Începe cu formularele, primul ecran și viteza pe mobil.

Verifică întâi dacă Google poate indexa site-ul, cu unealta [De ce nu apare site-ul meu în Google?](/unelte/verificare-indexare-google). Dacă problema e site-ul însuși, vezi [refacerea site-ului](/refacere-site).
`,
  faq: [
    ["De ce site-ul meu nu aduce clienți?", "Cele mai frecvente cauze sunt: Google nu îl găsește, se încarcă greu pe telefon, primul ecran nu spune clar ce faci, lipsește pasul următor, nu ai prețuri, lipsesc dovezile, formularul nu funcționează, site-ul arată vechi sau nu măsori nimic."],
    ["Cum verific dacă site-ul meu are probleme?", "Rulează un audit gratuit pentru viteză și SEO tehnic, verifică în Search Console ce pagini sunt indexate și trimite un test din fiecare formular."],
    ["Ce repar primul pe un site care nu aduce clienți?", "Formularele și numărul de telefon, apoi primul ecran și butonul de acțiune, apoi viteza pe mobil. Acestea au cel mai mare efect cu cel mai mic efort."],
    ["Câte cereri ar trebui să aducă un site?", "Depinde de domeniu și de trafic. Mai important e să măsori cererile lunar și să compari după fiecare îmbunătățire."],
    ["Trebuie să refac site-ul de la zero?", "Nu întotdeauna. Multe probleme se repară pe site-ul existent. Refacerea merită când platforma e lentă, nu se poate edita sau nu are variantă de mobil."],
  ],
};

export default a;
