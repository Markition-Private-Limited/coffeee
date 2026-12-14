import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Coffee Planet Karachi",
    short_name: "Coffee Planet",
    description: "Specialty coffee, pastries and all-day food in DHA Phase 8, Karachi.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf5ea",
    theme_color: "#4a1a03",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
