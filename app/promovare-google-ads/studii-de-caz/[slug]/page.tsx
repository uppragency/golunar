import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SubHeader from "@/components/site/SubHeader";
import SiteFooter from "@/components/site/SiteFooter";
import Reveal from "@/components/site/ga/Reveal";
import { JsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/env";
import { ORG_ID } from "@/lib/seo";
import { CASES, getCase } from "@/lib/case-studies";
import CaseBody from "@/components/site/ga/CaseBody";

const BASE = "/promovare-google-ads/studii-de-caz";
const PUBLISHED = "2026-12-22";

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

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCase(slug);
  if (!c) notFound();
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
      about: [{ "@type": "Thing", name: c.channel }, { "@type": "Thing", name: c.project }],
      mentions: { "@type": "Organization", name: c.client, url: c.clientUrl },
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
        <CaseBody c={c} />
      </main>
      <SiteFooter />
    </div>
  );
}
