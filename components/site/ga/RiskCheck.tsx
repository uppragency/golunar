"use client";

import { useState } from "react";
import BookButton from "@/components/site/booking/BookButton";
import { Arrow } from "@/components/site/visuals";

type A = "da" | "nu" | "ns";
const Q: [string, string][] = [
  ["WordPress, tema și pluginurile au fost actualizate în ultima lună?", "Cele mai multe site-uri sparte aveau un plugin vechi, cu o breșă deja cunoscută."],
  ["Ai un backup recent, păstrat în afara serverului?", "Backup-ul de pe același server dispare odată cu site-ul."],
  ["Afli în câteva minute dacă site-ul cade?", "Fără monitorizare, afli de la un client, uneori după zile."],
  ["Certificatul SSL se reînnoiește automat?", "Un certificat expirat afișează „Conexiune nesigură” și îi alungă pe vizitatori."],
  ["Ai verificat luna aceasta că formularele chiar trimit mesajele?", "Un formular stricat nu dă nicio eroare: pur și simplu nu mai primești cereri."],
  ["Contul de administrator are parolă puternică și autentificare în doi pași?", "Parolele slabe sunt ghicite automat, mii de încercări pe oră."],
];
const W: Record<A, number> = { da: 0, nu: 2, ns: 1.5 };

/** Test interactiv: cât de expus e site-ul. „Nu știu” contează ca risc: dacă nu știi, nu verifică nimeni. */
export default function RiskCheck() {
  const [a, setA] = useState<(A | null)[]>(Q.map(() => null));
  const done = a.filter(Boolean).length;
  const score = a.reduce((s, x) => s + (x ? W[x] : 0), 0);
  const max = Q.length * 2;
  const pct = Math.round((score / max) * 100);
  const level = done === 0 ? 0 : pct < 20 ? 1 : pct < 50 ? 2 : 3;
  const V = [
    ["Răspunde la întrebări", "Vezi cât de expus e site-ul tău acum, în 30 de secunde."],
    ["Risc mic", "Site-ul e îngrijit. Mentenanța te scapă de timpul pe care îl pui în asta și îți dă un raport lunar."],
    ["Risc mediu", "Câteva lucruri nu sunt verificate. Nu e o urgență, dar e genul de situație din care se ajunge la un site spart sau căzut."],
    ["Risc mare", "Site-ul e expus. Recomandăm un backup și o verificare cât mai curând, înainte să apară o problemă."],
  ][level];
  return (
    <div className="rk">
      <ol className="rk-q">
        {Q.map(([q, why], i) => (
          <li key={q} className={a[i] ? `ans ${a[i]}` : ""}>
            <p className="rk-t"><span>{String(i + 1).padStart(2, "0")}</span>{q}</p>
            <div className="rk-b" role="radiogroup" aria-label={q}>
              {([["da", "Da"], ["nu", "Nu"], ["ns", "Nu știu"]] as [A, string][]).map(([k, l]) => (
                <button key={k} type="button" role="radio" aria-checked={a[i] === k} className={a[i] === k ? `on ${k}` : ""} onClick={() => setA((p) => p.map((x, j) => (j === i ? k : x)))}>{l}</button>
              ))}
            </div>
            {a[i] && a[i] !== "da" && <p className="rk-why">{why}</p>}
          </li>
        ))}
      </ol>
      <aside className={`rk-res lv${level}`} aria-live="polite">
        <span className="rk-k">{done}/{Q.length} răspunsuri</span>
        <div className="rk-g" aria-hidden="true"><i style={{ width: `${done ? Math.max(pct, 4) : 0}%` }} /></div>
        <div className="rk-s"><b>{done ? `${pct}%` : "–"}</b><span>expunere</span></div>
        <h3>{V[0]}</h3>
        <p>{V[1]}</p>
        <small>„Nu știu” contează ca risc: dacă nu știi, de obicei nu verifică nimeni.</small>
        {done > 0 && <BookButton service="mentenanta" source="mentenanta-test" className="btn btn-accent"><span className="ic"><Arrow /></span>Verificăm site-ul gratuit</BookButton>}
        {done > 0 && <button type="button" className="rk-reset" onClick={() => setA(Q.map(() => null))}>Reia testul</button>}
      </aside>
    </div>
  );
}
