import Navbar from "../components/navbar";
import Reveal from "../components/reveal";
import GalleryEditorial from "../components/gallery-editorial";
import SiteFooter from "../components/site-footer";
import { pageMetadata } from "../lib/seo";

export const metadata = pageMetadata({
  title: "Gallery | Coffee Planet Karachi",
  description:
    "A look inside Coffee Planet in DHA Phase 8, Karachi: the counter, the drinks on the bar and the people behind them, in photos and short clips.",
  path: "/gallery",
});

export default function GalleryPage() {
  return (
    <main>
      <Navbar />

      <div className="mx-auto max-w-[1400px] px-6 pt-10 pb-8 sm:px-10 sm:pt-14 sm:pb-10 lg:px-16 lg:pt-16">
        <Reveal variant="heading-rise">
          <h1 className="text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl lg:text-6xl">
            Gallery
          </h1>
        </Reveal>
        <Reveal variant="heading-rise" delayMs={80}>
          <p className="mt-3 max-w-xl text-lg text-black/70">
            A look around the counter — the space, the drinks, the people behind them.
          </p>
        </Reveal>
      </div>

      <GalleryEditorial />
      <SiteFooter />
    </main>
  );
}
