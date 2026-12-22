import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import CalButton from "@/components/site/CalButton";
import { Arrow } from "@/components/site/visuals";
import { Icon } from "@/components/site/ga/Icons";
import Reveal from "@/components/site/ga/Reveal";
import { JsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/env";
import { ORG_ID } from "@/lib/seo";
import { CASES, getCase } from "@/lib/case-studies";
import Chart from "@/components/site/ga/Charts";

const BASE = "/promovare-google-ads/studii-de-caz";
const PUBLISHED = "2026-12-22";
const CAL = { calLink: "golunar/romovare-google-ads", ns: "romovare-google-ads", source: "google-ads-case-study" };

export const dynamicParams = false;
export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = getCase((await params).slug);
  if (!c) return {};
  const url = `${BASE}/${c.slug}`;
  return {
    title: { absolute: c.meta.title },
    description: c.meta.description,
    keywords: c.keywords,
    alternates: { canonical: url },
    openGraph: { title: c.meta.title, description: c.meta.description, url, type: "article", locale: "ro_RO", siteName: "LUNAR", publishedTime: PUBLISHED, modifiedTime: PUBLISHED, section: "Studii de caz" },
    twitter: { card: "summary_large_image", title: c.meta.title, description: c.meta.description },
  };
}

const fmt = (n: number) => n.toLocaleString("ro-RO", { maximumFractionDigits: 1 });

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
  const other = CASES.find((x) => x.slug !== c.slug)!;
  const max = Math.max(...c.chart.bars.map((b) => b.v));
  const url = `${SITE_URL}${BASE}/${c.slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      "@id": `${url}#article`,
      headline: c.title,
      alternativeHeadline: `Studiu de caz ${c.channel}: ${c.project}`,
      description: c.meta.description,
      image: `${url}/opengraph-image`,
      datePublished: PUBLISHED,
      dateModified: PUBLISHED,
      inLanguage: "ro-RO",
      articleSection: "Studii de caz",
      keywords: c.keywords.join(", "),
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      mainEntityOfPage: url,
      isPartOf: { "@id": `${SITE_URL}/promovare-google-ads#service` },
      about: c.slug === "congres-longevitate" ? { "@type": "Event", name: c.project, organizer: { "@type": "Organization", name: c.client } } : { "@type": "CreativeWork", name: c.project, publisher: { "@type": "Organization", name: c.client } },
      mentions: { "@type": "Organization", name: c.client },
    },
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: "LUNAR", item: SITE_URL },
      { "@type": "ListItem", position: 2, name: "Google Ads", item: `${SITE_URL}/promovare-google-ads` },
      { "@type": "ListItem", position: 3, name: "Studii de caz", item: `${SITE_URL}/promovare-google-ads#studii-de-caz` },
      { "@type": "ListItem", position: 4, name: c.project, item: url },
    ] },
  ];

  return (
    <div className="ga cs">
      <JsonLd data={ld} />
      <Reveal />
      <SubHeader />
      <main>
        <header className="ga-hero cs-hero">
          <div className="ga-glow" aria-hidden="true" />
          <div className="wrap">
            <nav className="crumbs" aria-label="Breadcrumb"><Link href="/">LUNAR</Link> <span aria-hidden="true">/</span> <Link href="/promovare-google-ads">Google Ads</Link> <span aria-hidden="true">/</span> <Link href="/promovare-google-ads#studii-de-caz">Studii de caz</Link> <span aria-hidden="true">/</span> <span aria-current="page">{c.project}</span></nav>
            <h1><span className="eyebrow">Studiu de caz {c.channel} · {c.type}</span>{c.title} <span className="dim">{c.dim}</span></h1>
            <p className="lede">{c.lede}</p>
            <dl className="cs-meta">
              <div><dt>Client</dt><dd>{c.client}</dd></div>
              <div><dt>Proiect</dt><dd>{c.project}</dd></div>
              <div><dt>Perioadă</dt><dd>{c.period} · {c.days} zile</dd></div>
              <div><dt>Canal</dt><dd>{c.type}</dd></div>
            </dl>
            <div className="cs-hk">{c.hero.map((k) => <div key={k.l} className="rv"><b>{k.v}</b><span>{k.l}</span></div>)}</div>
          </div>
        </header>

        <section className="ga-sec">
          <div className="wrap cs-two">
            <div className="rv"><div className="eyebrow">Context</div><h2>Situația de la care am pornit.</h2><p className="cs-svc">Campania a fost construită și administrată de echipa LUNAR, în cadrul serviciului de <Link href="/promovare-google-ads">promovare și administrare Google Ads</Link>.</p></div>
            <div className="rv cs-prose">
              {c.context.map((p) => <p key={p}>{p}</p>)}
              {c.shots?.map((sh) => (
                <figure key={sh.src} className="cs-shot"><div className="ga-brw"><i /><i /><i /><span>{sh.url}</span></div><img src={sh.src} alt={sh.alt} width={sh.w} height={sh.h} loading="lazy" decoding="async" /><figcaption>{sh.caption}</figcaption></figure>
              ))}
              <div className="cs-goal"><span className="ga-ic"><Icon name="target" /></span><div><b>Obiectivul</b><p>{c.goal}</p></div></div>
            </div>
          </div>
        </section>

        <section className="ga-sec ga-light">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Strategia</div><h2>Strategia {c.channel}: ce am construit. <span className="dim">Și de ce.</span></h2></div>
            <div className="ga-steps">{c.setup.map((s, i) => (
              <article key={s.t} className="rv" style={{ transitionDelay: `${i * 80}ms` }}>
                <div className="ga-st-h"><span className="ga-ic"><Icon name={(["search", "layers", "play", "target"] as const)[i]} /></span><span className="ga-n">0{i + 1}</span></div>
                <h3>{s.t}</h3><p>{s.p}</p>
              </article>
            ))}</div>
          </div>
        </section>

        <section className="ga-sec ga-dots">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Rezultate</div><h2>Rezultatele campaniei, așa cum apar în {c.channel}.</h2></div>
            <div className="cs-kpis">{c.kpis.map((k, i) => <div key={k.l} className="rv" style={{ transitionDelay: `${(i % 4) * 60}ms` }}><b>{k.v}</b><span>{k.l}</span></div>)}</div>
          </div>
        </section>

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Grafice</div><h2>Unde s-a văzut diferența. <span className="dim">Grafic cu grafic.</span></h2></div>
          </div>
          <div className="wrap cs-charts">
            <div className="cs-panel rv wide">
              <h3>{c.chart.title}</h3><p className="cs-sub">{c.chart.sub}</p>
              {c.chart.unit === "x" ? (
                <div className="cs-cols">{c.chart.bars.map((b) => (
                  <div key={b.l}><em>x{fmt(b.v)}</em><i style={{ height: `${(b.v / max) * 100}%` }} /><span>{b.l} dec</span></div>
                ))}</div>
              ) : (
                <div className="cs-hbars">{c.chart.bars.map((b) => (
                  <div key={b.l}><div className="cs-hb-l"><span>{b.l}</span><b>{fmt(b.v)} {c.chart.unit}</b></div><div className="cs-hb-t"><i style={{ width: `${Math.max((b.v / max) * 100, 1)}%` }} /></div>{b.note && <small>{b.note}</small>}</div>
                ))}</div>
              )}
              {c.chart.phases && <div className="cs-phases">{c.chart.phases.map((p) => <div key={p.t}><span>{p.t}</span><b>{p.v} în medie</b><small>{p.p}</small></div>)}</div>}
            </div>
            {c.viz.map((v) => <Chart key={v.title} v={v} />)}
          </div>
        </section>

        {c.table && (
        <section className="ga-sec">
          <div className="wrap">
            {[c.table].filter(Boolean).map((t) => (
              <div key={t!.title} className="cs-tbl rv">
                <div className="cs-tbl-h"><h3>{t!.title}</h3><p className="cs-sub">{t!.sub}</p></div>
                <div className="cs-scroll"><table className={t!.data.cols.length < 3 ? "c2" : undefined}>
                  <thead><tr>{t!.data.cols.map((h) => <th key={h}>{h}</th>)}</tr></thead>
                  <tbody>{t!.data.rows.map((r) => <tr key={r.join()}>{r.map((v, i) => <td key={i}>{v}</td>)}</tr>)}</tbody>
                  {t!.data.foot && <tfoot><tr>{t!.data.foot.map((v, i) => <td key={i} colSpan={i === t!.data.foot!.length - 1 ? t!.data.cols.length - t!.data.foot!.length + 1 : 1}>{v}</td>)}</tr></tfoot>}
                </table></div>
                <p className="cs-note"><Icon name="eye" size={16} />{t!.note}</p>
              </div>
            ))}
          </div>
        </section>
        )}

        <section className="ga-sec ga-band">
          <div className="wrap">
            <div className="ga-h rv"><div className="eyebrow">Ce am învățat</div><h2>Lecțiile pe care le aplicăm și în contul tău.</h2></div>
            <div className="ga-ben ga-ben2">{c.learned.map((l, i) => <article key={l.t} className="rv" style={{ transitionDelay: `${(i % 2) * 80}ms` }}><span className="ga-ic"><Icon name={(["chart", "coin", "layers", "bolt"] as const)[i]} /></span><h3>{l.t}</h3><p>{l.p}</p></article>)}</div>
          </div>
        </section>

        <section className="ga-sec ga-glowsec">
          <div className="wrap cs-end">
            <blockquote className="rv">„{c.quote}”<cite>Concluzia raportului trimis clientului</cite></blockquote>
            <div className="ga-next rv"><p><Icon name="cal" size={18} />Vrei un plan similar pentru afacerea ta? Îți spunem în 20 de minute ce are sens.</p><CalButton {...CAL} className="btn btn-accent"><span className="ic"><Arrow /></span>Programează discuția gratuită</CalButton></div>
            <Link href={`${BASE}/${other.slug}`} className="cs-other rv">
              <span className="eyebrow">Următorul studiu de caz</span>
              <b>{other.title}</b>
              <span className="cs-other-k">{other.card.map((k) => <span key={k.l}><strong>{k.v}</strong> {k.l}</span>)}</span>
              <span className="cs-arrow"><Arrow /></span>
            </Link>
            <p className="cs-disc">Cifrele provin din rapoartele Google Ads trimise clientului pentru perioada indicată. Rezultatele depind de domeniu, buget, ofertă și site, iar alte campanii pot avea rezultate diferite.</p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
