import "server-only";
import { createClient as createAnon } from "@supabase/supabase-js";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/env";
import { lookupCui } from "@/lib/anaf";
import { PAYEE } from "@/lib/bank";
import { PLANS, type Currency, type PlanCode } from "@/lib/plans";
import { money } from "@/lib/format";
import { sendEmail, templates } from "@/lib/email";
import { reportError } from "@/lib/report";
import {
  OblioError, cancelProforma, createInvoice, createProforma, invoiceFromProforma, oblioConfigured, sendEinvoice, seriesInvoice, seriesProforma,
  type OblioClient, type OblioDoc,
} from "@/lib/oblio";

/**
 * Facturare automată prin Oblio.
 * Proformă: la comandă și cu 5 zile înainte de fiecare scadență (doar plata prin transfer).
 * Factură fiscală: la încasare (din proformă, dacă există), marcată încasată și trimisă în e-Factura.
 * Toate scrierile trec prin funcțiile billing_* (CRON_SECRET), care garantează un singur document per rată.
 */

type Row = Record<string, unknown>;
type Ctx = {
  installment: { id: string; number: number; due_date: string; amount_net: number; vat_rate: number; currency: Currency; status: string; paid_at: string | null; method: string | null };
  company: { id: string; cui: string; name: string; reg_com: string | null; address: string | null; billing_email: string | null; phone: string | null; legal_rep: string | null; vat_payer: boolean; bank_reference: string | null; is_demo: boolean };
  subscription: { plan: PlanCode; billing_cycle: string | null; status: string; payment_mode: string };
  proforma: Row | null;
  invoice: Row | null;
};

const secret = () => process.env.CRON_SECRET || "";
const db = () => createAnon(SUPABASE_URL, SUPABASE_KEY, { auth: { persistSession: false } });
export const billingReady = () => oblioConfigured() && Boolean(seriesInvoice()) && Boolean(secret());

const today = () => new Date().toLocaleDateString("sv-SE", { timeZone: "Europe/Bucharest" });
const gross = (i: Ctx["installment"]) => Math.round(Number(i.amount_net) * (1 + Number(i.vat_rate || 0) / 100) * 100) / 100;
const period = (d: string) => new Date(d).toLocaleDateString("ro-RO", { month: "long", year: "numeric" });
const errText = (e: unknown) => (e instanceof Error ? e.message : String(e)).slice(0, 480);

async function rpc<T = unknown>(fn: string, args: Row): Promise<T> {
  const { data, error } = await db().rpc(fn, { p_secret: secret(), ...args });
  if (error) throw new Error(`${fn}: ${error.message}`);
  return data as T;
}

const anafCache = new Map<string, { state: string; city: string } | null>();
async function client(c: Ctx["company"]): Promise<OblioClient> {
  if (!anafCache.has(c.cui)) {
    const a = await lookupCui(c.cui).catch(() => null);
    anafCache.set(c.cui, a ? { state: a.state, city: a.city } : null);
  }
  const loc = anafCache.get(c.cui);
  return {
    cif: c.cui, name: c.name, rc: c.reg_com ?? undefined, address: c.address ?? undefined,
    state: loc?.state || undefined, city: loc?.city || undefined, country: "Romania",
    email: c.billing_email ?? undefined, phone: c.phone ?? undefined, contact: c.legal_rep ?? undefined,
    vatPayer: c.vat_payer ? 1 : 0,
  };
}

function line(ctx: Ctx) {
  const plan = PLANS[ctx.subscription.plan]?.name ?? "LUNAR";
  const annual = ctx.subscription.billing_cycle === "annual";
  return {
    name: annual ? `Abonament website LUNAR, plan ${plan}, plată anuală (12 luni)` : `Abonament website LUNAR, plan ${plan}, rata ${ctx.installment.number} din 12`,
    description: annual ? "Website, găzduire, mentenanță și îmbunătățiri, 12 luni" : `Perioada: ${period(ctx.installment.due_date)}`,
    price: gross(ctx.installment),
  };
}

/** Aceleași detalii de plată ca în portal și în emailul de comandă. */
export const payRef = (ref: string | null, n: number) => (!ref ? "" : n === 1 ? `Comanda ${ref}` : `${ref} rata ${n}`);

const COLLECT: Record<string, "Ordin de plata" | "Card"> = { Card: "Card" };
const collectType = (method: string | null) => (method && /card|visa|mastercard|\*\*\*\*/i.test(method) ? "Card" : COLLECT[method ?? ""] ?? "Ordin de plata");

/* ---------------- Proformă ---------------- */
export async function issueProforma(installmentId: string): Promise<{ ok: boolean; doc?: OblioDoc; error?: string; skipped?: string }> {
  if (!billingReady() || !seriesProforma()) return { ok: false, skipped: "neconfigurat" };
  const claim = await rpc<{ claimed: boolean }>("billing_claim", { p_kind: "proforma", p_installment: installmentId });
  if (!claim.claimed) return { ok: false, skipped: "deja emisă sau în lucru" };
  const ctx = await rpc<Ctx>("billing_context", { p_installment: installmentId });
  try {
    const due = ctx.installment.due_date > today() ? ctx.installment.due_date : today();
    const ref = payRef(ctx.company.bank_reference, ctx.installment.number);
    const doc = await createProforma(await client(ctx.company), [line(ctx)], {
      issueDate: today(), dueDate: due, currency: ctx.installment.currency,
      mentions: `Plata prin transfer bancar în contul ${PAYEE.iban} (${PAYEE.bank}), beneficiar ${PAYEE.name}${ref ? `, cu detaliile: ${ref}` : ""}. Factura fiscală se emite după încasare.`,
      internalNote: `installment:${installmentId}`, idempotencyKey: `pf-${installmentId}`,
    });
    await rpc("billing_finish", { p_kind: "proforma", p_installment: installmentId, p_ok: true, p_series: doc.seriesName, p_number: String(doc.number), p_link: doc.link });
    return { ok: true, doc };
  } catch (e) {
    await rpc("billing_finish", { p_kind: "proforma", p_installment: installmentId, p_ok: false, p_error: errText(e) }).catch(() => undefined);
    reportError("billing-proforma", e);
    return { ok: false, error: errText(e) };
  }
}

/* ---------------- Factură fiscală ---------------- */
export async function issueInvoice(installmentId: string): Promise<{ ok: boolean; doc?: OblioDoc; error?: string; skipped?: string }> {
  if (!billingReady()) return { ok: false, skipped: "neconfigurat" };
  const claim = await rpc<{ claimed: boolean; reason?: string }>("billing_claim", { p_kind: "invoice", p_installment: installmentId });
  if (!claim.claimed) return { ok: false, skipped: claim.reason ?? "deja emisă sau în lucru" };
  const ctx = await rpc<Ctx>("billing_context", { p_installment: installmentId });
  const amount = gross(ctx.installment);
  const paidOn = ctx.installment.paid_at ? new Date(ctx.installment.paid_at).toLocaleDateString("sv-SE", { timeZone: "Europe/Bucharest" }) : today();
  const collect = { type: collectType(ctx.installment.method), documentNumber: ctx.company.bank_reference || `R${ctx.installment.number}`, value: amount, issueDate: paidOn };
  const pf = ctx.proforma as { status?: string; series?: string; number?: string } | null;
  try {
    let doc: OblioDoc;
    if (pf && pf.status === "issued" && pf.series && pf.number) {
      doc = await invoiceFromProforma({ series: pf.series, number: pf.number }, collect, { issueDate: today(), internalNote: `installment:${installmentId}`, idempotencyKey: `inv-${installmentId}` });
    } else {
      doc = await createInvoice(await client(ctx.company), [line(ctx)], collect, { issueDate: today(), currency: ctx.installment.currency, internalNote: `installment:${installmentId}`, idempotencyKey: `inv-${installmentId}` });
    }
    // e-Factura: pentru firme, obligatoriu. Dacă Oblio îl trimite deja automat, eroarea „deja trimisă” e tratată ca succes.
    let spv = "sent";
    try { await sendEinvoice(doc.seriesName, String(doc.number)); } catch (e) { spv = /deja|already|trimis/i.test(errText(e)) ? "sent" : "error"; if (spv === "error") reportError("billing-efactura", e); }
    await rpc("billing_finish", {
      p_kind: "invoice", p_installment: installmentId, p_ok: true, p_series: doc.seriesName, p_number: String(doc.number), p_link: doc.link,
      p_payment_label: ctx.installment.method || "Transfer", p_period: period(ctx.installment.due_date), p_spv: spv,
    });
    return { ok: true, doc };
  } catch (e) {
    // Reîncercarea e sigură: idempotencyKey („inv-<rată>”) împiedică o a doua factură dacă prima a fost creată.
    const definite = e instanceof OblioError ? e.definite : false;
    await rpc("billing_finish", { p_kind: "invoice", p_installment: installmentId, p_ok: false, p_error: `${definite ? "" : "[fără răspuns] "}${errText(e)}` }).catch(() => undefined);
    reportError("billing-invoice", e);
    return { ok: false, error: errText(e) };
  }
}

/* ---------------- Emailuri ---------------- */
type DocRow = { id: string; series: string; number: string; link: string | null; total?: number; currency?: Currency; due_date?: string;
  installment: Ctx["installment"]; company: Ctx["company"] };

async function emailProforma(id: string) {
  const d = await rpc<DocRow>("billing_doc", { p_kind: "proforma", p_id: id });
  if (!d?.company?.billing_email || !d.link) return;
  const amt = money(gross(d.installment), d.installment.currency, 2);
  const sent = await sendEmail({ db: db(), companyId: d.company.id, billing: true, template: `proforma_${d.installment.number}`, to: d.company.billing_email,
    subject: `Factura proformă ${d.series}-${d.number} · LUNAR`,
    html: templates.proforma(d.company.legal_rep || d.company.name, `${d.series}-${d.number}`, amt, d.link, d.due_date || d.installment.due_date, payRef(d.company.bank_reference, d.installment.number), PAYEE.iban, d.installment.number) });
  if (sent) await rpc("billing_mark", { p_kind: "proforma", p_id: id, p_field: "emailed" });
}

async function emailInvoice(id: string) {
  const d = await rpc<DocRow>("billing_doc", { p_kind: "invoice", p_id: id });
  if (!d?.company?.billing_email || !d.link) return;
  const amt = money(Number(d.total ?? gross(d.installment)), (d.currency ?? d.installment.currency) as Currency, 2);
  const sent = await sendEmail({ db: db(), companyId: d.company.id, billing: true, template: `invoice_${d.installment?.number ?? "x"}`, to: d.company.billing_email,
    subject: `Factura ${d.series}-${d.number} · LUNAR`,
    html: templates.invoice(d.company.legal_rep || d.company.name, `${d.series}-${d.number}`, amt, d.link) });
  if (sent) await rpc("billing_mark", { p_kind: "invoice", p_id: id, p_field: "emailed" });
}

/* ---------------- Coada (cron la 15 minute) ---------------- */
type Queue = { proformas: string[]; proforma_emails: string[]; invoices: string[]; invoice_emails: string[]; proforma_cancel: string[] };

export async function runBilling(max = 8) {
  if (!billingReady()) return { skipped: "neconfigurat" };
  const q = await rpc<Queue>("billing_queue", { p_days: 5 });
  const stats = { invoices: 0, proformas: 0, emails: 0, canceled: 0, errors: 0 };
  // facturile au prioritate: banii sunt deja încasați
  for (const id of q.invoices.slice(0, max)) { const r = await issueInvoice(id); r.ok ? stats.invoices++ : r.error && stats.errors++; }
  if (seriesProforma()) for (const id of q.proformas.slice(0, max)) { const r = await issueProforma(id); r.ok ? stats.proformas++ : r.error && stats.errors++; }
  const fresh = await rpc<Queue>("billing_queue", { p_days: 5 });
  for (const id of fresh.invoice_emails.slice(0, max)) { await emailInvoice(id).catch((e) => reportError("billing-email", e)); stats.emails++; }
  for (const id of fresh.proforma_emails.slice(0, max)) { await emailProforma(id).catch((e) => reportError("billing-email", e)); stats.emails++; }
  for (const id of q.proforma_cancel.slice(0, max)) {
    const d = await rpc<DocRow>("billing_doc", { p_kind: "proforma", p_id: id });
    try { await cancelProforma(d.series, d.number); await rpc("billing_mark", { p_kind: "proforma", p_id: id, p_field: "canceled" }); stats.canceled++; } catch (e) { reportError("billing-cancel", e); }
  }
  return stats;
}

/** După încasare: factura și emailul ei, imediat (cronul reia orice eșec). */
export async function invoiceNow(installmentId: string) {
  const r = await issueInvoice(installmentId).catch((e) => ({ ok: false, error: errText(e) }));
  if (r.ok) {
    const q = await rpc<Queue>("billing_queue", { p_days: 0 }).catch(() => null);
    for (const id of q?.invoice_emails ?? []) await emailInvoice(id).catch((e) => reportError("billing-email", e));
  }
  return r;
}
