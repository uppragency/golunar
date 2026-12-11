/** Uneltele gratuite LUNAR: folosite în hub-ul /unelte, în Resurse și în llms.txt. */
export type Tool = { href: string; title: string; excerpt: string; meta: string };

export const TOOLS: Tool[] = [
  { href: "/audit", title: "Audit site gratuit", excerpt: "Viteza pe mobil, SEO tehnic și ce merită reparat întâi, în 60 de secunde. Raportul complet vine pe email.", meta: "1 min · rezultat pe loc" },
  { href: "/unelte/link-recenzii-google", title: "Link și cod QR pentru recenzii Google", excerpt: "Linkul direct de recenzie, codul QR de printat și mesaje gata de trimis clienților.", meta: "2 min · descarci QR-ul" },
  { href: "/unelte/previzualizare-google", title: "Previzualizare în Google", excerpt: "Vezi cum apar titlul și descrierea paginii tale în rezultatele Google, pe mobil și pe desktop.", meta: "1 min · fără cont" },
  { href: "/unelte/semnatura-email", title: "Generator de semnătură de email", excerpt: "Semnătură profesională pentru Gmail, Outlook și Apple Mail, cu logo, telefon și culorile firmei.", meta: "2 min · copiezi și lipești" },
  { href: "/unelte/verificare-accesibilitate", title: "Verificare accesibilitate site", excerpt: "Scorul de accesibilitate și problemele explicate simplu: contrast, texte alternative, etichete, navigare.", meta: "1 min · rezultat pe loc" },
];
