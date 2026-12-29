import type { Article } from "./types";

const a: Article = {
  body: `Site-ul tău WordPress afișează reclame ciudate, redirecționează vizitatorii spre alte site-uri, Google arată un avertisment roșu sau hostingul ți-a suspendat contul. E foarte probabil ca site-ul să fi fost spart. Mai jos ai ce faci în primele 24 de ore, în ordinea corectă, și cum previi să se repete.

## Semne că site-ul a fost spart

- Vizitatorii sunt trimiși spre alte site-uri, mai ales de pe telefon.
- Apar pagini, linkuri sau texte pe care nu le-ai creat (des, în alte limbi).
- Google afișează „Acest site poate fi compromis” sau Chrome blochează accesul.
- Search Console îți trimite un mesaj despre probleme de securitate.
- Hostingul îți suspendă contul pentru trimitere de spam sau malware.
- Nu te mai poți autentifica în panoul de administrare.

## Primele 24 de ore, pas cu pas

### 1. Nu șterge nimic în grabă

Fă întâi o copie a site-ului așa cum e (fișiere și bază de date), chiar dacă e infectat. Îți trebuie pentru analiză și ca să nu pierzi conținutul.

### 2. Schimbă toate parolele

Panoul WordPress (toți administratorii), contul de hosting, FTP sau SFTP, baza de date și emailul asociat contului. Șterge utilizatorii administratori pe care nu îi recunoști.

### 3. Anunță hostingul

Firma de hosting poate avea scanări și copii de siguranță de dinainte de atac. Întreabă de la ce dată există o copie curată.

### 4. Curăță sau restaurează

- **Dacă ai o copie curată recentă**: restaurează-o, apoi actualizează imediat WordPress, tema și pluginurile.
- **Dacă nu ai**: curățarea manuală înseamnă verificarea fișierelor modificate, a bazei de date și a utilizatorilor. Pentru cine nu e tehnic, e o muncă de specialist.

### 5. Actualizează tot și elimină ce nu folosești

Majoritatea atacurilor intră prin pluginuri sau teme neactualizate. Actualizează tot și șterge pluginurile și temele inactive.

### 6. Cere Google să verifice din nou

După curățare, în Search Console, la Probleme de securitate, ceri o revizuire. Avertismentul dispare după ce Google confirmă că site-ul e curat.

## Cum previi un nou atac

- **Actualizări** săptămânale pentru WordPress, temă și pluginuri.
- **Mai puține pluginuri**, doar de la surse de încredere.
- **Parole unice** și autentificare în doi pași pentru administratori.
- **Copii de siguranță zilnice**, păstrate în afara serverului.
- **Monitorizare**: să afli de problemă înaintea clienților.

Dacă nu ai cine să facă actualizările, serviciul de [mentenanță și securitate WordPress](/mentenanta-website) le preia, cu backup și monitorizare. Costurile din piață sunt în ghidul [cât costă mentenanța unui site](/resurse/cat-costa-mentenanta-unui-site).

## Când merită să schimbi platforma

Dacă site-ul a fost spart de mai multe ori, dacă nimeni nu se ocupă de actualizări sau dacă reparația costă aproape cât un site nou, e momentul să te gândești la mutare. Un site fără plugin-uri de întreținut, cu actualizări și backup incluse, elimină cea mai mare parte din risc.

La LUNAR, mutarea e gratuită: preluăm conținutul, păstrăm adresele importante cu redirecționări și lansăm site-ul nou în 10 zile lucrătoare. Detalii în [migrare website](/migrare-website) și în [cum schimbi furnizorul fără să pierzi trafic](/resurse/schimbi-furnizorul-web-fara-sa-pierzi-trafic).

> **Pe scurt** Fă o copie, schimbă toate parolele, anunță hostingul, restaurează sau curăță, actualizează tot și cere revizuirea în Search Console. Apoi pune actualizările și copiile de siguranță pe pilot automat sau mută site-ul pe o platformă întreținută.

Dacă repararea costă mai mult decât un site nou, vezi [refacerea site-ului](/refacere-site) și ce include [mentenanța lunară](/mentenanta-site).
`,
  faq: [
    ["Cum îmi dau seama că site-ul WordPress a fost spart?", "Semnele obișnuite sunt redirecționări spre alte site-uri, pagini sau linkuri pe care nu le-ai creat, avertismente Google sau Chrome, mesaje de securitate în Search Console și suspendarea contului de hosting."],
    ["Ce fac primul când site-ul e spart?", "Faci o copie a site-ului așa cum e, apoi schimbi toate parolele (WordPress, hosting, FTP, bază de date, email) și anunți firma de hosting."],
    ["De ce sunt sparte site-urile WordPress?", "Cel mai des prin pluginuri sau teme neactualizate, parole slabe și conturi de administrator uitate."],
    ["Cât durează să dispară avertismentul Google?", "După ce cureți site-ul și ceri revizuirea în Search Console, Google verifică din nou de obicei în câteva zile."],
    ["Merită să mut site-ul după un atac?", "Dacă atacurile se repetă, dacă nimeni nu face actualizările sau dacă reparația costă aproape cât un site nou, mutarea pe o platformă întreținută e de obicei mai ieftină pe termen lung."],
  ],
};

export default a;
