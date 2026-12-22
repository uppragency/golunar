"use client";

import { useEffect } from "react";

/** Butoanele principale se apropie ușor de cursor (doar pe desktop, cu mouse, fără mișcare redusă). */
export default function Magnetic({ selector = ".ga .btn" }: { selector?: string }) {
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const els = [...document.querySelectorAll<HTMLElement>(selector)];
    const off: (() => void)[] = [];
    for (const el of els) {
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
        const y = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
        el.style.transform = `translate(${x * 6}px, ${y * 4}px)`;
      };
      const leave = () => { el.style.transform = ""; };
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      off.push(() => { el.removeEventListener("mousemove", move); el.removeEventListener("mouseleave", leave); });
    }
    return () => off.forEach((f) => f());
  }, [selector]);
  return null;
}
