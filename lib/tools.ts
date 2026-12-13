/** Uneltele gratuite LUNAR: folosite în hub-ul /unelte, în Resurse și în llms.txt. */
export type Tool = { href: string; title: string; excerpt: string; meta: string };

export const TOOLS: Tool[] = [
  { href: "/audit", title: "Audit site gratuit", excerpt: "Viteza pe mobil, SEO tehnic și ce merită reparat întâi, în 60 de secunde. Raportul complet vine pe email.", meta: "1 min · rezultat pe loc" },
  { href: "/unelte/link-recenzii-google", title: "Link și cod QR pentru recenzii Google", excerpt: "Linkul direct de recenzie, codul QR de printat și mesaje gata de trimis clienților.", meta: "2 min · descarci QR-ul" },
  { href: "/unelte/previzualizare-google", title: "Previzualizare în Google", excerpt: "Vezi cum apar titlul și descrierea paginii tale în rezultatele Google, pe mobil și pe desktop.", meta: "1 min · fără cont" },
  { href: "/unelte/semnatura-email", title: "Generator de semnătură de email", excerpt: "Semnătură profesională pentru Gmail, Outlook și Apple Mail, cu logo, telefon și culorile firmei.", meta: "2 min · copiezi și lipești" },
  { href: "/unelte/verificare-accesibilitate", title: "Verificare accesibilitate site", excerpt: "Scorul de accesibilitate și problemele explicate simplu: contrast, texte alternative, etichete, navigare.", meta: "1 min · rezultat pe loc" },
  { href: "/unelte/verificare-indexare-google", title: "De ce nu apare site-ul meu în Google?", excerpt: "Verifică ce blochează indexarea: noindex, robots.txt, sitemap, adresa canonică, redirecționări și HTTPS.", meta: "30 sec · rezultat pe loc" },
  { href: "/unelte/apari-in-chatgpt", title: "Apari în ChatGPT?", excerpt: "Verifică dacă ChatGPT, Perplexity, Claude și Gemini pot citi site-ul tău și ce le lipsește ca să te citeze.", meta: "30 sec · rezultat pe loc" },
  { href: "/unelte/verificare-email-spam", title: "De ce ajung emailurile în spam?", excerpt: "Verifică SPF, DKIM, DMARC și MX pentru domeniul firmei și afli exact ce trebuie reparat.", meta: "10 sec · fără cont" },
  { href: "/unelte/link-whatsapp", title: "Generator de link WhatsApp", excerpt: "Link cu mesaj precompletat, cod QR de printat și buton plutitor gata de pus pe site.", meta: "1 min · copiezi și lipești" },
  { href: "/unelte/calculator-google-ads", title: "Calculator Google Ads", excerpt: "Din buget afli clicurile, cererile, clienții noi și cât te costă fiecare client.", meta: "1 min · în lei" },
  { href: "/unelte/calendar-marketing-2027", title: "Calendar de marketing 2027", excerpt: "Sărbătorile legale, zilele comerciale și sezoanele pe industrii, cu ce pregătești și când.", meta: "de salvat · actualizat 2026" },
];
