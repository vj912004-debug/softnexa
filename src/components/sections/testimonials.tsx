"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { SampleTag } from "@/components/ui/sample-tag";
import { testimonials } from "@/data/content";
import { duration, ease } from "@/lib/motion";

export function Testimonials() {
  const [[index, direction], setState] = useState<[number, number]>([0, 1]);
  const current = testimonials[index];
  const go = (step: number) =>
    setState(([i]) => [(i + step + testimonials.length) % testimonials.length, step]);

  return (
    <section
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      className="shell py-24 sm:py-32"
    >
      <div className="grid gap-10 border-t border-line-strong pt-10 lg:grid-cols-[1fr_2.4fr]">
        <div className="flex items-start justify-between gap-6 lg:flex-col">
          <h2 id="testimonials-title" className="max-w-[10ch] text-3xl sm:text-4xl">
            What clients say
          </h2>
          <div className="flex gap-2">
            {(
              [
                [-1, "Previous testimonial", ArrowLeft],
                [1, "Next testimonial", ArrowRight],
              ] as const
            ).map(([step, label, Icon]) => (
              <button
                key={label}
                type="button"
                onClick={() => go(step)}
                aria-label={label}
                className="grid size-12 place-items-center rounded-full border border-line-strong transition-colors hover:border-ink hover:bg-raised"
              >
                <Icon className="size-5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div aria-live="polite" className="min-h-[17rem] sm:min-h-[15rem]">
          <AnimatePresence mode="wait" initial={false} custom={direction}>
            <motion.figure
              key={index}
              initial={{ opacity: 0, x: 40 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 * direction }}
              transition={{ duration: duration.base, ease }}
            >
              <blockquote className="max-w-[24ch] text-[clamp(1.75rem,3.6vw,3.1rem)] leading-[1.15] font-medium tracking-[-0.035em]">
                {current.quote}
              </blockquote>
              <figcaption className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-medium">{current.name}</span>
                <span className="text-muted">{current.company}</span>
                {current.placeholder && <SampleTag>Placeholder</SampleTag>}
                <span className="tnum ml-auto text-muted">
                  {index + 1} of {testimonials.length}
                </span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
