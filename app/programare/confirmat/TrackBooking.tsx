"use client";

import { useEffect } from "react";

/** Conversia „Lead LUNAR” (generate_lead în dataLayer), o singură dată pe programare. */
export default function TrackBooking({ id, service }: { id: string; service: string }) {
  useEffect(() => {
    try {
      const k = `bk_done_${id}`;
      if (sessionStorage.getItem(k)) return;
      sessionStorage.setItem(k, "1");
      const src = sessionStorage.getItem("bk_src") || `${service}-programare`;
      const w = window as unknown as { dataLayer?: object[] };
      (w.dataLayer = w.dataLayer || []).push({ event: "generate_lead", lead_source: src, lead_type: "programare", service });
    } catch {}
  }, [id, service]);
  return null;
}
