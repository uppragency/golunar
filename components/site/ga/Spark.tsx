import type { CaseStudy } from "@/lib/case-studies";

/** Grafic mic (linie sau bare) pentru cardurile cu studii de caz. */
export default function Spark({ d }: { d: CaseStudy["spark"] }) {
  const max = Math.max(...d.v), min = d.kind === "line" ? Math.min(...d.v) * 0.85 : 0;
  const W = 300, H = 64;
  const pts = d.v.map((v, i) => [(i / (d.v.length - 1)) * W, H - 6 - ((v - min) / (max - min)) * (H - 14)]);
  return (
    <figure className="ga-spk" aria-label={d.label}>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
        {d.kind === "line" ? (
          <>
            <path className="ga-spk-a" d={`M0 ${H} L${pts.map((p) => p.join(" ")).join(" L")} L${W} ${H} Z`} />
            <path className="ga-spk-l" d={`M${pts.map((p) => p.join(" ")).join(" L")}`} />
          </>
        ) : (
          d.v.map((v, i) => { const bw = W / d.v.length; const h = Math.max(3, (v / max) * (H - 8)); return <rect key={i} x={i * bw + bw * 0.18} y={H - h} width={bw * 0.64} height={h} rx="3" className={v === max ? "hi" : ""} />; })
        )}
      </svg>
      <figcaption>{d.label}</figcaption>
    </figure>
  );
}
