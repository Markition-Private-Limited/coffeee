import Navbar from "./components/navbar";
import Hero from "./components/hero";
import MenuHighlights from "./components/menu-highlights";
import OurStory from "./components/our-story";
import Gallery from "./components/gallery";
import CafeTeaser from "./components/cafe-teaser";
import SiteFooter from "./components/site-footer";
import { pageMetadata } from "./lib/seo";

export const metadata = pageMetadata({
  title: "Coffee Planet Karachi | Specialty Coffee in DHA Phase 8",
  description:
    "Specialty coffee, pastries and all-day food at Coffee Planet in DHA Phase 8, Karachi, near Creek Walk. Browse the menu, see the space and find out how to visit.",
  path: "/",
});

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <MenuHighlights />
      <OurStory />
      <Gallery />
      <CafeTeaser />
      <SiteFooter />
    </main>
  );
}
