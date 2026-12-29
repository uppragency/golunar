import type { PlanCode } from "@/lib/plans";

/**
 * Conținutul extins al paginilor pe industrii (exemple, prețuri pe situații, reguli, întrebări, ghiduri).
 * Exemplele sunt ilustrative și marcate ca atare pe pagină; proiectele reale apar doar la `real`.
 */
export type Depth = {
  /** Căutare → pagina de pe site care răspunde → ce trebuie să conțină. Exemple de formulări, fără volume. */
  searches: [query: string, page: string, content: string][];
  sample?: { h: string; intro: string; items: [string, string][] };
  /** Situație tipică → planul potrivit → de ce. Costul pe 12 luni se calculează din lib/plans. */
  scenarios?: [situation: string, plan: PlanCode, why: string, addon?: "local" | "lang"][];
  rules?: { h: string; p?: string[]; ul: string[]; note: string; sources?: [string, string][] };
  mistakes?: string[];
  real?: { text: string; links: [string, string][] };
  faq?: [string, string][];
  guides: [href: string, label: string][];
};

export const DEPTH: Record<string, Depth> = {
  "site-avocat": {
    searches: [
      ["avocat divorț [oraș]", "Dreptul familiei", "Pașii unui divorț la notar sau în instanță, actele necesare, cum decurge prima consultație."],
      ["avocat penal urgent", "Drept penal", "Telefon vizibil pe mobil, ce faci dacă ești chemat la audieri, programul pentru urgențe."],
      ["recuperare creanțe firmă", "Drept comercial", "Etapele de la somație la executare și documentele pe care le aduce clientul."],
      ["contestație concediere termen", "Dreptul muncii", "Răspuns clar despre termene, cu trimitere la lege și invitație la consultație."],
      ["cât costă o consultație la avocat", "Consultație și onorarii", "Cum se stabilește onorariul, durata consultației și ce primește clientul la final."],
    ],
    sample: {
      h: "Exemplu: cum arată o pagină de arie de practică",
      intro: "Structura de mai jos este un exemplu pentru „Dreptul familiei”. O folosim ca punct de pornire și o adaptăm cabinetului tău.",
      items: [
        ["Titlul", "„Avocat dreptul familiei în [oraș]”, nu „Servicii juridice complete”. Clientul trebuie să se recunoască din prima secundă."],
        ["Primul paragraf", "Situațiile de care te ocupi, pe înțelesul clientului: divorț, custodie, pensie de întreținere, partaj."],
        ["Cum decurge", "Trei sau patru pași, de la consultație la soluționare, cu ce se întâmplă la fiecare."],
        ["Ce acte pregătești", "O listă scurtă. Scade numărul de telefoane și face prima întâlnire mai utilă."],
        ["Cine se ocupă", "Avocatul, baroul din care face parte și experiența în domeniu."],
        ["Programarea", "Formular scurt, fără detalii sensibile despre caz, plus telefon."],
      ],
    },
    scenarios: [
      ["Avocat titular, cabinet individual, două sau trei arii de practică", "essential", "Site complet, formular de consultație și email pe domeniu. O îmbunătățire pe lună ajunge pentru un articol sau o pagină nouă."],
      ["Cabinet cu clienți în special din oraș", "essential", "Adaugi optimizarea lunară a profilului Google, pentru căutările din hartă.", "local"],
      ["Societate de avocați cu mai multe arii de practică", "growth", "SEO pentru fiecare arie, vizibilitate în răspunsurile AI și măsurarea cererilor de consultație."],
    ],
    rules: {
      h: "Reguli de publicitate care afectează site-ul",
      p: ["Pagina web și domeniul de internet se numără printre formele de publicitate permise avocaților. Contează însă cum sunt scrise și ce nume alegi."],
      ul: [
        "Numele domeniului: termenii generici sunt permiși doar alături de denumirea formei de exercitare a profesiei sau de inițialele ei. Un domeniu format numai din termeni generici, de tipul „avocat” plus oraș, este interzis (Decizia UNBR nr. 125/2024).",
        "Informațiile trebuie să fie veridice și corecte, fără comparații cu alți avocați și fără formulări înșelătoare sau ambigue.",
        "Aceeași decizie tratează și paginile din rețelele sociale și reclamele online: nu pot folosi exclusiv termeni generici, fără numele formei de exercitare.",
        "Formularul nu ar trebui să ceară detalii sensibile despre caz. Le discuți la consultație.",
      ],
      note: "Aplicăm aceste reguli când scriem textele și alegem domeniul. Verificarea finală îți aparține, iar pentru cazuri neclare întreabă baroul.",
      sources: [["Decizia UNBR nr. 125/2024 (PDF)", "https://www.unbr.ro/wp-content/uploads/2025/05/01_08_Anexa-08_Decizie-interpretativa-125-2024_publicitate.pdf"]],
    },
    mistakes: [
      "O singură pagină „Servicii” cu zece domenii enumerate. Google nu are ce să afișeze pentru fiecare.",
      "Texte scrise în limbaj de instanță. Clientul caută „cum mă despart”, nu „desfacerea căsătoriei”.",
      "Lipsa unei informații despre onorariu. Nu trebuie un preț fix, ci modul în care se stabilește.",
      "Articole preluate din legislație, fără explicație și fără dată de actualizare.",
    ],
    faq: [
      ["Ce domeniu pot alege pentru cabinetul de avocatură?", "Unul care conține denumirea formei de exercitare a profesiei sau inițialele ei, de exemplu numele titularului. Domeniile formate doar din termeni generici, ca „avocat” plus orașul, sunt interzise prin Decizia UNBR nr. 125/2024."],
      ["Pot publica onorariile pe site?", "Poți explica modul de calcul și ce include o consultație. Dacă vrei să afișezi sume, verifică formularea cu baroul, ca informația să fie corectă și neechivocă."],
      ["Pot afișa recenzii de la clienți?", "E un subiect delicat, din cauza confidențialității și a regulilor de publicitate. Recomandăm să nu publici detalii despre cauze și să ceri punctul de vedere al baroului înainte."],
      ["Un avocat are nevoie de blog?", "Doar dacă îl actualizezi. Cinci articole bune, care răspund la întrebările primite des la consultație, aduc mai mult decât cincizeci de știri juridice copiate."],
    ],
    guides: [["/resurse/obligatii-legale-site-firma", "Ce obligații legale are site-ul unei firme"], ["/resurse/cum-scrii-textele-pentru-site", "Cum scrii textele pentru site"], ["/resurse/cum-apari-in-chatgpt", "Cum apari în răspunsurile ChatGPT"], ["/email-pe-domeniu", "Email pe domeniul cabinetului"]],
  },
  "site-firma-contabilitate": {
    searches: [
      ["contabilitate SRL preț", "Pachete contabilitate SRL", "Ce include fiecare pachet, de la ce sumă pornește și ce schimbă prețul."],
      ["contabil PFA [oraș]", "Contabilitate PFA", "Diferența dintre sistem real și normă de venit, documentele cerute, prețul de pornire."],
      ["înființare SRL acte necesare", "Înființare firmă", "Pașii, lista de acte și ce urmează după înregistrare."],
      ["schimbare contabil", "Preluare contabilitate", "Ce documente ceri de la contabilul vechi și cum decurge predarea."],
      ["salarizare externalizată", "Salarizare și resurse umane", "Ce acte se întocmesc lunar, termenele și prețul pe angajat."],
    ],
    sample: {
      h: "Exemplu: calculatorul de ofertă, pas cu pas",
      intro: "Un exemplu ilustrativ de calculator. Regulile și sumele le stabilești tu, noi le punem în pagină.",
      items: [
        ["1. Tipul firmei", "SRL micro, SRL plătitor de impozit pe profit, PFA sau ONG."],
        ["2. Plătitor de TVA", "Da sau nu. E una dintre diferențele care schimbă cel mai mult volumul de muncă."],
        ["3. Documente pe lună", "Praguri simple: până la 20, între 20 și 50, peste 50."],
        ["4. Angajați", "Numărul de persoane pentru care faci statul de plată."],
        ["5. Rezultatul", "Un preț orientativ, cu mențiunea că oferta finală vine după o discuție."],
        ["6. Datele firmei", "Clientul introduce CUI-ul, iar denumirea și adresa se completează automat."],
      ],
    },
    scenarios: [
      ["Contabil independent sau birou mic, clienți din recomandări", "essential", "Servicii, pachete, formular cu preluare după CUI și listele de documente."],
      ["Birou care vrea clienți din oraș și din Google Maps", "essential", "Același site, plus optimizarea lunară a profilului Google.", "local"],
      ["Firmă cu echipă, care vrea constant clienți noi", "growth", "SEO pe servicii, articole despre termene, calculator de ofertă și măsurarea cererilor."],
    ],
    rules: {
      h: "Ce informații dau încredere unui antreprenor",
      ul: [
        "Calitatea de membru CECCAR, cu numele persoanelor autorizate, nu doar sigla.",
        "Ce se întâmplă dacă apare o greșeală: cine răspunde și dacă există asigurare de răspundere profesională.",
        "Cum se trimit documentele: email, aplicație, curier. Și până la ce dată din lună.",
        "În cât timp răspunzi la o întrebare. E una dintre primele întrebări ale unui client nou.",
        "Cum protejezi datele: acces, copii de siguranță, cine le vede.",
      ],
      note: "Pentru pagina de termene fiscale, tu validezi datele. Legislația se schimbă des, iar un termen greșit strică încrederea mai mult decât lipsa paginii.",
    },
    mistakes: [
      "„Prețuri negociabile” în loc de un preț de pornire. Vizitatorul pleacă la următorul rezultat.",
      "Știri fiscale copiate, fără dată. Ajung depășite în câteva luni.",
      "Formular care cere doar numele și mesajul. Urmează trei emailuri până afli dacă firma e plătitoare de TVA.",
      "Aceeași pagină pentru PFA și SRL, deși au întrebări diferite.",
    ],
    faq: [
      ["Ar trebui să afișez prețurile pe site?", "Da, măcar prețul de pornire al fiecărui pachet și ce îl modifică: numărul de documente, TVA, angajați. Filtrezi cererile nepotrivite și scurtezi discuțiile despre preț."],
      ["Cum mă găsesc firmele nou înființate?", "Printr-o pagină despre înființare firmă, care continuă firesc cu pachetul de contabilitate, și prin profilul Google Business. Cine înființează o firmă are nevoie de contabil imediat."],
      ["Pot primi documente prin site?", "Un formular simplu de încărcare este posibil, dar pentru documente contabile recomandăm aplicația sau spațiul securizat pe care îl folosești deja, legat din site."],
      ["De câte pagini are nevoie o firmă de contabilitate?", "Șase până la opt sunt suficiente la început: acasă, trei sau patru servicii, prețuri, despre noi și contact. Restul se adaugă lunar, după întrebările primite."],
    ],
    guides: [["/resurse/site-pentru-pfa", "Site pentru PFA: ce îți trebuie"], ["/site-firma-noua", "Site pentru firmă nouă"], ["/resurse/seo-local-ghid", "SEO local, pas cu pas"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"]],
  },
  "site-restaurant": {
    searches: [
      ["restaurant [cartier] meniu", "Meniu", "Preparatele ca text, pe categorii, cu preț și gramaj. Nu PDF și nu poză."],
      ["restaurant cu terasă [oraș]", "Terasă și locație", "Poze reale, număr de locuri, program și dacă se acceptă animale."],
      ["restaurant botez [oraș]", "Evenimente private", "Capacitate, meniuri de eveniment cu preț pe persoană, formular cu data."],
      ["meniul zilei [cartier]", "Meniul zilei", "Meniul curent, intervalul orar și prețul. Pagina se actualizează, adresa rămâne aceeași."],
      ["rezervare masă [nume restaurant]", "Rezervări", "Data, ora, numărul de persoane și telefonul pentru grupuri."],
    ],
    sample: {
      h: "Exemplu: un preparat, scris corect în meniul online",
      intro: "Exemplu ilustrativ pentru un singur fel. Așa arată informația utilă pentru client și citibilă pentru Google.",
      items: [
        ["Denumire și gramaj", "Papanași cu smântână și dulceață de afine, 300 g"],
        ["Preț", "Afișat lângă denumire, în lei"],
        ["Ingrediente", "În ordinea descrescătoare a cantității"],
        ["Alergeni", "Evidențiați în lista de ingrediente: gluten, ouă, lapte"],
        ["Valori nutriționale", "La un clic distanță, ca meniul să rămână ușor de parcurs"],
        ["Poză", "Una reală, făcută la voi, comprimată pentru telefon"],
      ],
    },
    scenarios: [
      ["Cafenea sau bistro cu o locație și meniu stabil", "essential", "Meniu online, program, hartă, rezervare prin formular sau telefon."],
      ["Restaurant în zonă turistică", "essential", "Meniul și paginile principale și în engleză.", "lang"],
      ["Restaurant cu meniu de sezon și evenimente", "growth", "Două îmbunătățiri pe lună, pagini pentru botezuri și corporate, SEO local și măsurarea rezervărilor."],
    ],
    rules: {
      h: "Ce trebuie să conțină meniul online",
      p: ["Ordinul ANPC nr. 201/2022 stabilește ce informații primește clientul despre preparate. Cerințele se aplică și meniului folosit pentru comenzi online."],
      ul: [
        "Denumirea preparatului, cantitatea netă și prețul.",
        "Lista de ingrediente, în ordinea descrescătoare a cantității, cu aditivii menționați.",
        "Alergenii, evidențiați vizibil față de restul ingredientelor.",
        "Declarația nutrițională.",
        "La comanda online, informațiile complete trebuie să fie disponibile înainte de plată.",
      ],
      note: "Noi construim meniul cu toate aceste câmpuri. Datele despre rețete le dai tu și răspunzi de corectitudinea lor. Pentru detalii, verifică textul ordinului sau întreabă ANPC.",
      sources: [["Ghid despre Ordinul ANPC 201/2022, InfoCons", "https://infocons.ro/infocons-te-informeaza-cu-privire-la-ordinul-anpc-201-2022-ghid-ordin-201-19-04-2022-privind-furnizarea-de-informatii-la-comercializarea-produselor-finite-mancarurilor-furnizate-de-unitatile-de-re/"], ["Ghid ANPC pentru alimentație publică, 2024 (PDF)", "https://anpc.ro/wp-content/uploads/2024/04/Ghid-de-bune-practici-alimentatie-publica-versiune-actualizata-2024.pdf"]],
    },
    mistakes: [
      "Meniul PDF. Se mărește cu degetele, se actualizează greu și îl schimbi de fiecare dată cu alt link.",
      "Programul diferit pe site, pe Google și pe Facebook. Clientul ajunge la ușa închisă.",
      "Poze de stoc. Se observă, iar farfuria reală ajunge să dezamăgească.",
      "Fără pagină de evenimente, deși o singură petrecere privată umple localul într-o zi slabă.",
    ],
    faq: [
      ["Am nevoie de site dacă sunt pe platformele de livrare?", "Da. Platforma aduce comenzi, dar plătești comision și clientul rămâne al ei. Pe site ai meniul complet, rezervările, evenimentele și comanda directă."],
      ["Meniul cu cod QR de la masă poate fi chiar pagina de pe site?", "Da. Codul trimite la pagina de meniu, deci actualizezi într-un singur loc. Păstrează și o variantă tipărită pentru clienții care o cer."],
      ["Cum apar în Google când cineva caută un restaurant în apropiere?", "Contează în primul rând profilul Google Business: categoria, programul, pozele și recenziile. Site-ul îl întărește, cu meniu, adresă și date structurate identice."],
      ["Cât durează să mutați meniul din PDF pe site?", "Este inclus în lansarea de 10 zile lucrătoare. Ne trimiți meniul, îl trecem în format text și îl verifici înainte de publicare."],
    ],
    guides: [["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"], ["/unelte/link-recenzii-google", "Generator de link și cod QR pentru recenzii"], ["/resurse/site-sau-pagina-de-facebook", "Site sau pagină de Facebook"]],
  },
  "site-firma-constructii": {
    searches: [
      ["renovare apartament preț pe metru", "Renovări apartamente", "Ce intră în preț, de la ce pornește, ce îl crește: instalații, structură, finisaje."],
      ["firmă construcții case [județ]", "Construcții case", "Etapele de la fundație la cheie, proiecte din zonă și durata lor."],
      ["reparații acoperiș [oraș]", "Acoperișuri", "Tipuri de intervenții, constatare la fața locului, telefon pentru urgențe."],
      ["amenajări interioare la cheie", "Amenajări la cheie", "Ce înseamnă exact „la cheie” și ce rămâne în grija clientului."],
      ["deviz renovare baie", "Renovare baie", "Un deviz explicat pe categorii, cu materiale și manoperă separate."],
    ],
    sample: {
      h: "Exemplu: cum prezinți o lucrare în portofoliu",
      intro: "Exemplu ilustrativ. O lucrare descrisă așa spune mai mult decât o galerie cu patruzeci de poze fără text.",
      items: [
        ["Titlul", "Renovare completă, apartament cu 3 camere, [cartier], 72 mp"],
        ["Situația de la început", "Instalații vechi, pereți strâmbi, baie cu infiltrații"],
        ["Ce am făcut", "Lista lucrărilor, în ordinea în care s-au făcut"],
        ["Durata", "Câte săptămâni, de la predarea cheilor la recepție"],
        ["Pozele", "Trei perechi înainte și după, din același unghi"],
        ["Pasul următor", "Butonul „Cere o estimare pentru o lucrare asemănătoare”"],
      ],
    },
    scenarios: [
      ["Echipă mică, lucrări într-un singur oraș", "essential", "Servicii, portofoliu, cerere de ofertă cu poze. Lunar adăugăm o lucrare nouă."],
      ["Firmă care vrea lucrări din localitățile din jur", "essential", "Optimizarea lunară a profilului Google pentru zona deservită.", "local"],
      ["Firmă cu mai multe servicii și campanii Google Ads", "growth", "Pagini pe servicii și localități, SEO lunar și măsurarea cererilor de ofertă."],
    ],
    rules: {
      h: "Ce verifică un client înainte să te sune",
      ul: [
        "Datele firmei: denumire, CUI, sediu. Un client atent le caută înainte să plătească un avans.",
        "Autorizațiile cerute de lucrare, de exemplu ANRE pentru instalații electrice și gaze sau ISCIR pentru centrale.",
        "Garanția: pentru ce, cât timp și cum se cere intervenția.",
        "Cum se plătește: tranșe legate de etape, nu avans mare fără explicație.",
        "Dacă lucrezi cu contract și deviz. Scrie-o pe site, te diferențiază.",
      ],
      note: "Punem pe site doar autorizațiile și garanțiile pe care le ai efectiv și ni le confirmi.",
    },
    mistakes: [
      "Galerie fără descrieri. Nici Google, nici clientul nu află ce ai lucrat și unde.",
      "„Executăm orice tip de lucrări”. Pare mult, dar nu convinge pe nimeni pentru lucrarea lui.",
      "Formular fără suprafață, localitate și poze. Mergi la constatări pentru lucrări care nu se potrivesc.",
      "Poze luate de pe internet. Se găsesc într-un minut cu căutarea după imagine.",
    ],
    faq: [
      ["Ar trebui să afișez prețul pe metru pătrat?", "Un interval orientativ, cu ce include și ce îl modifică, ajută. Filtrează cererile cu buget nepotrivit, iar oferta fermă rămâne după constatare."],
      ["Cum primesc cereri doar din zona în care lucrez?", "Trecem localitățile deservite pe site și în profilul Google, iar formularul cere localitatea. În campaniile Google Ads limităm afișarea la aceeași zonă."],
      ["Nu am poze bune cu lucrările. Pot începe?", "Da. Începem cu serviciile și cu lucrările pe care le ai, apoi adaugi din mers. Pozele de telefon sunt suficiente dacă sunt făcute pe lumină și din același unghi înainte și după."],
      ["Site-ul poate primi poze de la client?", "Da. Formularul de ofertă acceptă poze, ca să poți estima înainte de deplasare."],
    ],
    guides: [["/resurse/pagini-zone-deservite-bucuresti-ilfov", "Pagini pentru zonele deservite, fără spam"], ["/resurse/google-ads-pentru-firme-mici", "Google Ads pentru firme mici"], ["/unelte/calculator-google-ads", "Calculator de buget Google Ads"], ["/resurse/de-ce-site-ul-nu-aduce-clienti", "De ce un site nu aduce clienți"]],
  },
  "site-salon-infrumusetare": {
    searches: [
      ["salon manichiură [cartier]", "Manichiură și pedichiură", "Tipuri de manichiură, durată, preț, poze cu lucrările voastre."],
      ["balayage preț [oraș]", "Vopsit și balayage", "De ce diferă prețul după lungime, ce include, cât durează, cum se întreține."],
      ["extensii gene fir cu fir", "Extensii gene", "Diferențele dintre tehnici, cât țin, când se face întreținerea."],
      ["coafor deschis duminica", "Contact și program", "Programul exact, identic cu cel din Google."],
      ["voucher cadou salon", "Vouchere cadou", "Valori, valabilitate, cum se cumpără și cum se folosește."],
    ],
    sample: {
      h: "Exemplu: cum arată o pagină de serviciu",
      intro: "Exemplu ilustrativ pentru „Balayage”. Fiecare serviciu important are propria pagină, cu aceleași informații.",
      items: [
        ["Prețul", "„De la”, pe trei lungimi de păr, cu ce include: vopsire, tratament, coafat"],
        ["Durata", "Clienta știe cât timp să-și rezerve"],
        ["Pentru cine", "Pe ce tip de păr merge și când recomandați altceva"],
        ["Lucrări reale", "Șase poze din salon, cu acordul clientelor"],
        ["Întreținerea", "La câte săptămâni revine și ce folosește acasă"],
        ["Programarea", "Buton direct către serviciu și specialist"],
      ],
    },
    scenarios: [
      ["Salon cu o locație, programări prin aplicație sau WhatsApp", "essential", "Servicii cu prețuri, galerie, echipă și buton de programare. Prețurile le actualizăm lunar."],
      ["Salon într-un cartier cu multă concurență", "essential", "Optimizarea lunară a profilului Google, pentru căutările din apropiere.", "local"],
      ["Mai multe locații sau servicii cu valoare mare", "growth", "SEO pe fiecare serviciu, vouchere cu plată online și măsurarea programărilor."],
    ],
    rules: {
      h: "Poze, date și programări: la ce să fii atentă",
      ul: [
        "Pentru poze în care clienta poate fi recunoscută ai nevoie de acordul ei, de preferat scris.",
        "Formularul de programare cere doar ce folosești: nume, telefon, serviciu, interval.",
        "Informațiile despre alergii sau sarcină sunt date sensibile. Discută-le la telefon sau la salon, nu în formular.",
        "Afișează politica de anulare lângă butonul de programare, nu după.",
      ],
      note: "Includem pagina de confidențialitate și bannerul de cookie-uri în orice site.",
    },
    mistakes: [
      "Prețurile doar în story-uri. Dispar în 24 de ore și revin ca întrebări în mesaje.",
      "Galerie cu poze de stoc. Clientele vor să vadă mâna echipei voastre.",
      "Un singur buton „Contact”, fără programare. Seara, când salonul e închis, nu răspunde nimeni.",
      "Pagina de servicii ca poză. Google nu citește textul din ea.",
    ],
    real: { text: "Un proiect real, dintr-un domeniu apropiat:", links: [["Hasha Tattoo, salon de tatuaje și piercing", "https://www.hasha-tattoo.ro"]] },
    faq: [
      ["Pot păstra aplicația de programări pe care o folosesc?", "Da. Butoanele de pe site trimit direct în aplicație, la serviciul sau specialistul ales, dacă aplicația permite linkuri separate. Nu schimbi modul de lucru al recepției."],
      ["Ce scriu la preț când diferă de la o clientă la alta?", "Folosește „de la” și explică ce îl schimbă: lungimea părului, cantitatea de produs, corecțiile. Un interval sincer ajută mai mult decât „preț la cerere”."],
      ["Site-ul ajută cu Google Maps?", "Da, dacă numele, adresa, telefonul și programul sunt identice cu cele din profil, iar serviciile de pe site se regăsesc în profil. Recenziile rămân cel mai important factor pe care îl influențezi."],
      ["Pot pune lucrările din Instagram pe site?", "Da. Alegem cele mai bune lucrări și le publicăm ca galerie proprie, care se încarcă repede. Legătura către Instagram rămâne pentru noutăți."],
    ],
    guides: [["/resurse/site-sau-pagina-de-facebook", "Site sau doar Facebook și Instagram"], ["/unelte/link-whatsapp", "Generator de link WhatsApp"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"], ["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"]],
  },
  "site-clinica-stomatologica": {
    searches: [
      ["implant dentar preț [oraș]", "Implant dentar", "Ce include prețul, etapele, durata și opțiunile de plată."],
      ["dentist urgențe [sector]", "Urgențe", "Telefon cu apel direct, programul și ce faci până ajungi."],
      ["aparat dentar invizibil", "Ortodonție", "Diferențele dintre tipuri, durata tratamentului, cum decurge consultația."],
      ["dentist copii [cartier]", "Pedodonție", "Prima vizită explicată pentru părinți, medicul și pozele cabinetului."],
    ],
    real: { text: "Clinici cu site realizat de echipa noastră:", links: [["AS Dental", "https://asdental.ro"], ["ArtDent Slobozia", "https://www.artdentslobozia.ro"]] },
    guides: [["/promovare-google-ads/studii-de-caz/as-dental-implanturi", "Studiu de caz: Google Ads pentru o clinică dentară"], ["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"], ["/resurse/obligatii-legale-site-firma", "Obligațiile legale ale site-ului"]],
  },
  "site-cabinet-medical": {
    searches: [
      ["[specialitate] [oraș] programare", "Specialitatea medicală", "Ce afecțiuni tratați, medicul, prețul consultației și programarea."],
      ["consultație cardiologie preț", "Tarife", "Prețurile pe consultații și investigații, cu ce include fiecare."],
      ["medic decontat CAS [oraș]", "Servicii decontate", "Dacă lucrați cu Casa de Asigurări, ce acte aduce pacientul."],
      ["pregătire ecografie abdominală", "Pregătirea investigației", "Instrucțiuni clare, validate de medic. Scad telefoanele la recepție."],
    ],
    guides: [["/resurse/obligatii-legale-site-firma", "Obligațiile legale ale site-ului"], ["/resurse/seo-local-ghid", "SEO local, pas cu pas"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"]],
  },
  "site-gradinita-afterschool": {
    searches: [
      ["grădiniță privată [cartier] preț", "Taxe și înscriere", "Taxa lunară, ce include, perioada de acomodare."],
      ["afterschool aproape de școala [nume]", "Afterschool", "Școlile din care preluați copiii, programul, temele."],
      ["grădiniță program prelungit", "Programul zilei", "Orele, mesele, somnul și activitățile, pe grupe de vârstă."],
      ["înscriere grădiniță acte", "Înscriere", "Lista de acte, pașii și programarea unei vizite."],
    ],
    guides: [["/resurse/obligatii-legale-site-firma", "GDPR și acordul pentru poze"], ["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"], ["/resurse/cum-scrii-textele-pentru-site", "Cum scrii textele pentru site"]],
  },
  "site-service-auto": {
    searches: [
      ["service auto [cartier]", "Acasă și contact", "Adresa, programul, mărcile și telefonul, vizibile fără derulare."],
      ["schimb distribuție [model] preț", "Distribuție", "Preț de pornire, ce se schimbă, durata, garanția."],
      ["diagnoză auto preț", "Diagnoză", "Ce verificați, cât costă și dacă se scade din reparație."],
      ["ITP programare [oraș]", "ITP", "Doar dacă aveți stație: programare, acte necesare, durată."],
    ],
    guides: [["/resurse/seo-local-ghid", "SEO local, pas cu pas"], ["/resurse/google-ads-pentru-firme-mici", "Google Ads pentru firme mici"], ["/unelte/link-whatsapp", "Generator de link WhatsApp"]],
  },
  "site-firma-curatenie": {
    searches: [
      ["firmă curățenie [oraș] preț", "Prețuri", "Preț pe metru sau pe oră, ce include, ce se plătește separat."],
      ["curățenie după constructor", "Curățenie după constructor", "Ce presupune, durata, poze înainte și după."],
      ["curățenie birouri abonament", "Curățenie birouri", "Frecvența, echipa, contractul și factura lunară."],
      ["curățare canapele la domiciliu", "Curățare tapițerii", "Tipuri de materiale, timp de uscare, preț pe piesă."],
    ],
    guides: [["/resurse/pagini-zone-deservite-bucuresti-ilfov", "Pagini pentru zonele deservite"], ["/unelte/calculator-google-ads", "Calculator de buget Google Ads"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"]],
  },
  "site-agentie-imobiliara": {
    searches: [
      ["apartamente de vânzare [cartier]", "Anunțuri pe cartier", "Lista filtrată, plus un text util despre zonă, transport și prețuri."],
      ["agenție imobiliară [oraș] comision", "Servicii și comision", "Cât este comisionul, cine îl plătește și ce include."],
      ["evaluare apartament online", "Evaluare gratuită", "Formular scurt: zonă, suprafață, etaj, an. Aduce proprietari, nu doar cumpărători."],
      ["acte vânzare apartament", "Ghid pentru vânzători", "Lista de acte și ordinea pașilor până la notar."],
    ],
    guides: [["/resurse/seo-local-ghid", "SEO local, pas cu pas"], ["/resurse/de-ce-se-incarca-greu-site-ul", "De ce se încarcă greu un site cu multe poze"], ["/resurse/cum-scrii-textele-pentru-site", "Cum scrii textele pentru site"]],
  },
  "site-pensiune": {
    searches: [
      ["pensiune [stațiune] cu piscină", "Facilități", "Poze reale, perioada în care e deschisă, ce e inclus în preț."],
      ["cazare [zonă] weekend preț", "Camere și tarife", "Prețuri pe sezon și zile, număr de locuri, mic dejun."],
      ["pensiune care acceptă animale", "Reguli și întrebări", "Condițiile clare pentru animale, copii, sosire și plecare."],
      ["ce poți vizita în [zonă]", "Ghidul zonei", "Trasee și atracții cu distanța față de pensiune. Aduce vizitatori din timp."],
    ],
    guides: [["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"], ["/unelte/calendar-marketing-2027", "Calendar de marketing 2027"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"]],
  },
  "site-instalator-electrician": {
    searches: [
      ["instalator urgent [sector]", "Urgențe", "Telefon cu apel direct, zona acoperită, timpul de sosire, taxa de deplasare."],
      ["electrician autorizat ANRE [oraș]", "Lucrări electrice", "Autorizația, tipurile de lucrări și actele pe care le primește clientul."],
      ["montaj centrală termică preț", "Montaj centrală", "Preț de pornire, ce include, verificările obligatorii."],
      ["desfundare canalizare non stop", "Desfundări", "Program real, metode, preț orientativ."],
    ],
    guides: [["/promovare-google-ads", "Promovare Google Ads pentru servicii locale"], ["/resurse/google-business-profile-ghid", "Ghid Google Business Profile"], ["/unelte/link-whatsapp", "Generator de link WhatsApp"]],
  },
  "site-cabinet-veterinar": {
    searches: [
      ["veterinar non stop [oraș]", "Urgențe", "Program real, telefon cu apel direct, adresa și parcarea."],
      ["vaccin câine preț", "Vaccinare", "Schema pe vârste, prețul, ce carnet aduci."],
      ["sterilizare pisică preț", "Sterilizare", "Pregătirea, durata, îngrijirea după operație, prețul de pornire."],
      ["veterinar animale exotice", "Exotice", "Doar dacă tratați: ce specii, ce medic, programare."],
    ],
    guides: [["/resurse/seo-local-ghid", "SEO local, pas cu pas"], ["/resurse/cum-ceri-recenzii-google", "Cum ceri recenzii Google"], ["/resurse/cum-scrii-textele-pentru-site", "Cum scrii textele pentru site"]],
  },
};
