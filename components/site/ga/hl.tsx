/** Cifrele cheie din text primesc o subliniere portocalie care se desenează la apariție (`.ga-u`, animată de Reveal). */
const RX = /(5 zile lucrătoare|primele 14 zile|20 de minute|3 luni|fără procent din buget|preț fix pe lună|Preț fix pe lună)/;

export function hl(s: string) {
  return s.split(RX).map((p, i) => (i % 2 ? <span key={i} className="ga-u">{p}</span> : p));
}
