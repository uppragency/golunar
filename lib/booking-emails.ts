import "server-only";
import { SITE_URL } from "@/lib/env";
import { layout, esc } from "@/lib/email";
import { EM, EM_PLANS, EM_PATH } from "@/lib/email-marketing";
import { MT, MT_ITEMS, MT_PATH } from "@/lib/mentenanta";
import { SERVICES, fmtDayYear, fmtTime, fmtWhen, googleCalUrl, type Service } from "@/lib/booking";

export { MEET_URL, PHONE, WHATSAPP, telUrl, waUrl } from "@/lib/booking-contact";
import { MEET_URL, PHONE, telUrl, waUrl } from "@/lib/booking-contact";

export type BookingJob = {
  id: string; kind: "confirm" | "r24h" | "r2h" | "r10m" | "post" | "n1" | "n2" | "n3" | "n4"; send_at: string; booking_id: string; service: Service;
  starts_at: string; ends_at: string; name: string; email: string; phone?: string | null; company?: string | null; website?: string | null; goal?: string | null; budget?: string | null; notes?: string | null;
};

export const KIND_LABEL: Record<BookingJob["kind"], string> = {
  confirm: "Confirmare", r24h: "Memento 24h", r2h: "Memento 2h", r10m: "Memento 10 min", post: "Prețuri (30 min după)",
  n1: "Follow-up 1", n2: "Follow-up 2", n3: "Follow-up 3", n4: "Follow-up 4",
};

const p = (s: string) => `<p style="margin:0 0 14px">${s}</p>`;
const first = (n: string) => esc(n.trim().split(/\s+/)[0] || "");
const utm = (c: string) => `utm_source=email&utm_medium=booking&utm_campaign=${c}`;
const EM_URL = (c: string) => `${SITE_URL}${EM_PATH}?${utm(c)}`;
const ADS_URL = (c: string) => `${SITE_URL}/promovare-google-ads?${utm(c)}`;
const CASE_URL = (c: string) => `${SITE_URL}/promovare-google-ads/studii-de-caz/congres-longevitate?${utm(c)}`;

const box = (rows: [string, string][]) =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border:1px solid #3A2418;border-radius:18px;background:#1A1310"><tr><td style="padding:18px 20px">${rows
    .map(([k, v], i) => `<p style="margin:${i ? "10px" : "0"} 0 0;font-size:13px;color:#8C8C93">${esc(k)}</p><p style="margin:2px 0 0;font-size:16px;color:#F5F5F6;font-weight:600">${v}</p>`)
    .join("")}</td></tr></table>`;

const links = (items: [string, string][]) =>
  `<p style="margin:4px 0 16px">${items.filter(([, u]) => u).map(([t, u]) => `<a href="${u}" style="display:inline-block;margin:0 8px 8px 0;padding:9px 16px;border:1px solid #3F3F46;border-radius:999px;color:#F5F5F6;text-decoration:none;font-size:14px">${t}</a>`).join("")}</p>`;

const priceTable = () =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border:1px solid #3A2418;border-radius:18px;background:#1A1310">
<tr><td style="padding:18px 20px;border-bottom:1px solid #2A1F19"><p style="margin:0;font-size:13px;color:#FF7A45">Recomandat</p><p style="margin:4px 0 0;font-size:16px;color:#F5F5F6;font-weight:600">Abonament Google Ads · 1.280 lei pe lună</p><p style="margin:4px 0 0;font-size:14px;color:#C4C4CA">Până la 3 campanii, configurarea tehnică inclusă (economisești 399 lei), verificare zilnică în primele 14 zile, raport săptămânal și lunar.</p></td></tr>
<tr><td style="padding:18px 20px;border-bottom:1px solid #2A1F19"><p style="margin:0;font-size:16px;color:#F5F5F6;font-weight:600">Campanie separată · 499 lei pe lună</p><p style="margin:4px 0 0;font-size:14px;color:#C4C4CA">O campanie de orice tip, plus configurarea analitică și tehnică o singură dată: 399 lei.</p></td></tr>
<tr><td style="padding:14px 20px"><p style="margin:0;font-size:13px;color:#8C8C93">Perioadă minimă 3 luni, apoi renunți lunar. Bugetul de reclame îl plătești direct la Google, fără procent pentru noi. Clienții cu website LUNAR au 10% reducere. Prețuri finale, fără TVA adăugat.</p></td></tr></table>`;

const lei = (n: number) => `${n.toLocaleString("ro-RO")} lei`;
const emPriceTable = () =>
  `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border:1px solid #3A2418;border-radius:18px;background:#1A1310">${EM_PLANS.map((pl) =>
    `<tr><td style="padding:18px 20px;border-bottom:1px solid #2A1F19">${pl.hot ? `<p style="margin:0;font-size:13px;color:#FF7A45">Recomandat</p>` : ""}<p style="margin:4px 0 0;font-size:16px;color:#F5F5F6;font-weight:600">${pl.name} · ${lei(pl.price)} pe lună</p><p style="margin:4px 0 0;font-size:14px;color:#C4C4CA">${esc(pl.items.slice(0, 3).join(". "))}.</p></td></tr>`).join("")}
<tr><td style="padding:14px 20px"><p style="margin:0;font-size:13px;color:#8C8C93">Perioadă minimă ${EM.minMonths} luni, apoi renunți lunar. Platforma de email o plătești direct, contul rămâne al tău. Clienții cu website LUNAR au 10% reducere. Prețuri finale, fără TVA adăugat.</p></td></tr></table>`;

const MT_URL = (c: string) => `${SITE_URL}${MT_PATH}?${utm(c)}`;
const contactBlock = (campaign: string, page: "ads" | "em" | "mt" = "ads") => {
  const items: [string, string][] = [];
  if (PHONE) items.push([`Sună-ne: ${esc(PHONE)}`, telUrl()], ["Scrie-ne pe WhatsApp", waUrl()]);
  items.push(page === "em" ? ["Vezi pagina Email marketing", EM_URL(campaign)] : page === "mt" ? ["Vezi pagina Mentenanță website", MT_URL(campaign)] : ["Vezi pagina Google Ads", ADS_URL(campaign)]);
  return links(items) + p(`Sau răspunde direct la acest email cu <b style="color:#F5F5F6">„Da, începem”</b> și te sunăm noi.`);
};

const meetBtn = () => (MEET_URL ? { cta: "Intră în Google Meet", ctaUrl: MEET_URL } : {});
const calLinks = (j: BookingJob) => {
  const s = new Date(j.starts_at), e = new Date(j.ends_at);
  const svc = SERVICES[j.service] ?? SERVICES["google-ads"];
  return links([
    ["Adaugă în Google Calendar", googleCalUrl({ start: s, end: e, title: `LUNAR · ${svc.title}`, details: `Link Google Meet: ${MEET_URL}`, location: MEET_URL })],
    ["Apple Calendar / Outlook", `${SITE_URL}/api/programare/ics?s=${encodeURIComponent(j.starts_at)}&v=${j.service}`],
  ]);
};

export function renderBooking(j: BookingJob, unsubPage?: string): { subject: string; html: string } {
  const s = new Date(j.starts_at), e = new Date(j.ends_at);
  const when = fmtWhen(s, e);
  const hour = fmtTime(s);
  const name = first(j.name);
  const hi = name ? `Bună, ${name},` : "Bună,";
  const svc = SERVICES[j.service] ?? SERVICES["google-ads"];
  const meetRow: [string, string] = ["Link Google Meet", MEET_URL ? `<a href="${MEET_URL}" style="color:#FF7A45">${esc(MEET_URL.replace(/^https?:\/\//, ""))}</a>` : "Îl primești pe email înainte de discuție"];
  const followFoot = `Primești acest email pentru că ai programat o discuție cu LUNAR. Nu mai vrei emailuri despre Google Ads? <a href="${unsubPage ?? `${SITE_URL}/dezabonare`}" style="color:#8C8C93">Dezabonează-te</a>.`;
  const serviceFoot = "Primești acest email pentru că ai programat o discuție cu LUNAR. Vrei altă oră? Răspunde la acest email sau scrie-ne pe WhatsApp.";

  if (j.service === "mentenanta" && ["post", "n1", "n2", "n3", "n4"].includes(j.kind)) {
    return mtFollow(j.kind as "post" | "n1" | "n2" | "n3" | "n4", hi, name, followFoot.replace("despre Google Ads", "despre mentenanța site-ului"));
  }
  if (j.service === "email-marketing" && ["post", "n1", "n2", "n3", "n4"].includes(j.kind)) {
    const emFoot = followFoot.replace("despre Google Ads", "despre email marketing");
    return emFollow(j.kind as "post" | "n1" | "n2" | "n3" | "n4", hi, name, emFoot);
  }
  switch (j.kind) {
    case "confirm":
      return {
        subject: `Confirmat: discuția LUNAR, ${fmtDayYear(s)}, ora ${hour}`,
        html: layout({
          preheader: `Ne vedem pe Google Meet, ${when}.`, eyebrow: "Programare confirmată", title: "Ne vedem pe Google Meet.", titleDim: when,
          body: p(hi) + p(`Mulțumim! Discuția de 20 de minute despre ${svc.short === "Google Ads" ? "promovarea prin Google Ads" : svc.short === "Email marketing" ? "email marketing" : svc.short === "Mentenanță website" ? "mentenanța și securitatea site-ului" : "website-ul tău"} este confirmată.`) +
            box([["Când", esc(when)], meetRow, ["Durata", "20 de minute"]]) + calLinks(j) +
            p(j.service === "mentenanta" ? "Ca să profităm la maximum de cele 20 de minute, pregătește dacă poți: adresa site-ului și cine l-a făcut. Nu ne trimite parole pe email; accesul îl cerem în siguranță după discuție." : j.service === "email-marketing" ? "Ca să profităm la maximum de cele 20 de minute, pregătește dacă poți: platforma de email pe care o folosești, mărimea listei și câteva emailuri trimise recent." : j.service === "website" ? "Ca să profităm la maximum de cele 20 de minute, pregătește dacă poți: site-ul actual, câteva site-uri care îți plac și ce vrei să vândă site-ul." : "Ca să profităm la maximum de cele 20 de minute, pregătește dacă poți: site-ul, ce servicii vrei să promovezi, zona în care lucrezi și bugetul aproximativ.") +
            p("Îți trimitem un memento cu o zi, cu 2 ore și cu 10 minute înainte."),
          ...meetBtn(), foot: serviceFoot,
        }),
      };
    case "r24h":
      return {
        subject: `Mâine la ${hour}: discuția despre ${svc.short}`,
        html: layout({ preheader: `Mâine, ora ${hour}, pe Google Meet.`, eyebrow: "Memento", title: `Mâine la ${hour}.`, titleDim: "Ne vedem pe Google Meet.",
          body: p(hi) + p(`Îți reamintim de discuția noastră de mâine, ${esc(when)}.`) + box([meetRow]) + p("Dacă nu mai poți, răspunde la acest email și găsim altă oră."), ...meetBtn(), foot: serviceFoot }),
      };
    case "r2h":
      return {
        subject: `În 2 ore: discuția LUNAR, ora ${hour}`,
        html: layout({ preheader: `Azi la ${hour}, pe Google Meet.`, eyebrow: "Memento", title: `Azi la ${hour}.`, titleDim: "În aproximativ 2 ore.",
          body: p(hi) + p("Ne vedem în curând. Linkul de intrare e mai jos, îl poți deschide de pe telefon sau de pe calculator.") + box([meetRow]), ...meetBtn(), foot: serviceFoot }),
      };
    case "r10m":
      return {
        subject: `Începem în 10 minute`,
        html: layout({ preheader: `Intră pe Google Meet la ${hour}.`, eyebrow: "Începem", title: "Începem în 10 minute.", titleDim: `Ora ${hour}, pe Google Meet.`,
          body: p(hi) + p("Apasă butonul de mai jos ca să intri. Dacă vezi mesajul „Cere să participi”, te primim noi imediat."), ...meetBtn(), foot: serviceFoot }),
      };
    case "post":
      return {
        subject: "Mulțumim pentru discuție. Prețurile Google Ads, pe scurt",
        html: layout({ preheader: "Ce include abonamentul, cât costă și cum începem.", eyebrow: "După discuție", title: "Mulțumim pentru discuție.", titleDim: "Iată prețurile, pe scurt.",
          body: p(hi) + p("Îți mulțumim pentru timpul acordat. Cum am promis, îți trimitem prețurile pentru administrarea Google Ads, ca să le ai la îndemână.") + priceTable() +
            p("Dacă vrei să trecem la pasul următor, analizăm piața și lansăm campaniile în 5 zile lucrătoare de la start.") + contactBlock("post"),
          foot: followFoot }),
      };
    case "n1":
      return {
        subject: `${name ? `${name}, ` : ""}te-ai mai gândit la campaniile Google Ads?`,
        html: layout({ preheader: "O săptămână de la discuția noastră.", eyebrow: "Revenim", title: "Te-ai mai gândit?", titleDim: "A trecut o săptămână de la discuție.",
          body: p(hi) + p("Revenim scurt după discuția de săptămâna trecută. Ai pornit deja campaniile, cu noi sau cu altcineva? Dacă da, ne bucurăm. Dacă nu, încă te putem ajuta.") +
            p(`Ca exemplu: pentru Congresul Internațional de Longevitate am adus <b style="color:#F5F5F6">1.161 de conversii în 9 zile, la 1,33 lei conversia</b>. <a href="${CASE_URL("n1")}" style="color:#FF7A45">Vezi studiul de caz</a>.`) + contactBlock("n1"),
          foot: followFoot }),
      };
    case "n2":
      return {
        subject: "Piața se mișcă. Concurenții tăi licitează acum",
        html: layout({ preheader: "Fiecare săptămână fără reclame e o săptămână în care clienții aleg pe altcineva.", eyebrow: "Revenim", title: "Piața se mișcă.", titleDim: "Concurenții tăi licitează acum.",
          body: p(hi) + p("Cât timp campaniile tale nu rulează, clienții care te caută pe Google aleg dintre cei care apar. De multe ori, chiar concurenții tăi direcți.") +
            p("Vestea bună: nu ai nevoie de un buget mare ca să intri în joc. Începem cu o singură campanie Search, pe căutările cu cea mai clară intenție, și creștem doar ce aduce cereri.") + contactBlock("n2"),
          foot: followFoot }),
      };
    case "n3":
      return {
        subject: "Hai să-ți aducem clienți, nu doar clicuri",
        html: layout({ preheader: "Raportăm cereri și apeluri, nu afișări.", eyebrow: "Revenim", title: "Clienți, nu doar clicuri.", titleDim: "Așa arată o lună cu noi.",
          body: p(hi) + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px">${[
            ["Zilele 1–5", "Analiză, măsurarea conversiilor, campaniile pornesc."],
            ["Zilele 6–14", "Verificăm zilnic căutările și blocăm ce consumă bani fără clienți."],
            ["Ziua 15", "Prima optimizare mare, pe date reale."],
            ["Ziua 30", "Raport lunar: ce a mers, ce am oprit, cât a costat o cerere."],
          ].map(([d, t]) => `<tr><td valign="top" style="padding:8px 12px 8px 0;width:86px;color:#FF7A45;font-size:13px">${d}</td><td style="padding:8px 0;color:#C4C4CA;font-size:14px">${t}</td></tr>`).join("")}</table>` +
            p("Contul Google Ads rămâne pe firma ta, iar fiecare raport spune ce am schimbat și de ce.") + contactBlock("n3"),
          foot: followFoot }),
      };
    case "n4":
      return {
        subject: "Ultimul nostru mesaj despre Google Ads",
        html: layout({ preheader: "Nu mai insistăm, dar ușa rămâne deschisă.", eyebrow: "Ultimul mesaj", title: "Nu mai insistăm.", titleDim: "Dar ușa rămâne deschisă.",
          body: p(hi) + p("Acesta e ultimul email din partea noastră despre campaniile Google Ads. Înțelegem dacă momentul nu e potrivit acum.") +
            p("Când vrei să pornim, ne scrii sau ne suni și în 5 zile lucrătoare campaniile tale sunt live. Prețurile rămân aceleași: 499 lei pe lună pentru o campanie sau 1.280 lei pe lună pentru până la 3 campanii.") + contactBlock("n4"),
          foot: followFoot }),
      };
  }
}

/** Notificarea internă pentru o programare nouă. */
export function adminBooking(j: Omit<BookingJob, "id" | "kind" | "send_at">) {
  const s = new Date(j.starts_at), e = new Date(j.ends_at);
  const rows: [string, string | null | undefined][] = [["Când", fmtWhen(s, e)], ["Serviciu", (SERVICES[j.service] ?? SERVICES["google-ads"]).short], ["Nume", j.name], ["Firmă", j.company], ["Email", j.email], ["Telefon", j.phone], ["Obiectiv", j.goal], ["Buget", j.budget], ["Site", j.website], ["Detalii", j.notes]];
  return layout({
    preheader: `${j.company || j.name} · ${fmtWhen(s, e)}`, eyebrow: "Programare nouă", title: j.company || j.name, titleDim: fmtWhen(s, e),
    body: `<table role="presentation" cellpadding="0" cellspacing="0" style="width:100%;font-size:14px">${rows.filter(([, v]) => v).map(([k, v]) => `<tr><td style="padding:8px 0;border-top:1px solid #232327;color:#8C8C93;width:110px">${k}</td><td style="padding:8px 0;border-top:1px solid #232327;color:#F5F5F6">${esc(String(v))}</td></tr>`).join("")}</table>`,
    cta: "Deschide în admin", ctaUrl: `${SITE_URL}/admin/lead-uri/google-ads${j.service === "google-ads" ? "" : `?v=${j.service}`}`, foot: "Notificare internă LUNAR.",
  });
}

/** Email unic cu prețurile Google Ads, cerut din popup-ul de ieșire de pe pagina Google Ads. Fără follow-up. */
export function pricesEmail(): { subject: string; html: string } {
  return {
    subject: "Prețurile LUNAR pentru Google Ads",
    html: layout({
      preheader: "Abonament de la 1.280 lei pe lună sau o campanie la 499 lei pe lună, fără procent din buget.",
      eyebrow: "Prețuri Google Ads", title: "Prețurile pentru Google Ads.", titleDim: "Fix pe lună, fără procent din buget.",
      body: p("Bună,") + p("Mai jos ai prețurile pentru administrarea Google Ads, așa cum le-ai cerut pe golunar.ro.") + priceTable() +
        p("Nu știi ce variantă ți se potrivește? Într-o discuție gratuită de 20 de minute îți spunem ce campanii au sens și cât costă o cerere în domeniul tău.") +
        contactBlock("exit-preturi"),
      cta: "Programează discuția gratuită", ctaUrl: `${ADS_URL("exit-preturi")}#programare`,
      foot: "Primești acest email pentru că ai cerut prețurile pe golunar.ro. Nu îți trimitem alte emailuri pe baza acestei cereri.",
    }),
  };
}

/** Emailurile de după discuție pentru email marketing: prețuri la 30 de minute, apoi 4 follow-up-uri săptămânale. */
function emFollow(kind: "post" | "n1" | "n2" | "n3" | "n4", hi: string, name: string, foot: string) {
  switch (kind) {
    case "post":
      return { subject: "Mulțumim pentru discuție. Prețurile pentru email marketing", html: layout({ preheader: "Ce include abonamentul, cât costă și cum începem.", eyebrow: "După discuție", title: "Mulțumim pentru discuție.", titleDim: "Iată prețurile, pe scurt.",
        body: p(hi) + p("Îți mulțumim pentru timpul acordat. Cum am promis, îți trimitem prețurile pentru email marketing, ca să le ai la îndemână.") + emPriceTable() +
          p("Dacă vrei să pornim, în prima săptămână verificăm livrabilitatea și lista, apoi pornim automatizările care aduc comenzi fără să trimiți nimic manual.") + contactBlock("em-post", "em"), foot }) };
    case "n1":
      return { subject: `${name ? `${name}, ` : ""}te-ai mai gândit la emailurile magazinului?`, html: layout({ preheader: "O săptămână de la discuția noastră.", eyebrow: "Revenim", title: "Te-ai mai gândit?", titleDim: "A trecut o săptămână de la discuție.",
        body: p(hi) + p("Revenim scurt după discuția de săptămâna trecută. Ca exemplu: la un magazin de bijuterii, automatizările pornite de noi au adus <b style=\"color:#F5F5F6\">63% din venitul din email cu doar 16% din emailurile trimise</b>.") + contactBlock("em-n1", "em"), foot }) };
    case "n2":
      return { subject: "Lista ta de abonați e cel mai ieftin canal de vânzare", html: layout({ preheader: "Nu plătești pe click pentru oamenii care te cunosc deja.", eyebrow: "Revenim", title: "Cel mai ieftin canal.", titleDim: "Oamenii care te cunosc deja.",
        body: p(hi) + p("La Google sau pe Facebook plătești de fiecare dată când aduci un om pe site. Abonații tăi sunt deja acolo: un email bun către ei costă cât platforma, nu cât un click.") +
          p("Începem cu emailul de bun venit și cu cel pentru coșul abandonat. Sunt cele două automatizări care aduc cel mai repede comenzi.") + contactBlock("em-n2", "em"), foot }) };
    case "n3":
      return { subject: "Cum arată prima lună de email marketing cu noi", html: layout({ preheader: "Livrabilitate, automatizări, primele campanii, raport.", eyebrow: "Revenim", title: "Prima lună, concret.", titleDim: "Ce facem săptămână de săptămână.",
        body: p(hi) + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px">${[
          ["Săptămâna 1", "Livrabilitate (SPF, DKIM, DMARC), curățarea listei, segmentele de bază."],
          ["Săptămâna 2", "Automatizările: bun venit, coș abandonat, produs vizualizat."],
          ["Săptămânile 3–4", "Primele campanii din calendar, cu teste pe subiect."],
          ["Ziua 30", "Raport: comenzi și venit din email, ce am învățat, planul pe luna următoare."],
        ].map(([d, t]) => `<tr><td valign="top" style="padding:8px 12px 8px 0;width:110px;color:#FF7A45;font-size:13px">${d}</td><td style="padding:8px 0;color:#C4C4CA;font-size:14px">${t}</td></tr>`).join("")}</table>` + contactBlock("em-n3", "em"), foot }) };
    case "n4":
      return { subject: "Ultimul nostru mesaj despre email marketing", html: layout({ preheader: "Nu mai insistăm, dar ușa rămâne deschisă.", eyebrow: "Ultimul mesaj", title: "Nu mai insistăm.", titleDim: "Dar ușa rămâne deschisă.",
        body: p(hi) + p("Acesta e ultimul email din partea noastră despre email marketing. Înțelegem dacă momentul nu e potrivit acum.") +
          p(`Când vrei să pornim, ne scrii sau ne suni. Prețurile rămân aceleași: de la ${lei(EM_PLANS[0].price)} pe lună, cu 12 campanii.`) + contactBlock("em-n4", "em"), foot }) };
  }
}

/** Emailurile de după discuție pentru mentenanță website: prețul la 30 de minute, apoi 4 follow-up-uri săptămânale. */
function mtFollow(kind: "post" | "n1" | "n2" | "n3" | "n4", hi: string, name: string, foot: string) {
  const box = `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:6px 0 18px;border:1px solid #3A2418;border-radius:18px;background:#1A1310"><tr><td style="padding:18px 20px"><p style="margin:0;font-size:16px;color:#F5F5F6;font-weight:600">Mentenanță și securitate website · ${lei(MT.price)} pe lună</p><ul style="margin:10px 0 0;padding-left:18px;color:#C4C4CA;font-size:14px;line-height:1.6">${MT_ITEMS.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><p style="margin:12px 0 0;font-size:13px;color:#8C8C93">Fără perioadă minimă, renunți lunar. Prețuri finale, fără TVA adăugat.</p></td></tr></table>`;
  switch (kind) {
    case "post":
      return { subject: "Mulțumim pentru discuție. Prețul pentru mentenanța site-ului", html: layout({ preheader: `Mentenanță și securitate website, ${lei(MT.price)} pe lună.`, eyebrow: "După discuție", title: "Mulțumim pentru discuție.", titleDim: "Iată ce include mentenanța.",
        body: p(hi) + p("Îți mulțumim pentru timpul acordat. Cum am promis, îți trimitem ce include mentenanța și cât costă.") + box +
          p("Dacă vrei să pornim, prima săptămână e un audit complet: facem un backup, verificăm versiunile, pluginurile și securitatea și îți spunem ce am găsit.") + contactBlock("mt-post", "mt"), foot }) };
    case "n1":
      return { subject: `${name ? `${name}, ` : ""}când a fost actualizat ultima dată site-ul?`, html: layout({ preheader: "O săptămână de la discuția noastră.", eyebrow: "Revenim", title: "Te-ai mai gândit?", titleDim: "A trecut o săptămână de la discuție.",
        body: p(hi) + p("Revenim scurt după discuția de săptămâna trecută. Cele mai multe site-uri sparte pe care le vedem nu au fost atacate țintit: aveau un plugin vechi, cu o breșă cunoscută, pe care un robot a găsit-o automat.") + contactBlock("mt-n1", "mt"), foot }) };
    case "n2":
      return { subject: "Ai un backup al site-ului care nu e pe același server?", html: layout({ preheader: "Backup-ul de pe același server dispare odată cu site-ul.", eyebrow: "Revenim", title: "Backup-ul contează", titleDim: "doar dacă îl poți folosi.",
        body: p(hi) + p("Multe găzduiri fac backup pe același server cu site-ul. Dacă serverul are o problemă sau site-ul e spart, dispare și backup-ul. În mentenanță păstrăm copiile separat și verificăm că pot fi restaurate.") + contactBlock("mt-n2", "mt"), foot }) };
    case "n3":
      return { subject: "Cum arată prima lună de mentenanță cu noi", html: layout({ preheader: "Audit, securizare, monitorizare, raport.", eyebrow: "Revenim", title: "Prima lună, concret.", titleDim: "Ce facem săptămână de săptămână.",
        body: p(hi) + `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:4px 0 16px">${[
          ["Săptămâna 1", "Backup complet și audit: versiuni, pluginuri, securitate, viteză."],
          ["Săptămâna 2", "Actualizările întârziate, aplicate în siguranță, și securizarea site-ului."],
          ["Săptămânile 3–4", "Monitorizarea pornește, verificăm formularele și viteza."],
          ["Ziua 30", "Primul raport: ce am actualizat, ce am verificat, ce recomandăm."],
        ].map(([d, t]) => `<tr><td valign="top" style="padding:8px 12px 8px 0;width:110px;color:#FF7A45;font-size:13px">${d}</td><td style="padding:8px 0;color:#C4C4CA;font-size:14px">${t}</td></tr>`).join("")}</table>` + contactBlock("mt-n3", "mt"), foot }) };
    case "n4":
      return { subject: "Ultimul nostru mesaj despre mentenanța site-ului", html: layout({ preheader: "Nu mai insistăm, dar ușa rămâne deschisă.", eyebrow: "Ultimul mesaj", title: "Nu mai insistăm.", titleDim: "Dar ușa rămâne deschisă.",
        body: p(hi) + p("Acesta e ultimul email din partea noastră despre mentenanță. Înțelegem dacă momentul nu e potrivit acum.") +
          p(`Dacă site-ul are o problemă sau vrei să pornim, ne scrii sau ne suni. Prețul rămâne ${lei(MT.price)} pe lună, fără perioadă minimă.`) + contactBlock("mt-n4", "mt"), foot }) };
  }
}
