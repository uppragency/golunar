import { ogImage, OG_SIZE, OG_TYPE } from "@/lib/og";
import { CASES, getCase } from "@/lib/case-studies";

export const alt = "Studiu de caz Google Ads · LUNAR";
export const size = OG_SIZE;
export const contentType = OG_TYPE;
export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug)!;
  return ogImage({ kicker: `Studiu de caz · ${c.type}`, title: c.title, dim: c.project, foot: "golunar.ro" });
}
