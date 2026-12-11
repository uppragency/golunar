"use client";

import { useState } from "react";
import { Arrow } from "../visuals";

type Check = { id: string; label: string; ok: boolean; detail: string; fix: string };
type Result = { finalUrl: string; score: number; source: "lighthouse" | "estimat"; checks: Check[]; lighthouse: string[] };

function Gauge({ value, note }: { value: number; note?: string }) {
  const tone = value >= 90 ? "ok" : value >= 50 ? "mid" : "bad";
  const r = 34, c = 2 * Math.PI * r;
  return (
    <div className={`gauge ${tone}`}>
      <svg viewBox="0 0 80 80" aria-hidden="true">
        <circle cx="40" cy="40" r={r} className="bg" />
        <circle cx="40" cy="40" r={r} className="fg" strokeDasharray={c} strokeDashoffset={c * (1 - value / 100)} />
      </svg>
      <b>{value}</b>
      <span>Accesibilitate{note ? <small>{note}</small> : null}</span>
    </div>
  );
}

export default function A11yTool() {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<Result | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch("/api/accesibilitate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error || "Verificarea nu a putut fi realizată.");
      setRes(j);
      requestAnimationFrame(() => document.getElementById("rezultat")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Eroare");
    } finally {
      setBusy(false);
    }
  }

  const bad = res?.checks.filter((c) => !c.ok) ?? [];
  return (
    <>
      <form className="audit-form card form-dark" onSubmit={submit} aria-busy={busy}>
        <div className="fld audit-url">
          <label htmlFor="a11y-url">Adresa site-ului</label>
          <input id="a11y-url" name="url" placeholder="firmata.ro" required inputMode="url" autoComplete="url" autoCapitalize="off" spellCheck={false} />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <p className="audit-note">Verificăm prima pagină, pe un telefon simulat. Nu salvăm adresa și nu cerem email.</p>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn btn-accent" disabled={busy}><span className="ic"><Arrow /></span>{busy ? "Verificăm… (până la 40 de secunde)" : "Verifică accesibilitatea"}</button>
      </form>

      {res && (
        <section id="rezultat" className="audit-res" aria-label="Rezultatul verificării">
          <div className="audit-head">
            <div>
              <div className="eyebrow">Rezultat · mobil</div>
              <h2>{new URL(res.finalUrl).hostname}</h2>
              <p className="muted">{res.source === "lighthouse" ? "Scor măsurat cu Google Lighthouse, plus verificările noastre pe codul paginii." : "Scorul Google nu a fost disponibil acum, așa că scorul e estimat din verificările noastre pe codul paginii. Contrastul culorilor se verifică doar în browser."}</p>
            </div>
          </div>
          <div className="gauges"><Gauge value={res.score} note={res.source === "estimat" ? "estimat" : undefined} /></div>
          {bad.length > 0 && (
            <div className="audit-fix">
              <h3>Ce repari întâi</h3>
              <ol>{bad.map((c) => <li key={c.id}><b>{c.label}.</b> {c.fix}</li>)}</ol>
            </div>
          )}
          {res.lighthouse.length > 0 && (
            <>
              <h3 className="audit-h">Probleme găsite de Google Lighthouse</h3>
              <ul className="audit-checks">{res.lighthouse.map((t) => <li key={t} className="bad"><i aria-hidden="true" /><div><b>{t}</b></div></li>)}</ul>
            </>
          )}
          <h3 className="audit-h">Toate verificările</h3>
          <ul className="audit-checks">
            {res.checks.map((c) => (
              <li key={c.id} className={c.ok ? "ok" : "bad"}>
                <i aria-hidden="true" />
                <div><b>{c.label}</b><span>{c.detail}</span></div>
                <em className="sr-only">{c.ok ? "trecut" : "de reparat"}</em>
              </li>
            ))}
          </ul>
          <div className="audit-cta">
            <p>Vrei să vezi și viteza, SEO-ul și designul? <a href="/audit" className="inl">Fă auditul complet, gratuit</a>.</p>
          </div>
        </section>
      )}
    </>
  );
}
