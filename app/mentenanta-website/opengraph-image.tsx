import { ogImage, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "Mentenanță și securitate website · LUNAR";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  return ogImage({ kicker: "Mentenanță website", title: "Site-ul tău, la zi și în siguranță.", dim: "În fiecare lună.", foot: "golunar.ro" });
}
