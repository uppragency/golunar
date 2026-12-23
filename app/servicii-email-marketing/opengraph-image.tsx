import { ogImage, OG_SIZE, OG_TYPE } from "@/lib/og";

export const alt = "Servicii email marketing pentru magazine online · LUNAR";
export const size = OG_SIZE;
export const contentType = OG_TYPE;

export default async function Image() {
  return ogImage({ kicker: "Email marketing", title: "Emailuri care aduc comenzi,", dim: "nu doar deschideri.", foot: "golunar.ro" });
}
