"use client";

import { useEffect, useRef, useState } from "react";
import { Icon, type IconName } from "./Icons";

type Step = { t: string; s: string; items: React.ReactNode[]; icon: IconName };

/** Metoda în 4 pași: pe desktop, partea stângă rămâne fixă și se schimbă pe măsură ce derulezi pașii. */
export default function StickySteps({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);
  useEffect(() => {
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)); });
    }, { rootMargin: "-45% 0px -45% 0px" });
    refs.current.forEach((el) => el && io.observe(el));
    return () => io.disconnect();
  }, []);
  const cur = steps[active];
  return (
    <div className="ss">
      <div className="ss-pin" aria-hidden="true">
        <div className="ss-num"><span key={active}>0{active + 1}</span><small>/ 0{steps.length}</small></div>
        <div className="ss-cur"><span className="ga-ic"><Icon name={cur.icon} /></span><b key={cur.t}>{cur.t}</b><em>{cur.s}</em></div>
        <div className="ss-bar"><i style={{ height: `${((active + 1) / steps.length) * 100}%` }} /></div>
      </div>
      <ol className="ss-list">
        {steps.map((s, i) => (
          <li key={s.t} ref={(el) => { refs.current[i] = el; }} data-i={i} className={i === active ? "on" : ""}>
            <div className="ss-h"><span className="ga-ic"><Icon name={s.icon} /></span><span className="ss-n">0{i + 1}</span></div>
            <h3>{s.t}</h3>
            <p className="ga-sub">{s.s}</p>
            <ul>{s.items.map((x, j) => <li key={j}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
    </div>
  );
}
