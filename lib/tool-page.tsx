import Link from "next/link";
import { SITE_URL } from "@/lib/env";
import { TOOLS } from "@/lib/tools";

export const toolLd = (name: string, desc: string, path: string, features: string[]) => ({
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name,
  description: desc,
  url: `${SITE_URL}${path}`,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  inLanguage: "ro-RO",
  isAccessibleForFree: true,
  featureList: features,
  offers: { "@type": "Offer", price: "0", priceCurrency: "RON" },
  provider: { "@id": `${SITE_URL}/#org` },
});

export const faqLd = (faq: [string, string][]) => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

/** Întrebări frecvente + celelalte unelte, la finalul fiecărei pagini de unealtă. */
export function ToolFooter({ faq, current }: { faq: [string, string][]; current: string }) {
  return (
    <>
      <h2>Întrebări frecvente</h2>
      {faq.map(([q, a]) => (<div key={q}><h3>{q}</h3><p>{a}</p></div>))}
      <h2>Alte unelte gratuite</h2>
      <ul className="lp-links">{TOOLS.filter((t) => t.href !== current).map((t) => <li key={t.href}><Link href={t.href}>{t.title}</Link></li>)}</ul>
    </>
  );
}
