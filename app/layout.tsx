import type { Metadata } from "next";
import { Kumbh_Sans } from "next/font/google";
import "./globals.css";
import SmoothScroll from "./smooth-scroll";
import { SITE_URL } from "./components/home-data";
import { localBusinessJsonLd } from "./lib/seo";

const kumbhSans = Kumbh_Sans({
  variable: "--font-kumbh-sans",
  subsets: ["latin"],
  weight: ["300", "400", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Coffee Planet Karachi | Specialty Coffee in DHA Phase 8",
    template: "%s | Coffee Planet",
  },
  description:
    "Specialty coffee, pastries and all-day food at Coffee Planet, DHA Phase 8, Karachi — near Creek Walk.",
};

export const viewport = {
  themeColor: "#4a1a03",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${kumbhSans.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessJsonLd()) }}
        />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
