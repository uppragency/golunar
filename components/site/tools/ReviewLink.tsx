"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

/** Acceptă linkul de recenzie din profilul Google (g.page/r/.../review), un link writereview sau un Place ID. */
function normalize(input: string): string | null {
  const v = input.trim();
  if (!v) return null;
  if (/^ChIJ[\w-]{10,}$/.test(v)) return `https://search.google.com/local/writereview?placeid=${v}`;
  try {
    const u = new URL(/^https?:\/\//i.test(v) ? v : `https://${v}`);
    const h = u.hostname.toLowerCase();
    if (h === "g.page" && /^\/r\/[\w-]+\/review\/?$/.test(u.pathname)) return `https://g.page${u.pathname.replace(/\/$/, "")}`;
    if (h === "search.google.com" && u.pathname.startsWith("/local/writereview") && u.searchParams.get("placeid")) return `https://search.google.com/local/writereview?placeid=${u.searchParams.get("placeid")}`;
    if (h === "maps.app.goo.gl" || h === "goo.gl") return null;
  } catch {}
  return null;
}

async function copy(t: string) { try { await navigator.clipboard.writeText(t); return true; } catch { return false; } }

async function cardPng(link: string, name: string): Promise<string> {
  const W = 1200, H = 1600;
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const x = c.getContext("2d")!;
  x.fillStyle = "#ffffff"; x.fillRect(0, 0, W, H);
  x.fillStyle = "#0B0B0C"; x.textAlign = "center";
  x.font = "600 64px Arial";
  const lines = wrap(x, name || "Firma ta", 1000);
  lines.forEach((l, i) => x.fillText(l, W / 2, 190 + i * 76));
  x.font = "400 46px Arial"; x.fillStyle = "#444";
  x.fillText("Ați fost mulțumit?", W / 2, 190 + lines.length * 76 + 70);
  x.fillText("Lăsați-ne o recenzie pe Google", W / 2, 190 + lines.length * 76 + 130);
  const qr = document.createElement("canvas");
  await QRCode.toCanvas(qr, link, { width: 760, margin: 1, errorCorrectionLevel: "M" });
  x.drawImage(qr, (W - 760) / 2, 560);
  x.font = "600 44px Arial"; x.fillStyle = "#F4B400";
  x.fillText("★ ★ ★ ★ ★", W / 2, 1420);
  x.font = "400 30px Arial"; x.fillStyle = "#777";
  x.fillText("Scanați codul cu camera telefonului", W / 2, 1500);
  return c.toDataURL("image/png");
}

function wrap(x: CanvasRenderingContext2D, text: string, max: number) {
  const words = text.split(/\s+/); const out: string[] = []; let line = "";
  for (const w of words) { const t = line ? `${line} ${w}` : w; if (x.measureText(t).width > max && line) { out.push(line); line = w; } else line = t; }
  if (line) out.push(line);
  return out.slice(0, 3);
}

function download(dataUrl: string, file: string) { const a = document.createElement("a"); a.href = dataUrl; a.download = file; a.click(); }

export default function ReviewLink() {
  const [raw, setRaw] = useState("");
  const [name, setName] = useState("");
  const [qr, setQr] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const link = normalize(raw);
  const bad = raw.trim().length > 3 && !link;

  useEffect(() => {
    if (!link) { setQr(null); return; }
    QRCode.toDataURL(link, { width: 640, margin: 1, errorCorrectionLevel: "M" }).then(setQr).catch(() => setQr(null));
  }, [link]);

  const firm = name.trim() || "[Firma]";
  const msgs: [string, string][] = link ? [
    ["WhatsApp sau SMS", `Bună ziua! Mulțumim că ați ales ${firm}. Dacă ați fost mulțumit, ne-ar ajuta mult o recenzie scurtă pe Google, durează un minut: ${link} O zi bună!`],
    ["Email după o lucrare", `Bună ziua, vă mulțumim pentru încredere. Suntem o firmă mică și recenziile ne ajută să fim găsiți de alți clienți. Dacă sunteți mulțumit, ne puteți lăsa o recenzie aici: ${link}\nDacă ceva nu a fost în regulă, răspundeți-ne la acest email și rezolvăm.\n\nEchipa ${firm}`],
  ] : [];

  const doCopy = async (k: string, t: string) => { if (await copy(t)) { setCopied(k); setTimeout(() => setCopied(null), 1800); } };

  return (
    <>
      <form className="audit-form card form-dark" onSubmit={(e) => e.preventDefault()}>
        <div className="fld audit-url">
          <label htmlFor="rv-link">Linkul de recenzie sau Place ID</label>
          <input id="rv-link" value={raw} onChange={(e) => setRaw(e.target.value)} placeholder="https://g.page/r/…/review sau ChIJ…" autoCapitalize="off" spellCheck={false} />
        </div>
        <div className="fld"><label htmlFor="rv-name">Numele firmei (pentru card și mesaje)</label><input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Firma Ta" /></div>
        {bad && <p className="err" role="alert">Nu recunoaștem adresa. Folosește linkul din profilul Google („Solicită recenzii”), un link search.google.com/local/writereview sau un Place ID care începe cu ChIJ. Linkurile scurte de hartă (maps.app.goo.gl) nu duc direct la recenzie.</p>}
        <p className="audit-note">Totul rulează în browserul tău. Nu salvăm nimic.</p>
      </form>

      {link && (
        <section className="audit-res rv-res" aria-label="Linkul și codul QR">
          <div className="rv-grid">
            <div className="card rv-qr">
              {qr && <img src={qr} alt="Cod QR pentru recenzii Google" width={280} height={280} />}
              <div className="rv-actions">
                {qr && <button type="button" className="btn btn-ghost" onClick={() => download(qr, "qr-recenzii-google.png")}>Descarcă QR (PNG)</button>}
                <button type="button" className="btn btn-accent" onClick={async () => download(await cardPng(link, name.trim()), "card-recenzii-google.png")}>Descarcă cardul de printat</button>
              </div>
            </div>
            <div>
              <div className="fld"><label htmlFor="rv-out">Linkul direct de recenzie</label><input id="rv-out" readOnly value={link} onFocus={(e) => e.currentTarget.select()} /></div>
              <button type="button" className="btn btn-ghost" onClick={() => doCopy("link", link)}>{copied === "link" ? "Copiat" : "Copiază linkul"}</button>
              <a className="inl rv-test" href={link} target="_blank" rel="noopener noreferrer">Testează linkul ↗</a>
              {msgs.map(([k, t]) => (
                <div key={k} className="rv-msg">
                  <div className="eyebrow">{k}</div>
                  <pre>{t}</pre>
                  <button type="button" className="btn btn-ghost" onClick={() => doCopy(k, t)}>{copied === k ? "Copiat" : "Copiază mesajul"}</button>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
