import Image from "next/image";
import Reveal from "./reveal";
import { STORY_FACTS, STORY_QUOTE } from "./home-data";

export default function OurStory() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-28">
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-12 px-6 sm:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-16 lg:px-16">
        <div className="flex flex-col gap-10">
          <div>
            <Reveal variant="heading-rise">
              <h2 className="text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl">
                Our story
              </h2>
            </Reveal>

            <Reveal variant="heading-rise" delayMs={80}>
              <p className="mt-6 max-w-md text-2xl leading-snug font-semibold text-black/80">
                &ldquo;{STORY_QUOTE}&rdquo;
              </p>
            </Reveal>
          </div>

          <dl className="grid grid-cols-3 gap-6 border-t border-espresso/15 pt-6">
            {STORY_FACTS.map((fact, i) => (
              <Reveal key={fact.label} variant="heading-rise" delayMs={120 + i * 60}>
                <div>
                  <dt className="text-3xl font-extrabold text-espresso sm:text-4xl">
                    {fact.value}
                  </dt>
                  <dd className="mt-1 text-sm text-black/60">{fact.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>

        <Reveal
          variant="scale-in"
          className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-mocha lg:aspect-[16/11]"
        >
          <Image
            src="/assets/bean.webp"
            alt="Roasted Arabica beans at Coffee Planet"
            fill
            sizes="(min-width: 1024px) 55vw, 90vw"
            className="object-cover transition-transform duration-300 ease-out group-hover:scale-105"
          />
        </Reveal>
      </div>
    </section>
  );
}
