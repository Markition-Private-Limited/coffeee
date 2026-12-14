"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import type { GalleryMedia } from "./home-data";

// Shared image/video rendering for a gallery tile — plays video only while
// it's actually on screen, pauses otherwise, and never shows native
// controls inside the grid (the lightbox is the only place to control it).
export default function GalleryTileMedia({
  item,
  sizes,
  priority,
  className = "",
}: {
  item: GalleryMedia;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.5 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  if (item.type === "video") {
    return (
      <video
        ref={videoRef}
        className={`h-full w-full object-cover ${className}`}
        poster={item.poster}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden
      >
        <source src={item.src} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      src={item.src}
      alt={item.alt}
      fill
      sizes={sizes}
      priority={priority}
      className={`object-cover ${className}`}
    />
  );
}
