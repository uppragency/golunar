"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import BookingWidget from "./BookingWidget";
import type { Service } from "@/lib/booking";

declare global { interface Window { dataLayer?: object[] } }

/** Buton care deschide formularul de programare LUNAR într-un popup. */
export default function BookButton({ className, children, service = "google-ads", source = "google-ads-lp" }: { className?: string; children: ReactNode; service?: Service; source?: string }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <>
      <a
        href="#programare"
        className={className}
        aria-haspopup="dialog"
        onClick={(e) => {
          e.preventDefault();
          setOpen(true);
          try { sessionStorage.setItem("bk_src", source); } catch {}
          (window.dataLayer = window.dataLayer || []).push({ event: "booking_open", lead_source: source });
        }}
      >
        {children}
      </a>
      {open && createPortal(
        <div className="bk-modal" role="dialog" aria-modal="true" aria-label="Programează o discuție" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
          <div className="bk-modal-in">
            <button type="button" className="bk-x" aria-label="Închide" onClick={() => setOpen(false)}><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M18 6L6 18M6 6l12 12" /></svg></button>
            <BookingWidget service={service} compact />
          </div>
        </div>,
        document.body,
      )}
    </>
  );
}
