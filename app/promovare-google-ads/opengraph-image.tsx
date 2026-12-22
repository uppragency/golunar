import { ogImage, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "Promovare Google Ads pentru firme · LUNAR";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  return ogImage({ kicker: "Promovare Google Ads", title: "Fiecare leu din Google Ads,", dim: "urmărit până la client.", foot: "golunar.ro" });
}
