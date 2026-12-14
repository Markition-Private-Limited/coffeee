import Image from "next/image";

export type PhotoTone = "espresso" | "mocha" | "latte";

// Fallback frame fill/text for items with no photo — picked for contrast
// against the card's own tone, so the frame still reads as deliberate,
// never a gap. Shared by the homepage ordering section and the full menu.
const FALLBACK_BG: Record<PhotoTone, string> = {
  espresso: "bg-latte",
  mocha: "bg-latte",
  latte: "bg-espresso",
};

function PhotoFallback({ tone }: { tone: PhotoTone }) {
  return (
    <div className={`h-full w-full ${FALLBACK_BG[tone]}`}>
      <div
        aria-hidden
        className="h-full w-full bg-repeat opacity-[0.12]"
        style={{ backgroundImage: "url('/assets/bean-mark.webp')", backgroundSize: "40px" }}
      />
    </div>
  );
}

// Fills its parent completely — the parent controls aspect ratio, rounding
// and clipping (a card with overflow-hidden, or a small fixed-size tile).
export function MenuPhotoFrame({
  photo,
  name,
  tone,
  className = "",
  sizes = "(min-width: 1024px) 20vw, 50vw",
}: {
  photo?: string;
  name: string;
  tone: PhotoTone;
  className?: string;
  sizes?: string;
}) {
  return (
    <div className={`relative h-full w-full ${className}`}>
      {photo ? (
        <Image src={photo} alt={name} fill sizes={sizes} className="object-cover" />
      ) : (
        <PhotoFallback tone={tone} />
      )}
    </div>
  );
}
