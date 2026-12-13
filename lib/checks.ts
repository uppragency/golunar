import "server-only";
import { resolveMx, resolveNs, resolveTxt, resolveCname } from "node:dns/promises";
import { normalizeUrl } from "@/lib/audit";

/** Verificări gratuite din /unelte: indexare în Google, pregătire pentru AI, email pe domeniu. */
export type Status = "ok" | "warn" | "bad";
export type Check = { id: string; label: string; status: Status; detail: string; fix?: string };
export type CheckResult = { target: string; verdict: string; tone: Status; checks: Check[] };

const UA = "Mozilla/5.0 (compatible; LUNAR-Check/1.0; +https://golunar.ro/unelte)";
const T = 12000;

async function get(url: string, redirect: RequestRedirect = "follow") {
  return fetch(url, { headers: { "user-agent": UA, accept: "text/html,application/xhtml+xml,*/*" }, redirect, signal: AbortSignal.timeout(T), cache: "no-store" });
}
async function text(url: string): Promise<{ status: number; body: string } | null> {
  try {
    const r = await get(url);
    const body = r.ok ? (await r.text()).slice(0, 500_000) : "";
    return { status: r.status, body };
  } catch {
    return null;
  }
}
const metaContent = (html: string, name: string) =>
  new RegExp(`<meta[^>]+name=["']${name}["'][^>]*content=["']([^"']*)["']`, "i").exec(html)?.[1] ??
  new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*name=["']${name}["']`, "i").exec(html)?.[1] ?? null;
const strip = (s: string) => s.replace(/<(script|style|noscript|template|svg)[\s\S]*?<\/\1>/gi, " ").replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();

/** robots.txt: grupurile pentru un user-agent (cel mai specific câștigă, altfel „*”). */
function robotsRules(robots: string, agent: string): { disallow: string[]; allow: string[]; matched: string | null } {
  const groups: { agents: string[]; disallow: string[]; allow: string[] }[] = [];
  let cur: (typeof groups)[number] | null = null;
  let lastWasAgent = false;
  for (const raw of robots.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim();
    const m = /^([a-z-]+)\s*:\s*(.*)$/i.exec(line);
    if (!m) continue;
    const k = m[1].toLowerCase(), v = m[2].trim();
    if (k === "user-agent") {
      if (!cur || !lastWasAgent) { cur = { agents: [], disallow: [], allow: [] }; groups.push(cur); }
      cur.agents.push(v.toLowerCase());
      lastWasAgent = true;
    } else {
      lastWasAgent = false;
      if (!cur) continue;
      if (k === "disallow" && v) cur.disallow.push(v);
      if (k === "allow" && v) cur.allow.push(v);
    }
  }
  const a = agent.toLowerCase();
  const g = groups.find((x) => x.agents.some((n) => n !== "*" && a.includes(n))) ?? groups.find((x) => x.agents.includes("*"));
  return g ? { disallow: g.disallow, allow: g.allow, matched: g.agents.join(", ") } : { disallow: [], allow: [], matched: null };
}
function blocked(robots: string, agent: string, path: string) {
  const { disallow, allow } = robotsRules(robots, agent);
  const match = (rule: string) => {
    const re = new RegExp("^" + rule.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
    return re.test(path) ? rule.length : -1;
  };
  const d = Math.max(-1, ...disallow.map(match));
  const al = Math.max(-1, ...allow.map(match));
  return d >= 0 && d > al;
}
const tone = (checks: Check[]): Status => (checks.some((c) => c.status === "bad") ? "bad" : checks.some((c) => c.status === "warn") ? "warn" : "ok");

/* ---------- De ce nu apare site-ul în Google ---------- */
export async function indexCheck(url: string): Promise<CheckResult> {
  const checks: Check[] = [];
  // lanțul de redirecționări, manual
  const chain: string[] = [];
  let cur = url, res: Response | null = null;
  for (let i = 0; i < 8; i++) {
    res = await get(cur, "manual");
    if (res.status >= 300 && res.status < 400 && res.headers.get("location")) {
      chain.push(`${res.status} → ${new URL(res.headers.get("location")!, cur).toString()}`);
      const next = normalizeUrl(new URL(res.headers.get("location")!, cur).toString());
      if (!next) throw new Error("redirect");
      cur = next;
      continue;
    }
    break;
  }
  if (!res) throw new Error("fetch");
  const html = res.ok ? (await res.text()).slice(0, 800_000) : "";
  const final = new URL(cur);

  checks.push(res.ok
    ? { id: "status", label: "Pagina răspunde", status: "ok", detail: `Cod ${res.status}.` }
    : { id: "status", label: "Pagina răspunde", status: "bad", detail: `Serverul răspunde cu codul ${res.status}.`, fix: "Google indexează doar pagini care răspund cu 200. Verifică serverul, găzduirea sau adresa." });

  checks.push(chain.length === 0
    ? { id: "redirect", label: "Fără redirecționări inutile", status: "ok", detail: "Adresa se deschide direct." }
    : chain.length <= 2
      ? { id: "redirect", label: "Redirecționări", status: "ok", detail: chain.join(" · ") }
      : { id: "redirect", label: "Prea multe redirecționări", status: "warn", detail: chain.join(" · "), fix: "Redirecționează direct spre adresa finală, într-un singur pas." });

  checks.push(final.protocol === "https:"
    ? { id: "https", label: "HTTPS", status: "ok", detail: "Site-ul folosește conexiune securizată." }
    : { id: "https", label: "HTTPS", status: "bad", detail: "Site-ul se deschide fără HTTPS.", fix: "Instalează un certificat SSL și redirecționează toate paginile spre https." });

  const xr = res.headers.get("x-robots-tag") || "";
  const meta = [metaContent(html, "robots"), metaContent(html, "googlebot")].filter(Boolean).join(", ");
  const noindex = /noindex|none/i.test(xr) || /noindex|none/i.test(meta);
  checks.push(noindex
    ? { id: "noindex", label: "Pagina permite indexarea", status: "bad", detail: `Pagina cere să nu fie indexată (${[xr && `antet: ${xr}`, meta && `meta: ${meta}`].filter(Boolean).join("; ")}).`, fix: "Scoate „noindex” din eticheta meta robots sau din antetul X-Robots-Tag. Des se uită activă opțiunea „Descurajează motoarele de căutare” din WordPress." }
    : { id: "noindex", label: "Pagina permite indexarea", status: "ok", detail: "Nu există „noindex” în pagină sau în antete." });

  const robots = await text(`${final.origin}/robots.txt`);
  const rb = robots && robots.status < 400 ? robots.body : "";
  const isBlocked = rb ? blocked(rb, "googlebot", final.pathname || "/") : false;
  checks.push(!robots || robots.status >= 400
    ? { id: "robots", label: "robots.txt", status: "warn", detail: "Fișierul robots.txt lipsește. Google indexează și fără el, dar e util pentru sitemap.", fix: "Adaugă un robots.txt simplu care indică adresa sitemap-ului." }
    : isBlocked
      ? { id: "robots", label: "Google are voie să citească pagina", status: "bad", detail: "robots.txt blochează Googlebot pentru această adresă.", fix: "Șterge regula „Disallow” care acoperă pagina. „Disallow: /” blochează tot site-ul." }
      : { id: "robots", label: "Google are voie să citească pagina", status: "ok", detail: "robots.txt nu blochează pagina." });

  const smRobots = [...rb.matchAll(/^\s*sitemap\s*:\s*(\S+)/gim)].map((m) => m[1]);
  let sitemapOk = false, sitemapUrl = smRobots[0] || `${final.origin}/sitemap.xml`;
  for (const s of smRobots.length ? smRobots.slice(0, 2) : [`${final.origin}/sitemap.xml`, `${final.origin}/sitemap_index.xml`]) {
    const r = await text(s);
    if (r && r.status < 400 && /<(urlset|sitemapindex)/i.test(r.body)) { sitemapOk = true; sitemapUrl = s; break; }
  }
  checks.push(sitemapOk
    ? { id: "sitemap", label: "Sitemap", status: "ok", detail: `Sitemap găsit: ${sitemapUrl}${smRobots.length ? "" : " (nu e declarat în robots.txt)"}.` }
    : { id: "sitemap", label: "Sitemap", status: "warn", detail: "Nu am găsit un sitemap XML.", fix: "Generează un sitemap și trimite-l în Google Search Console. Așa Google află de toate paginile." });

  const canon = /<link[^>]+rel=["']canonical["'][^>]*href=["']([^"']+)["']/i.exec(html)?.[1] ?? /<link[^>]+href=["']([^"']+)["'][^>]*rel=["']canonical["']/i.exec(html)?.[1] ?? null;
  if (!canon) checks.push({ id: "canonical", label: "Adresa principală (canonical)", status: "warn", detail: "Pagina nu își declară adresa principală.", fix: "Adaugă <link rel=\"canonical\"> cu adresa completă a paginii, ca Google să nu aleagă singur între variante." });
  else {
    const c = new URL(canon, final);
    const same = c.host.replace(/^www\./, "") === final.host.replace(/^www\./, "") && c.pathname.replace(/\/$/, "") === final.pathname.replace(/\/$/, "");
    checks.push(same
      ? { id: "canonical", label: "Adresa principală (canonical)", status: "ok", detail: `Indică spre pagina însăși: ${c.toString()}.` }
      : { id: "canonical", label: "Adresa principală (canonical)", status: "bad", detail: `Pagina spune că adresa principală e alta: ${c.toString()}. Google va indexa acea adresă, nu pe aceasta.`, fix: "Dacă vrei ca pagina asta să apară în Google, canonical trebuie să indice spre ea însăși." });
  }

  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]?.trim() ?? "";
  const words = strip(html).split(" ").filter(Boolean).length;
  checks.push(title
    ? { id: "title", label: "Titlu de pagină", status: "ok", detail: `„${title.slice(0, 90)}”` }
    : { id: "title", label: "Titlu de pagină", status: "bad", detail: "Pagina nu are titlu.", fix: "Adaugă un titlu unic, cu serviciul și zona: „Instalator în Voluntari · Firma ta”." });
  checks.push(words >= 150
    ? { id: "content", label: "Text vizibil pentru Google", status: "ok", detail: `Aproximativ ${words} de cuvinte în codul paginii.` }
    : { id: "content", label: "Text vizibil pentru Google", status: "warn", detail: `Doar aproximativ ${words} de cuvinte în codul paginii, înainte de JavaScript.`, fix: "Pune textul principal direct în HTML. Paginile fără text sau construite doar din JavaScript se indexează greu." });

  const t = tone(checks);
  const verdict = t === "bad" ? "Am găsit cel puțin o problemă care poate împiedica apariția în Google." : t === "warn" ? "Nimic nu blochează indexarea, dar sunt lucruri care o încetinesc." : "Tehnic, pagina poate apărea în Google. Dacă nu apare, verifică în Search Console și lucrează la conținut și linkuri.";
  return { target: final.toString(), verdict, tone: t, checks };
}

/* ---------- Apari în ChatGPT? ---------- */
const AI_BOTS: [string, string][] = [
  ["GPTBot", "OpenAI (antrenare)"],
  ["OAI-SearchBot", "ChatGPT Search"],
  ["ChatGPT-User", "ChatGPT, când citește pagina la cerere"],
  ["ClaudeBot", "Anthropic Claude"],
  ["PerplexityBot", "Perplexity"],
  ["Google-Extended", "Gemini (antrenare)"],
];

export async function aiCheck(url: string): Promise<CheckResult> {
  const res = await get(url);
  if (!res.ok) throw new Error("status");
  const html = (await res.text()).slice(0, 800_000);
  const final = new URL(res.url || url);
  const checks: Check[] = [];

  const robots = await text(`${final.origin}/robots.txt`);
  const rb = robots && robots.status < 400 ? robots.body : "";
  const blockedBots = AI_BOTS.filter(([b]) => rb && blocked(rb, b, final.pathname || "/"));
  const search = blockedBots.filter(([b]) => ["OAI-SearchBot", "ChatGPT-User", "PerplexityBot"].includes(b));
  checks.push(blockedBots.length === 0
    ? { id: "bots", label: "Roboții AI au acces", status: "ok", detail: `robots.txt nu blochează ${AI_BOTS.map(([b]) => b).join(", ")}.` }
    : { id: "bots", label: "Roboții AI au acces", status: search.length ? "bad" : "warn", detail: `Blocați: ${blockedBots.map(([b, d]) => `${b} (${d})`).join(", ")}.`, fix: search.length ? "Roboții care aduc site-ul în răspunsurile ChatGPT și Perplexity sunt blocați. Scoate regulile „Disallow” pentru ei din robots.txt." : "Doar roboții de antrenare sunt blocați. E o alegere validă; căutarea în ChatGPT și Perplexity funcționează în continuare." });

  const words = strip(html).split(" ").filter(Boolean).length;
  checks.push(words >= 200
    ? { id: "nojs", label: "Conținut vizibil fără JavaScript", status: "ok", detail: `Aproximativ ${words} de cuvinte în HTML. Majoritatea roboților AI nu rulează JavaScript.` }
    : { id: "nojs", label: "Conținut vizibil fără JavaScript", status: words < 60 ? "bad" : "warn", detail: `Doar aproximativ ${words} de cuvinte în HTML. Roboții AI văd pagina aproape goală.`, fix: "Randează textul pe server (HTML gata construit). Site-urile făcute doar în JavaScript sunt aproape invizibile pentru AI." });

  const types = new Set<string>();
  for (const m of html.matchAll(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi)) {
    try {
      const walk = (o: unknown): void => {
        if (Array.isArray(o)) return o.forEach(walk);
        if (o && typeof o === "object") {
          const t = (o as Record<string, unknown>)["@type"];
          (Array.isArray(t) ? t : [t]).forEach((x) => typeof x === "string" && types.add(x));
          Object.values(o).forEach(walk);
        }
      };
      walk(JSON.parse(m[1]));
    } catch { /* JSON-LD invalid */ }
  }
  const org = [...types].some((t) => /Organization|LocalBusiness|Store|Restaurant|Dentist|Attorney|Clinic|Physician|ProfessionalService/i.test(t));
  checks.push(types.size === 0
    ? { id: "schema", label: "Date structurate", status: "bad", detail: "Pagina nu are date structurate (JSON-LD).", fix: "Adaugă schema Organization sau LocalBusiness cu numele, adresa, telefonul și serviciile. Așa AI-ul știe sigur cine ești." }
    : { id: "schema", label: "Date structurate", status: org ? "ok" : "warn", detail: `Tipuri găsite: ${[...types].slice(0, 8).join(", ")}.`, fix: org ? undefined : "Adaugă și schema Organization sau LocalBusiness, cu datele firmei." });
  checks.push(types.has("FAQPage")
    ? { id: "faq", label: "Întrebări și răspunsuri", status: "ok", detail: "Pagina are întrebări frecvente marcate (FAQPage)." }
    : { id: "faq", label: "Întrebări și răspunsuri", status: "warn", detail: "Nu am găsit întrebări frecvente marcate.", fix: "Răspunde pe pagină la întrebările reale ale clienților și marchează-le cu FAQPage. Asistenții AI citează des astfel de răspunsuri." });

  const llms = await text(`${final.origin}/llms.txt`);
  const llmsOk = !!llms && llms.status < 400 && llms.body.trim().length > 20 && !/<html/i.test(llms.body.slice(0, 300));
  checks.push(llmsOk
    ? { id: "llms", label: "Fișier llms.txt", status: "ok", detail: "Site-ul are un rezumat pentru modelele AI." }
    : { id: "llms", label: "Fișier llms.txt", status: "warn", detail: "Nu există /llms.txt.", fix: "Adaugă un llms.txt cu descrierea firmei, serviciile, zona și linkurile importante. E un standard nou, citit de unele instrumente AI." });

  const title = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html)?.[1]?.trim() ?? "";
  const desc = metaContent(html, "description");
  checks.push(title && desc
    ? { id: "meta", label: "Titlu și descriere", status: "ok", detail: `„${title.slice(0, 70)}”` }
    : { id: "meta", label: "Titlu și descriere", status: "warn", detail: !title ? "Pagina nu are titlu." : "Pagina nu are meta description.", fix: "Scrie un titlu și o descriere care spun clar ce faci și unde. Sunt primele lucruri citite de motoare și de AI." });

  const sm = await text(`${final.origin}/sitemap.xml`);
  const smOk = (sm && sm.status < 400 && /<(urlset|sitemapindex)/i.test(sm.body)) || /^\s*sitemap\s*:/im.test(rb);
  checks.push(smOk
    ? { id: "sitemap", label: "Sitemap", status: "ok", detail: "Roboții găsesc lista paginilor." }
    : { id: "sitemap", label: "Sitemap", status: "warn", detail: "Nu am găsit sitemap.xml.", fix: "Adaugă un sitemap și declară-l în robots.txt." });

  const t = tone(checks);
  const verdict = t === "bad" ? "Site-ul are probleme care îl țin departe de răspunsurile AI." : t === "warn" ? "Roboții AI pot citi site-ul, dar îl înțeleg doar pe jumătate." : "Site-ul e pregătit tehnic să fie citit și citat de asistenții AI.";
  return { target: final.toString(), verdict, tone: t, checks };
}

/* ---------- Email pe domeniu: SPF, DKIM, DMARC, MX ---------- */
const SELECTORS = ["google", "selector1", "selector2", "default", "k1", "k2", "s1", "s2", "resend", "mail", "dkim", "zoho", "zmail", "mxvault", "protonmail", "fm1", "smtp", "mandrill", "everlytickey1", "sig1", "x"];

/** Lipsa unei înregistrări e un rezultat; orice altă eroare DNS oprește verificarea (nu raportăm fals „lipsește”). */
const missing = (e: unknown) => ["ENODATA", "ENOTFOUND"].includes((e as { code?: string })?.code ?? "");
async function txt(name: string) {
  try { return (await resolveTxt(name)).map((r) => r.join("")); } catch (e) { if (missing(e)) return []; throw e; }
}

export function normalizeDomain(input: string): string | null {
  let s = input.trim().toLowerCase();
  if (s.includes("@")) s = s.split("@").pop()!;
  s = s.replace(/^https?:\/\//, "").replace(/^www\./, "").split(/[/?#]/)[0];
  if (!/^[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(s) || s.length > 253) return null;
  return s;
}

export async function emailCheck(domain: string): Promise<CheckResult> {
  const checks: Check[] = [];
  let mx: { exchange: string; priority: number }[] = [];
  try { await resolveNs(domain); } catch (e) { if ((e as { code?: string })?.code === "ENOTFOUND") throw new Error("nxdomain"); }
  try { mx = (await resolveMx(domain)).sort((a, b) => a.priority - b.priority); } catch (e) { if (!missing(e)) throw e; }
  const mxs = mx.map((m) => m.exchange.toLowerCase());
  const provider = mxs.some((m) => m.includes("google")) ? "Google Workspace" : mxs.some((m) => m.includes("outlook") || m.includes("protection")) ? "Microsoft 365" : mxs.some((m) => m.includes("zoho")) ? "Zoho Mail" : mxs.length ? "alt furnizor" : null;
  checks.push(mxs.length
    ? { id: "mx", label: "Domeniul primește email (MX)", status: "ok", detail: `${provider}: ${mxs.slice(0, 3).join(", ")}.` }
    : { id: "mx", label: "Domeniul primește email (MX)", status: "bad", detail: "Domeniul nu are înregistrări MX, deci nu poate primi email.", fix: "Adaugă înregistrările MX de la furnizorul de email (Google Workspace, Microsoft 365 sau găzduirea ta)." });

  const spf = (await txt(domain)).filter((r) => /^v=spf1/i.test(r));
  if (spf.length === 0) checks.push({ id: "spf", label: "SPF", status: "bad", detail: "Lipsește înregistrarea SPF.", fix: "Adaugă un TXT pe domeniu, de exemplu „v=spf1 include:_spf.google.com ~all” pentru Google Workspace. Fără SPF, emailurile ajung des în spam." });
  else if (spf.length > 1) checks.push({ id: "spf", label: "SPF", status: "bad", detail: `Există ${spf.length} înregistrări SPF. Standardul permite una singură, deci toate sunt ignorate.`, fix: "Unește-le într-o singură înregistrare „v=spf1 … ~all”." });
  else {
    const r = spf[0];
    const lookups = (r.match(/\b(include|a|mx|ptr|exists|redirect)[:=\s]/gi) || []).length;
    const all = /[-~?+]all\b/i.exec(r)?.[0] ?? null;
    const redirect = /\bredirect=/i.test(r);
    const st: Status = all === "+all" || (!all && !redirect) ? "bad" : all === "?all" || lookups > 10 ? "warn" : "ok";
    checks.push({ id: "spf", label: "SPF", status: st, detail: r.slice(0, 220), fix: st === "ok" ? undefined : !all && !redirect ? "Încheie înregistrarea cu „~all” sau „-all”." : all === "+all" ? "„+all” permite oricui să trimită în numele tău. Folosește „~all” sau „-all”." : lookups > 10 ? "Înregistrarea are peste 10 căutări DNS și poate fi respinsă. Simplifică lista de include-uri." : "„?all” nu protejează domeniul. Folosește „~all” sau „-all”." });
  }

  const found: string[] = [];
  await Promise.all(SELECTORS.map(async (s) => {
    const name = `${s}._domainkey.${domain}`;
    const t = await txt(name).catch(() => [] as string[]);
    if (t.some((r) => /v=DKIM1|k=rsa|p=/i.test(r))) { found.push(s); return; }
    try { if ((await resolveCname(name)).length) found.push(s); } catch { /* nimic */ }
  }));
  checks.push(found.length
    ? { id: "dkim", label: "DKIM", status: "ok", detail: `Semnătură găsită pentru selectorul ${found.sort().join(", ")}.` }
    : { id: "dkim", label: "DKIM", status: "warn", detail: "Nu am găsit DKIM pe selectorii uzuali. Poate exista pe un selector personalizat.", fix: "Activează semnarea DKIM din panoul furnizorului de email și adaugă înregistrarea primită în DNS." });

  const dm = (await txt(`_dmarc.${domain}`)).find((r) => /^v=DMARC1/i.test(r));
  if (!dm) checks.push({ id: "dmarc", label: "DMARC", status: "bad", detail: "Lipsește înregistrarea DMARC.", fix: "Adaugă un TXT pe _dmarc, de exemplu „v=DMARC1; p=none; rua=mailto:dmarc@domeniul-tau.ro”. Gmail și Yahoo îl cer pentru expeditorii care trimit des." });
  else {
    const p = /;\s*p\s*=\s*(none|quarantine|reject)/i.exec(dm)?.[1]?.toLowerCase() ?? "none";
    checks.push({ id: "dmarc", label: "DMARC", status: p === "none" ? "warn" : "ok", detail: `${dm.slice(0, 200)}`, fix: p === "none" ? "Politica „p=none” doar monitorizează. După câteva săptămâni fără probleme, treci la „p=quarantine”, ca emailurile falsificate să fie oprite." : undefined });
  }

  const t = tone(checks);
  const verdict = t === "bad" ? "Emailurile trimise de pe acest domeniu au șanse mari să ajungă în spam sau să fie falsificate." : t === "warn" ? "Setările de bază există, dar mai sunt lucruri de reparat." : "Domeniul are setările care dovedesc că emailurile vin chiar de la tine.";
  return { target: domain, verdict, tone: t, checks };
}
