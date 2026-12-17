"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { BeanIcon } from "./bean-icon";
import CupRubberband from "./cup-rubberband";

// Desktop only, once the hero's own entrance sequence has settled: the cup
// and the phone mockup swap places, so the cup ends up small in the corner
// and the phone becomes the big centerpiece. Driven by measuring both
// elements' rendered boxes (not hardcoded pixels) so it holds up across
// desktop viewport widths. Each travels a bowed, two-arc path (via the Web
// Animations API, not a single CSS transition) so the pair visibly swing
// past each other rather than just silently relocating — and each is scaled
// uniformly (never stretched to fill the other's box) so the phone still
// reads as a phone, not stretched into an iPad shape, once it's enlarged.
const SWAP_DELAY_MS = 4000;
const SWAP_DURATION_MS = 1100;
const SWAP_EASING = "cubic-bezier(0.5, 0, 0.25, 1)";
const DESKTOP_QUERY = "(min-width: 900px) and (min-height: 500px) and (orientation: landscape)";
// A small settle once the swap lands: both land a touch taller, width
// untouched — a quiet "it's settled into place" beat, not a resize.
const SETTLE_HEIGHT_BUMP = 1.06;
// After the swap: the phone sits a touch higher (5% of its own height), and
// the cup lands a little bigger overall — a plain visual sign it's settled.
const PHONE_UP_SHIFT = 0.05;
const CUP_SIZE_BUMP = 1.12;

// A solid marker-highlight behind "Karachi." — like a real highlighter
// swipe, not a UI chrome box: one solid, slightly rotated block, drawn in
// with a left-to-right stroke as part of the hero's entrance sequence (see
// .e-highlight in globals.css). Reduced motion shows it instantly via the
// sitewide `[data-enter] *` override.
function KarachiSelection() {
  return (
    <span className="relative inline-block">
      <span
        aria-hidden
        className="e-highlight pointer-events-none absolute inset-y-[0.03em] -inset-x-[0.035em] -z-10 -rotate-[1.2deg] rounded-[0.08em] bg-charcoal"
      />
      <span className="relative text-paper">Karachi.</span>
    </span>
  );
}

const DRINKS = [
  "Flat White",
  "Cappuccino",
  "Cortado",
  "Mocha",
  "Espresso",
  "Latte",
  "Americano",
  "Cold Brew",
];

function Ticker({
  tone,
  reverse,
}: {
  tone: "dark" | "light";
  reverse?: boolean;
}) {
  const items = [...DRINKS, ...DRINKS];
  return (
    <div
      className={`e-ticker flex w-full overflow-hidden rounded-full py-4 shadow-xl ring-1 sm:py-5 ${
        tone === "dark"
          ? "bg-ink text-white ring-white/10"
          : "bg-white text-ink ring-ink/10"
      }`}
    >
      <div
        className="e-ticker-track flex shrink-0 items-center gap-4 whitespace-nowrap pr-4"
        style={reverse ? ({ "--marquee": "marquee-right" } as React.CSSProperties) : undefined}
      >
        {items.map((drink, i) => (
          <span key={i} className="flex items-center gap-4">
            <span className="text-base font-extrabold tracking-wide uppercase sm:text-xl">
              {drink}
            </span>
            <BeanIcon className="h-4 w-4 shrink-0 opacity-80 sm:h-5 sm:w-5" />
          </span>
        ))}
      </div>
      <div
        aria-hidden="true"
        className="e-ticker-track flex shrink-0 items-center gap-4 whitespace-nowrap pr-4"
        style={reverse ? ({ "--marquee": "marquee-right" } as React.CSSProperties) : undefined}
      >
        {items.map((drink, i) => (
          <span key={i} className="flex items-center gap-4">
            <span className="text-base font-extrabold tracking-wide uppercase sm:text-xl">
              {drink}
            </span>
            <BeanIcon className="h-4 w-4 shrink-0 opacity-80 sm:h-5 sm:w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}

const BEANS = [
  { top: "10%", left: "58%", size: 42, rot: -18, delay: "1.05s", rollX: "-50px", rollR: "-70deg" },
  { top: "40%", left: "8%", size: 40, rot: 24, delay: "1.20s", rollX: "-50px", rollR: "70deg" },
  { top: "66%", left: "54%", size: 50, rot: 8, delay: "1.35s", rollX: "50px", rollR: "-90deg" },
  { top: "88%", left: "80%", size: 32, rot: -30, delay: "1.50s", rollX: "50px", rollR: "90deg" },
];

type Pose = { x: number; y: number; sx: number; sy: number };
type SwapParams = {
  cupHome: Pose;
  cupSwapped: Pose;
  frameHome: Pose;
  frameSwapped: Pose;
  // The bow offset each element's path swings through at its midpoint —
  // same point whichever direction it's travelling, so reversing the swap
  // reads as rewinding the same arc, not a different motion.
  cupBow: { x: number; y: number };
  frameBow: { x: number; y: number };
};

function poseToTransform(p: Pose) {
  return `translate(${p.x}px, ${p.y}px) scale(${p.sx}, ${p.sy})`;
}

function midPose(a: Pose, b: Pose, bowX: number, bowY: number): Pose {
  return {
    x: (a.x + b.x) / 2 + bowX,
    y: (a.y + b.y) / 2 + bowY,
    sx: (a.sx + b.sx) / 2,
    sy: (a.sy + b.sy) / 2,
  };
}

export default function Hero() {
  const cupRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [phoneSwapped, setPhoneSwapped] = useState(false);
  // Geometry is measured once, while both elements are still at rest, then
  // reused for every swap after — forward (the auto one, or a manual tap)
  // and backward (tapping the small one to bring the big one home again).
  const paramsRef = useRef<SwapParams | null>(null);
  const cupAnimRef = useRef<Animation | null>(null);
  const frameAnimRef = useRef<Animation | null>(null);
  const isAnimatingRef = useRef(false);
  const hasAutoRunRef = useRef(false);
  const swappedStateRef = useRef(false);
  // Lets the tap handler reach the imperative swap logic defined inside the
  // effect below without re-running that effect on every render.
  const toggleSwapRef = useRef<() => void>(() => {});
  const handleToggle = () => toggleSwapRef.current();

  useEffect(() => {
    const cup = cupRef.current;
    const frame = frameRef.current;
    if (!cup || !frame) return;

    function isDesktop() {
      return window.matchMedia(DESKTOP_QUERY).matches;
    }

    function getParams(): SwapParams | null {
      if (paramsRef.current) return paramsRef.current;
      if (!cup || !frame) return null;

      const cupRect = cup.getBoundingClientRect();
      const frameRect = frame.getBoundingClientRect();
      const cupCenter = { x: cupRect.left + cupRect.width / 2, y: cupRect.top + cupRect.height / 2 };
      const frameCenter = { x: frameRect.left + frameRect.width / 2, y: frameRect.top + frameRect.height / 2 };

      const dx = frameCenter.x - cupCenter.x;
      const dy = frameCenter.y - cupCenter.y;
      const dist = Math.hypot(dx, dy) || 1;
      // A perpendicular nudge at the midpoint bows each path outward, so the
      // two visibly swing past one another instead of sliding head-on.
      const bow = Math.min(dist * 0.25, 160);
      const perpX = (-dy / dist) * bow;
      const perpY = (dx / dist) * bow;

      // Each element keeps its own aspect ratio — scaled to fit inside the
      // other's box, never stretched to fill it on both axes.
      const cupScale = Math.min(frameRect.width / cupRect.width, frameRect.height / cupRect.height);
      const frameScale = Math.min(cupRect.width / frameRect.width, cupRect.height / frameRect.height);

      // The phone's landed spot, nudged up a touch; the cup's final size,
      // nudged up a touch too (both axes, plus its own height-only settle).
      // The 5% is of the phone's landed (post-scale) height, not its tiny
      // pre-swap size — otherwise the shift all but disappears once it grows.
      const frameFinalDy = -dy - frameRect.height * frameScale * PHONE_UP_SHIFT;
      const cupFinalScaleX = cupScale * CUP_SIZE_BUMP;
      const cupFinalScaleY = cupScale * CUP_SIZE_BUMP * SETTLE_HEIGHT_BUMP;

      const params: SwapParams = {
        cupHome: { x: 0, y: 0, sx: 1, sy: 1 },
        cupSwapped: { x: dx, y: dy, sx: cupFinalScaleX, sy: cupFinalScaleY },
        frameHome: { x: 0, y: 0, sx: 1, sy: 1 },
        frameSwapped: { x: -dx, y: frameFinalDy, sx: frameScale, sy: frameScale * SETTLE_HEIGHT_BUMP },
        cupBow: { x: perpX, y: perpY },
        frameBow: { x: -perpX, y: -perpY },
      };
      paramsRef.current = params;
      return params;
    }

    function playSwap(toSwapped: boolean) {
      if (!cup || !frame || isAnimatingRef.current) return;
      const params = getParams();
      if (!params) return;
      isAnimatingRef.current = true;

      // Hand control from the (long-finished) entrance keyframes over to our
      // own animation, so this doesn't fight their animation-fill-mode.
      cup.style.animation = "none";
      frame.style.animation = "none";

      // Whichever is currently small keeps rendering above the big one.
      cup.style.zIndex = toSwapped ? "20" : "10";
      frame.style.zIndex = toSwapped ? "10" : "20";

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const cupFrom = toSwapped ? params.cupHome : params.cupSwapped;
      const cupTo = toSwapped ? params.cupSwapped : params.cupHome;
      const frameFrom = toSwapped ? params.frameHome : params.frameSwapped;
      const frameTo = toSwapped ? params.frameSwapped : params.frameHome;

      cupAnimRef.current?.cancel();
      frameAnimRef.current?.cancel();

      if (reduceMotion) {
        cup.style.transform = poseToTransform(cupTo);
        frame.style.transform = poseToTransform(frameTo);
        setPhoneSwapped(toSwapped);
        isAnimatingRef.current = false;
        return;
      }

      const cupMid = midPose(cupFrom, cupTo, params.cupBow.x, params.cupBow.y);
      const frameMid = midPose(frameFrom, frameTo, params.frameBow.x, params.frameBow.y);

      const cupAnim = cup.animate(
        [
          { offset: 0, transform: poseToTransform(cupFrom) },
          { offset: 0.5, transform: poseToTransform(cupMid) },
          { offset: 1, transform: poseToTransform(cupTo) },
        ],
        { duration: SWAP_DURATION_MS, easing: SWAP_EASING, fill: "forwards" },
      );
      const frameAnim = frame.animate(
        [
          { offset: 0, transform: poseToTransform(frameFrom) },
          { offset: 0.5, transform: poseToTransform(frameMid) },
          { offset: 1, transform: poseToTransform(frameTo) },
        ],
        { duration: SWAP_DURATION_MS, easing: SWAP_EASING, fill: "forwards" },
      );
      cupAnimRef.current = cupAnim;
      frameAnimRef.current = frameAnim;

      cupAnim.onfinish = () => {
        setPhoneSwapped(toSwapped);
        isAnimatingRef.current = false;
      };
    }

    toggleSwapRef.current = () => {
      if (!isDesktop()) return;
      hasAutoRunRef.current = true; // a manual tap counts as the swap having happened
      playSwap(!swappedStateRef.current);
      swappedStateRef.current = !swappedStateRef.current;
    };

    if (!isDesktop()) return;

    const timer = window.setTimeout(() => {
      // Belt-and-braces: this flag survives even if the effect somehow runs
      // more than once (Strict Mode, Fast Refresh), so the auto-swap can
      // only ever fire once — a manual tap afterwards is unaffected.
      if (hasAutoRunRef.current) return;
      hasAutoRunRef.current = true;
      swappedStateRef.current = true;
      playSwap(true);
    }, SWAP_DELAY_MS);

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <section
      data-enter
      className="relative isolate overflow-hidden"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 py-10 sm:gap-12 sm:px-10 sm:py-14 desktop:grid-cols-2 desktop:items-center desktop:gap-10 desktop:py-16 desktop:px-16">
        {/* Text column */}
        <div className="flex max-w-2xl flex-col items-start gap-5 sm:gap-6">
          <h1 className="text-4xl leading-[1.03] font-extrabold tracking-tight text-ink sm:text-6xl desktop:text-[4.25rem]">
            <span className="block overflow-hidden pb-1">
              <span className="e-line e-line-1 block whitespace-nowrap">Coffee Planet</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="e-line e-line-2 block desktop:whitespace-nowrap">
                now in <KarachiSelection />
              </span>
            </span>
          </h1>

          <p className="e-copy max-w-md text-xl leading-snug text-black/80">
            Newly open in DHA Phase 8 — small-batch beans, pastries made the
            same morning, and a counter that remembers your order.
          </p>

          <div className="e-buttons flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#menu"
              className="group relative isolate overflow-hidden rounded-full border-2 border-ink bg-ink px-7 py-3.5 text-sm font-semibold text-white transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-ink active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-paper transition-transform duration-500 ease-out group-hover:scale-x-110"
              />
              <span className="relative">View menu</span>
            </a>
            <a
              href="#visit"
              className="group relative isolate overflow-hidden rounded-full border-2 border-ink px-7 py-3.5 text-sm font-semibold text-ink transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-110"
              />
              <span className="relative">Find us</span>
            </a>
          </div>
        </div>

        {/* Visual stack */}
        <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[440px] desktop:mx-0 desktop:ml-auto desktop:max-w-[460px]">
          <div className="relative aspect-[4/5] w-full">
            {/* Arch */}
            <div className="e-arch absolute inset-x-[5%] bottom-0 h-[83%] rounded-t-[999px] bg-ink/85" />

            {/* Beans scattered */}
            {BEANS.map((bean, i) => (
              <div
                key={i}
                className="e-roll absolute drop-shadow-lg"
                style={
                  {
                    top: bean.top,
                    left: bean.left,
                    width: bean.size,
                    height: bean.size,
                    "--roll-delay": bean.delay,
                    "--roll-x": bean.rollX,
                    "--roll-r": bean.rollR,
                    "--roll-final": `${bean.rot}deg`,
                  } as React.CSSProperties
                }
              >
                <Image
                  src="/assets/bean.webp"
                  alt=""
                  fill
                  sizes="60px"
                  className="object-contain"
                />
              </div>
            ))}

            {/* Pastry */}
            <div
              className="e-roll absolute bottom-[2%] left-[0%] w-[30%]"
              style={
                {
                  "--roll-delay": "1.65s",
                  "--roll-x": "-60px",
                  "--roll-r": "-40deg",
                } as React.CSSProperties
              }
            >
              <Image
                src="/assets/pastry.webp"
                alt=""
                width={400}
                height={340}
                className="h-auto w-full drop-shadow-xl"
              />
            </div>

            {/* Cup — once swapped, tapping it (now the small, unhighlighted
                corner item) brings the phone back home. */}
            <div
              ref={cupRef}
              onClick={handleToggle}
              className="e-cup group absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2 desktop:cursor-pointer"
            >
              <CupRubberband>
                <Image
                  src="/assets/cup.webp"
                  alt="Coffee Planet coffee cup"
                  width={600}
                  height={700}
                  priority
                  className="h-auto w-full drop-shadow-2xl"
                />

                {/* Hover callout: curly line draws, then the arrowhead, then the card */}
                <svg
                  viewBox="0 0 140 140"
                  className="pointer-events-none absolute -top-16 left-14 h-36 w-36 overflow-visible sm:left-16"
                >
                  <path
                    d="M112,120
                       C 126,108 124,84 106,80
                       C 88,76 80,94 92,100
                       C 100,104 108,96 102,88
                       C 92,74 70,70 54,58
                       C 40,47 34,36 24,26"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    pathLength={1}
                    className="stroke-ink transition-[stroke-dashoffset] duration-700 ease-out [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
                  />
                  <path
                    d="M35,24 L22,24 L22,37"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-ink opacity-0 transition-opacity delay-[700ms] duration-200 group-hover:opacity-100"
                  />
                </svg>

                <div className="pointer-events-none absolute -top-28 left-0 w-36 -rotate-6 scale-90 rounded-xl border border-ink/15 bg-white px-4 py-3 text-center text-xs leading-snug font-semibold text-ink opacity-0 shadow-xl transition-all delay-[900ms] duration-400 ease-out group-hover:scale-100 group-hover:opacity-100 sm:w-40 sm:text-sm">
                  Brewed fresh,
                  <br />
                  minutes ago.
                </div>
              </CupRubberband>
            </div>

            {/* Rotating badge — attached to the arch's top corner on tablet
                portrait; pinned back to its original spot on desktop. */}
            <div className="e-badge absolute top-[0%] left-[70%] h-20 w-20 sm:top-[10%] sm:left-[76%] sm:h-28 sm:w-28 desktop:top-[0%]! desktop:left-[70%]! desktop:h-24! desktop:w-24!">
              <div className="relative h-full w-full rounded-full bg-white shadow-lg ring-4 ring-ink/10">
                <svg
                  viewBox="0 0 200 200"
                  className="e-badge-ring absolute inset-0 h-full w-full"
                >
                  <path
                    id="badge-ring-path"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                    fill="none"
                  />
                  <text fill="var(--color-ink)" fontSize="13.5" fontWeight="600" letterSpacing="1.5">
                    <textPath
                      href="#badge-ring-path"
                      startOffset="0%"
                      textLength="490"
                      lengthAdjust="spacingAndGlyphs"
                    >
                      FRESH ROASTED &bull; EVERY WEEK &bull; FRESH ROASTED &bull; EVERY WEEK &bull;
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center p-6">
                  <Image
                    src="/assets/bean-mark.webp"
                    alt=""
                    width={120}
                    height={120}
                    className="h-full w-full object-contain mix-blend-multiply"
                  />
                </div>
              </div>
            </div>

            {/* Phone photo slot — stays in its small corner slot at every
                breakpoint, same as on mobile and desktop. On desktop it swaps
                places with the cup once the hero settles (see effect above);
                its placeholder tone shifts once that swap finishes, as a
                plain visual sign the animation is done. Before the swap,
                tapping it (the small, unhighlighted corner item) brings it
                forward early. */}
            <div
              ref={frameRef}
              onClick={handleToggle}
              className="e-frame absolute right-[1%] bottom-[2%] w-[15%] max-w-[64px] desktop:cursor-pointer"
            >
              <div className="aspect-[9/19] w-full rounded-[0.9rem] border-[3px] border-black bg-black p-0.5 shadow-2xl">
                <div
                  className={`relative h-full w-full overflow-hidden rounded-[0.6rem] transition-colors duration-500 ${
                    phoneSwapped ? "bg-white" : "bg-latte"
                  }`}
                >
                  {/* Client to supply a real photo here */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br transition-colors duration-500 ${
                      phoneSwapped
                        ? "from-white via-paper to-white/80"
                        : "from-charcoal/40 via-latte to-ink/30"
                    }`}
                  />
                  <div className="absolute top-0.5 left-1/2 h-0.5 w-4 -translate-x-1/2 rounded-full bg-black/80" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ticker */}
      <div className="relative z-10 mx-auto -mt-4 w-full max-w-[1500px] px-4 pb-10 sm:-mt-6 sm:px-8 sm:pb-12 desktop:-mt-8! desktop:max-w-none desktop:px-16 desktop:pb-16">
        <div className="relative flex flex-col gap-3">
          <div className="w-[110%] -translate-x-[5%] -rotate-3">
            <Ticker tone="dark" />
          </div>
          <div className="w-[110%] -translate-x-[5%] rotate-3">
            <Ticker tone="light" reverse />
          </div>
        </div>
      </div>
    </section>
  );
}
