// Studii de caz Google Ads. Toate cifrele provin din rapoartele trimise clienților (Google Ads), fără estimări adăugate.

export type Kpi = { v: string; l: string };
export type Bar = { l: string; v: number; note?: string };
export type Table = { cols: string[]; rows: string[][]; foot?: string[] };

export type Viz = {
  kind: "funnel" | "donut" | "cols" | "hbars";
  title: string;
  sub: string;
  unit?: string;
  items: { l: string; v: number; d?: string }[];
  center?: { v: string; l: string };
  note?: string;
  wide?: boolean;
};
export type Shot = { src: string; w: number; h: number; alt: string; url: string; caption: string };

export type CaseStudy = {
  slug: string;
  client: string;
  project: string;
  type: string;
  period: string;
  days: number;
  title: string;
  dim: string;
  lede: string;
  meta: { title: string; description: string };
  channel: string;
  clientUrl: string;
  keywords: string[];
  hero: Kpi[];
  card: Kpi[];
  /** Grafic mic pentru cardul de pe pagina Google Ads. */
  spark: { v: number[]; label: string; kind: "line" | "bars"; good: "up" | "down" };
  context: string[];
  goal: string;
  setup: { t: string; p: string }[];
  kpis: Kpi[];
  chart: { title: string; sub: string; unit: string; bars: Bar[]; phases?: { t: string; v: string; p: string }[] };
  viz: Viz[];
  shots?: Shot[];
  table?: { title: string; sub: string; data: Table; note: string };
  learned: { t: string; p: string }[];
  quote: string;
};

export const CASES: CaseStudy[] = [
  {
    slug: "documentar-stiri-juridice",
    client: "Știri Juridice",
    project: "Documentar de investigație, 34 de minute",
    type: "YouTube (video + Shorts)",
    channel: "YouTube Ads",
    clientUrl: "https://stirijuridice.ro",
    keywords: ["studiu de caz YouTube Ads", "promovare documentar YouTube", "campanie YouTube", "vizualizări YouTube", "YouTube Shorts reclame"],
    period: "10–20 decembrie 2026",
    days: 11,
    title: "705.578 de vizualizări în 11 zile pentru un documentar de 34 de minute.",
    dim: "Știri Juridice pe YouTube.",
    lede: "Un documentar lung, un subiect juridic și un public care nu stă în mod obișnuit 34 de minute pe un video. Am construit campania YouTube în trei etape și am crescut ritmul zilnic de 7 ori până la final.",
    meta: {
      title: "Studiu de caz YouTube Ads: 705.578 vizualizări | LUNAR",
      description: "Cum a ajuns un documentar de 34 de minute la 705.578 de vizualizări pe YouTube în 11 zile: etapele campaniei, publicul, ecranele și graficele din cont.",
    },
    hero: [
      { v: "705.578", l: "vizualizări pe YouTube" },
      { v: "1.610.176", l: "afișări ale reclamei" },
      { v: "x7", l: "ritmul zilnic, de la prima la ultima zi" },
    ],
    spark: { v: [1, 1.2, 1.3, 1.3, 3.4, 2.6, 6.6, 5.1, 6.8, 7], label: "Vizualizări pe zi, de la x1 la x7", kind: "bars", good: "up" },
    card: [
      { v: "705.578", l: "vizualizări" },
      { v: "1,6 mil.", l: "afișări" },
      { v: "11 zile", l: "de campanie" },
    ],
    context: [
      "Știri Juridice, publicația stirijuridice.ro, a lansat pe YouTube un documentar de investigație de 34 de minute.",
      "Un video lung pe un subiect de nișă are rar distribuție organică rapidă. Campania a rulat 11 zile, între 10 și 20 decembrie 2026, în România și Republica Moldova.",
    ],
    goal: "Cât mai multe vizualizări reale ale documentarului într-o fereastră scurtă și trafic către stirijuridice.ro.",
    setup: [
      { t: "Pornire cu ritm constant", p: "În primele 4 zile, 10–13 decembrie, campania a rulat stabil, ca algoritmul să găsească publicul care se uită la conținut lung." },
      { t: "Primul impuls de buget", p: "Pe 14–15 decembrie am crescut bugetul. Ritmul zilnic a urcat la x3,2 față de prima zi." },
      { t: "Ritm maxim plus YouTube Shorts", p: "Pe 16–19 decembrie am adăugat formate Shorts lângă reclama principală. Ritmul a ajuns la x6,4 în medie și x7 în ultima zi." },
      { t: "Două țări, un singur mesaj", p: "Reclama a rulat în România și Republica Moldova, cu trafic direct către stirijuridice.ro." },
    ],
    kpis: [
      { v: "705.578", l: "vizualizări" },
      { v: "1.610.176", l: "afișări" },
      { v: "1.655", l: "clicuri către site" },
      { v: "~64.100", l: "vizualizări pe zi" },
      { v: "~146.400", l: "afișări pe zi" },
      { v: "x7", l: "ritm zilnic la final" },
      { v: "34 min", l: "durata documentarului" },
      { v: "2 țări", l: "România și Moldova" },
    ],
    chart: {
      title: "Ritmul vizualizărilor pe zile",
      sub: "Vizualizări pe zi față de prima zi de campanie (10 decembrie = x1)",
      unit: "x",
      bars: [
        { l: "10", v: 1 }, { l: "11", v: 1.2 }, { l: "12", v: 1.3 }, { l: "13", v: 1.3 }, { l: "14", v: 3.4 },
        { l: "15", v: 2.6 }, { l: "16", v: 6.6 }, { l: "17", v: 5.1 }, { l: "18", v: 6.8 }, { l: "19", v: 7 },
      ],
      phases: [
        { t: "10–13 dec", v: "x1,2", p: "Pornire, ritm constant" },
        { t: "14–15 dec", v: "x3,2", p: "Primul impuls de buget" },
        { t: "16–19 dec", v: "x6,4", p: "Ritm maxim, plus YouTube Shorts" },
      ],
    },
    viz: [
      { kind: "funnel", title: "De la afișare la vizită", sub: "YouTube, 10–20 decembrie 2026", items: [
        { l: "Afișări ale reclamei", v: 1610176 },
        { l: "Vizualizări", v: 705578, d: "43,8% din afișări" },
        { l: "Clicuri către site", v: 1655, d: "către stirijuridice.ro" },
      ] },
      { kind: "donut", title: "Pe ce ecrane s-a văzut", sub: "Aproape un sfert din vizualizări, pe televizor", center: { v: "705.578", l: "vizualizări" }, items: [
        { l: "Telefon", v: 49.6, d: "Jumătate din public, în mișcare" },
        { l: "Televizor (Smart TV)", v: 23.4, d: "Ecran mare, ideal pentru 34 de minute" },
        { l: "Calculator", v: 18.1, d: "Vizionări atente, acasă sau la birou" },
        { l: "Tabletă", v: 8.9, d: "Restul publicului" },
      ] },
      { kind: "cols", title: "Cine s-a uitat, pe vârste", sub: "Procent din vizualizări", unit: "%", items: [
        { l: "18–24", v: 6.6 }, { l: "25–34", v: 19.8 }, { l: "35–44", v: 21.6 }, { l: "45–54", v: 17.9 }, { l: "55–64", v: 13.8 }, { l: "65+", v: 14.4 },
      ], note: "Cel mai mare grup: 35–44 de ani. Cel mai atent public: 45–54 de ani." },
      { kind: "donut", title: "Femei și bărbați", sub: "Împărțirea vizualizărilor pe gen", center: { v: "53%", l: "femei" }, items: [
        { l: "Femei", v: 53 }, { l: "Bărbați", v: 41 }, { l: "Necunoscut", v: 6 },
      ] },
    ],
    shots: [
      { src: "/portfolio/stiri-juridice-site.webp", w: 1200, h: 532, alt: "Prima pagină a site-ului stirijuridice.ro", url: "stirijuridice.ro", caption: "Site-ul către care au mers cele 1.655 de clicuri din reclamă." },
    ],
    learned: [
      { t: "Conținutul lung are public plătit", p: "Un documentar de 34 de minute a strâns peste 700.000 de vizualizări. Publicul există, trebuie doar găsit și crescut treptat." },
      { t: "Bugetul crește după ce algoritmul învață", p: "Primele 4 zile au rămas aproape constante. Impulsurile de buget au venit abia după și au dus ritmul la x7." },
      { t: "Shorts deschid un public nou", p: "Adăugarea formatelor Shorts în etapa a treia a coincis cu cel mai mare ritm zilnic din campanie." },
      { t: "Televizorul contează", p: "23,4% din vizualizări au venit de pe Smart TV. Pentru conținut lung, ecranul mare e un canal real, nu o curiozitate." },
    ],
    quote: "În doar 11 zile, documentarul a trecut de 700.000 de vizualizări, iar reclama a apărut de peste 1,6 milioane de ori.",
  },
  {
    slug: "congres-longevitate",
    client: "Fundația Dan Voiculescu pentru Dezvoltarea României",
    project: "Congresul Internațional de Longevitate",
    type: "Search + Performance Max + Video",
    channel: "Google Ads",
    clientUrl: "https://fundatiadanvoiculescu.ro",
    keywords: ["studiu de caz Google Ads", "Performance Max", "campanie Search", "promovare eveniment Google Ads", "cost per conversie"],
    period: "16–24 septembrie 2026",
    days: 9,
    title: "1.161 de conversii în 9 zile, la 1,33 lei conversia.",
    dim: "Congresul Internațional de Longevitate.",
    lede: "Un eveniment cu dată fixă, un public de nișă și doar 9 zile de promovare. Am combinat Search pentru intenția clară cu Performance Max pentru volum și am lăsat bugetul să lucreze pe conversii, nu pe clicuri.",
    meta: {
      title: "Studiu de caz Google Ads: 1.161 conversii în 9 zile | LUNAR",
      description: "Cum am obținut 1.161 de conversii în 9 zile pentru Congresul Internațional de Longevitate, la 1,33 lei per conversie: campanii, cuvinte cheie și buget.",
    },
    hero: [
      { v: "1.161", l: "conversii reale" },
      { v: "1,33 lei", l: "cost per conversie" },
      { v: "15,12%", l: "rată de conversie" },
    ],
    spark: { v: [3627, 3477, 571, 2], label: "Clicuri pe campanie: PMax, PMax, Search, Video", kind: "bars", good: "up" },
    card: [
      { v: "1.161", l: "conversii" },
      { v: "1,33 lei", l: "per conversie" },
      { v: "9 zile", l: "de campanie" },
    ],
    context: [
      "Fundația Dan Voiculescu pentru Dezvoltarea României a organizat Congresul Internațional de Longevitate, un eveniment despre medicina longevității, îmbătrânirea activă și știința din spatele lor.",
      "Pagina congresului avea nevoie de vizitatori care chiar acționează, într-o fereastră scurtă: campania a rulat 9 zile, între 16 și 24 septembrie 2026.",
    ],
    goal: "Cât mai multe conversii reale pe pagina congresului, cu un buget mic și un public de nișă, în doar 9 zile.",
    setup: [
      { t: "Search pe intenție clară", p: "Cuvinte cheie despre congres, longevitate și medicina longevității, în română și engleză. Oamenii care caută activ evenimentul." },
      { t: "Performance Max în două variante", p: "O campanie fără segmente și una cu segment personalizat, câte 4 grupuri de elemente fiecare, ca să vedem ce public răspunde mai bine." },
      { t: "Video pentru notorietate", p: "O campanie video mică, cu rol de vizibilitate, nu de trafic: 4.164 de vizionări la 0,02 lei per vizionare." },
      { t: "Licitare pe conversii", p: "Campaniile principale au rulat pe strategia Maximizați numărul de conversii, care ajustează licitațiile în timp real pentru cât mai multe conversii din bugetul disponibil." },
    ],
    kpis: [
      { v: "186.359", l: "afișări" },
      { v: "7.677", l: "clicuri" },
      { v: "4,12%", l: "CTR" },
      { v: "0,20 lei", l: "CPC mediu" },
      { v: "1.161", l: "conversii reale" },
      { v: "15,12%", l: "rată de conversie" },
      { v: "1,33 lei", l: "cost per conversie" },
      { v: "1.542,43 lei", l: "cost total" },
    ],
    chart: {
      title: "Clicuri pe campanie",
      sub: "Performance Max aduce volumul, Search aduce intenția",
      unit: "clicuri",
      bars: [
        { l: "PMax fără segmente", v: 3627, note: "0,13 lei / click" },
        { l: "PMax cu segment", v: 3477, note: "0,15 lei / click" },
        { l: "Search", v: 571, note: "CTR 41,50%" },
        { l: "Video", v: 2, note: "rol de notorietate" },
      ],
    },
    viz: [
      { kind: "funnel", title: "De la afișare la conversie", sub: "Toate campaniile, 16–24 septembrie 2026", items: [
        { l: "Afișări", v: 186359 },
        { l: "Clicuri", v: 7677, d: "CTR 4,12%" },
        { l: "Conversii reale", v: 1161, d: "15,12% din clicuri" },
      ] },
      { kind: "donut", title: "Unde au mers banii", sub: "Cost total 1.542,43 lei", center: { v: "1.542 lei", l: "în 9 zile" }, items: [
        { l: "Performance Max", v: 64.6, d: "178.273 afișări, 9.189 interacțiuni" },
        { l: "Search", v: 30.9, d: "571 de clicuri de calitate" },
        { l: "Video", v: 4.4, d: "4.164 vizionări la 0,02 lei" },
      ] },
      { kind: "hbars", title: "CTR pe campanie", sub: "Search are de 10 ori CTR-ul Performance Max", unit: "%", items: [
        { l: "Search", v: 41.5 },
        { l: "PMax cu segment", v: 4.08 },
        { l: "PMax fără segmente", v: 3.9 },
        { l: "Video", v: 0.03 },
      ] },
      { kind: "cols", title: "Performance Max pe grupuri de elemente", sub: "Interacțiuni pe fiecare din cele 8 grupuri", items: [
        { l: "AG 2 fără", v: 1990, d: "6,00%" },
        { l: "AG 3 fără", v: 1421, d: "5,32%" },
        { l: "AG 3 cu", v: 1363, d: "4,38%" },
        { l: "AG 2 cu", v: 1109, d: "4,95%" },
        { l: "AG 4 cu", v: 1025, d: "5,11%" },
        { l: "AG 1 fără", v: 940, d: "4,49%" },
        { l: "AG 4 fără", v: 812, d: "6,68%" },
        { l: "AG 1 cu", v: 529, d: "4,51%" },
      ], note: "Sub fiecare coloană: rata de interacțiune. AG 4 fără segmente are cea mai bună rată (6,68%), AG 2 fără segmente cele mai multe interacțiuni (1.990)." },
      { kind: "hbars", wide: true, title: "Cuvintele cheie care au adus clicurile", sub: "Top 10 din Search. Primele 20 aduc 566 din 571 de clicuri (99%)", unit: "clicuri", items: [
        { l: "longevity medicine", v: 158 },
        { l: "longevity conference", v: 122 },
        { l: "longevity science", v: 67 },
        { l: "congres longevitate 2026", v: 65 },
        { l: "congres longevitate", v: 53 },
        { l: "congres international longevitate", v: 24 },
        { l: "longevity bucuresti", v: 21 },
        { l: "medicina anti aging", v: 11 },
        { l: "medicina longevitatii", v: 10 },
        { l: "longevity summit", v: 9 },
      ], note: "Termenii în engleză domină volumul, dar cei în română costă în medie cu 31% mai puțin per click." },
    ],
    table: {
      title: "Performanța pe campanii",
      sub: "16–24 septembrie 2026",
      data: {
        cols: ["Campanie", "Afișări", "Clicuri", "CTR", "CPC", "Cost"],
        rows: [
          ["PMax fără segmente", "92.965", "3.627", "3,90%", "0,13 lei", "483,31 lei"],
          ["PMax cu segment personalizat", "85.308", "3.477", "4,08%", "0,15 lei", "514,54 lei"],
          ["Search fără segmente", "1.376", "571", "41,50%", "0,83 lei", "476,07 lei"],
          ["Video vizionări", "6.710", "2", "0,03%", "34,26 lei", "68,51 lei"],
        ],
        foot: ["Total", "186.359", "7.677", "4,12%", "0,20 lei", "1.542,43 lei"],
      },
      note: "Search aduce 7,4% din clicuri cu 30,9% din buget, dar cu cea mai mare intenție de căutare. Campania video are rol de notorietate, nu de trafic.",
    },
    learned: [
      { t: "Volumul și intenția se cumpără separat", p: "Performance Max a adus 92% din clicuri la 0,13–0,15 lei. Search a costat mai mult per click, dar a avut un CTR de 41,50%, adică oameni care căutau exact evenimentul." },
      { t: "Româna era mai ieftină", p: "Termenii în română au costat în medie cu 31% mai puțin per click decât cei în engleză. Pentru o ediție următoare, merită extinși primii." },
      { t: "Grupurile de elemente nu sunt egale", p: "Din 8 grupuri Performance Max, AG 4 fără segmente a avut cea mai bună rată de interacțiune (6,68%), iar AG 2 fără segmente cele mai multe interacțiuni (1.990)." },
      { t: "Licitarea pe conversii a funcționat din prima", p: "Cu 1.542,43 lei investiți, algoritmul a găsit publicul potrivit și a livrat 1.161 de conversii, fără o perioadă lungă de învățare." },
    ],
    quote: "În doar 9 zile, campaniile au adus un volum consistent de conversii, confirmând interesul real al publicului față de eveniment.",
  },
  {
    slug: "as-dental-implanturi",
    client: "AS Dental by Dr. Silviu Alexandroaie",
    project: "Clinică dentară din Slobozia",
    type: "Performance Max + Search",
    channel: "Google Ads",
    clientUrl: "https://asdental.ro",
    keywords: ["studiu de caz Google Ads clinică dentară", "reclame implanturi dentare", "Google Ads stomatologie", "Performance Max clinică", "cost per pacient Google Ads"],
    period: "8 ianuarie – 22 decembrie 2026",
    days: 349,
    title: "286 de cereri de la pacienți într-un an, la 193 lei cererea.",
    dim: "AS Dental, clinică din Slobozia.",
    lede: "O clinică dentară dintr-un oraș mic, cu servicii scumpe (implanturi All-on, ortodonție) și pacienți din tot județul. Am construit câte o campanie pentru fiecare serviciu, am măsurat apelurile și formularele și am mutat bugetul spre ce aduce cereri.",
    meta: {
      title: "Studiu de caz Google Ads clinică dentară: 286 cereri | LUNAR",
      description: "Cum a adus Google Ads 286 de cereri (106 apeluri și 180 de formulare) pentru o clinică dentară din Slobozia, la 193 lei cererea: campanii, buget și grafice.",
    },
    hero: [
      { v: "286", l: "cereri: 106 apeluri și 180 de formulare" },
      { v: "193 lei", l: "cost mediu pe cerere" },
      { v: "7,82%", l: "rată de interacțiune" },
    ],
    spark: { v: [234, 150, 118, 100, 95], label: "Cost pe cerere, ianuarie–mai: de la 234 la 95 lei", kind: "line", good: "down" },
    card: [
      { v: "286", l: "cereri" },
      { v: "193 lei", l: "per cerere" },
      { v: "1 an", l: "de campanii" },
    ],
    context: [
      "AS Dental este clinica Dr. Silviu Alexandroaie din Slobozia, specializată în implanturi dentare, reabilitări orale complexe (All-on, dinți ficși în 24 de ore) și ortodonție.",
      "Slobozia e un oraș mic, iar tratamentele scumpe se aleg cu grijă: pacienții caută prețuri, compară clinici și vin și din județele vecine. Reclamele trebuiau să aducă apeluri și programări, nu doar vizite pe site.",
    ],
    goal: "Cât mai multe cereri reale (apeluri și formulare de programare) pentru implanturi și ortodonție, la un cost pe cerere sustenabil pentru clinică.",
    setup: [
      { t: "O campanie pe fiecare serviciu", p: "Campanii Search separate pentru implanturi, ortodonție, estetică și stomatologie generală, fiecare cu anunțuri și pagini dedicate." },
      { t: "Performance Max pentru cereri", p: "O campanie Performance Max pe implanturi, optimizată direct pe apeluri și formulare, pe tot traficul Google." },
      { t: "Protecția numelui clinicii", p: "O campanie pe căutările cu numele AS Dental, ca pacienții care caută clinica să nu ajungă la concurenți." },
      { t: "Apeluri și formulare măsurate", p: "Fiecare apel și fiecare formular de programare se înregistrează ca cerere, iar licitarea automată învață din ele." },
    ],
    kpis: [
      { v: "422.103", l: "afișări" },
      { v: "18.915", l: "clicuri" },
      { v: "7,82%", l: "rată de interacțiune" },
      { v: "106", l: "apeluri" },
      { v: "180", l: "formulare de programare" },
      { v: "286", l: "cereri în total" },
      { v: "192,91 lei", l: "cost pe cerere" },
      { v: "55.171,92 lei", l: "cost total" },
    ],
    chart: {
      title: "Cereri pe campanie",
      sub: "Apeluri și formulare, 8 ianuarie – 22 decembrie 2026",
      unit: "cereri",
      bars: [
        { l: "Performance Max · Implanturi", v: 150.76, note: "147 lei pe cerere" },
        { l: "Search · Implanturi dentare", v: 52.9, note: "311 lei pe cerere" },
        { l: "Search · Ortodonție", v: 39.73, note: "183 lei pe cerere" },
        { l: "Search · Numele clinicii", v: 23.11, note: "148 lei pe cerere, CTR 30,23%" },
        { l: "Search · Estetică", v: 18.5, note: "291 lei pe cerere" },
        { l: "Search · Stomatologie generală", v: 1, note: "campanie pornită recent" },
      ],
    },
    viz: [
      { kind: "funnel", title: "De la afișare la cerere", sub: "Toate campaniile, 2026", items: [
        { l: "Afișări", v: 422103 },
        { l: "Clicuri", v: 18915, d: "rată de interacțiune 7,82%" },
        { l: "Cereri de la pacienți", v: 286, d: "106 apeluri și 180 de formulare" },
      ] },
      { kind: "donut", title: "Cum au venit cererile", sub: "286 de cereri în total", center: { v: "286", l: "cereri" }, items: [
        { l: "Formulare de programare", v: 62.9, d: "180 de formulare completate" },
        { l: "Apeluri", v: 37.1, d: "106 apeluri din reclame" },
      ] },
      { kind: "cols", title: "Costul pe cerere în primele 5 luni", sub: "Performance Max · Implanturi, cost pe cerere în lei", unit: "lei", items: [
        { l: "Ian.", v: 234 }, { l: "Feb.", v: 150 }, { l: "Mar.", v: 118 }, { l: "Apr.", v: 100 }, { l: "Mai", v: 95 },
      ], note: "Pe măsură ce algoritmul a învățat din apeluri și formulare, costul pe cerere a scăzut de la 234 la 95 de lei, iar cererile lunare au crescut de la 2 la 22." },
      { kind: "donut", title: "Unde au mers banii", sub: "Cost total 55.171,92 lei", center: { v: "55.172", l: "lei în 2026" }, items: [
        { l: "Performance Max · Implanturi", v: 40.2, d: "22.177,59 lei" },
        { l: "Search · Implanturi", v: 29.8, d: "16.451,96 lei" },
        { l: "Search · Ortodonție", v: 13.2, d: "7.261,79 lei" },
        { l: "Celelalte campanii", v: 16.8, d: "estetică, numele clinicii, stomatologie generală, YouTube" },
      ] },
      { kind: "hbars", wide: true, title: "Cost pe cerere, pe campanie", sub: "Lei pe apel sau formular", unit: "lei", items: [
        { l: "Performance Max · Implanturi", v: 147.11 },
        { l: "Search · Numele clinicii", v: 147.58 },
        { l: "Search · Ortodonție", v: 182.8 },
        { l: "Search · Estetică", v: 290.89 },
        { l: "Search · Implanturi dentare", v: 310.98 },
      ], note: "Search pe implanturi are cel mai mare cost pe cerere, dar prinde oamenii care caută activ tratamentul, cu cea mai mare valoare pentru clinică." },
    ],
    shots: [
      { src: "/portfolio/as-dental-hero.webp", w: 1200, h: 760, alt: "Site-ul asdental.ro, realizat de LUNAR", url: "asdental.ro", caption: "Pagina pe care ajung pacienții din reclame, construită de LUNAR cu buton de apel și formular de programare." },
    ],
    table: {
      title: "Performanța pe campanii",
      sub: "8 ianuarie – 22 decembrie 2026",
      data: {
        cols: ["Campanie", "Afișări", "Clicuri", "Apeluri", "Formulare", "Cereri", "Cost/cerere", "Cost"],
        rows: [
          ["Performance Max · Implanturi", "204.063", "9.634", "59,76", "91", "150,76", "147,11 lei", "22.177,59 lei"],
          ["Search · Implanturi dentare", "152.359", "4.301", "15,4", "37,5", "52,9", "310,98 lei", "16.451,96 lei"],
          ["Search · Ortodonție", "20.965", "1.889", "18,73", "21", "39,73", "182,80 lei", "7.261,79 lei"],
          ["Search · Estetică", "20.643", "1.706", "7", "11,5", "18,5", "290,89 lei", "5.381,40 lei"],
          ["Search · Numele clinicii", "4.300", "1.300", "4,11", "19", "23,11", "147,58 lei", "3.410,95 lei"],
          ["Search · Stomatologie generală", "582", "78", "1", "0", "1", "383,46 lei", "383,46 lei"],
        ],
        foot: ["Total", "422.103", "18.915", "106", "180", "286", "192,91 lei", "55.171,92 lei"],
      },
      note: "Valorile cu zecimale vin din atribuirea Google Ads, care împarte o cerere între mai multe campanii când pacientul a interacționat cu mai multe reclame.",
    },
    learned: [
      { t: "Performance Max a adus jumătate din cereri", p: "Campania Performance Max pe implanturi a adus 151 din cele 286 de cereri, la 147 de lei cererea, cel mai mic cost din cont." },
      { t: "Algoritmul are nevoie de date corecte", p: "Cu apelurile și formularele măsurate de la început, costul pe cerere a scăzut de la 234 la 95 de lei în primele 5 luni." },
      { t: "Numele clinicii merită protejat", p: "Campania pe căutările cu numele clinicii a avut un CTR de 30,23%, ca pacienții care caută AS Dental să nu ajungă la alte clinici." },
      { t: "Fiecare serviciu, campania lui", p: "Ortodonția a adus cereri la 183 de lei, implanturile prin Search la 311 lei. Separate, bugetul se mută pe ce merge, nu se pierde într-o singură campanie." },
    ],
    quote: "286 de pacienți au sunat sau au cerut o programare din reclame, pentru o clinică dintr-un oraș mic, cu tratamente scumpe.",
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
