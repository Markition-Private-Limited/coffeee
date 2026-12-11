import Navbar from "./components/navbar";
import Hero from "./components/hero";
import MenuHighlights from "./components/menu-highlights";
import OurStory from "./components/our-story";
import Gallery from "./components/gallery";
import CafeTeaser from "./components/cafe-teaser";
import SiteFooter from "./components/site-footer";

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
