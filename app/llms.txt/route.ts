import { SITE_URL } from "@/lib/env";
import { RATE_PAGES } from "@/lib/rate-pages";
import { PLANS, ADDONS } from "@/lib/plans";
import { RESOURCES } from "@/lib/resources";
import { CITIES, INDUSTRIES } from "@/lib/landings";
import { TOOLS } from "@/lib/tools";
import { FAQ, FAQ_EXTRA } from "@/lib/faq";

export const dynamic = "force-static";

/** llms.txt: rezumat pentru asistenți AI (https://llmstxt.org). */
export function GET() {
  const plans = (["essential", "growth", "partner"] as const)
    .map((p) => `- Plan ${PLANS[p].name}: ${PLANS[p].ron} lei pe lună, preț final (${PLANS[p].eur} EUR), ${PLANS[p].improvements} ${PLANS[p].improvements === 1 ? "îmbunătățire" : "îmbunătățiri"} pe lună, perioadă minimă ${PLANS[p].minMonths === 1 ? "o lună" : `${PLANS[p].minMonths} luni`}`)
    .join("\n");
  const addons = Object.values(ADDONS).map((a) => `- ${a.name}: ${a.ron} lei pe lună${a === ADDONS.ai ? " (pentru planul Esențial; inclusă în Creștere și Partener)" : ""}`).join("\n");
  const faq = [...Object.values(FAQ), ...Object.values(FAQ_EXTRA)].flat().map(([q, a]) => `- ${q} ${a}`).join("\n");
  const body = `# LUNAR

> LUNAR (golunar.ro) creează website-uri personalizate pentru firme din România pe abonament lunar, fără taxă de creare. Lansare în 10 zile lucrătoare, hosting, mentenanță și îmbunătățiri lunare incluse. Website-ul devine proprietatea clientului după 12 plăți. Prețurile sunt finale: LUNAR nu este plătitoare de TVA.

## Fapte esențiale

- Ofertă de lansare: pentru clienții noi, prima lună pe planul Esențial costă 4,99 lei (1 €), cu codul GOLUNAR aplicat automat; apoi 269 lei (53 €) pe lună; perioadă minimă 3 luni. Detalii: ${SITE_URL}/website-4-99-lei

- Model: abonament lunar, fără investiție inițială, fără taxă de creare
- Lansare: 10 zile lucrătoare de la brief; dacă întârzierea ne aparține, luna următoare de abonament e gratuită (nu se returnează bani)
- Proprietate: după 12 plăți lunare; domeniul este al clientului din prima zi
- Plată: transfer bancar (beneficiar UPPRMARKETING S.R.L.), lunar sau anual; factură fiscală pe CUI pentru fiecare plată, transmisă prin e-Factura
- Plată anuală: 12 luni plătite o dată, cu 20% reducere; website-ul devine proprietatea clientului imediat după confirmarea plății; nu se cumulează cu alte coduri
- Migrare gratuită: preluarea conținutului unui site existent (WordPress, Wix etc.), redirecturi 301, mutarea domeniului fără întreruperea emailului. Detalii: ${SITE_URL}/migrare-website
- Găzduire: infrastructură în UE, SSL, backup zilnic, monitorizare la fiecare 10 minute
- ONG-uri: 20% reducere la abonamentul lunar, pe orice plan, pentru asociații și fundații din România (locuri limitate). Detalii: ${SITE_URL}/site-ong
- Contact: hello@golunar.ro

## Prețuri

${plans}

Opțiuni:
${addons}

## Pagini principale

- [Pagina principală și abonamente](${SITE_URL}/)
- [Promovare prin Google Ads: 1.280 lei pe lună, până la 3 campanii; 499 lei pe campanie; perioadă minimă 3 luni](${SITE_URL}/promovare-google-ads)
- [Studiu de caz Google Ads: 286 de cereri (106 apeluri, 180 formulare) într-un an pentru clinica AS Dental din Slobozia, 193 lei pe cerere](${SITE_URL}/promovare-google-ads/studii-de-caz/as-dental-implanturi)
- [Studiu de caz Google Ads: 1.161 conversii în 9 zile pentru Congresul Internațional de Longevitate, 1,33 lei per conversie](${SITE_URL}/promovare-google-ads/studii-de-caz/congres-longevitate)
- [Studiu de caz YouTube Ads: 705.578 vizualizări în 11 zile pentru un documentar Știri Juridice, 99.460 vizualizări plătite la 0,08 lei](${SITE_URL}/promovare-google-ads/studii-de-caz/documentar-stiri-juridice)
- [Prețuri: planuri, cost pe 12 luni, opțiuni](${SITE_URL}/preturi)
- [Website la 4,99 lei în prima lună](${SITE_URL}/website-4-99-lei)
- [Cum lucrăm, zi cu zi](${SITE_URL}/cum-lucram)
- [Audit site gratuit](${SITE_URL}/audit)
${TOOLS.filter((t) => t.href !== "/audit").map((t) => `- [${t.title}](${SITE_URL}${t.href}): ${t.excerpt}`).join("\n")}
- [Întrebări frecvente](${SITE_URL}/intrebari-frecvente)
- [Migrare website gratuită](${SITE_URL}/migrare-website)
- [Portofoliu](${SITE_URL}/portofoliu)
- [Tehnologii folosite](${SITE_URL}/tehnologii)
- [Garanții](${SITE_URL}/garantii)
- [Contact](${SITE_URL}/contact)
- [Status servicii și uptime](${SITE_URL}/status)
- [Resurse](${SITE_URL}/resurse)

## Website pe industrii

${INDUSTRIES.map((l) => `- [${l.metaTitle.replace(" · LUNAR", "")}](${SITE_URL}/${l.slug}): ${l.desc}`).join("\n")}

## Creare site pe orașe

${CITIES.map((l) => `- [${l.metaTitle.replace(" · LUNAR", "")}](${SITE_URL}/${l.slug}): ${l.desc}`).join("\n")}

## Site în rate și pe abonament

${RATE_PAGES.filter((p) => !p.group).map((p) => `- [${p.metaTitle.replace(" · LUNAR", "")}](${SITE_URL}/${p.slug}): ${p.desc}`).join("\n")}

## Servicii

${RATE_PAGES.filter((p) => p.group === "service").map((p) => `- [${p.metaTitle.replace(" · LUNAR", "")}](${SITE_URL}/${p.slug}): ${p.desc}`).join("\n")}

## Ghiduri

${RESOURCES.map((r) => `- [${r.title}](${SITE_URL}/resurse/${r.slug}): ${r.metaDesc}`).join("\n")}

## Întrebări frecvente

${faq}
`;
  return new Response(body, { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
