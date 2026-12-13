"use client";

import { useEffect, useMemo, useState } from "react";
import QRCode from "qrcode";

/** Număr în format internațional fără „+” (wa.me). Numerele românești 07… devin 407…. */
function normalize(raw: string): string | null {
  let d = raw.replace(/[^\d+]/g, "");
  if (d.startsWith("+")) d = d.slice(1);
  else if (d.startsWith("00")) d = d.slice(2);
  else if (/^0[237]\d{8}$/.test(d)) d = "40" + d.slice(1);
  d = d.replace(/\D/g, "");
  if (d.startsWith("40") && d.length !== 11) return null;
  return d.length >= 8 && d.length <= 15 ? d : null;
}
const ICON = '<svg width="28" height="28" viewBox="0 0 24 24" fill="#fff" aria-hidden="true"><path d="M12.04 2C6.55 2 2.08 6.46 2.08 11.95c0 1.76.46 3.47 1.33 4.98L2 22l5.2-1.36a9.9 9.9 0 0 0 4.84 1.23h.01c5.49 0 9.95-4.46 9.95-9.95A9.88 9.88 0 0 0 12.04 2zm5.8 14.13c-.24.69-1.42 1.32-1.96 1.37-.5.05-1.13.07-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.27-.29.58-.36.78-.36h.56c.18 0 .42-.07.66.5.24.58.82 2 .89 2.14.07.15.12.32.02.51-.1.19-.14.31-.29.48-.14.17-.3.37-.43.5-.14.14-.29.3-.13.59.17.29.75 1.24 1.6 2 1.1.98 2.03 1.29 2.32 1.43.29.15.46.12.63-.07.17-.19.73-.85.92-1.14.19-.29.39-.24.65-.14.27.1 1.68.79 1.97.94.29.14.48.22.55.34.07.12.07.68-.17 1.37z"/></svg>';
async function copy(t: string) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }
function download(dataUrl: string, file: string) { const a = document.createElement("a"); a.href = dataUrl; a.download = file; a.click(); }

export default function WhatsAppLink() {
  const [raw, setRaw] = useState("");
  const [msg, setMsg] = useState("Bună ziua! Vă scriu de pe site. Aș dori o ofertă pentru ");
  const [side, setSide] = useState<"right" | "left">("right");
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const num = normalize(raw);
  const bad = raw.replace(/\D/g, "").length >= 6 && !num;
  const link = num ? `https://wa.me/${num}${msg.trim() ? `?text=${encodeURIComponent(msg.trim())}` : ""}` : "";

  useEffect(() => {
    if (!link) { setQr(null); return; }
    QRCode.toDataURL(link, { width: 640, margin: 1, errorCorrectionLevel: "M" }).then(setQr).catch(() => setQr(null));
  }, [link]);

  const button = useMemo(() => link
    ? `<a href="${link.replace(/&/g, "&amp;")}" target="_blank" rel="noopener" aria-label="Scrie-ne pe WhatsApp" style="position:fixed;${side}:20px;bottom:20px;z-index:9999;width:56px;height:56px;border-radius:50%;background:#25D366;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.25)">${ICON}</a>`
    : "", [link, side]);

  const doCopy = async (k: string, t: string) => { if (await copy(t)) { setCopied(k); setTimeout(() => setCopied(null), 1800); } };

  return (
    <>
      <form className="audit-form card form-dark" onSubmit={(e) => e.preventDefault()}>
        <div className="fld audit-url">
          <label htmlFor="wa-num">Numărul de WhatsApp</label>
          <input id="wa-num" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="0722 123 456 sau +40 722 123 456" inputMode="tel" autoComplete="tel" />
        </div>
        <div className="fld"><label htmlFor="wa-msg">Mesajul precompletat (opțional)</label><textarea id="wa-msg" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} maxLength={500} /></div>
        {bad && <p className="err" role="alert">Numărul nu pare valid. Scrie-l cu prefixul țării (+40 pentru România) sau în formatul 07xx xxx xxx.</p>}
        <p className="audit-note">Totul rulează în browserul tău. Nu salvăm numărul.</p>
      </form>

      {link && (
        <section className="audit-res rv-res" aria-label="Linkul, codul QR și butonul">
          <div className="rv-grid">
            <div className="card rv-qr">
              {qr && <img src={qr} alt="Cod QR pentru conversație pe WhatsApp" width={280} height={280} />}
              <div className="rv-actions">
                {qr && <button type="button" className="btn btn-accent" onClick={() => download(qr, "qr-whatsapp.png")}>Descarcă QR (PNG)</button>}
              </div>
            </div>
            <div>
              <div className="fld"><label htmlFor="wa-out">Linkul WhatsApp</label><input id="wa-out" readOnly value={link} onFocus={(e) => e.currentTarget.select()} /></div>
              <button type="button" className="btn btn-ghost" onClick={() => doCopy("link", link)}>{copied === "link" ? "Copiat" : "Copiază linkul"}</button>
              <a className="inl rv-test" href={link} target="_blank" rel="noopener noreferrer">Testează linkul ↗</a>
              <div className="rv-msg">
                <div className="eyebrow">Buton plutitor pentru site</div>
                <div className="wa-side" role="radiogroup" aria-label="Poziția butonului">
                  {(["right", "left"] as const).map((s) => (
                    <label key={s}><input type="radio" name="wa-side" checked={side === s} onChange={() => setSide(s)} /> {s === "right" ? "Dreapta jos" : "Stânga jos"}</label>
                  ))}
                </div>
                <pre>{button}</pre>
                <button type="button" className="btn btn-ghost" onClick={() => doCopy("btn", button)}>{copied === "btn" ? "Copiat" : "Copiază codul butonului"}</button>
                <p className="audit-note">Lipește codul înainte de &lt;/body&gt; sau într-un bloc HTML personalizat (WordPress, Wix, Shopify).</p>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
