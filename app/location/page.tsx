import Navbar from "../components/navbar";
import PageBanner from "../components/page-banner";
import LocationContent from "../components/location-content";
import SiteFooter from "../components/site-footer";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Find Us in DHA Phase 8, Karachi | Coffee Planet",
  description:
    "Coffee Planet is on Zulfiqar Commercial, DHA Phase 8, Karachi, just next to Creek Walk. Get the exact address, a map, opening hours and directions.",
  path: "/location",
});

export default function LocationPage() {
  return (
    <main>
      <Navbar />
      <PageBanner
        title="Find Us"
        subtitle="DHA Phase 8, Karachi"
        media={{ type: "image", src: "/assets/bean.webp" }}
      />
      <LocationContent />
      <SiteFooter />
    </main>
  );
}
