"use client";

import { useEffect, useRef, useState } from "react";
import { getCal } from "./cal-loader";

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
    const api = getCal(ns, source);
    api("inline", {
      elementOrSelector: `#cal-${ns}`,
      calLink,
      config: { layout: "month_view", theme: "dark", useSlotsViewOnSmallScreen: "true" },
    });
    api("on", { action: "linkReady", callback: () => setReady(true) });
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
