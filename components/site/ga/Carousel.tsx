"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Carusel cu scroll-snap: swipe pe mobil, săgeți și drag pe desktop, fără bibliotecă. */
export default function Carousel({ children, label }: { children: ReactNode; label: string }) {
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false, p: 0 });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const upd = () => {
      const max = el.scrollWidth - el.clientWidth;
      setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft > max - 8, p: max > 0 ? el.scrollLeft / max : 0 });
    };
    upd();
    el.addEventListener("scroll", upd, { passive: true });
    window.addEventListener("resize", upd);
    // drag cu mouse-ul pe desktop
    let down = false, x0 = 0, s0 = 0, moved = false;
    const md = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; down = true; moved = false; x0 = e.clientX; s0 = el.scrollLeft; el.classList.add("drag"); };
    const mm = (e: PointerEvent) => { if (!down) return; const dx = e.clientX - x0; if (Math.abs(dx) > 4) moved = true; el.scrollLeft = s0 - dx; };
    const mu = () => { if (!down) return; down = false; el.classList.remove("drag"); };
    const clk = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } };
    el.addEventListener("pointerdown", md); window.addEventListener("pointermove", mm); window.addEventListener("pointerup", mu); el.addEventListener("click", clk, true);
    return () => { el.removeEventListener("scroll", upd); window.removeEventListener("resize", upd); el.removeEventListener("pointerdown", md); window.removeEventListener("pointermove", mm); window.removeEventListener("pointerup", mu); el.removeEventListener("click", clk, true); };
  }, []);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + parseFloat(getComputedStyle(el).columnGap || "16") : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <div className="ga-car" role="region" aria-roledescription="carusel" aria-label={label}>
      <div className="ga-car-t" ref={track} tabIndex={0}>{children}</div>
      <div className="ga-car-nav">
        <div className="ga-car-bar" aria-hidden="true"><i style={{ width: `${18 + edge.p * 82}%` }} /></div>
        <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Înapoi"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6" /></svg></button>
        <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Înainte"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg></button>
      </div>
    </div>
  );
}
