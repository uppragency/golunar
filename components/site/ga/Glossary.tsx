"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

/** Un singur tooltip pentru toți termenii `.gl[data-gl]`: hover pe desktop, tap pe telefon, focus de la tastatură. */
export default function Glossary() {
  const [tip, setTip] = useState<{ text: string; x: number; y: number; below: boolean } | null>(null);
  const cur = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const show = (el: HTMLElement) => {
      const r = el.getBoundingClientRect();
      const below = r.top < 140;
      cur.current = el;
      setTip({ text: el.dataset.gl ?? "", x: Math.min(Math.max(r.left + r.width / 2, 150), innerWidth - 150), y: below ? r.bottom + 10 : r.top - 10, below });
    };
    const hide = () => { cur.current = null; setTip(null); };
    const find = (t: EventTarget | null) => (t instanceof Element ? (t.closest(".gl[data-gl]") as HTMLElement | null) : null);
    const over = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const el = find(e.target); if (el) show(el); };
    const out = (e: PointerEvent) => { if (e.pointerType === "mouse" && find(e.target) && !find(e.relatedTarget)) hide(); };
    const click = (e: MouseEvent) => { const el = find(e.target); if (el) { e.preventDefault(); e.stopPropagation(); if (cur.current === el) hide(); else show(el); } else if (cur.current) hide(); };
    const focus = (e: FocusEvent) => { const el = find(e.target); if (el) show(el); };
    const blur = (e: FocusEvent) => { if (find(e.target)) hide(); };
    const key = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("pointerover", over);
    document.addEventListener("pointerout", out);
    document.addEventListener("click", click, true);
    document.addEventListener("focusin", focus);
    document.addEventListener("focusout", blur);
    document.addEventListener("keydown", key);
    addEventListener("scroll", hide, { passive: true, capture: true });
    return () => {
      document.removeEventListener("pointerover", over); document.removeEventListener("pointerout", out);
      document.removeEventListener("click", click, true); document.removeEventListener("focusin", focus);
      document.removeEventListener("focusout", blur); document.removeEventListener("keydown", key);
      removeEventListener("scroll", hide, { capture: true });
    };
  }, []);

  if (!tip) return null;
  return createPortal(
    <div role="tooltip" className={`gl-tip${tip.below ? " below" : ""}`} style={{ left: tip.x, top: tip.y }}>{tip.text}</div>,
    document.body,
  );
}
