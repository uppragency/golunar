"use client";

import { useId, useState, type ReactNode } from "react";

/** Întrebări frecvente: plusul devine minus, iar răspunsul se deschide lin. Textul rămâne în pagină pentru SEO. */
export default function Faq({ items }: { items: [string, ReactNode][] }) {
  const [open, setOpen] = useState<number | null>(null);
  const id = useId();
  return (
    <div className="ga-fq">
      {items.map(([q, a], i) => {
        const on = open === i;
        return (
          <div key={q} className={`ga-fq-i${on ? " on" : ""}`}>
            <h3>
              <button type="button" aria-expanded={on} aria-controls={`${id}-${i}`} onClick={() => setOpen(on ? null : i)}>
                <span>{q}</span><i aria-hidden="true" />
              </button>
            </h3>
            <div id={`${id}-${i}`} className="ga-fq-a" role="region" aria-hidden={!on}>
              <div><p>{a}</p></div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
