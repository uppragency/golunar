/** Linkuri ușoare pentru footer (componentă client). Verificate la build față de lib/landings.ts. */
export const INDUSTRY_LINKS: [slug: string, label: string][] = [
  ["site-clinica-stomatologica", "Clinici stomatologice"],
  ["site-salon-infrumusetare", "Saloane de înfrumusețare"],
  ["site-restaurant", "Restaurante"],
  ["site-avocat", "Avocați"],
  ["site-firma-constructii", "Construcții și renovări"],
  ["site-firma-contabilitate", "Firme de contabilitate"],
];
export const CITY_LINKS: [slug: string, label: string][] = [
  ["creare-site-bucuresti", "București"],
  ["creare-site-cluj", "Cluj-Napoca"],
  ["creare-site-iasi", "Iași"],
  ["creare-site-timisoara", "Timișoara"],
  ["creare-site-constanta", "Constanța"],
  ["creare-site-brasov", "Brașov"],
];
/** Pagini locale doar pentru Google: publice și în sitemap, dar fără link din meniu, footer sau homepage. */
export const HIDDEN_LANDINGS: string[] = ["creare-site-chiajna", "creare-site-ilfov"];
