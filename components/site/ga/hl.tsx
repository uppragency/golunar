import type { ReactNode } from "react";

/** Cifrele cheie din text primesc o subliniere portocalie care se desenează la apariție (`.ga-u`, animată de Reveal). */
const HL = ["5 zile lucrătoare", "primele 14 zile", "20 de minute", "3 luni", "fără procent din buget", "preț fix pe lună", "Preț fix pe lună"];

/** Glosar: termenii tehnici primesc o explicație la hover, focus sau tap (afișată de componenta Glossary). */
export const GLOSSARY: Record<string, string> = {
  "cpc": "Cost pe click: cât plătești la Google când cineva dă click pe anunț.",
  "cost pe click": "Cât plătești la Google când cineva dă click pe anunț.",
  "ctr": "Rata de click: din 100 de oameni care văd anunțul, câți dau click.",
  "performance max": "Campanie Google care afișează reclamele automat în Search, YouTube, Display, Gmail și Maps, pe baza conversiilor.",
  "remarketing": "Reclame afișate oamenilor care ți-au vizitat deja site-ul, dar nu au cerut ofertă.",
  "rată de conversie": "Din 100 de vizitatori veniți din reclame, câți trimit o cerere, sună sau comandă.",
  "cost per conversie": "Cât te costă în reclame o cerere, un apel sau o comandă.",
  "cost pe cerere": "Cât te costă în reclame o cerere, un apel sau o comandă.",
  "conversiilor": "Acțiunile care contează pentru tine: cereri, apeluri, mesaje pe WhatsApp sau comenzi.",
  "conversii": "Acțiunile care contează pentru tine: cereri, apeluri, mesaje pe WhatsApp sau comenzi.",
  "cuvintele cheie negative": "Căutări pentru care anunțul nu apare, ca să nu plătești clicuri de la oameni care nu cumpără.",
  "cuvinte cheie negative": "Căutări pentru care anunțul nu apare, ca să nu plătești clicuri de la oameni care nu cumpără.",
  "licitările": "Cât ești dispus să plătești pe click. Poziția anunțului o stabilesc licitația și calitatea anunțului.",
  "afișări": "De câte ori a apărut anunțul pe ecranul cuiva.",
  "google tag manager": "Instrumentul prin care instalăm pe site codurile de măsurare, fără să modificăm site-ul de fiecare dată.",
  "google analytics 4": "Statistica Google pentru site: de unde vin vizitatorii și ce fac pe pagină.",
  "livrabilitatea": "Cât de des ajung emailurile în inbox, nu în spam sau la Promoții.",
  "livrabilitate": "Cât de des ajung emailurile în inbox, nu în spam sau la Promoții.",
  "spf, dkim, dmarc": "Setări tehnice ale domeniului care dovedesc că emailurile sunt trimise chiar de tine. Fără ele, ajung des în spam.",
  "segmente": "Grupuri de abonați după comportament: clienți noi, fideli, inactivi, cei care au cumpărat o anumită categorie.",
  "teste a/b": "Trimitem două variante (de exemplu, două subiecte) unei părți din listă, iar restul primește varianta câștigătoare.",
  "cross-sell": "Recomandarea unui produs complementar după o comandă, de exemplu un lanț după un pandantiv.",
  "extensii": "Informații în plus sub anunț: telefon, linkuri către pagini, adresă, prețuri.",
};

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const KEYS = [...HL, ...Object.keys(GLOSSARY)].sort((a, b) => b.length - a.length);
const RX = new RegExp(`(?<![\\p{L}])(${KEYS.map(esc).join("|")})(?![\\p{L}])`, "giu");

/** Text cu sublinieri pentru cifrele cheie și explicații pentru termenii tehnici (fiecare termen o dată per text). */
export function rich(s: string): ReactNode {
  const seen = new Set<string>();
  const out: ReactNode[] = [];
  let last = 0, k = 0;
  for (const m of s.matchAll(RX)) {
    const t = m[0], key = t.toLowerCase(), i = m.index!;
    const isHl = HL.includes(t);
    if (!isHl && (seen.has(GLOSSARY[key]) || !GLOSSARY[key])) continue;
    out.push(s.slice(last, i));
    if (isHl) out.push(<span key={k++} className="ga-u">{t}</span>);
    else { seen.add(GLOSSARY[key]); out.push(<span key={k++} className="gl" tabIndex={0} data-gl={GLOSSARY[key]}>{t}</span>); }
    last = i + t.length;
  }
  out.push(s.slice(last));
  return out;
}

/** Doar sublinierile (fără glosar). */
export function hl(s: string): ReactNode {
  const rx = new RegExp(`(${HL.map(esc).join("|")})`);
  return s.split(rx).map((p, i) => (i % 2 ? <span key={i} className="ga-u">{p}</span> : p));
}
