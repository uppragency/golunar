import "server-only";

/**
 * Client minimal pentru API-ul Oblio (https://www.oblio.eu/api).
 * Autentificare client_credentials; tokenul (1 oră) se păstrează în memoria instanței.
 * Oblio blochează tokenul 10 minute peste 3 cereri pe secundă, deci cererile sunt serializate și distanțate.
 */

const BASE = "https://www.oblio.eu";

export class OblioError extends Error {
  /** true = Oblio a răspuns și a respins cererea (nu s-a creat nimic); false = rezultat incert (timeout, rețea, 5xx). */
  definite: boolean;
  status: number;
  constructor(message: string, status: number, definite: boolean) {
    super(message);
    this.status = status;
    this.definite = definite;
  }
}

export const oblioConfigured = () => Boolean(process.env.OBLIO_EMAIL && process.env.OBLIO_SECRET && process.env.OBLIO_CIF);
export const oblioCif = () => process.env.OBLIO_CIF || "";
export const seriesInvoice = () => process.env.OBLIO_SERIES_INVOICE || "";
export const seriesProforma = () => process.env.OBLIO_SERIES_PROFORMA || "";

let token: { value: string; exp: number } | null = null;
let chain: Promise<unknown> = Promise.resolve();
let last = 0;

async function getToken(): Promise<string> {
  if (token && token.exp > Date.now() + 60_000) return token.value;
  const res = await fetch(`${BASE}/api/authorize/token`, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify({ client_id: process.env.OBLIO_EMAIL, client_secret: process.env.OBLIO_SECRET, grant_type: "client_credentials" }),
    signal: AbortSignal.timeout(15000),
    cache: "no-store",
  });
  if (!res.ok) throw new OblioError(`Oblio: autentificare eșuată (${res.status})`, res.status, true);
  const j = (await res.json()) as { access_token: string; expires_in: string | number };
  token = { value: j.access_token, exp: Date.now() + Number(j.expires_in || 3600) * 1000 };
  return token.value;
}

type Method = "GET" | "POST" | "PUT" | "DELETE";

/** O cerere către Oblio, serializată cu minimum 400 ms între apeluri. */
export function oblio<T = Record<string, unknown>>(method: Method, path: string, body?: Record<string, unknown>, query?: Record<string, string>): Promise<T> {
  const run = async () => {
    const wait = last + 400 - Date.now();
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    last = Date.now();
    const t = await getToken();
    const qs = query ? `?${new URLSearchParams(query)}` : "";
    let res: Response;
    try {
      res = await fetch(`${BASE}${path}${qs}`, {
        method,
        headers: { authorization: `Bearer ${t}`, accept: "application/json", "content-type": "application/json" },
        body: body ? JSON.stringify(body) : undefined,
        signal: AbortSignal.timeout(25000),
        cache: "no-store",
      });
    } catch (e) {
      throw new OblioError(`Oblio: fără răspuns (${(e as Error).message})`, 0, false);
    }
    const json = (await res.json().catch(() => ({}))) as { status?: number; statusMessage?: string; data?: T };
    if (res.status === 401) token = null;
    if (!res.ok || (json.status && json.status >= 300)) {
      // 4xx = cerere respinsă, nimic creat; 5xx = incert
      throw new OblioError(`Oblio: ${json.statusMessage || `HTTP ${res.status}`}`, res.status, res.status >= 400 && res.status < 500);
    }
    return json.data as T;
  };
  const p = chain.then(run, run);
  chain = p.catch(() => undefined);
  return p;
}

export type OblioDoc = { seriesName: string; number: string; link: string };

export type OblioClient = {
  cif: string; name: string; rc?: string; address?: string; state?: string; city?: string; country?: string; email?: string; phone?: string; contact?: string; vatPayer: 0 | 1;
};
export type OblioLine = { name: string; price: number; quantity?: number; description?: string } | { name: string; discount: number; discountType: "valoric" };

const docBody = (client: OblioClient, lines: OblioLine[], o: { series: string; issueDate: string; dueDate?: string; currency: "RON" | "EUR"; mentions?: string; internalNote?: string; idempotencyKey?: string }) => ({
  cif: oblioCif(),
  ...(o.idempotencyKey ? { idempotencyKey: o.idempotencyKey } : {}),
  client: { country: "Romania", ...client },
  issueDate: o.issueDate,
  ...(o.dueDate ? { dueDate: o.dueDate } : {}),
  seriesName: o.series,
  language: "RO",
  precision: 2,
  currency: o.currency,
  products: lines.map((l) =>
    "discount" in l
      ? l
      : { name: l.name, description: l.description ?? "", price: l.price, quantity: l.quantity ?? 1, measuringUnit: "luna", currency: o.currency, productType: "Serviciu", vatIncluded: 1 },
  ),
  ...(o.mentions ? { mentions: o.mentions } : {}),
  ...(o.internalNote ? { internalNote: o.internalNote } : {}),
});

export function createProforma(client: OblioClient, lines: OblioLine[], o: { issueDate: string; dueDate: string; currency: "RON" | "EUR"; mentions: string; internalNote: string; idempotencyKey?: string }) {
  return oblio<OblioDoc>("POST", "/api/docs/proforma", docBody(client, lines, { ...o, series: seriesProforma() }));
}

/** Factură fiscală din proformă, marcată încasată prin ordin de plată. */
export function invoiceFromProforma(proforma: { series: string; number: string }, collect: { type?: "Ordin de plata" | "Card"; documentNumber: string; value: number; issueDate: string }, o: { issueDate: string; mentions?: string; internalNote: string; idempotencyKey?: string }) {
  return oblio<OblioDoc>("POST", "/api/docs/invoice", {
    cif: oblioCif(),
    ...(o.idempotencyKey ? { idempotencyKey: o.idempotencyKey } : {}),
    seriesName: seriesInvoice(),
    issueDate: o.issueDate,
    referenceDocument: { type: "Proforma", seriesName: proforma.series, number: Number(proforma.number) },
    collect: { type: collect.type ?? "Ordin de plata", documentNumber: collect.documentNumber, value: collect.value, issueDate: collect.issueDate },
    ...(o.mentions ? { mentions: o.mentions } : {}),
    internalNote: o.internalNote,
  });
}

/** Factură fiscală directă (când nu există proformă), marcată încasată. */
export function createInvoice(client: OblioClient, lines: OblioLine[], collect: { type: "Ordin de plata" | "Card"; documentNumber: string; value: number; issueDate: string }, o: { issueDate: string; currency: "RON" | "EUR"; mentions?: string; internalNote: string; idempotencyKey?: string }) {
  return oblio<OblioDoc>("POST", "/api/docs/invoice", { ...docBody(client, lines, { ...o, series: seriesInvoice() }), collect });
}

export const sendEinvoice = (series: string, number: string) => oblio("POST", "/api/docs/einvoice", { cif: oblioCif(), seriesName: series, number: Number(number) });
export const cancelProforma = (series: string, number: string) => oblio("PUT", "/api/docs/proforma/cancel", { cif: oblioCif(), seriesName: series, number: Number(number) });
export const deleteDoc = (type: "proforma" | "invoice", series: string, number: string) => oblio("DELETE", `/api/docs/${type}`, { cif: oblioCif(), seriesName: series, number: Number(number) });
export const getDoc = (type: "proforma" | "invoice", series: string, number: string) => oblio<Record<string, unknown>>("GET", `/api/docs/${type}`, undefined, { cif: oblioCif(), seriesName: series, number });
export const nomenclature = (type: "companies" | "series" | "vat_rates") => oblio<Record<string, unknown>[]>("GET", `/api/nomenclature/${type}`, undefined, type === "companies" ? {} : { cif: oblioCif() });
