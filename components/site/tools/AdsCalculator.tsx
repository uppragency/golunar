"use client";

import { useState } from "react";

type V = { budget: number; cpc: number; conv: number; close: number; value: number };
/** Puncte de pornire ilustrative, nu medii de piață: se verifică în Planificatorul de cuvinte cheie. */
const PRESETS: [string, Omit<V, "budget">][] = [
  ["Clinică stomatologică", { cpc: 3, conv: 6, close: 40, value: 1500 }],
  ["Avocat", { cpc: 4, conv: 5, close: 30, value: 3000 }],
  ["Instalator sau electrician", { cpc: 2, conv: 8, close: 50, value: 600 }],
  ["Salon de înfrumusețare", { cpc: 1.5, conv: 7, close: 50, value: 250 }],
  ["Construcții și renovări", { cpc: 3, conv: 4, close: 15, value: 15000 }],
  ["Magazin online", { cpc: 1, conv: 1.5, close: 100, value: 250 }],
];
const lei = (n: number) => `${n.toLocaleString("ro-RO", { maximumFractionDigits: n < 100 ? 2 : 0 })} lei`;
const num = (n: number, d = 0) => n.toLocaleString("ro-RO", { maximumFractionDigits: d });

export default function AdsCalculator() {
  const [v, setV] = useState<V>({ budget: 1500, ...PRESETS[0][1] });
  const set = (k: keyof V) => (e: React.ChangeEvent<HTMLInputElement>) => setV((o) => ({ ...o, [k]: Math.max(0, Number(e.target.value.replace(",", ".")) || 0) }));
  const clicks = v.cpc > 0 ? v.budget / v.cpc : 0;
  const leads = clicks * (v.conv / 100);
  const clients = leads * (v.close / 100);
  const revenue = clients * v.value;
  const cpl = leads > 0 ? v.budget / leads : 0;
  const cpa = clients > 0 ? v.budget / clients : 0;
  const roas = v.budget > 0 ? revenue / v.budget : 0;
  const F: [keyof V, string, string, number][] = [
    ["budget", "Buget lunar", "lei", 50],
    ["cpc", "Cost mediu pe click (CPC)", "lei", 0.1],
    ["conv", "Rata de conversie a site-ului", "% din vizitatori care cer ofertă sau sună", 0.5],
    ["close", "Rata de închidere", "% din cereri care devin clienți", 5],
    ["value", "Valoarea medie a unui client", "lei", 50],
  ];
  return (
    <section className="card form-dark ads-calc" aria-label="Calculator Google Ads">
      <div className="fld">
        <label htmlFor="ac-pre">Pornește de la un exemplu</label>
        <select id="ac-pre" onChange={(e) => { const p = PRESETS[Number(e.target.value)]; if (p) setV((o) => ({ ...o, ...p[1] })); }} defaultValue="0">
          {PRESETS.map(([n], i) => <option key={n} value={i}>{n}</option>)}
        </select>
      </div>
      <div className="ac-grid">
        {F.map(([k, l, u, step]) => (
          <div className="fld" key={k}>
            <label htmlFor={`ac-${k}`}>{l}</label>
            <input id={`ac-${k}`} type="number" inputMode="decimal" min={0} step={step} value={v[k]} onChange={set(k)} />
            <small className="muted">{u}</small>
          </div>
        ))}
      </div>
      <div className="ac-out" aria-live="polite">
        <div><b>{num(clicks)}</b><span>clicuri pe lună</span></div>
        <div><b>{num(leads, 1)}</b><span>cereri de ofertă sau apeluri</span></div>
        <div><b>{num(clients, 1)}</b><span>clienți noi</span></div>
        <div><b>{cpl ? lei(cpl) : "–"}</b><span>cost pe cerere</span></div>
        <div><b>{cpa ? lei(cpa) : "–"}</b><span>cost pe client</span></div>
        <div className={roas >= 1 ? "pos" : "neg"}><b>{revenue ? lei(revenue) : "–"}</b><span>venit estimat{roas ? ` · ${num(roas, 1)}× bugetul` : ""}</span></div>
      </div>
      <p className="audit-note">Exemplele sunt puncte de pornire ilustrative, nu medii de piață. Costul real pe click îl vezi în Planificatorul de cuvinte cheie din Google Ads, pentru cuvintele și zona ta.</p>
    </section>
  );
}
