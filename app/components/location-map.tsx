"use client";

import { useState } from "react";
import { LOCATION } from "./home-data";

export default function LocationMap() {
  const [failed, setFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-latte/40 sm:aspect-[16/10]">
      {failed ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-8 text-center">
          <p className="text-black/70">{LOCATION.copyText}</p>
          <a
            href={LOCATION.directionsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full bg-espresso px-6 py-2.5 text-sm font-semibold text-white transition-transform duration-150 ease-out hover:-translate-y-0.5 active:translate-y-0"
          >
            Get directions
          </a>
        </div>
      ) : (
        <iframe
          title="Coffee Planet, DHA Phase 8 on Google Maps"
          src={LOCATION.mapEmbedSrc}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          onError={() => setFailed(true)}
          className="h-full w-full border-0"
        />
      )}
    </div>
  );
}
