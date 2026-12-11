import Image from "next/image";
import Reveal from "./reveal";
import { CAFE } from "./home-data";

export default function CafeTeaser() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <Reveal variant="fade-up" className="relative isolate overflow-hidden rounded-3xl bg-espresso">
          <Image
            src="/assets/cup.webp"
            alt="Coffee Planet storefront"
            fill
            sizes="90vw"
            className="object-cover opacity-30"
          />
          <div aria-hidden className="absolute inset-0 bg-espresso/70" />
          <div
            aria-hidden
            className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
            style={{
              backgroundImage:
                "repeating-linear-gradient(60deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 12px)",
            }}
          />

          <div className="relative flex flex-col gap-8 p-8 sm:p-12 lg:flex-row lg:items-end lg:justify-between lg:p-16">
            <div className="max-w-md text-white">
              <Reveal variant="heading-rise">
                <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Coffee Planet, Karachi
                </h2>
              </Reveal>
              <Reveal variant="heading-rise" delayMs={80}>
                <p className="mt-4 text-white/80">{CAFE.area}</p>
              </Reveal>
              <Reveal variant="heading-rise" delayMs={140}>
                <p className="mt-1 text-white/80">Open today, {CAFE.hours}</p>
              </Reveal>
            </div>

            <Reveal variant="fade-up" delayMs={160}>
              <a
                href={CAFE.directionsHref}
                className="group relative isolate inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-white px-7 py-3.5 text-sm font-semibold text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 hover:text-espresso active:translate-y-0"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-white transition-transform duration-500 ease-out group-hover:scale-x-110"
                />
                <span className="relative">Get directions</span>
              </a>
            </Reveal>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
