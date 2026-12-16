"use client";

import { useState } from "react";
import Reveal from "./reveal";
import LocationMap from "./location-map";
import { LOCATION } from "./home-data";

function CopyAddressButton() {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(LOCATION.copyText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard access can be denied by the browser — the address is
      // already printed on the page, so there's nothing else to fall back to.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="group relative isolate inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold text-ink transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-110"
      />
      <span className="relative">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}

export default function CafeTeaser() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
          <Reveal variant="fade-up">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                {LOCATION.line1}
              </h2>
              <p className="mt-1 text-xl text-black/70">{LOCATION.line2}</p>
              <p className="mt-1 text-black/50">{LOCATION.note}</p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={LOCATION.directionsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative isolate inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-ink bg-ink px-6 py-3 text-sm font-semibold text-white transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-ink active:translate-y-0"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-paper transition-transform duration-500 ease-out group-hover:scale-x-110"
                  />
                  <span className="relative">Get directions</span>
                </a>
                <CopyAddressButton />
              </div>
            </div>
          </Reveal>

          <Reveal variant="scale-in" delayMs={80}>
            <LocationMap />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
