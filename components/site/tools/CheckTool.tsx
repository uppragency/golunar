"use client";

import { useState } from "react";
import { Arrow } from "../visuals";

type Status = "ok" | "warn" | "bad";
type Check = { id: string; label: string; status: Status; detail: string; fix?: string };
type Result = { target: string; verdict: string; tone: Status; checks: Check[] };

const TONE: Record<Status, string> = { ok: "Totul în regulă", warn: "De îmbunătățit", bad: "Probleme găsite" };

/** Formular + rezultat pentru verificările din /unelte (indexare, AI, email). */
export default function CheckTool({ endpoint, label, placeholder, button, note, cta }: {
  endpoint: string; label: string; placeholder: string; button: string; note: string; cta: React.ReactNode;
}) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<Result | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setErr(null);
    setBusy(true);
    const data = Object.fromEntries(new FormData(e.currentTarget));
    try {
      const r = await fetch(endpoint, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(data) });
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

  const fixes = res?.checks.filter((c) => c.status !== "ok" && c.fix) ?? [];
  const order: Status[] = ["bad", "warn"];
  fixes.sort((a, b) => order.indexOf(a.status) - order.indexOf(b.status));
  return (
    <>
      <form className="audit-form card form-dark" onSubmit={submit} aria-busy={busy}>
        <div className="fld audit-url">
          <label htmlFor="ck-url">{label}</label>
          <input id="ck-url" name="url" placeholder={placeholder} required inputMode="url" autoComplete="url" autoCapitalize="off" spellCheck={false} />
        </div>
        <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
        <p className="audit-note">{note}</p>
        {err && <p className="err" role="alert">{err}</p>}
        <button className="btn btn-accent" disabled={busy}><span className="ic"><Arrow /></span>{busy ? "Verificăm…" : button}</button>
      </form>

      {res && (
        <section id="rezultat" className="audit-res" aria-label="Rezultatul verificării">
          <div className="audit-head">
            <div>
              <div className={`eyebrow ck-tone ck-${res.tone}`}>{TONE[res.tone]}</div>
              <h2>{res.target.replace(/^https?:\/\//, "").replace(/\/$/, "")}</h2>
              <p className="muted">{res.verdict}</p>
            </div>
          </div>
          {fixes.length > 0 && (
            <div className="audit-fix">
              <h3>Ce repari întâi</h3>
              <ol>{fixes.map((c) => <li key={c.id}><b>{c.label}.</b> {c.fix}</li>)}</ol>
            </div>
          )}
          <h3 className="audit-h">Toate verificările</h3>
          <ul className="audit-checks">
            {res.checks.map((c) => (
              <li key={c.id} className={c.status === "ok" ? "ok" : c.status === "warn" ? "warn" : "bad"}>
                <i aria-hidden="true" />
                <div><b>{c.label}</b><span>{c.detail}</span></div>
                <em className="sr-only">{c.status === "ok" ? "în regulă" : c.status === "warn" ? "de îmbunătățit" : "de reparat"}</em>
              </li>
            ))}
          </ul>
          <div className="audit-cta">{cta}</div>
        </section>
      )}
    </>
  );
}
