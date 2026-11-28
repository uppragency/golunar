/** Explicații pentru emailul de audit: de ce contează fiecare verificare și cum se repară. */
export const AUDIT_COPY: Record<string, { why: string; fix: string }> = {
  https: {
    why: "Browserele afișează „Nesigur” lângă adresă, iar mulți vizitatori pleacă înainte să vadă pagina. Google preferă site-urile securizate.",
    fix: "Un certificat SSL gratuit (Let's Encrypt) și redirecționarea tuturor adreselor spre https. Durează sub o oră la majoritatea furnizorilor.",
  },
  status: {
    why: "Dacă pagina nu răspunde corect, nici vizitatorii, nici Google nu o pot vedea.",
    fix: "Verifică serverul și redirecționările. Pagina principală trebuie să răspundă cu codul 200.",
  },
  speed: {
    why: "Fiecare secundă de așteptare pierde vizitatori, mai ales pe telefon și pe date mobile.",
    fix: "Un hosting mai rapid, cache pe server și o rețea CDN aduc de obicei primul răspuns sub 500 ms.",
  },
  viewport: {
    why: "Pe telefon pagina apare micșorată și trebuie mărită cu degetele. Majoritatea vizitatorilor vin de pe mobil.",
    fix: "O singură linie în cod (meta viewport), plus verificarea că designul se adaptează pe ecrane mici.",
  },
  title: {
    why: "Titlul este textul albastru pe care îl vede clientul în Google. Decide dacă dă click pe tine sau pe concurent.",
    fix: "30–60 de caractere, cu ce oferi și unde: de exemplu „Cosmetice naturale handmade | Numele firmei”. Fiecare pagină cu titlul ei.",
  },
  desc: {
    why: "Descrierea apare sub titlu în Google. Fără una bună, Google alege singur un text, de multe ori nepotrivit.",
    fix: "120–160 de caractere care spun beneficiul și îndeamnă la click, scrise separat pentru fiecare pagină importantă.",
  },
  h1: {
    why: "H1 este titlul principal al paginii. Google îl folosește ca să înțeleagă subiectul paginii.",
    fix: "Un singur H1 pe pagină, care spune clar ce oferi. Restul titlurilor devin H2 și H3.",
  },
  lang: {
    why: "Fără limba declarată, Google și cititoarele de ecran pot interpreta greșit textul.",
    fix: "Atributul lang=\"ro\" în codul paginii. O modificare de un minut.",
  },
  canonical: {
    why: "Fără adresă canonică, aceeași pagină poate apărea în Google la mai multe adrese, iar pozițiile se împart între ele.",
    fix: "O etichetă canonical pe fiecare pagină, care indică adresa principală.",
  },
  og: {
    why: "Când cineva trimite linkul pe WhatsApp sau Facebook, apare fără imagine și fără titlu, deci primește mai puține click-uri.",
    fix: "Etichete Open Graph cu titlu, descriere și o imagine de 1200 × 630 px.",
  },
  schema: {
    why: "Datele structurate spun direct lui Google și asistenților AI ce ești: firmă, produse, prețuri, recenzii. Fără ele, rezultatele tale arată mai sărac.",
    fix: "Cod Schema.org pentru firmă (Organization sau LocalBusiness) și, la magazine, pentru fiecare produs (Product, cu preț și stoc).",
  },
  alt: {
    why: "Textul alternativ descrie imaginile pentru Google Imagini și pentru persoanele cu deficiențe de vedere.",
    fix: "O descriere scurtă și concretă pentru fiecare imagine de produs sau serviciu.",
  },
  index: {
    why: "Pagina are o etichetă care îi cere lui Google să nu o afișeze. Practic, site-ul nu există în căutări.",
    fix: "Scoate eticheta noindex de pe paginile publice. E cea mai urgentă problemă din listă.",
  },
  content: {
    why: "Google are nevoie de text ca să înțeleagă pentru ce căutări să te arate. O pagină cu foarte puțin text concurează greu.",
    fix: "Câteva paragrafe utile: ce oferi, pentru cine, unde, de ce tu. Răspunsuri la întrebările frecvente ale clienților.",
  },
};

/** O frază de concluzie, după scorul SEO și numărul de probleme. */
export function auditVerdict(seo: number | null, failed: number, perf: number | null) {
  const speed = perf != null && perf < 50 ? " Viteza pe telefon este punctul cel mai slab și merită tratată prima." : "";
  if (failed === 0) return `Site-ul trece toate verificările tehnice de bază.${speed} Diferența o vor face designul și textele, pe care le analizăm în raportul complet.`;
  if ((seo ?? 0) >= 85) return `Site-ul are o bază tehnică bună. Am găsit ${failed} ${failed === 1 ? "lucru" : "lucruri"} de corectat, majoritatea rapide.${speed}`;
  const n = failed === 1 ? "o problemă tehnică" : `${failed} probleme tehnice`;
  if ((seo ?? 0) >= 60) return `Site-ul funcționează, dar ${n} ${failed === 1 ? "îl face" : "îl fac"} mai greu de găsit în Google decât ar putea fi.${speed}`;
  return `Site-ul are ${n} care ${failed === 1 ? "îl ține" : "îl țin"} departe de primele rezultate din Google. Vestea bună: ${failed === 1 ? "se poate repara" : "toate se pot repara"}.${speed}`;
}
