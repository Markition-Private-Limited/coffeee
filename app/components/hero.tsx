import Image from "next/image";
import { BeanIcon } from "./bean-icon";
import CupRubberband from "./cup-rubberband";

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
        className="e-highlight pointer-events-none absolute inset-y-[0.04em] -inset-x-[0.05em] -z-10 -rotate-[1.2deg] rounded-[0.1em] bg-mocha"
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
          ? "bg-espresso text-white ring-white/10"
          : "bg-latte text-espresso ring-espresso/10"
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

export default function Hero() {
  return (
    <section
      data-enter
      className="relative isolate overflow-hidden"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-10 px-6 py-10 sm:gap-12 sm:px-10 sm:py-14 desktop:grid-cols-2 desktop:items-center desktop:gap-10 desktop:py-16 desktop:px-16">
        {/* Text column */}
        <div className="flex max-w-2xl flex-col items-start gap-5 sm:gap-6">
          <h1 className="text-5xl leading-[0.95] font-extrabold tracking-tight text-espresso sm:text-7xl desktop:text-8xl">
            <span className="block overflow-hidden pb-1">
              <span className="e-line e-line-1 block">Coffee Planet</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="e-line e-line-2 block">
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
              className="group relative isolate overflow-hidden rounded-full border-2 border-espresso bg-espresso px-7 py-3.5 text-sm font-semibold text-white transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-espresso active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-paper transition-transform duration-500 ease-out group-hover:scale-x-110"
              />
              <span className="relative">View menu</span>
            </a>
            <a
              href="#visit"
              className="group relative isolate overflow-hidden rounded-full border-2 border-espresso px-7 py-3.5 text-sm font-semibold text-espresso transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-espresso transition-transform duration-500 ease-out group-hover:scale-x-110"
              />
              <span className="relative">Find us</span>
            </a>
          </div>
        </div>

        {/* Visual stack */}
        <div className="relative mx-auto w-full max-w-[360px] sm:max-w-[440px] desktop:mx-0 desktop:ml-auto desktop:max-w-[460px]">
          <div className="relative aspect-[4/5] w-full">
            {/* Arch */}
            <div className="e-arch absolute inset-x-[5%] bottom-0 h-[83%] rounded-t-[999px] bg-espresso/85" />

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

            {/* Cup */}
            <div className="e-cup group absolute bottom-0 left-1/2 w-[86%] -translate-x-1/2">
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
                    className="stroke-espresso transition-[stroke-dashoffset] duration-700 ease-out [stroke-dasharray:1] [stroke-dashoffset:1] group-hover:[stroke-dashoffset:0]"
                  />
                  <path
                    d="M35,24 L22,24 L22,37"
                    fill="none"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="stroke-espresso opacity-0 transition-opacity delay-[700ms] duration-200 group-hover:opacity-100"
                  />
                </svg>

                <div className="pointer-events-none absolute -top-28 left-0 w-36 -rotate-6 scale-90 rounded-xl border border-espresso/15 bg-white px-4 py-3 text-center text-xs leading-snug font-semibold text-espresso opacity-0 shadow-xl transition-all delay-[900ms] duration-400 ease-out group-hover:scale-100 group-hover:opacity-100 sm:w-40 sm:text-sm">
                  Brewed fresh,
                  <br />
                  minutes ago.
                </div>
              </CupRubberband>
            </div>

            {/* Rotating badge — attached to the arch's top corner on tablet
                portrait; pinned back to its original spot on desktop. */}
            <div className="e-badge absolute top-[0%] left-[70%] h-20 w-20 sm:top-[10%] sm:left-[76%] sm:h-28 sm:w-28 desktop:top-[0%]! desktop:left-[70%]! desktop:h-24! desktop:w-24!">
              <div className="relative h-full w-full rounded-full bg-latte shadow-lg ring-4 ring-white">
                <svg
                  viewBox="0 0 200 200"
                  className="e-badge-ring absolute inset-0 h-full w-full"
                >
                  <path
                    id="badge-ring-path"
                    d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
                    fill="none"
                  />
                  <text fill="var(--color-espresso)" fontSize="13.5" fontWeight="600" letterSpacing="1.5">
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
                breakpoint, same as on mobile and desktop. */}
            <div className="e-frame absolute right-[1%] bottom-[2%] w-[15%] max-w-[64px]">
              <div className="aspect-[9/19] w-full rounded-[0.9rem] border-[3px] border-black bg-black p-0.5 shadow-2xl">
                <div className="relative h-full w-full overflow-hidden rounded-[0.6rem] bg-latte">
                  {/* Client to supply a real photo here */}
                  <div className="absolute inset-0 bg-gradient-to-br from-mocha/40 via-latte to-espresso/30" />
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
