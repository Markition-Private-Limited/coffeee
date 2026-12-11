"use client";

import { useEffect, useRef, useState } from "react";

export default function Reveal({
  as = "div",
  variant,
  className = "",
  delayMs,
  children,
}: {
  as?: "div" | "footer";
  variant: string;
  className?: string;
  delayMs?: number;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      // threshold 0 + a bottom margin pulled in by 18% of the viewport: fires
      // once an element's top edge crosses ~82% down the screen, regardless
      // of the element's own height (a 0.2 *ratio* threshold never reached 1
      // for elements taller than the viewport, e.g. full-bleed photos).
      { threshold: 0, rootMargin: "0px 0px -18% 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // The observer watches this plain, unclipped wrapper. The actual clip-path /
  // transform / opacity lives one level down: a clip-path on the observed
  // element itself clips its own intersection rect to nothing, so it never
  // reports as intersecting and never reveals (confirmed via CDP: ratio stuck
  // at 0 for every clip-path variant, while plain fade/rise variants fired fine).
  const inner = (
    <div
      data-reveal={variant}
      data-visible={visible || undefined}
      className="relative h-full w-full"
      style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );

  if (as === "footer") {
    return (
      <footer ref={ref} className={className}>
        {inner}
      </footer>
    );
  }
  return (
    <div ref={ref} className={className}>
      {inner}
    </div>
  );
}
