import Image from "next/image";
import Reveal from "./reveal";
import { MENU_ITEMS, type MenuItem } from "./home-data";

const TONE_BG: Record<MenuItem["tone"], string> = {
  espresso: "bg-ink",
  mocha: "bg-charcoal",
  latte: "bg-white",
};

const TONE_TEXT: Record<MenuItem["tone"], string> = {
  espresso: "text-white",
  mocha: "text-white",
  latte: "text-ink",
};

const TONE_PILL: Record<MenuItem["tone"], string> = {
  espresso: "bg-white/15",
  mocha: "bg-white/15",
  latte: "bg-ink/10",
};

const PHOTO: Record<string, string> = {
  "Flat White": "/assets/cup.webp",
  "Cortado": "/assets/bean.webp",
  "Spanish Latte": "/assets/cup.webp",
  "Cold Brew": "/assets/pastry.webp",
  "Mocha": "/assets/bean.webp",
  "Pastel de Nata": "/assets/pastry.webp",
};

function Card({
  item,
  className,
  delayMs,
}: {
  item: MenuItem;
  className: string;
  delayMs?: number;
}) {
  const photo = PHOTO[item.name];

  return (
    <Reveal
      variant="scale-in"
      delayMs={delayMs}
      className={`group relative isolate overflow-hidden rounded-2xl ${TONE_BG[item.tone]} ${className}`}
    >
      <Image
        src={photo}
        alt={item.name}
        fill
        sizes="(min-width: 1024px) 40vw, 90vw"
        className="object-contain p-6 transition-transform duration-300 ease-out group-hover:scale-105"
      />

      <div
        className={`absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 ${TONE_TEXT[item.tone]}`}
      >
        <div>
          <p className="font-semibold">{item.name}</p>
          <p className="hidden text-xs opacity-80 sm:block">{item.note}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold backdrop-blur-sm ${TONE_PILL[item.tone]}`}
        >
          {item.price}
        </span>
      </div>
    </Reveal>
  );
}

export default function MenuHighlights() {
  const [feature, cortado, spanish, coldBrew, mocha, pastel] = MENU_ITEMS;

  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <Reveal variant="heading-rise">
              <h2 className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                Six worth ordering
              </h2>
            </Reveal>
            <Reveal variant="heading-rise" delayMs={80}>
              <p className="mt-3 text-lg text-black/70">
                A short list of what we make most, and make best.
              </p>
            </Reveal>
          </div>

          <a
            href="/menu"
            className="group relative isolate inline-flex shrink-0 items-center gap-2 overflow-hidden rounded-full border-2 border-ink px-6 py-3 text-sm font-semibold text-ink transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-ink transition-transform duration-500 ease-out group-hover:scale-x-110"
            />
            <span className="relative">See full menu</span>
            <svg
              viewBox="0 0 16 16"
              className="relative h-3.5 w-3.5 transition-transform duration-150 ease-out group-hover:translate-x-1"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:grid-rows-[repeat(2,220px)_140px]">
          <Card item={feature} delayMs={0} className="aspect-[4/3] sm:col-span-2 lg:aspect-auto lg:row-span-2" />
          <Card item={cortado} delayMs={60} className="aspect-[4/3] lg:aspect-auto lg:col-start-3 lg:row-start-1" />
          <Card item={spanish} delayMs={120} className="aspect-[4/3] lg:aspect-auto lg:col-start-4 lg:row-start-1" />
          <Card item={mocha} delayMs={60} className="aspect-[4/3] lg:aspect-auto lg:col-start-3 lg:row-start-2" />
          <Card item={pastel} delayMs={120} className="aspect-[4/3] lg:aspect-auto lg:col-start-4 lg:row-start-2" />
          <Card item={coldBrew} delayMs={180} className="aspect-[2/1] sm:col-span-2 lg:col-span-4 lg:aspect-auto lg:row-start-3" />
        </div>
      </div>
    </section>
  );
}
