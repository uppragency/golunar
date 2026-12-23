/** Prețurile serviciului de email marketing (pagina /servicii-email-marketing și emailurile după discuție). */
export const EM = { minMonths: 3, from: 999, lunarOff: 0.1 } as const;
export const EM_PATH = "/servicii-email-marketing";

export type EmPlan = { id: string; name: string; sub: string; price: number; per: string; hot?: boolean; items: string[] };
/** Cele 3 abonamente lunare (decise de Andrei pe 23.12.2026). */
export const EM_PLANS: EmPlan[] = [
  {
    id: "start", name: "Start", sub: "Newsletter constant, pe calendar", price: 999, per: "pe lună, 12 campanii",
    items: ["3 campanii pe săptămână, 12 pe lună", "Text, design și segment pentru fiecare campanie", "Teste A/B pe subiect", "Verificarea livrabilității: SPF, DKIM, DMARC", "Raport lunar cu comenzile și venitul din email"],
  },
  {
    id: "crestere", name: "Creștere", sub: "Newsletter plus emailurile care vând singure", price: 1499, per: "pe lună, 12 campanii + 3 automatizări", hot: true,
    items: ["Tot ce include Start", "3 automatizări: bun venit, coș abandonat, produs vizualizat", "Configurarea automatizărilor inclusă", "Optimizarea lunară a automatizărilor", "Formular de abonare pe site"],
  },
  {
    id: "complet", name: "Complet", sub: "Tot canalul de email, administrat complet", price: 2299, per: "pe lună, până la 20 de campanii",
    items: ["Până la 5 campanii pe săptămână, aproximativ 20 pe lună", "Toate automatizările theMarketer: bun venit, coș abandonat, produs și categorie vizualizate, cross-sell, recomandare, reactivare, inactivitate", "Segmentare avansată: RFM, clienți fideli, inactivi, pe categorie", "Trimitere pe segmente, cu limită pe contact, ca lista să nu obosească", "Formulare și popup-uri, inclusiv la ieșire", "Program de loialitate și cereri de recenzie, dacă le folosești", "Raport lunar și discuție lunară de 30 de minute"],
  },
];
