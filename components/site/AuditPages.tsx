"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PAGES = [1, 2, 3, 4];

/** Paginile raportului-exemplu, cu lightbox (săgeți, swipe, Esc). */
export default function AuditPages() {
  const [open, setOpen] = useState<number | null>(null);
  const touch = useRef<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const last = useRef<HTMLElement | null>(null);

  const go = useCallback((d: number) => setOpen((o) => (o == null ? o : (o + d + PAGES.length) % PAGES.length)), []);
  const close = useCallback(() => { setOpen(null); last.current?.focus(); }, []);

  useEffect(() => {
    if (open == null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtn.current?.focus();
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, go, close]);

  return (
    <>
      <div className="au-pages">
        {PAGES.map((n, i) => (
          <button key={n} type="button" className="au-page" aria-label={`Mărește pagina ${n} din exemplu`}
            onClick={(e) => { last.current = e.currentTarget; setOpen(i); }}>
            <img src={`/audit/exemplu-p${n}.webp`} alt={`Exemplu de raport, pagina ${n}`} width={620} height={876} loading="lazy" />
            <span className="au-zoom" aria-hidden="true">⤢</span>
          </button>
        ))}
      </div>

      {open != null && (
        <div className="lb" role="dialog" aria-modal="true" aria-label={`Exemplu de raport, pagina ${PAGES[open]} din ${PAGES.length}`}
          onClick={(e) => { if (e.target === e.currentTarget) close(); }}
          onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
          onTouchEnd={(e) => {
            if (touch.current == null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}>
          <figure className="lb-fig">
            <img key={open} src={`/audit/exemplu-p${PAGES[open]}-lg.webp`} alt={`Exemplu de raport, pagina ${PAGES[open]}`} width={1400} height={1980} />
            <figcaption>Pagina {PAGES[open]} din {PAGES.length} · <a href="/audit/exemplu-analiza-golunar.pdf" target="_blank" rel="noopener">Deschide PDF-ul ↗</a></figcaption>
          </figure>
          <button type="button" className="lb-btn lb-prev" onClick={() => go(-1)} aria-label="Pagina anterioară">‹</button>
          <button type="button" className="lb-btn lb-next" onClick={() => go(1)} aria-label="Pagina următoare">›</button>
          <button ref={closeBtn} type="button" className="lb-btn lb-x" onClick={close} aria-label="Închide">✕</button>
        </div>
      )}
    </>
  );
}
