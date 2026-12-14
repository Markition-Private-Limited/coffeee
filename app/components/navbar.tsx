"use client";

import { useEffect, useRef, useState } from "react";
import { LogoMark } from "./logo-mark";

const LINKS = [
  { label: "Menu", href: "/menu" },
  { label: "Gallery", href: "/gallery" },
  { label: "Beans", href: "/#beans" },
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
    // Hidden while any scroll is in flight; a short idle gap after it stops
    // slides the bar back in. Open mobile menu is left alone, so it never
    // gets yanked offscreen mid-interaction.
    let idleTimer: ReturnType<typeof setTimeout>;

    function handleScroll() {
      if (open) return;
      setHidden(true);
      clearTimeout(idleTimer);
      idleTimer = setTimeout(() => setHidden(false), 150);
    }

    // Lenis drives the real scroll under the hood, so window's native
    // "scroll" event doesn't fire reliably — listen to both.
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.__lenis?.on("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.__lenis?.off("scroll", handleScroll);
      clearTimeout(idleTimer);
    };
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
      className={`sticky top-0 z-50 bg-paper/35 backdrop-blur-lg transition-[translate,transform] duration-300 ease-out motion-reduce:transition-none motion-reduce:translate-y-0 ${
        stickyExtra ? "" : hidden ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div
        ref={navRowRef}
        className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 sm:px-10 lg:px-16"
      >
        <a
          href="/"
          aria-label="Coffee Planet"
          className="flex items-center text-espresso transition-opacity hover:opacity-80"
        >
          <LogoMark className="h-8 w-auto" />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="group relative py-1 text-sm font-semibold text-black/70 transition-colors hover:text-espresso"
            >
              {link.label}
              <span className="absolute inset-x-0 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-espresso transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="/location"
            className="rounded-full bg-espresso px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
          >
            Find us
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
            className={`h-0.5 w-6 bg-espresso transition-transform duration-200 ${
              open ? "translate-y-2 rotate-45" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-espresso transition-opacity duration-200 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`h-0.5 w-6 bg-espresso transition-transform duration-200 ${
              open ? "-translate-y-2 -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      <div
        className={`grid overflow-hidden border-t border-espresso/10 bg-paper transition-[grid-template-rows] duration-300 ease-out lg:hidden ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="min-h-0">
          <nav className="flex flex-col gap-1 px-6 py-4 sm:px-10">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-2 py-3 text-base font-semibold text-black/80 transition-colors hover:bg-espresso/5 hover:text-espresso"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/location"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-espresso px-6 py-3 text-center text-sm font-semibold text-white"
            >
              Find us
            </a>
          </nav>
        </div>
      </div>

      {stickyExtra}
    </header>
  );
}
