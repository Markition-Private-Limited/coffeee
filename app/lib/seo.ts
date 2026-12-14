import type { Metadata } from "next";
import { BUSINESS, FULL_MENU, SITE_URL } from "../components/home-data";

const SITE_NAME = "Coffee Planet Karachi";

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    // `absolute` bypasses the root layout's "%s | Coffee Planet" template —
    // each page below already supplies its exact, final title.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

// schema.org CafeOrCoffeeShop — rendered site-wide in the root layout, so it
// reflects whatever LOCATION / HOURS / FOOTER hold at any time.
export function localBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE_URL}/#business`,
    name: BUSINESS.name,
    url: SITE_URL,
    telephone: BUSINESS.telephone,
    image: `${SITE_URL}/opengraph-image`,
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS.address.streetAddress,
      addressLocality: BUSINESS.address.addressLocality,
      addressRegion: BUSINESS.address.addressRegion,
      addressCountry: BUSINESS.address.addressCountry,
    },
    sameAs: [BUSINESS.instagram],
    hasMenu: BUSINESS.menuUrl,
    priceRange: `Rs ${BUSINESS.priceRangeMin}–${BUSINESS.priceRangeMax}`,
    openingHoursSpecification: BUSINESS.openingHours.map(({ day, opens, closes }) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${day}`,
      opens,
      closes,
    })),
  };
}

function parsePrice(price: string): number {
  return Number(price.replace(/[^0-9.]/g, ""));
}

// schema.org Menu — only rendered on the /menu page.
export function menuJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": `${SITE_URL}/menu#menu`,
    name: `${BUSINESS.name} Menu`,
    url: BUSINESS.menuUrl,
    hasMenuSection: FULL_MENU.map((category) => ({
      "@type": "MenuSection",
      name: category.label,
      hasMenuItem: category.items.map((item) => ({
        "@type": "MenuItem",
        name: item.name,
        description: item.description,
        offers: item.sizes
          ? item.sizes.map((size) => ({
              "@type": "Offer",
              name: size.label,
              price: parsePrice(size.price),
              priceCurrency: "PKR",
            }))
          : item.price
            ? {
                "@type": "Offer",
                price: parsePrice(item.price),
                priceCurrency: "PKR",
              }
            : undefined,
      })),
    })),
  };
}
