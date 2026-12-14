"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Reveal from "./reveal";
import GalleryTileMedia from "./gallery-tile-media";
import GalleryLightbox from "./gallery-lightbox";
import { GALLERY_MEDIA, type GalleryMedia } from "./home-data";

const REVEAL_VARIANTS = ["fade-up", "scale-in", "clip-reveal"] as const;

const SIZE_ASPECT: Record<"small" | "medium" | "large", Record<"vertical" | "horizontal", string>> = {
  small: { vertical: "aspect-[4/5]", horizontal: "aspect-[4/3]" },
  medium: { vertical: "aspect-[3/4]", horizontal: "aspect-[16/10]" },
  large: { vertical: "aspect-[2/3]", horizontal: "aspect-[16/9]" },
};
const SIZE_RHYTHM = ["medium", "small", "large", "small", "medium", "large", "small"] as const;

function PlayBadge() {
  return (
    <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10">
      <svg viewBox="0 0 48 48" className="h-10 w-10 text-white drop-shadow sm:h-12 sm:w-12">
        <circle cx="24" cy="24" r="23" fill="currentColor" fillOpacity="0.18" stroke="currentColor" strokeWidth="1.5" />
        <path d="M19 15.5 L33 24 L19 32.5 Z" fill="currentColor" />
      </svg>
    </div>
  );
}

function GalleryTile({
  item,
  index,
  onOpen,
  registerParallax,
  className = "",
  forceSize,
}: {
  item: GalleryMedia;
  index: number;
  onOpen: () => void;
  registerParallax?: (el: HTMLDivElement | null) => void;
  className?: string;
  forceSize?: "small" | "medium" | "large";
}) {
  const size = forceSize ?? SIZE_RHYTHM[index % SIZE_RHYTHM.length];
  const variant = REVEAL_VARIANTS[index % REVEAL_VARIANTS.length];
  const delayMs = (index % 4) * 70;

  return (
    <Reveal
      variant={variant}
      delayMs={delayMs}
      className={`group ${SIZE_ASPECT[size][item.orientation]} ${className}`}
    >
      <div ref={registerParallax} className="relative h-full w-full">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open ${item.alt}`}
          className="relative block h-full w-full cursor-pointer overflow-hidden rounded-2xl"
        >
          <GalleryTileMedia
            item={item}
            sizes="(min-width: 1024px) 36vw, (min-width: 640px) 46vw, 48vw"
            className="transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />
          {item.type === "video" && <PlayBadge />}
        </button>
        {item.caption && (
          <p className="pointer-events-none mt-2 text-xs text-black/50">{item.caption}</p>
        )}
      </div>
    </Reveal>
  );
}

export default function GalleryEditorial() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const parallaxEls = useRef(new Map<number, { el: HTMLDivElement; speed: number }>());

  const registerParallax = useCallback((index: number, speed: number) => {
    return (el: HTMLDivElement | null) => {
      if (el) parallaxEls.current.set(index, { el, speed });
      else parallaxEls.current.delete(index);
    };
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    function applyParallax() {
      const viewportCenter = window.innerHeight / 2;
      parallaxEls.current.forEach(({ el, speed }) => {
        const rect = el.getBoundingClientRect();
        const elCenter = rect.top + rect.height / 2;
        const offset = (viewportCenter - elCenter) * speed;
        el.style.transform = `translateY(${offset}px)`;
      });
    }

    applyParallax();
    window.__lenis?.on("scroll", applyParallax);
    window.addEventListener("scroll", applyParallax, { passive: true });
    return () => {
      window.__lenis?.off("scroll", applyParallax);
      window.removeEventListener("scroll", applyParallax);
    };
  }, []);

  const feature = GALLERY_MEDIA[0];
  const rest = GALLERY_MEDIA.slice(1);
  const laneA = rest.filter((_, i) => i % 2 === 0);
  const laneB = rest.filter((_, i) => i % 2 === 1);

  return (
    <>
      <div className="mx-auto max-w-[1400px] px-6 pb-20 sm:px-10 sm:pb-28 lg:px-16">
        <GalleryTile
          item={feature}
          index={0}
          onOpen={() => setOpenIndex(0)}
          registerParallax={registerParallax(0, 0.03)}
          className="w-full"
          forceSize="large"
        />

        <div className="mt-3 grid grid-cols-2 gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-[58fr_42fr] lg:gap-6">
          <div className="flex flex-col gap-3 sm:gap-4 lg:gap-6">
            {laneA.map((item, i) => {
              const overallIndex = i * 2 + 1;
              const isParallax = overallIndex % 4 === 0;
              return (
                <GalleryTile
                  key={overallIndex}
                  item={item}
                  index={overallIndex}
                  onOpen={() => setOpenIndex(overallIndex)}
                  registerParallax={isParallax ? registerParallax(overallIndex, 0.025) : undefined}
                />
              );
            })}
          </div>

          <div className="flex flex-col gap-3 sm:gap-4 lg:mt-16 lg:gap-6">
            {laneB.map((item, i) => {
              const overallIndex = i * 2 + 2;
              const isParallax = overallIndex % 4 === 0;
              const overlap = overallIndex % 5 === 4;
              return (
                <GalleryTile
                  key={overallIndex}
                  item={item}
                  index={overallIndex}
                  onOpen={() => setOpenIndex(overallIndex)}
                  registerParallax={isParallax ? registerParallax(overallIndex, -0.03) : undefined}
                  className={overlap ? "relative z-10 lg:-mt-8" : undefined}
                />
              );
            })}
          </div>
        </div>
      </div>

      {openIndex !== null && (
        <GalleryLightbox
          items={GALLERY_MEDIA}
          index={openIndex}
          onClose={() => setOpenIndex(null)}
          onNavigate={setOpenIndex}
        />
      )}
    </>
  );
}
