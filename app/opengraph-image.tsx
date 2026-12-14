import { ogImageSize, ogContentType, renderOgImage } from "./lib/og-image";

export const dynamic = "force-static";
export const size = ogImageSize;
export const contentType = ogContentType;
export const alt = "Coffee Planet Karachi — Specialty Coffee in DHA Phase 8";

export default async function Image() {
  return renderOgImage({
    pageName: "Coffee Planet Karachi",
    tagline: "Specialty Coffee in DHA Phase 8",
  });
}
