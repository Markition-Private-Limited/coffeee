"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Reveal from "./reveal";
import { GALLERY_MEDIA, type GalleryMedia } from "./home-data";

const TEASER_ITEMS = GALLERY_MEDIA.slice(0, 6);

function PlayIcon() {
  return (
    <svg viewBox="0 0 48 48" className="h-12 w-12 text-white drop-shadow">
      <circle cx="24" cy="24" r="23" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
      <path d="M19 15.5 L33 24 L19 32.5 Z" fill="currentColor" />
    </svg>
  );
}

function GalleryTile({
  item,
  onOpen,
  delayMs,
}: {
  item: GalleryMedia;
  onOpen: () => void;
  delayMs?: number;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.5 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <Reveal
      variant="scale-in"
      delayMs={delayMs}
      className={`group mb-4 break-inside-avoid overflow-hidden rounded-2xl sm:mb-5 ${
        item.orientation === "vertical" ? "aspect-[3/4]" : "aspect-[4/3]"
      }`}
    >
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open ${item.alt}`}
        className="relative block h-full w-full cursor-pointer"
      >
        {item.type === "video" ? (
          <video
            ref={videoRef}
            className="h-full w-full object-cover"
            poster={item.poster}
            muted
            loop
            playsInline
            preload="none"
            aria-hidden
          >
            <source src={item.src} type="video/mp4" />
          </video>
        ) : (
          <Image
            src={item.src}
            alt={item.alt}
            fill
            sizes="(min-width: 1024px) 32vw, 48vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
        )}

        {item.type === "video" && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/10">
            <PlayIcon />
          </div>
        )}
      </button>
    </Reveal>
  );
}

function Lightbox({ item, onClose }: { item: GalleryMedia; onClose: () => void }) {
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={item.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-6 backdrop-blur-sm"
    >
      <div
        className="relative max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-2xl"
        style={{ aspectRatio: item.orientation === "vertical" ? "3 / 4" : "4 / 3" }}
        onClick={(e) => e.stopPropagation()}
      >
        {item.type === "video" ? (
          <video
            className="h-full w-full object-cover"
            poster={item.poster}
            autoPlay
            muted
            loop
            playsInline
          >
            <source src={item.src} type="video/mp4" />
          </video>
        ) : (
          <Image src={item.src} alt={item.alt} fill sizes="90vw" className="object-cover" />
        )}
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="absolute top-6 right-6 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors duration-150 ease-out hover:bg-white/20"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5">
          <path d="M6 6 L18 18 M18 6 L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

export default function Gallery() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Reveal variant="heading-rise">
              <h2 className="text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl">
                Around the counter
              </h2>
            </Reveal>
            <Reveal variant="heading-rise" delayMs={80}>
              <p className="mt-3 text-lg text-black/70">
                A few moments from the bar, the roastery, and the pass.
              </p>
            </Reveal>
          </div>

          <a
            href="/gallery"
            className="group relative isolate inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-espresso px-6 py-3 text-sm font-semibold text-espresso transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-espresso transition-transform duration-500 ease-out group-hover:scale-x-110"
            />
            <span className="relative">View gallery</span>
            <svg
              viewBox="0 0 16 16"
              className="relative h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-1"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-3">
          {TEASER_ITEMS.map((item, i) => (
            <GalleryTile
              key={item.alt}
              item={item}
              onOpen={() => setOpenIndex(i)}
              delayMs={(i % 3) * 70}
            />
          ))}
        </div>
      </div>

      {openIndex !== null && (
        <Lightbox item={TEASER_ITEMS[openIndex]} onClose={() => setOpenIndex(null)} />
      )}
    </section>
  );
}
