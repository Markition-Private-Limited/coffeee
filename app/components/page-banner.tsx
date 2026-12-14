"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

type PageBannerMedia =
  | { type: "image"; src: string }
  | { type: "video"; src: string; poster: string };

export default function PageBanner({
  title,
  subtitle,
  media,
}: {
  title: string;
  subtitle?: string;
  media: PageBannerMedia;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (media.type !== "video") return;
    const video = videoRef.current;
    if (!video) return;

    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      if (!video) return;
      if (query.matches) video.pause();
      else video.play().catch(() => {});
    }

    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, [media]);

  return (
    <section
      data-enter
      className="relative mx-auto max-w-[1400px] px-6 pt-6 sm:px-10 sm:pt-8 lg:px-16 lg:pt-10"
    >
      <div className="relative isolate flex min-h-[46vh] items-end overflow-hidden rounded-3xl sm:min-h-[52vh] lg:min-h-[56vh]">
        <div className="absolute inset-0">
          {media.type === "video" ? (
            <video
              ref={videoRef}
              className="h-full w-full object-cover"
              poster={media.poster}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden
            >
              <source src={media.src} type="video/mp4" />
            </video>
          ) : (
            <Image src={media.src} alt="" fill priority sizes="100vw" className="object-cover" />
          )}
        </div>

        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/40 to-espresso/15"
        />
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.08] mix-blend-overlay"
          style={{
            backgroundImage:
              "repeating-linear-gradient(60deg, currentColor 0px, currentColor 1px, transparent 1px, transparent 12px)",
          }}
        />

        <div className="relative w-full px-6 pb-8 text-white sm:px-10 sm:pb-10 lg:px-12 lg:pb-12">
          <span className="block overflow-hidden pb-1">
            <h1 className="e-banner-title block text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </span>
          {subtitle && (
            <p className="e-banner-subtitle mt-4 max-w-xl text-lg text-white/85 sm:text-xl">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
