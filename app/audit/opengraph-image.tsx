import { ogImage, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "Audit site gratuit, de la LUNAR";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default function Image() {
  return ogImage({ kicker: "Audit site gratuit · LUNAR", title: "Audit site gratuit:", dim: "SEO, viteză și mobil în 60 de secunde." });
}
