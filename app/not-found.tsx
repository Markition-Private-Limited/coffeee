import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "./components/navbar";
import SiteFooter from "./components/site-footer";

export const metadata: Metadata = {
  title: { absolute: "Page Not Found | Coffee Planet" },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <div className="mx-auto flex max-w-[1400px] flex-col items-center px-6 py-32 text-center sm:px-10 lg:px-16">
        <h1 className="text-4xl font-extrabold tracking-tight text-espresso sm:text-5xl">
          Page not found
        </h1>
        <p className="mt-4 max-w-md text-lg text-black/70">
          The page you're looking for doesn't exist, or has moved.
        </p>
        <Link
          href="/"
          className="group relative isolate mt-8 inline-flex w-fit items-center overflow-hidden rounded-full border-2 border-espresso px-6 py-3 text-sm font-semibold text-espresso transition-[transform,color] duration-150 ease-out hover:-translate-y-0.5 hover:text-white active:translate-y-0"
        >
          <span
            aria-hidden
            className="absolute inset-0 -z-10 origin-left -skew-x-12 scale-x-0 bg-espresso transition-transform duration-500 ease-out group-hover:scale-x-110"
          />
          <span className="relative">Back to home</span>
        </Link>
      </div>
      <SiteFooter />
    </main>
  );
}
