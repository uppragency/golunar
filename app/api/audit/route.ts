import { NextResponse, after } from "next/server";
import { syncContact } from "@/lib/contacts";
import { headers } from "next/headers";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { normalizeUrl, runAudit, topIssues } from "@/lib/audit";
import { auditReport, sendEmail, templates } from "@/lib/email";
import { getRef, getSource } from "@/lib/ref";
import { reportError } from "@/lib/report";

export const maxDuration = 60;

const Body = z.object({
  url: z.string().trim().min(4).max(300),
  email: z.email().max(200),
  name: z.string().trim().min(2).max(120),
  website: z.string().optional(), // honeypot
  marketing: z.union([z.literal("1"), z.boolean()]).optional(),
  // Sursa vizitei din tab (fără cookie), folosită când vizitatorul n-a acceptat cookie-urile.
  src: z.object({ s: z.string().max(60), m: z.string().max(40), c: z.string().max(80), l: z.string().max(80) }).partial().optional(),
});

// Limită simplă per instanță: 5 audituri / oră / IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (list.length >= 5) return true;
  hits.set(ip, [...list, now]);
  return false;
}

const cleanSrc = (v?: { s?: string; m?: string; c?: string; l?: string }) => {
  if (!v?.s) return null;
  const t = (x: unknown, n: number) => String(x ?? "").replace(/[^\p{L}\p{N} ._/:-]/gu, "").slice(0, n);
  return { s: t(v.s, 60), m: t(v.m, 40), c: t(v.c, 80), l: t(v.l, 80) };
};

export async function POST(req: Request) {
  const parsed = Body.safeParse(await req.json().catch(() => ({})));
  if (!parsed.success) return NextResponse.json({ error: "Completează adresa site-ului, numele și emailul." }, { status: 400 });
  const d = parsed.data;
  if (d.website) return NextResponse.json({ error: "Cerere invalidă." }, { status: 400 });
  const url = normalizeUrl(d.url);
  if (!url) return NextResponse.json({ error: "Adresa nu pare validă. Exemplu: firmata.ro" }, { status: 400 });
  const ip = ((await headers()).get("x-forwarded-for") || "").split(",")[0].trim() || "anon";
  if (limited(ip)) return NextResponse.json({ error: "Ai atins limita de 5 audituri pe oră. Încearcă mai târziu." }, { status: 429 });

  let result;
  try {
    result = await runAudit(url);
  } catch {
    return NextResponse.json({ error: "Nu am putut deschide site-ul. Verifică adresa sau încearcă din nou în câteva minute." }, { status: 422 });
  }
  const issues = topIssues(result);
  const s = result.scores;

  const supabase = await createClient();
  const ref = await getRef();
  const { error } = await supabase.rpc("submit_lead", {
    p_name: d.name, p_email: d.email, p_phone: "", p_company: "", p_message: `Audit: ${result.finalUrl}`,
    p_plan: "", p_source: "audit", p_ref: ref ?? "",
    p_meta: { full: "pending", src: (await getSource()) ?? cleanSrc(d.src), marketing: d.marketing === true || d.marketing === "1", url: result.finalUrl, psi: result.psi, scores: s, failed: result.checks.filter((c) => !c.ok).map((c) => c.id) },
  });
  if (error) reportError("audit-lead", error);
  after(() => syncContact({ email: d.email, name: d.name, kind: "lead", marketing: d.marketing === true || d.marketing === "1", tags: ["lead-audit"] }));

  await sendEmail({
    template: "audit_report", to: d.email, subject: `Prima analiză pentru ${new URL(result.finalUrl).hostname}: ce am găsit și cum se repară`,
    html: auditReport({
      url: result.finalUrl,
      scores: [
        { label: "Viteză", value: s.performance }, { label: "SEO", value: s.seo },
        { label: "Accesibilitate", value: s.accessibility }, { label: "Practici", value: s.bestPractices },
      ].filter((x) => result.psi || x.label === "SEO"),
      issues, lcp: result.metrics.lcp, cls: result.metrics.cls, tbt: result.metrics.tbt,
      name: d.name, checks: result.checks, opportunities: result.opportunities, seo: s.seo, perf: s.performance,
    }),
  });
  await sendEmail({
    template: "admin_lead", to: process.env.ADMIN_NOTIFY_EMAIL || "hello@golunar.ro", replyTo: d.email,
    subject: `Audit nou: ${new URL(result.finalUrl).hostname}`,
    html: templates.adminNotice("Lead nou din auditul gratuit", {
      Nume: d.name, Email: d.email, Site: result.finalUrl, Viteză: s.performance?.toString(), SEO: s.seo?.toString(),
      Accesibilitate: s.accessibility?.toString(), Probleme: issues.slice(0, 4).join(" · "), Recomandare: ref ?? "",
    }),
  });

  return NextResponse.json({ ok: true, result, issues });
}
