"use client";

import type { ReactNode } from "react";
import { getCal } from "./cal-loader";

/**
 * Buton care deschide calendarul Cal.com în popup. Scriptul se încarcă abia la hover/focus/atingere,
 * deci pagina rămâne rapidă. Fără JavaScript, linkul duce la calendarul de pe pagină.
 */
export default function CalButton({ calLink, ns, source, className, children, label }: { calLink: string; ns: string; source: string; className?: string; children: ReactNode; label?: string }) {
  const warm = () => getCal(ns, source)("preload", { calLink });
  return (
    <a
      href="#programare"
      className={className}
      aria-label={label}
      aria-haspopup="dialog"
      onPointerEnter={warm}
      onFocus={warm}
      onTouchStart={warm}
      onClick={(e) => {
        e.preventDefault();
        getCal(ns, source)("modal", { calLink, config: { layout: "month_view", theme: "dark", useSlotsViewOnSmallScreen: "true" } });
        (window.dataLayer = window.dataLayer || []).push({ event: "cal_popup_open", lead_source: source });
      }}
    >
      {children}
    </a>
  );
}
