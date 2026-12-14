"use client";

import { useEffect, useRef, useState } from "react";

export default function CategoryTabs({
  categories,
  query,
  onQueryChange,
}: {
  categories: { id: string; label: string }[];
  query: string;
  onQueryChange: (value: string) => void;
}) {
  const [active, setActive] = useState(categories[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const sections = categories
      .map((c) => document.getElementById(c.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -65% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [categories, query]);

  useEffect(() => {
    tabRefs.current[active]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  }, [active]);

  function handleClick(id: string) {
    const target = document.getElementById(id);
    if (!target) return;
    setActive(id);

    const offset = 112;
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -offset });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    }
  }

  return (
    <div className="border-t border-black/5 bg-paper/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-3 sm:flex-row sm:items-center sm:gap-4 sm:px-10 lg:px-16">
        <div className="flex gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {categories.map((category) => (
            <button
              key={category.id}
              type="button"
              ref={(el) => {
                tabRefs.current[category.id] = el;
              }}
              onClick={() => handleClick(category.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors duration-150 ${
                active === category.id
                  ? "bg-espresso text-white"
                  : "text-black/60 hover:text-espresso"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="relative shrink-0 sm:ml-auto sm:w-64">
          <svg
            viewBox="0 0 20 20"
            aria-hidden
            className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-black/35"
          >
            <circle cx="9" cy="9" r="6" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13.5 13.5 18 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search the menu"
            aria-label="Search the menu"
            className="w-full rounded-full border border-black/10 bg-white py-2 pr-4 pl-9 text-sm text-espresso placeholder:text-black/35 focus:border-espresso/40 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
