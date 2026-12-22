// Studii de caz Google Ads. Toate cifrele provin din rapoartele trimise clienților (Google Ads), fără estimări adăugate.

export type Kpi = { v: string; l: string };
export type Bar = { l: string; v: number; note?: string };
export type Table = { cols: string[]; rows: string[][]; foot?: string[] };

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
  hero: Kpi[];
  card: Kpi[];
  context: string[];
  goal: string;
  setup: { t: string; p: string }[];
  kpis: Kpi[];
  chart: { title: string; sub: string; unit: string; bars: Bar[]; phases?: { t: string; v: string; p: string }[] };
  split: { title: string; sub: string; items: { l: string; v: number; p: string }[] };
  table: { title: string; sub: string; data: Table; note: string };
  table2?: { title: string; sub: string; data: Table; note: string };
  learned: { t: string; p: string }[];
  quote: string;
};

export const CASES: CaseStudy[] = [
  {
    slug: "congres-longevitate",
    client: "Fundația Dan Voiculescu pentru Dezvoltarea României",
    project: "Congresul Internațional de Longevitate",
    type: "Search + Performance Max + Video",
    period: "16–24 septembrie 2026",
    days: 9,
    title: "1.161 de conversii în 9 zile, la 1,33 lei conversia.",
    dim: "Congresul Internațional de Longevitate.",
    lede: "Un eveniment cu dată fixă, un public de nișă și doar 9 zile de promovare. Am combinat Search pentru intenția clară cu Performance Max pentru volum și am lăsat bugetul să lucreze pe conversii, nu pe clicuri.",
    meta: {
      title: "Studiu de caz Google Ads: 1.161 conversii în 9 zile · Congres Longevitate · LUNAR",
      description: "Cum a adus Google Ads 1.161 de conversii reale în 9 zile pentru Congresul Internațional de Longevitate, la 1,33 lei per conversie. Campanii, cuvinte cheie, buget și ce am învățat.",
    },
    hero: [
      { v: "1.161", l: "conversii reale" },
      { v: "1,33 lei", l: "cost per conversie" },
      { v: "15,12%", l: "rată de conversie" },
    ],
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
    split: {
      title: "Unde au mers banii",
      sub: "Cost total 1.542,43 lei",
      items: [
        { l: "Performance Max", v: 64.6, p: "178.273 afișări și 9.189 interacțiuni" },
        { l: "Search", v: 30.9, p: "571 de clicuri de calitate" },
        { l: "Video", v: 4.4, p: "4.164 de vizionări la 0,02 lei" },
      ],
    },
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
    table2: {
      title: "Cuvintele cheie care au adus clicurile",
      sub: "Top 10 din Search, din 571 de clicuri",
      data: {
        cols: ["Cuvânt cheie", "Clicuri"],
        rows: [
          ["longevity medicine", "158"],
          ["longevity conference", "122"],
          ["longevity science", "67"],
          ["congres longevitate 2026", "65"],
          ["congres longevitate", "53"],
          ["congres international longevitate", "24"],
          ["longevity bucuresti", "21"],
          ["medicina anti aging", "11"],
          ["medicina longevitatii", "10"],
          ["longevity summit", "9"],
        ],
      },
      note: "Primele 20 de cuvinte cheie aduc 566 din 571 de clicuri (99%). Termenii în engleză domină volumul, dar cei în română costă în medie cu 31% mai puțin per click.",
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
    slug: "documentar-stiri-juridice",
    client: "Știri Juridice",
    project: "Documentar de investigație, 34 de minute",
    type: "YouTube (video + Shorts)",
    period: "10–20 decembrie 2026",
    days: 11,
    title: "705.578 de vizualizări în 11 zile pentru un documentar de 34 de minute.",
    dim: "Știri Juridice pe YouTube.",
    lede: "Un documentar lung, un subiect juridic și un public care nu stă în mod obișnuit 34 de minute pe un video. Am construit campania YouTube în trei etape și am crescut ritmul zilnic de 7 ori până la final.",
    meta: {
      title: "Studiu de caz YouTube Ads: 705.578 vizualizări în 11 zile · Știri Juridice · LUNAR",
      description: "Cum a ajuns un documentar de 34 de minute la 705.578 de vizualizări pe YouTube în 11 zile, cu 1,6 milioane de afișări în România și Republica Moldova. Etape, public, ecrane.",
    },
    hero: [
      { v: "705.578", l: "vizualizări pe YouTube" },
      { v: "1.610.176", l: "afișări ale reclamei" },
      { v: "x7", l: "ritmul zilnic, de la prima la ultima zi" },
    ],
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
    split: {
      title: "Pe ce ecrane s-a văzut",
      sub: "Aproape un sfert din vizualizări au venit de pe televizor",
      items: [
        { l: "Telefon", v: 49.6, p: "Jumătate din public, în mișcare" },
        { l: "Televizor (Smart TV)", v: 23.4, p: "Ecran mare, ideal pentru un documentar lung" },
        { l: "Calculator", v: 18.1, p: "Vizionări atente, de acasă sau de la birou" },
        { l: "Tabletă", v: 8.9, p: "Restul publicului" },
      ],
    },
    table: {
      title: "Cine s-a uitat",
      sub: "Vizualizări pe grupe de vârstă",
      data: {
        cols: ["Vârstă", "Din vizualizări"],
        rows: [["18–24", "6,6%"], ["25–34", "19,8%"], ["35–44", "21,6%"], ["45–54", "17,9%"], ["55–64", "13,8%"], ["65+", "14,4%"]],
        foot: ["Gen", "53% femei · 41% bărbați · 6% necunoscut"],
      },
      note: "Cel mai mare grup: 35–44 de ani. Cel mai atent public: 45–54 de ani.",
    },
    learned: [
      { t: "Conținutul lung are public plătit", p: "Un documentar de 34 de minute a strâns peste 700.000 de vizualizări. Publicul există, trebuie doar găsit și crescut treptat." },
      { t: "Bugetul crește după ce algoritmul învață", p: "Primele 4 zile au rămas aproape constante. Impulsurile de buget au venit abia după și au dus ritmul la x7." },
      { t: "Shorts deschid un public nou", p: "Adăugarea formatelor Shorts în etapa a treia a coincis cu cel mai mare ritm zilnic din campanie." },
      { t: "Televizorul contează", p: "23,4% din vizualizări au venit de pe Smart TV. Pentru conținut lung, ecranul mare e un canal real, nu o curiozitate." },
    ],
    quote: "În doar 11 zile, documentarul a trecut de 700.000 de vizualizări, iar reclama a apărut de peste 1,6 milioane de ori.",
  },
];

export const getCase = (slug: string) => CASES.find((c) => c.slug === slug);
