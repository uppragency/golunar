"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ping, visitSrc } from "@/lib/visit";

const SKIP = /^\/(admin|cont|portal|api)(\/|$)/;

/** Trimite o vizualizare de pagină fără cookie-uri (vezi lib/visit.ts). */
export default function VisitPing() {
  const path = usePathname();
  useEffect(() => {
    if (!path || SKIP.test(path)) return;
    visitSrc();
    ping("page_view", path);
  }, [path]);
  return null;
}
