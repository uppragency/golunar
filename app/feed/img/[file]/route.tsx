import { ADDONS, PLANS, type AddonCode, type PlanCode } from "@/lib/plans";
import { productImage } from "@/lib/og";

/** Imagini de produs pentru feed: /feed/img/essential.png, /feed/img/brand.png etc. */
export const dynamic = "force-static";

export function generateStaticParams() {
  return [...Object.keys(PLANS), ...Object.keys(ADDONS)].map((k) => ({ file: `${k}.png` }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const id = (await params).file.replace(/\.png$/, "");
  const fmt = (n: number) => n.toLocaleString("ro-RO");
  if (id in PLANS) {
    const p = PLANS[id as PlanCode];
    return productImage({ kicker: "Website pe abonament", title: `Plan ${p.name}`, price: fmt(p.ron), note: id === "essential" ? "Prima lună 4,99 lei · al tău după 12 plăți" : "Fără taxă de creare · al tău după 12 plăți" });
  }
  if (id in ADDONS) {
    const a = ADDONS[id as AddonCode];
    return productImage({ kicker: "Opțiune pentru website", title: a.name, price: fmt(a.ron), note: "Se adaugă la orice plan LUNAR" });
  }
  return new Response("Not found", { status: 404 });
}
