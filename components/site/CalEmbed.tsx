"use client";

import { useEffect, useRef, useState } from "react";

type CalFn = ((...a: unknown[]) => void) & { ns: Record<string, (...a: unknown[]) => void>; q?: unknown[]; loaded?: boolean; config?: Record<string, unknown> };
declare global { interface Window { Cal?: CalFn; dataLayer?: object[] } }

/**
 * Calendar Cal.com încorporat, în culorile site-ului. Scriptul se încarcă doar când secțiunea ajunge aproape de ecran.
 * O programare reușită trimite generate_lead în dataLayer (conversia „Lead LUNAR” din GTM).
 */
export default function CalEmbed({ calLink, ns, source }: { calLink: string; ns: string; source: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [go, setGo] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { setGo(true); io.disconnect(); } }, { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!go) return;
    const w = window;
    // Încărcătorul oficial Cal.com, rescris lizibil.
    if (!w.Cal) {
      const cal = function (...ar: unknown[]) {
        const c = w.Cal!;
        if (!c.loaded) {
          c.ns = {}; c.q = c.q || [];
          const s = document.createElement("script"); s.src = "https://app.cal.com/embed/embed.js"; s.async = true; document.head.appendChild(s);
          c.loaded = true;
        }
        if (ar[0] === "init") {
          const api = function (...a: unknown[]) { (api as unknown as { q: unknown[] }).q.push(a); } as unknown as { q: unknown[] } & ((...a: unknown[]) => void);
          api.q = [];
          const name = ar[1];
          if (typeof name === "string") { c.ns[name] = c.ns[name] || api; (c.ns[name] as unknown as { q: unknown[] }).q.push(ar); c.q!.push(["initNamespace", name]); }
          else c.q!.push(ar);
          return;
        }
        c.q!.push(ar);
      } as CalFn;
      w.Cal = cal;
    }
    const Cal = w.Cal!;
    Cal("init", ns, { origin: "https://app.cal.com" });
    Cal.config = { ...(Cal.config || {}), forwardQueryParams: true };
    const api = Cal.ns[ns];
    api("inline", {
      elementOrSelector: `#cal-${ns}`,
      calLink,
      config: { layout: "month_view", useSlotsViewOnSmallScreen: "true", theme: "dark" },
    });
    api("ui", {
      theme: "dark",
      layout: "month_view",
      hideEventTypeDetails: false,
      cssVarsPerTheme: { dark: { "cal-brand": "#FF5B1F", "cal-bg": "#18181B", "cal-bg-muted": "#1F1F23", "cal-bg-emphasis": "#26262B", "cal-border": "rgba(255,255,255,0.10)", "cal-border-subtle": "rgba(255,255,255,0.08)", "cal-text": "#F5F5F6", "cal-text-muted": "#8C8C93" } },
    });
    api("on", { action: "linkReady", callback: () => setReady(true) });
    api("on", {
      action: "bookingSuccessfulV2",
      callback: () => { (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_source: source }); },
    });
    const t = setTimeout(() => setReady(true), 6000);
    return () => clearTimeout(t);
  }, [go, calLink, ns, source]);

  return (
    <div className="cal-box" ref={box} aria-busy={!ready}>
      {!ready && <div className="cal-load" aria-hidden="true"><span /><p>Se încarcă calendarul…</p></div>}
      <div id={`cal-${ns}`} className="cal-inline" />
      <noscript><p>Deschide calendarul: <a href={`https://cal.com/${calLink}`}>cal.com/{calLink}</a></p></noscript>
    </div>
  );
}
