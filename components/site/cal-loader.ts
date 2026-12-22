"use client";

type Api = ((...a: unknown[]) => void) & { q?: unknown[] };
type CalFn = ((...a: unknown[]) => void) & { ns: Record<string, Api>; q?: unknown[]; loaded?: boolean; config?: Record<string, unknown> };
declare global { interface Window { Cal?: CalFn; dataLayer?: object[] } }

export const CAL_UI = {
  theme: "dark",
  layout: "month_view",
  hideEventTypeDetails: false,
  cssVarsPerTheme: { dark: { "cal-brand": "#FF5B1F", "cal-bg": "#18181B", "cal-bg-muted": "#1F1F23", "cal-bg-emphasis": "#26262B", "cal-border": "rgba(255,255,255,0.10)", "cal-border-subtle": "rgba(255,255,255,0.08)", "cal-text": "#F5F5F6", "cal-text-muted": "#8C8C93" } },
};

const ready = new Set<string>();

/** Încarcă embed.js o singură dată și inițializează namespace-ul (UI în culorile site-ului + conversia generate_lead). */
export function getCal(ns: string, source: string): Api {
  const w = window;
  if (!w.Cal) {
    const cal = function (...ar: unknown[]) {
      const c = w.Cal!;
      if (!c.loaded) {
        c.ns = {}; c.q = c.q || [];
        const s = document.createElement("script"); s.src = "https://app.cal.com/embed/embed.js"; s.async = true; document.head.appendChild(s);
        c.loaded = true;
      }
      if (ar[0] === "init") {
        const api = function (...a: unknown[]) { api.q!.push(a); } as Api;
        api.q = [];
        const name = ar[1];
        if (typeof name === "string") { c.ns[name] = c.ns[name] || api; c.ns[name].q!.push(ar); c.q!.push(["initNamespace", name]); }
        else c.q!.push(ar);
        return;
      }
      c.q!.push(ar);
    } as CalFn;
    w.Cal = cal;
  }
  const Cal = w.Cal!;
  if (!ready.has(ns)) {
    ready.add(ns);
    Cal("init", ns, { origin: "https://app.cal.com" });
    Cal.config = { ...(Cal.config || {}), forwardQueryParams: true };
    const api = Cal.ns[ns];
    api("ui", CAL_UI);
    api("on", { action: "bookingSuccessfulV2", callback: () => { (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_source: source }); } });
  }
  return Cal.ns[ns];
}
