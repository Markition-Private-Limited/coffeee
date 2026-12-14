import MenuBrowser from "./menu-browser";
import { FULL_MENU } from "../components/home-data";
import { pageMetadata, menuJsonLd } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Menu & Prices | Coffee Planet Karachi",
  description:
    "See prices for the full Coffee Planet menu in DHA Phase 8, Karachi: hot and iced coffee, frappes, tea, breakfast, sandwiches, pastries and desserts.",
  path: "/menu",
});

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger
        dangerouslySetInnerHTML={{ __html: JSON.stringify(menuJsonLd()) }}
      />
      <MenuBrowser categories={FULL_MENU} />
    </>
  );
}
