import type { ReactNode } from "react";

/** Slotul `modal` afișează studiile de caz peste pagina Google Ads când sunt deschise din carduri. */
export default function GoogleAdsLayout({ children, modal }: { children: ReactNode; modal: ReactNode }) {
  return <>{children}{modal}</>;
}
