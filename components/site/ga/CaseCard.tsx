import Link from "next/link";
import type { CSSProperties } from "react";
import { Arrow } from "@/components/site/visuals";
import CountUp from "./CountUp";
import Spark from "./Spark";
import type { CaseStudy } from "@/lib/case-studies";

/** Cardul unui studiu de caz. Pe pagina Google Ads se deschide peste pagină (rută interceptată). */
export default function CaseCard({ c, className = "", style, cta = "Citește studiul de caz" }: { c: CaseStudy; className?: string; style?: CSSProperties; cta?: string }) {
  return (
    <Link href={`/promovare-google-ads/studii-de-caz/${c.slug}`} scroll={false} className={`ga-csc ${className}`} style={style}>
      <div className="ga-csc-top"><span className="pill">{c.type}</span><span className="ga-csc-p">{c.period}</span></div>
      <span className="ga-csc-c">{c.project}</span>
      <h3>{c.title}</h3>
      <Spark d={c.spark} />
      <div className="ga-csc-k">{c.card.map((k) => <div key={k.l}><b><CountUp value={k.v} /></b><span>{k.l}</span></div>)}</div>
      <span className="ga-csc-cta">{cta} <span className="ic"><Arrow /></span></span>
    </Link>
  );
}
