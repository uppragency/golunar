"use client";

import { useEffect, useRef, type ReactNode } from "react";

/** Bara fixă de pe mobil: apare după prima secțiune, dispare la calendar și la footer. */
export default function Sticky({ children }: { children: ReactNode }) {
  const el = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const hide = new Set<Element>();
    const targets = [document.querySelector(".ga-hero"), document.querySelector("#programare"), document.querySelector("footer")].filter(Boolean) as Element[];
    const io = new IntersectionObserver((es) => {
      es.forEach((e) => (e.isIntersecting ? hide.add(e.target) : hide.delete(e.target)));
      el.current?.classList.toggle("on", hide.size === 0);
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);
  return <div ref={el} className="ga-sticky">{children}</div>;
}
