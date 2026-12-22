import type { Viz } from "@/lib/case-studies";

const nf = (n: number) => n.toLocaleString("ro-RO", { maximumFractionDigits: 2 });
const COLORS = ["#FF5B1F", "#FF9A6B", "#8C8C93", "#3F3F46"];

function Funnel({ v }: { v: Viz }) {
  const W = [100, 74, 50];
  return (
    <div className="ch-fun">
      {v.items.map((it, i) => (
        <div key={it.l} className="ch-fun-r" style={{ width: `${W[i] ?? 40}%`, ["--d" as string]: `${i * 140}ms` }}>
          <b>{nf(it.v)}</b><span>{it.l}</span>{it.d && <em>{it.d}</em>}
        </div>
      ))}
    </div>
  );
}

function Donut({ v }: { v: Viz }) {
  const total = v.items.reduce((a, b) => a + b.v, 0);
  const R = 70, C = 2 * Math.PI * R;
  let off = 0;
  return (
    <div className="ch-donut">
      <svg viewBox="0 0 180 180" role="img" aria-label={v.items.map((i) => `${i.l} ${nf(i.v)}%`).join(", ")}>
        <circle cx="90" cy="90" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="22" />
        {v.items.map((it, i) => {
          const len = (it.v / total) * C;
          const el = <circle key={it.l} className="ch-seg" cx="90" cy="90" r={R} fill="none" stroke={COLORS[i % 4]} strokeWidth="22" strokeDasharray={`${Math.max(len - 2, 0.5)} ${C}`} strokeDashoffset={-off} transform="rotate(-90 90 90)" style={{ ["--d" as string]: `${i * 160}ms` }} />;
          off += len;
          return el;
        })}
        {v.center && <><text x="90" y="88" textAnchor="middle" className="ch-c-v">{v.center.v}</text><text x="90" y="108" textAnchor="middle" className="ch-c-l">{v.center.l}</text></>}
      </svg>
      <ul className="cs-legend">{v.items.map((it, i) => <li key={it.l}><i style={{ background: COLORS[i % 4] }} /><div><b>{nf(it.v)}%</b> {it.l}{it.d && <small>{it.d}</small>}</div></li>)}</ul>
    </div>
  );
}

function Cols({ v }: { v: Viz }) {
  const max = Math.max(...v.items.map((i) => i.v));
  return (
    <div className="ch-cols" style={{ gridTemplateColumns: `repeat(${v.items.length},minmax(0,1fr))` }}>
      {v.items.map((it, i) => (
        <div key={it.l} className={it.v === max ? "top" : undefined}>
          <em>{nf(it.v)}{v.unit === "%" ? "%" : ""}</em>
          <i style={{ height: `${(it.v / max) * 100}%`, ["--d" as string]: `${i * 60}ms` }} />
          <span>{it.l}</span>{it.d && <small>{it.d}</small>}
        </div>
      ))}
    </div>
  );
}

function HBars({ v }: { v: Viz }) {
  const max = Math.max(...v.items.map((i) => i.v));
  return (
    <div className="cs-hbars">
      {v.items.map((it, i) => (
        <div key={it.l}>
          <div className="cs-hb-l"><span>{it.l}</span><b>{nf(it.v)}{v.unit === "%" ? "%" : ` ${v.unit ?? ""}`}</b></div>
          <div className="cs-hb-t"><i style={{ width: `${Math.max((it.v / max) * 100, 0.8)}%`, ["--d" as string]: `${i * 50}ms` }} /></div>
          {it.d && <small>{it.d}</small>}
        </div>
      ))}
    </div>
  );
}

export default function Chart({ v }: { v: Viz }) {
  return (
    <div className={`cs-panel rv${v.wide ? " wide" : ""}`}>
      <h3>{v.title}</h3><p className="cs-sub">{v.sub}</p>
      {v.kind === "funnel" && <Funnel v={v} />}
      {v.kind === "donut" && <Donut v={v} />}
      {v.kind === "cols" && <Cols v={v} />}
      {v.kind === "hbars" && <HBars v={v} />}
      {v.note && <p className="cs-note">{v.note}</p>}
    </div>
  );
}
