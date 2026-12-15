"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMarkOneLine } from "./logo-mark";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Location", href: "/location" },
];

export default function Navbar({
  stickyExtra,
}: {
  // Extra content (e.g. category tabs) rendered inside the same sticky bar,
  // right under the nav row, so it rides along with the hide/show animation.
  stickyExtra?: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const navRowRef = useRef<HTMLDivElement>(null);
  const [navRowHeight, setNavRowHeight] = useState(0);

  useEffect(() => {
    // Hidden while the scroll position is actually changing; a sustained
    // idle gap slides the bar back in. Polled against window.scrollY every
    // animation frame instead of debounced off scroll-event gaps: on touch
    // devices, inertial scrolling can leave uneven gaps between the events
    // that exceed the idle delay before motion has really settled, which
    // made the bar flicker in and out before its final reveal. Open mobile
    // menu is left alone, so it never gets yanked offscreen mid-interaction.
    let frameId: number;
    let lastY = window.scrollY;
    let idleSince = performance.now();
    const IDLE_MS = 150;

    function tick(now: number) {
      if (!open) {
        const y = window.scrollY;
        if (Math.abs(y - lastY) > 0.5) {
          setHidden(true);
          idleSince = now;
        } else if (now - idleSince >= IDLE_MS) {
          setHidden(false);
        }
        lastY = y;
      }
      frameId = requestAnimationFrame(tick);
    }
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [open]);

  useEffect(() => {
    if (!stickyExtra) return;
    function measure() {
      if (navRowRef.current) setNavRowHeight(navRowRef.current.offsetHeight);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [stickyExtra]);

  return (
    <header
      style={
        stickyExtra
          ? { transform: hidden ? `translateY(-${navRowHeight}px)` : "translateY(0)" }
          : undefined
      }
      className={`sticky top-0 z-50 overflow-hidden bg-espresso shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] transition-[translate,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 ${
        stickyExtra ? "" : hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div aria-hidden className="navbar-grain pointer-events-none absolute inset-0" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-white/10" />

      <div
        ref={navRowRef}
        className="relative mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10 lg:px-16"
      >
        <a href="/" aria-label="Coffee Planet" className="group flex items-center">
          <LogoMarkOneLine className="logo-glow h-6 w-auto text-white sm:h-7" />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-1 text-sm font-semibold text-white/80 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-latte transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="/location"
            className="group relative isolate overflow-hidden rounded-full border-[1.5px] border-white/85 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_10px_rgba(255,255,255,0.12)] transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-espresso active:translate-y-0"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-white transition-transform duration-200 ease-out group-hover:scale-x-100"
            />
            <span className="relative">Find us</span>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="relative flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
        >
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-200 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-white transition-transform duration-200 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`relative grid overflow-hidden border-t border-white/10 bg-espresso transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex flex-col gap-1 px-6 py-4 sm:px-10">
            <LogoMarkOneLine className="logo-glow mb-2 h-6 w-auto text-white" />
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-semibold text-white/85 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/location"
              onClick={() => setOpen(false)}
              className="group relative isolate mt-2 overflow-hidden rounded-full border-[1.5px] border-white/85 px-6 py-3 text-center text-sm font-semibold text-white transition-colors duration-150 ease-out hover:text-espresso"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left scale-x-0 rounded-full bg-white transition-transform duration-200 ease-out group-hover:scale-x-100"
              />
              <span className="relative">Find us</span>
            </a>
          </nav>
        </div>
      </div>

      {stickyExtra}
    </header>
  );
}
