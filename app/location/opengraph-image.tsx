import { ogImageSize, ogContentType, renderOgImage } from "../lib/og-image";

export const dynamic = "force-static";
export const size = ogImageSize;
export const contentType = ogContentType;
export const alt = "Find Us — Coffee Planet, DHA Phase 8, Karachi";

export default async function Image() {
  return renderOgImage({ pageName: "Find Us", tagline: "DHA Phase 8, Karachi" });
}
