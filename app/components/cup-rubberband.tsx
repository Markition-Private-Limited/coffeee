"use client";

import { useEffect, useRef } from "react";

const MAX_PULL = 18;
const EASE = 0.15;

export default function CupRubberband({
  children,
}: {
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Pointer-hover effect only; on a touch device there's no hover to
    // track, so skip the perpetual rAF loop entirely rather than running it
    // forever for no visible effect.
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    function handleMove(e: PointerEvent) {
      const rect = el!.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const radius = Math.max(rect.width, rect.height) * 0.9;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        const pull = (1 - dist / radius) * MAX_PULL;
        const angle = Math.atan2(dy, dx);
        target.x = Math.cos(angle) * pull;
        target.y = Math.sin(angle) * pull;
      } else {
        target.x = 0;
        target.y = 0;
      }
    }

    function tick() {
      current.x += (target.x - current.x) * EASE;
      current.y += (target.y - current.y) * EASE;
      el!.style.transform = `translate(${current.x.toFixed(2)}px, ${current.y.toFixed(2)}px)`;
      frame = requestAnimationFrame(tick);
    }

    window.addEventListener("pointermove", handleMove);
    frame = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
