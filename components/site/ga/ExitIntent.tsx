"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

const KEY = "lunar_exit_preturi";

/** Popup de ieșire, doar pe desktop, o singură dată per vizitator: trimite prețurile Google Ads pe email. */
export default function ExitIntent() {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [msg, setMsg] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1024px)").matches) return;
    try { if (localStorage.getItem(KEY)) return; } catch { return; }
    const t0 = Date.now();
    const onOut = (e: MouseEvent) => {
      if (e.relatedTarget || e.clientY > 8 || Date.now() - t0 < 8000) return;
      if (document.querySelector(".bk-modal, .csm")) return;
      try { localStorage.setItem(KEY, String(Date.now())); } catch {}
      document.removeEventListener("mouseout", onOut);
      setOpen(true);
      (window as { dataLayer?: object[] }).dataLayer?.push({ event: "exit_popup_view" });
    };
    document.addEventListener("mouseout", onOut);
    return () => document.removeEventListener("mouseout", onOut);
  }, []);

  useEffect(() => {
    if (!open) return;
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch("/api/preturi-google-ads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ email: f.get("email"), hp: f.get("hp") }) });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) { setState("err"); setMsg(j.error || "Nu am putut trimite. Încearcă din nou."); return; }
      setState("ok");
      (window as { dataLayer?: object[] }).dataLayer?.push({ event: "generate_lead", lead_source: "google-ads-exit-preturi" });
    } catch { setState("err"); setMsg("Nu am putut trimite. Încearcă din nou."); }
  }

  if (!open) return null;
  return createPortal(
    <div className="xi" role="dialog" aria-modal="true" aria-labelledby="xi-h" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div className="xi-in">
        <button type="button" className="bk-x" aria-label="Închide" onClick={() => setOpen(false)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button>
        {state === "ok" ? (
          <>
            <span className="ty-check" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg></span>
            <h2 id="xi-h">Gata, prețurile sunt pe drum.</h2>
            <p>Verifică emailul în câteva minute, inclusiv folderul Promoții.</p>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Înapoi la pagină</button>
          </>
        ) : (
          <>
            <div className="eyebrow">Prețuri Google Ads</div>
            <h2 id="xi-h">Pleci? <span className="dim">Îți trimitem prețurile pe email.</span></h2>
            <p>Abonamentul, campania separată și ce include fiecare, ca să le ai la îndemână când decizi.</p>
            <form onSubmit={submit} className="xi-f">
              <input ref={input} type="email" name="email" required autoComplete="email" placeholder="adresa@firma.ro" aria-label="Adresa de email" />
              <input type="text" name="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hp" />
              <button type="submit" className="btn btn-accent" disabled={state === "busy"}>{state === "busy" ? "Se trimite…" : "Trimite prețurile"}</button>
            </form>
            {state === "err" && <p className="xi-err" role="alert">{msg}</p>}
            <small>Un singur email cu prețurile. Fără newsletter.</small>
          </>
        )}
      </div>
    </div>,
    document.body,
  );
}
