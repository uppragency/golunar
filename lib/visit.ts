"use client";

/**
 * Măsurare fără cookie-uri: sursa vizitei (UTM sau site de proveniență) și un id aleator
 * țin doar cât e deschis tabul (sessionStorage), fără identificator persistent.
 */
export type VisitSrc = { s: string; m: string; c: string; l: string };

const KEY = "lunar_vsrc";
const SID = "lunar_vsid";

function store(): Storage | null {
  try { return window.sessionStorage; } catch { return null; }
}

export function visitSrc(): VisitSrc {
  const st = store();
  const saved = st?.getItem(KEY);
  if (saved) {
    try { return JSON.parse(saved) as VisitSrc; } catch {}
  }
  const q = new URLSearchParams(location.search);
  let host = "";
  try { host = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch {}
  if (host === location.hostname.replace(/^www\./, "")) host = "";
  const gclid = q.get("gclid") ? "google" : "";
  const fb = q.get("fbclid") ? "facebook" : "";
  const src: VisitSrc = {
    s: (q.get("utm_source") || gclid || fb || host || "direct").slice(0, 60),
    m: (q.get("utm_medium") || (gclid ? "cpc" : host ? "referral" : "")).slice(0, 40),
    c: (q.get("utm_campaign") || "").slice(0, 80),
    l: location.pathname.slice(0, 80),
  };
  st?.setItem(KEY, JSON.stringify(src));
  return src;
}

function sid(): string {
  const st = store();
  let v = st?.getItem(SID) ?? "";
  if (!v) {
    v = Math.random().toString(36).slice(2, 12);
    st?.setItem(SID, v);
  }
  return v;
}

export type VisitEvent = "page_view" | "audit_start" | "audit_submit";

export function ping(name: VisitEvent, path = location.pathname) {
  try {
    const body = JSON.stringify({ n: name, p: path.slice(0, 120), sid: sid(), src: visitSrc(), mob: matchMedia("(max-width: 760px)").matches });
    if (!navigator.sendBeacon?.("/api/t", new Blob([body], { type: "application/json" }))) {
      fetch("/api/t", { method: "POST", headers: { "content-type": "application/json" }, body, keepalive: true }).catch(() => {});
    }
  } catch {}
}
