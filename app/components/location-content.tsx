"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./reveal";
import OpeningHours from "./opening-hours";
import LocationMap from "./location-map";
import { LOCATION, SPACE_PHOTOS, FOOTER } from "./home-data";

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
      className="group relative isolate inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-espresso px-6 py-3 text-sm font-semibold text-espresso transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
    >
      <span
        aria-hidden
        className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-espresso transition-transform duration-500 ease-out group-hover:scale-x-110"
      />
      <span className="relative">{copied ? "Copied" : "Copy address"}</span>
    </button>
  );
}

function CallIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path
        d="M6.6 10.8c1.3 2.6 3.4 4.7 6 6l2-2c.3-.3.7-.4 1.1-.3 1.2.4 2.5.6 3.8.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9 0-16-7-16-16 0-.6.4-1 1-1h3.9c.6 0 1 .4 1 1 0 1.3.2 2.6.6 3.8.1.4 0 .8-.3 1.1l-2 2Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path
        d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <path
        d="M8.5 8.8c.2-.5.4-.5.7-.5h.5c.2 0 .4 0 .6.4.2.5.7 1.6.7 1.8.1.1.1.3 0 .4-.1.2-.2.3-.3.4l-.4.4c-.1.1-.3.3-.1.6.2.4.8 1.2 1.6 1.9.9.8 1.6 1 2 1.2.2.1.4.1.5-.1l.6-.7c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.2.4.4.1.4.1 1.1-.2 1.5-.3.4-1.1.9-2 1-.9.1-1.7 0-3.3-.7-2-.9-3.3-2.9-3.4-3-.1-.1-.9-1.2-.9-2.3 0-1.1.6-1.6.8-1.8Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function TouchLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <a
      href={href}
      className="group flex items-center gap-2 rounded-full border border-espresso/20 px-5 py-2.5 text-sm font-semibold text-espresso transition-colors duration-150 ease-out hover:border-espresso hover:bg-espresso hover:text-white"
    >
      {icon}
      {label}
    </a>
  );
}

export default function LocationContent() {
  return (
    <div className="mx-auto max-w-[1400px] px-6 py-16 sm:px-10 sm:py-20 lg:px-16">
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <Reveal variant="fade-up">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-espresso sm:text-4xl">
              {LOCATION.line1}
            </h2>
            <p className="mt-1 text-xl text-black/70">{LOCATION.line2}</p>
            <p className="mt-1 text-black/50">{LOCATION.note}</p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={LOCATION.directionsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative isolate inline-flex w-fit shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-espresso bg-espresso px-6 py-3 text-sm font-semibold text-white transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-espresso active:translate-y-0"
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

      <div className="mt-16 sm:mt-20">
        <Reveal variant="heading-rise">
          <OpeningHours />
        </Reveal>
      </div>

      <div className="mt-16 sm:mt-20">
        <Reveal variant="heading-rise">
          <h2 className="text-2xl font-extrabold tracking-tight text-espresso sm:text-3xl">
            The space
          </h2>
        </Reveal>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5">
          {SPACE_PHOTOS.map((photo, i) => (
            <Reveal
              key={photo.src}
              variant="scale-in"
              delayMs={i * 70}
              className="group aspect-[4/3] overflow-hidden rounded-2xl"
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(min-width: 640px) 32vw, 90vw"
                className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
              />
            </Reveal>
          ))}
        </div>
      </div>

      <div className="mt-12 flex flex-col gap-5 rounded-2xl bg-latte/35 px-6 py-6 sm:mt-16 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <span className="text-sm font-semibold tracking-wide text-espresso/70 uppercase">
          Get in touch
        </span>
        <div className="flex flex-wrap items-center gap-3">
          <TouchLink href={`tel:${FOOTER.phone}`} icon={<CallIcon />} label="Call" />
          <TouchLink
            href={`https://wa.me/${FOOTER.phone.replace(/[^0-9]/g, "")}`}
            icon={<WhatsAppIcon />}
            label="WhatsApp"
          />
          <TouchLink href={FOOTER.instagram} icon={<InstagramIcon />} label="Instagram" />
        </div>
      </div>
    </div>
  );
}
