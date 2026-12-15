import { LogoMark, LogoMarkOneLine } from "./logo-mark";
import { FOOTER } from "./home-data";

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4.5 w-4.5">
      <path
        d="M14.5 8.5h2V5.3c-.35-.05-1.54-.15-2.93-.15-2.9 0-4.89 1.77-4.89 5.02v2.63H6v3.6h3.68V21h3.7v-4.6h3.54l.56-3.6h-4.1v-2.3c0-1.04.28-1.75 1.78-1.75Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/70 transition-all duration-150 ease-out hover:-translate-y-0.5 hover:border-white/0 hover:bg-latte hover:text-espresso"
    >
      {children}
    </a>
  );
}

export default function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-espresso text-white">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-1/2 h-[42%] -translate-x-1/2 -translate-y-1/2 sm:h-[90%]"
      >
        <LogoMark className="h-full w-auto max-w-[88vw] text-white opacity-[0.035]" />
      </div>

      <div className="mx-auto max-w-[1400px] px-6 pt-16 pb-10 sm:px-10 lg:px-16 lg:pt-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <LogoMarkOneLine className="logo-glow h-7 w-auto self-start text-white" />
            <p className="max-w-[26ch] text-white/60">
              Small-batch beans roasted close by, pastries made the same morning.
            </p>
            <div className="mt-1 flex items-center gap-3">
              <SocialLink href={FOOTER.instagram} label="Coffee Planet on Instagram">
                <InstagramIcon />
              </SocialLink>
              <SocialLink href={FOOTER.facebook} label="Coffee Planet on Facebook">
                <FacebookIcon />
              </SocialLink>
            </div>
          </div>

          <nav className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-wide text-white/40 uppercase">
              Explore
            </span>
            {FOOTER.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group w-fit text-white/70 transition-colors duration-150 ease-out hover:text-white"
              >
                <span className="border-b border-transparent pb-0.5 transition-colors duration-150 ease-out group-hover:border-white/40">
                  {link.label}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-wide text-white/40 uppercase">
              Visit
            </span>
            <p className="text-white/70">{FOOTER.area}</p>
            <p className="text-white/70">{FOOTER.hours}</p>
          </div>

          <div className="flex flex-col gap-3">
            <span className="text-xs font-semibold tracking-wide text-white/40 uppercase">
              Reach us
            </span>
            <a
              href={`tel:${FOOTER.phone}`}
              className="w-fit text-white/70 transition-colors duration-150 ease-out hover:text-white"
            >
              {FOOTER.phone}
            </a>
            <a
              href={`https://wa.me/${FOOTER.phone.replace(/[^0-9]/g, "")}`}
              className="w-fit text-white/70 transition-colors duration-150 ease-out hover:text-white"
            >
              WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-6 py-5 sm:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-2 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Coffee Planet. All rights reserved.</span>
          <span>Karachi, Pakistan</span>
        </div>
      </div>
    </footer>
  );
}
