import { ArrowDown, ArrowRight } from "lucide-react";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Core } from "./core";
import { HeroPanels } from "./panels";

const headline = ["Building", "The", "Future", "Through", "Intelligent", "Technology."];

export function Hero() {
  return (
    <section id="home" tabIndex={-1} className="relative isolate overflow-clip outline-none">
      <div className="absolute top-[16.5rem] left-1/2 -z-10 w-[min(150vw,44rem)] -translate-x-1/2 sm:top-[17rem] lg:top-1/2 lg:left-auto lg:right-[max(-9rem,calc(50vw-54rem))] lg:w-[min(64vw,60rem,108svh)] lg:translate-x-0 lg:-translate-y-1/2">
        <Core />
        <HeroPanels />
      </div>
      {/* Keeps the text readable where it crosses the sculpture on small screens */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,var(--bg)_0%,#08090c00_34%,#08090c00_50%,var(--bg)_68%)] sm:bg-[linear-gradient(180deg,#08090c00_62%,var(--bg)_88%)] lg:bg-[linear-gradient(90deg,var(--bg)_24%,#08090c00_58%)]"
      />
      <div className="shell flex min-h-svh flex-col pt-[calc(var(--header-h)+1.5rem)] pb-8 lg:justify-center lg:pt-(--header-h)">
        <h1 className="max-w-[11ch] text-[clamp(2.9rem,7.1vw,7rem)] leading-[0.98] font-medium tracking-[-0.05em]">
          {headline.map((word, i) => (
            <span key={word}>
              <span className="-mb-[0.14em] inline-block overflow-clip pb-[0.14em] align-bottom [overflow-clip-margin:0.06em]">
                <span className="rise inline-block" style={{ "--i": i } as CSSProperties}>
                  {word}
                </span>
              </span>{" "}
            </span>
          ))}
        </h1>
        <div className="mt-auto max-w-[37rem] pt-48 sm:pt-80 lg:mt-8 lg:pt-0">
          <p
            className="appear max-w-[46ch] text-lg text-[#c3cad5] sm:text-xl"
            style={{ "--d": "500ms" } as CSSProperties}
          >
            We design, engineer, and deliver powerful digital solutions that help businesses
            innovate, automate, and grow without limits.
          </p>
          <div
            className="appear mt-7 flex flex-col gap-3 sm:flex-row"
            style={{ "--d": "620ms" } as CSSProperties}
          >
            <ButtonLink href="/#contact">
              Start Your Project
              <ArrowRight
                className="size-5 transition-transform group-hover/button:translate-x-1"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href="/#work" variant="secondary">
              Explore Our Work
            </ButtonLink>
          </div>
        </div>
        <a
          href="#about"
          className="absolute bottom-7 left-1/2 hidden min-h-11 -translate-x-1/2 items-center gap-2 text-[0.95rem] text-muted hover:text-ink lg:flex"
        >
          Scroll
          <ArrowDown className="nudge size-4" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
