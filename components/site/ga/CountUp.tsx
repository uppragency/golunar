"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Cifră care crește de la 0 când apare pe ecran. Textul final e randat pe server (SEO, fără JS),
 * animația pornește doar în browser și doar dacă utilizatorul nu a cerut mișcare redusă.
 */
export default function CountUp({ value, ms = 1400 }: { value: string; ms?: number }) {
  const m = value.match(/^([\d.]+(?:,\d+)?)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);
  useEffect(() => {
    if (!m || !ref.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const raw = m[1];
    const dec = raw.includes(",") ? raw.split(",")[1].length : 0;
    const target = parseFloat(raw.replace(/\./g, "").replace(",", "."));
    const fmt = (n: number) => n.toLocaleString("ro-RO", { minimumFractionDigits: dec, maximumFractionDigits: dec, useGrouping: raw.includes(".") || target >= 10000 }) + m[2];
    const el = ref.current;
    let raf = 0, started = false;
    setText(fmt(0));
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || started) return;
      started = true; io.disconnect();
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / ms);
        const eased = 1 - Math.pow(1 - p, 3);
        setText(fmt(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref} className="cu">{text}</span>;
}
