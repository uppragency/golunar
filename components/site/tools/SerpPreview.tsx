"use client";

import { useEffect, useMemo, useRef, useState } from "react";

// Limite orientative folosite de instrumentele SEO: Google taie titlul la aproximativ 600 px
// (Arial 20 px) și descrierea la aproximativ 920 px pe desktop (Arial 14 px, două rânduri).
const TITLE_PX = 600;
const DESC_PX = 920;
const DESC_PX_MOBILE = 680;

function useMeasure() {
  const ctx = useRef<CanvasRenderingContext2D | null>(null);
  useEffect(() => { ctx.current = document.createElement("canvas").getContext("2d"); }, []);
  return (text: string, font: string) => {
    const c = ctx.current;
    if (!c) return text.length * 9;
    c.font = font;
    return c.measureText(text).width;
  };
}

function cut(text: string, max: number, measure: (t: string) => number) {
  if (measure(text) <= max) return text;
  let lo = 0, hi = text.length;
  while (lo < hi) {
    const mid = Math.ceil((lo + hi) / 2);
    if (measure(text.slice(0, mid) + " …") <= max) lo = mid; else hi = mid - 1;
  }
  return text.slice(0, lo).replace(/\s+\S*$/, "") + " …";
}

function Bar({ label, value, max, unit }: { label: string; value: number; max: number; unit: string }) {
  const pct = Math.min(100, (value / max) * 100);
  const tone = value > max ? "bad" : value > max * 0.9 ? "mid" : "ok";
  return (
    <div className={`serp-bar ${tone}`}>
      <div className="serp-bar-top"><span>{label}</span><b>{Math.round(value)} / {max} {unit}</b></div>
      <div className="serp-bar-track"><i style={{ width: `${pct}%` }} /></div>
    </div>
  );
}

export default function SerpPreview() {
  const [title, setTitle] = useState("Instalator în Voluntari, intervenții în aceeași zi");
  const [desc, setDesc] = useState("Instalator autorizat în Voluntari și Pipera: reparații, centrale și instalații noi. Ajungem de obicei în sub 40 de minute. Sună acum pentru o ofertă.");
  const [url, setUrl] = useState("https://firmata.ro/instalator-voluntari");
  const [site, setSite] = useState("Firma Ta");
  const measure = useMeasure();
  const mTitle = (t: string) => measure(t, "20px Arial");
  const mDesc = (t: string) => measure(t, "14px Arial");
  const [, force] = useState(0);
  useEffect(() => force(1), []);

  const tPx = mTitle(title);
  const dPx = mDesc(desc);
  const shownTitle = useMemo(() => cut(title, TITLE_PX, mTitle), [title, tPx]); // eslint-disable-line react-hooks/exhaustive-deps
  const shownDesc = useMemo(() => cut(desc, DESC_PX, mDesc), [desc, dPx]); // eslint-disable-line react-hooks/exhaustive-deps
  const shownDescM = useMemo(() => cut(desc, DESC_PX_MOBILE, mDesc), [desc, dPx]); // eslint-disable-line react-hooks/exhaustive-deps

  let host = "firmata.ro", path = "";
  try { const u = new URL(/^https?:\/\//.test(url) ? url : `https://${url}`); host = u.hostname; path = u.pathname.split("/").filter(Boolean).join(" › "); } catch {}

  const tips: string[] = [];
  if (!title.trim()) tips.push("Adaugă un titlu: fără el, Google alege singur un text din pagină.");
  if (tPx > TITLE_PX) tips.push("Titlul e prea lung și va fi tăiat. Păstrează cuvântul cheie și beneficiul la început.");
  if (title.trim() && title.length < 25) tips.push("Titlul e scurt. Adaugă zona sau beneficiul principal.");
  if (dPx > DESC_PX) tips.push("Descrierea e prea lungă și va fi tăiată pe desktop.");
  if (desc.trim() && desc.length < 70) tips.push("Descrierea e scurtă. Spune ce primește clientul și ce trebuie să facă.");
  if (desc.trim() && !/(sună|programează|cere|află|vezi|comandă|contactează|rezervă)/i.test(desc)) tips.push("Încheie descrierea cu o acțiune: sună, programează-te, cere ofertă.");

  return (
    <div className="serp-tool">
      <form className="audit-form card form-dark" onSubmit={(e) => e.preventDefault()}>
        <div className="fld"><label htmlFor="sp-title">Titlul paginii (title)</label><input id="sp-title" value={title} onChange={(e) => setTitle(e.target.value)} maxLength={200} /></div>
        <Bar label="Lățime titlu" value={tPx} max={TITLE_PX} unit="px" />
        <div className="fld"><label htmlFor="sp-desc">Descrierea (meta description)</label><textarea id="sp-desc" rows={3} value={desc} onChange={(e) => setDesc(e.target.value)} maxLength={400} /></div>
        <Bar label="Lățime descriere" value={dPx} max={DESC_PX} unit="px" />
        <div className="grid2">
          <div className="fld"><label htmlFor="sp-url">Adresa paginii</label><input id="sp-url" value={url} onChange={(e) => setUrl(e.target.value)} inputMode="url" autoCapitalize="off" spellCheck={false} /></div>
          <div className="fld"><label htmlFor="sp-site">Numele site-ului</label><input id="sp-site" value={site} onChange={(e) => setSite(e.target.value)} /></div>
        </div>
        <p className="audit-note">{title.length} caractere în titlu · {desc.length} caractere în descriere. Google taie după lățimea în pixeli, nu după numărul de caractere; limitele sunt orientative.</p>
      </form>

      <div className="serp-previews">
        <div>
          <div className="eyebrow">Pe telefon</div>
          <div className="serp serp-m">
            <div className="serp-site"><span className="serp-fav">{(site || host).slice(0, 1).toUpperCase()}</span><div><b>{site || host}</b><small>{host}{path ? ` › ${path}` : ""}</small></div></div>
            <div className="serp-t">{title || "Titlul paginii"}</div>
            <p className="serp-d">{shownDescM}</p>
          </div>
        </div>
        <div>
          <div className="eyebrow">Pe desktop</div>
          <div className="serp serp-d-wrap">
            <div className="serp-site"><span className="serp-fav">{(site || host).slice(0, 1).toUpperCase()}</span><div><b>{site || host}</b><small>https://{host}{path ? ` › ${path}` : ""}</small></div></div>
            <div className="serp-t">{shownTitle || "Titlul paginii"}</div>
            <p className="serp-d">{shownDesc}</p>
          </div>
        </div>
      </div>

      {tips.length > 0 && (
        <div className="audit-fix"><h3>Sugestii</h3><ol>{tips.map((t) => <li key={t}>{t}</li>)}</ol></div>
      )}
    </div>
  );
}
