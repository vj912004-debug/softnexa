"use client";

import { BrainCircuit, Cloud, Pause, Play } from "lucide-react";
import { useState } from "react";
import { OffscreenPause } from "@/components/animations/offscreen-pause";
import { BrandIcon } from "@/components/brand/brand-icon";
import { technologies } from "@/data/content";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 flex-wrap items-center ${hidden ? "marquee-copy" : ""} sm:flex-nowrap max-sm:motion-safe:flex-nowrap`}
    >
      {technologies.map(({ name, brand }) => (
        <li
          key={name}
          className="flex items-center gap-3.5 px-7 py-2 text-2xl font-medium tracking-tight text-[#b8c0cc] sm:px-10 sm:text-3xl"
        >
          {brand ? (
            <BrandIcon name={brand} className="size-7 shrink-0 text-sky" />
          ) : name === "AI" ? (
            <BrainCircuit className="size-7 shrink-0 text-sky" aria-hidden="true" />
          ) : (
            <Cloud className="size-7 shrink-0 text-sky" aria-hidden="true" />
          )}
          {name}
        </li>
      ))}
    </ul>
  );
}

export function TechMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <section
      aria-label="Technologies we use"
      className="relative border-y border-line bg-surface/60"
    >
      <OffscreenPause>
        <div className="marquee overflow-clip py-7" data-paused={paused || undefined}>
          <div className="marquee-track flex">
            <Row />
            <Row hidden />
          </div>
        </div>
      </OffscreenPause>
      <div className="absolute inset-y-0 right-0 flex items-center bg-linear-to-l from-bg from-55% to-transparent pr-4 pl-16 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused(!paused)}
          aria-label={paused ? "Play the moving list" : "Pause the moving list"}
          className="grid size-11 place-items-center rounded-full border border-line-strong bg-bg hover:border-ink"
        >
          {paused ? (
            <Play className="size-4" aria-hidden="true" />
          ) : (
            <Pause className="size-4" aria-hidden="true" />
          )}
        </button>
      </div>
    </section>
  );
}
