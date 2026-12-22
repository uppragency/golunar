import { notFound } from "next/navigation";
import CaseModal from "@/components/site/ga/CaseModal";
import CaseBody from "@/components/site/ga/CaseBody";
import { CASES, getCase } from "@/lib/case-studies";

export function generateStaticParams() {
  return CASES.map((c) => ({ slug: c.slug }));
}

export default async function CaseIntercept({ params }: { params: Promise<{ slug: string }> }) {
  const c = getCase((await params).slug);
  if (!c) notFound();
  return <CaseModal title={c.title}><CaseBody c={c} /></CaseModal>;
}
