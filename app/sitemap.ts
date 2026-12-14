import type { MetadataRoute } from "next";
import { SITE_URL } from "./components/home-data";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/menu", "/gallery", "/location"];
  return paths.map((path) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
  }));
}
