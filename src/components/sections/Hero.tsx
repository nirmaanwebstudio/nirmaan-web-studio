import GridBackgroundDemo from "../grid-background-demo";
import HeroVideoCarousel from "./hero/HeroVideoCarousel";
import { ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative flex min-h-[calc(100svh-4rem)] w-full items-center justify-center overflow-hidden bg-background pt-8 sm:pt-24 lg:pt-24 pb-6 sm:pb-16 lg:pb-20">
      {/* Grid background */}
      <div className="absolute inset-0 z-0">
        <GridBackgroundDemo />
      </div>

      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="absolute -left-24 -top-24 h-112 w-md animate-[float-a_14s_ease-in-out_infinite] rounded-full bg-foreground/6 blur-3xl dark:bg-accent-bg" />
        <div className="absolute -bottom-32 -right-16 h-128 w-lg animate-[float-b_16s_ease-in-out_infinite] rounded-full bg-foreground/5 blur-3xl dark:bg-accent-bg" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-6 py-16 md:grid-cols-12 md:gap-12 md:px-8 md:py-0 lg:px-12">
        {/* Text */}
        <div className="order-2 flex w-full max-w-2xl flex-col justify-center text-left md:order-1 md:col-span-7">
          <div className="mb-4 w-fit rounded-2xl border-border px-3! py-1! text-xs text-white bg-black dark:bg-white dark:text-black md:text-sm">
            Nirmaan Web Studio
          </div>

          <h1 className="text-4xl font-bold leading-[1.05] tracking-tighter text-foreground md:text-5xl lg:text-7xl">
            We Craft Next-Gen Digital Products.
          </h1>

          <p className="mt-6 max-w-xl text-sm font-normal leading-relaxed text-muted-foreground sm:text-base md:text-lg">
            By blending atomic engineering configurations with premium minimal
            user journeys, we design digital touchpoints that scale beyond
            expectations.
          </p>

          <a
            href="#contact-section"
            className="group mt-8 inline-flex w-fit flex-row items-center gap-3 rounded-xl border border-foreground bg-foreground px-6 py-3 lg:px-8 lg:py-4 text-background transition-colors duration-300 hover:flex-row-reverse hover:bg-transparent hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] md:mt-10"
          >
            <span className="text-base font-semibold sm:text-lg">
              Contact Us
            </span>

            <ArrowRight className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:scale-110" />
          </a>
        </div>

        {/* Video */}
        <div className="order-1 flex w-full justify-center md:order-2 md:col-span-5 md:justify-end">
          <div className="relative aspect-video w-full max-w-md md:aspect-square">
            <HeroVideoCarousel />
          </div>
        </div>
      </div>
    </div>
  );
}
