import { ogImageSize, ogContentType, renderOgImage } from "../lib/og-image";

export const dynamic = "force-static";
export const size = ogImageSize;
export const contentType = ogContentType;
export const alt = "Menu & Prices — Coffee Planet Karachi";

export default async function Image() {
  return renderOgImage({ pageName: "Menu & Prices", tagline: "Coffee Planet Karachi" });
}
