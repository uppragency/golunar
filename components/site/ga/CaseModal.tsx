"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";

/** Panou mare peste pagina Google Ads pentru un studiu de caz. Închiderea revine la pagină (router.back). */
export default function CaseModal({ children, title }: { children: ReactNode; title: string }) {
  const router = useRouter();
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = box.current;
    el?.querySelectorAll(".rv, .ga-u").forEach((n) => n.classList.add("in"));
    el?.scrollTo(0, 0);
    el?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && !document.querySelector(".bk-modal") && router.back();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [router, title]);
  return (
    <div className="csm" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.target === e.currentTarget && router.back()}>
      <div className="csm-in ga cs" ref={box} tabIndex={-1}>
        <button type="button" className="csm-x" aria-label="Închide studiul de caz" onClick={() => router.back()}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg>
        </button>
        {children}
      </div>
    </div>
  );
}
