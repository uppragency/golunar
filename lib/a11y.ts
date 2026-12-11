import "server-only";

export type A11yCheck = { id: string; label: string; ok: boolean; detail: string; weight: number; fix: string };
export type A11yResult = { finalUrl: string; score: number; source: "lighthouse" | "estimat"; checks: A11yCheck[]; lighthouse: string[] };

const UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 LUNAR-A11y/1.0";
const strip = (s: string) => s.replace(/<[^>]+>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim();
const attr = (tag: string, name: string) => new RegExp(`\\s${name}\\s*=\\s*["']([^"']*)["']`, "i").exec(tag)?.[1] ?? null;
const has = (tag: string, name: string) => new RegExp(`\\s${name}(\\s|=|>|/)`, "i").test(tag);

/** Verificări statice pe HTML: ce se poate verifica fără browser. Contrastul cere randare, deci vine doar din Lighthouse. */
function staticChecks(html: string): A11yCheck[] {
  const body = html.replace(/<(script|style|noscript|template)[\s\S]*?<\/\1>/gi, " ");
  const lang = /<html[^>]*\slang=["'][^"']+["']/i.test(html.slice(0, 3000));
  const title = /<title[^>]*>\s*[^<\s][\s\S]*?<\/title>/i.test(html);
  const vp = /<meta[^>]+name=["']viewport["'][^>]*>/i.exec(html)?.[0] ?? "";
  const zoomBlocked = /user-scalable\s*=\s*(no|0)/i.test(vp) || /maximum-scale\s*=\s*1(\.0)?([^\d.]|$)/i.test(vp);

  const imgs = [...body.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const imgNoAlt = imgs.filter((t) => !has(t, "alt")).length;

  const labelFor = new Set([...body.matchAll(/<label\b[^>]*\sfor=["']([^"']+)["']/gi)].map((m) => m[1]));
  const inputs = [...body.matchAll(/<(input|select|textarea)\b[^>]*>/gi)].map((m) => m[0]).filter((t) => !/type=["']?(hidden|submit|button|reset|image)/i.test(t) && !/aria-hidden=["']true["']/i.test(t) && !/tabindex=["']-1["']/i.test(t));
  const unlabeled = inputs.filter((t) => {
    const id = attr(t, "id");
    return !(id && labelFor.has(id)) && !attr(t, "aria-label") && !attr(t, "aria-labelledby") && !attr(t, "title");
  });
  // câmpurile înfășurate direct în <label> sunt etichetate: le scădem aproximativ
  const wrapped = [...body.matchAll(/<label\b[^>]*>[\s\S]*?<\/label>/gi)].filter((m) => /<(input|select|textarea)\b/i.test(m[0])).length;
  const unlabeledCount = Math.max(0, unlabeled.length - wrapped);

  const named = (inner: string, tag: string) => strip(inner).length > 0 || !!attr(tag, "aria-label") || !!attr(tag, "aria-labelledby") || !!attr(tag, "title") || /<img\b[^>]*\salt=["'][^"']+["']/i.test(inner) || /<svg[\s\S]*?<title>/i.test(inner);
  const links = [...body.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)];
  const emptyLinks = links.filter((m) => /\shref=/i.test(m[1]) && !named(m[2], `<a ${m[1]}>`)).length;
  const buttons = [...body.matchAll(/<button\b([^>]*)>([\s\S]*?)<\/button>/gi)];
  const emptyButtons = buttons.filter((m) => !named(m[2], `<button ${m[1]}>`)).length;

  const levels = [...body.matchAll(/<h([1-6])\b/gi)].map((m) => Number(m[1]));
  const h1 = levels.filter((l) => l === 1).length;
  let skips = 0;
  for (let i = 1; i < levels.length; i++) if (levels[i] - levels[i - 1] > 1) skips++;

  const vague = links.filter((m) => /^(click aici|aici|află mai multe|citește mai mult|mai mult|detalii|click here|read more|more)$/i.test(strip(m[2]))).length;

  const n = (x: number, one: string, many: string) => (x === 1 ? `1 ${one}` : `${x} ${many}`);
  return [
    { id: "lang", label: "Limba paginii declarată", ok: lang, weight: 2, detail: lang ? "Atributul lang există." : "Lipsește atributul lang de pe <html>.", fix: "Adaugă lang=\"ro\" pe elementul <html>, ca cititoarele de ecran să pronunțe corect textul." },
    { id: "title", label: "Titlu de pagină", ok: title, weight: 1, detail: title ? "Pagina are titlu." : "Pagina nu are <title>.", fix: "Adaugă un titlu care descrie pagina." },
    { id: "zoom", label: "Mărirea paginii este permisă", ok: !zoomBlocked, weight: 3, detail: zoomBlocked ? "Eticheta viewport blochează mărirea cu degetele pe telefon." : "Pagina se poate mări pe telefon.", fix: "Scoate user-scalable=no și maximum-scale=1 din eticheta viewport." },
    { id: "alt", label: "Imagini cu text alternativ", ok: imgNoAlt === 0, weight: 3, detail: imgs.length ? (imgNoAlt ? `${n(imgNoAlt, "imagine nu are", "imagini nu au")} atributul alt, din ${imgs.length}.` : `Toate cele ${imgs.length} imagini au atributul alt.`) : "Nicio imagine în HTML-ul inițial.", fix: "Descrie fiecare imagine importantă în atributul alt. Pentru imaginile decorative folosește alt=\"\"." },
    { id: "labels", label: "Câmpuri de formular cu etichete", ok: unlabeledCount === 0, weight: 3, detail: inputs.length ? (unlabeledCount ? `${n(unlabeledCount, "câmp nu are", "câmpuri nu au")} etichetă asociată.` : `Toate cele ${inputs.length} câmpuri au etichetă.`) : "Niciun formular pe pagină.", fix: "Leagă fiecare câmp de un <label for=\"…\">. Textul din placeholder nu ține loc de etichetă." },
    { id: "links", label: "Linkuri cu nume", ok: emptyLinks === 0, weight: 2, detail: emptyLinks ? `${n(emptyLinks, "link nu are", "linkuri nu au")} text sau etichetă (de obicei iconițe).` : "Toate linkurile au text.", fix: "Adaugă aria-label la linkurile care conțin doar o iconiță, de exemplu aria-label=\"Facebook\"." },
    { id: "buttons", label: "Butoane cu nume", ok: emptyButtons === 0, weight: 2, detail: emptyButtons ? `${n(emptyButtons, "buton nu are", "butoane nu au")} text sau etichetă.` : buttons.length ? "Toate butoanele au text." : "Niciun buton în HTML-ul inițial.", fix: "Adaugă text sau aria-label la butoanele cu iconițe (meniu, închidere, căutare)." },
    { id: "h1", label: "Un titlu principal (H1)", ok: h1 === 1, weight: 1, detail: h1 === 0 ? "Pagina nu are H1." : h1 > 1 ? `Pagina are ${h1} titluri H1.` : "Pagina are un singur H1.", fix: "Folosește un singur H1, care spune despre ce e pagina." },
    { id: "headings", label: "Titluri în ordine logică", ok: skips === 0, weight: 1, detail: skips ? `${n(skips, "salt", "salturi")} de nivel între titluri (de exemplu H2 urmat de H4).` : "Nivelurile titlurilor sunt în ordine.", fix: "Folosește titlurile în ordine (H1, H2, H3) pentru structură, nu pentru mărimea textului." },
    { id: "vague", label: "Linkuri cu text clar", ok: vague === 0, weight: 1, detail: vague ? `${n(vague, "link are", "linkuri au")} text vag, de tipul „click aici”.` : "Textele linkurilor sunt descriptive.", fix: "Scrie în link unde duce: „Vezi prețurile”, nu „click aici”." },
  ];
}

type Lh = { categories?: { accessibility?: { score: number | null } }; audits?: Record<string, { score: number | null; title?: string; scoreDisplayMode?: string }> };

async function lighthouse(url: string): Promise<Lh | null> {
  const q = new URLSearchParams({ url, strategy: "mobile", locale: "ro", category: "accessibility" });
  if (process.env.PAGESPEED_API_KEY) q.set("key", process.env.PAGESPEED_API_KEY);
  try {
    const r = await fetch(`https://www.googleapis.com/pagespeedonline/v5/runPagespeed?${q}`, { signal: AbortSignal.timeout(45000), cache: "no-store" });
    if (!r.ok) return null;
    return ((await r.json()) as { lighthouseResult?: Lh }).lighthouseResult ?? null;
  } catch {
    return null;
  }
}

export async function runA11y(url: string): Promise<A11yResult> {
  const [lh, res] = await Promise.all([
    lighthouse(url),
    fetch(url, { headers: { "user-agent": UA, accept: "text/html" }, redirect: "follow", signal: AbortSignal.timeout(15000), cache: "no-store" }),
  ]);
  const html = (await res.text()).slice(0, 2_000_000);
  const checks = staticChecks(html);
  const est = Math.round((100 * checks.reduce((s, c) => s + (c.ok ? c.weight : 0), 0)) / checks.reduce((s, c) => s + c.weight, 0));
  const lhScore = lh?.categories?.accessibility?.score;
  const failing = Object.values(lh?.audits ?? {})
    .filter((a) => a.score === 0 && a.scoreDisplayMode === "binary" && a.title)
    .map((a) => a.title as string)
    .slice(0, 12);
  return {
    finalUrl: res.url || url,
    score: lhScore != null ? Math.round(lhScore * 100) : est,
    source: lhScore != null ? "lighthouse" : "estimat",
    checks,
    lighthouse: failing,
  };
}
