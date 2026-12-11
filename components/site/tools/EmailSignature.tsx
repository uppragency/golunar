"use client";

import { useState } from "react";

type F = { name: string; role: string; company: string; phone: string; email: string; site: string; address: string; logo: string; color: string; credit: boolean };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const href = (s: string) => (/^https?:\/\//i.test(s) ? s : `https://${s}`);

/** Semnătură în tabel HTML cu stiluri inline: singura formă care arată la fel în Gmail, Outlook și Apple Mail. */
function build(f: F) {
  const c = /^#[0-9a-f]{6}$/i.test(f.color) ? f.color : "#FF5B1F";
  const row = (label: string, value: string) => `<tr><td style="padding:1px 0;font:13px Arial,sans-serif;color:#555">${label}&nbsp;${value}</td></tr>`;
  const tel = f.phone.trim() ? row("T:", `<a href="tel:${esc(f.phone.replace(/[^\d+]/g, ""))}" style="color:#555;text-decoration:none">${esc(f.phone)}</a>`) : "";
  const mail = f.email.trim() ? row("E:", `<a href="mailto:${esc(f.email)}" style="color:#555;text-decoration:none">${esc(f.email)}</a>`) : "";
  const web = f.site.trim() ? row("W:", `<a href="${esc(href(f.site))}" style="color:${c};text-decoration:none">${esc(f.site.replace(/^https?:\/\//, "").replace(/\/$/, ""))}</a>`) : "";
  const adr = f.address.trim() ? row("A:", esc(f.address)) : "";
  const logo = f.logo.trim() ? `<td style="padding:0 16px 0 0;vertical-align:top"><img src="${esc(href(f.logo))}" alt="${esc(f.company)}" width="72" style="display:block;width:72px;height:auto;border:0"></td>` : "";
  const credit = f.credit ? `<tr><td style="padding:10px 0 0;font:11px Arial,sans-serif;color:#aaa">Semnătură creată cu <a href="https://golunar.ro/unelte/semnatura-email" style="color:#aaa">LUNAR</a></td></tr>` : "";
  return `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr>${logo}<td style="vertical-align:top;border-left:3px solid ${c};padding-left:14px"><table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr><td style="padding:0;font:bold 15px Arial,sans-serif;color:#111">${esc(f.name || "Numele tău")}</td></tr>${f.role.trim() || f.company.trim() ? `<tr><td style="padding:0 0 6px;font:13px Arial,sans-serif;color:${c}">${esc([f.role, f.company].filter((x) => x.trim()).join(" · "))}</td></tr>` : ""}${tel}${mail}${web}${adr}${credit}</table></td></tr></table>`;
}

export default function EmailSignature() {
  const [f, setF] = useState<F>({ name: "Andreea Popescu", role: "Manager", company: "Firma Ta SRL", phone: "0722 000 000", email: "andreea@firmata.ro", site: "firmata.ro", address: "", logo: "", color: "#FF5B1F", credit: true });
  const [msg, setMsg] = useState<string | null>(null);
  const html = build(f);
  const set = (k: keyof F) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value });

  async function copyRich() {
    try {
      await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([f.name], { type: "text/plain" }) })]);
      setMsg("Semnătura e copiată. Lipește-o în setările de semnătură ale emailului.");
    } catch {
      const el = document.getElementById("sig-preview");
      if (el) { const r = document.createRange(); r.selectNodeContents(el); const s = getSelection(); s?.removeAllRanges(); s?.addRange(r); document.execCommand("copy"); s?.removeAllRanges(); setMsg("Semnătura e copiată."); }
    }
    setTimeout(() => setMsg(null), 3500);
  }
  async function copyHtml() { await navigator.clipboard.writeText(html).catch(() => {}); setMsg("Codul HTML e copiat."); setTimeout(() => setMsg(null), 3500); }

  return (
    <div className="sig-tool">
      <form className="audit-form card form-dark" onSubmit={(e) => e.preventDefault()}>
        <div className="grid2">
          <div className="fld"><label htmlFor="sg-name">Nume</label><input id="sg-name" value={f.name} onChange={set("name")} /></div>
          <div className="fld"><label htmlFor="sg-role">Funcție</label><input id="sg-role" value={f.role} onChange={set("role")} /></div>
        </div>
        <div className="grid2">
          <div className="fld"><label htmlFor="sg-co">Firmă</label><input id="sg-co" value={f.company} onChange={set("company")} /></div>
          <div className="fld"><label htmlFor="sg-ph">Telefon</label><input id="sg-ph" value={f.phone} onChange={set("phone")} inputMode="tel" /></div>
        </div>
        <div className="grid2">
          <div className="fld"><label htmlFor="sg-em">Email</label><input id="sg-em" value={f.email} onChange={set("email")} inputMode="email" /></div>
          <div className="fld"><label htmlFor="sg-web">Site</label><input id="sg-web" value={f.site} onChange={set("site")} inputMode="url" /></div>
        </div>
        <div className="fld"><label htmlFor="sg-adr">Adresă (opțional)</label><input id="sg-adr" value={f.address} onChange={set("address")} /></div>
        <div className="grid2">
          <div className="fld"><label htmlFor="sg-logo">Link spre logo (PNG sau JPG, opțional)</label><input id="sg-logo" value={f.logo} onChange={set("logo")} placeholder="https://firmata.ro/logo.png" inputMode="url" /></div>
          <div className="fld"><label htmlFor="sg-col">Culoarea firmei</label><input id="sg-col" type="color" value={f.color} onChange={set("color")} /></div>
        </div>
        <label className="check"><input type="checkbox" checked={f.credit} onChange={set("credit")} /><span>Afișează discret „Semnătură creată cu LUNAR”</span></label>
      </form>

      <div className="sig-out">
        <div className="eyebrow">Previzualizare</div>
        <div className="sig-paper"><div id="sig-preview" dangerouslySetInnerHTML={{ __html: html }} /></div>
        <div className="rv-actions">
          <button type="button" className="btn btn-accent" onClick={copyRich}>Copiază semnătura</button>
          <button type="button" className="btn btn-ghost" onClick={copyHtml}>Copiază codul HTML</button>
        </div>
        {msg && <p className="audit-note" role="status">{msg}</p>}
      </div>
    </div>
  );
}
