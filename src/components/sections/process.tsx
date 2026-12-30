"use client";

import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { processSteps } from "@/data/content";
import { useMedia } from "@/hooks/use-media";
import { spring } from "@/lib/motion";

/**
 * Desktop: the section stays in view and the timeline moves sideways as you
 * scroll. Phones, short screens and reduced motion get a vertical timeline.
 */
export function Process() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [travel, setTravel] = useState(0);
  const [reached, setReached] = useState(0);
  const sideways = useMedia(
    "(min-width: 64rem) and (min-height: 37.5rem) and (prefers-reduced-motion: no-preference)",
  );
  const pinned = useScroll({ target: section, offset: ["start start", "end end"] }).scrollYProgress;
  const passing = useScroll({ target: section, offset: ["start 0.4", "end 0.7"] }).scrollYProgress;
  const progress = sideways ? pinned : passing;
  const lineAcross = useSpring(pinned, spring.move);
  const lineDown = useSpring(passing, spring.move);
  const x = useTransform(pinned, [0.04, 0.96], [0, -travel]);

  useMotionValueEvent(progress, "change", (value) => {
    setReached(Math.min(processSteps.length - 1, Math.floor(value * processSteps.length)));
  });

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const measure = () => setTravel(Math.max(0, node.scrollWidth - node.clientWidth));
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [sideways]);

  return (
    <section
      ref={section}
      aria-labelledby="process-title"
      className="border-y border-line bg-surface stage:h-[340vh]"
    >
      <div className="py-24 stage:sticky stage:top-0 stage:flex stage:h-svh stage:flex-col stage:justify-center stage:overflow-clip stage:pt-(--header-h) stage:pb-0">
        <div className="shell flex flex-wrap items-end justify-between gap-6">
          <h2 id="process-title" className="display max-w-[14ch]">
            From first call to long-term support
          </h2>
          <p className="max-w-[36ch] text-lg text-muted">
            Seven stages. You receive something you can check at the end of each one.
          </p>
        </div>
        <div className="shell">
          <motion.ol
            ref={track}
            style={sideways ? { x } : undefined}
            className="relative mt-14 stage:mt-[9vh] stage:flex"
          >
            <li
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-[0.6875rem] w-0.5 bg-line-strong stage:top-[0.6875rem] stage:right-auto stage:bottom-auto stage:left-0 stage:h-0.5 stage:w-[calc(26rem*7)]"
            >
              <motion.span
                className="block size-full origin-top-left bg-cyan"
                style={
                  sideways ? { scaleX: lineAcross, scaleY: 1 } : { scaleY: lineDown, scaleX: 1 }
                }
              />
            </li>
            {processSteps.map(({ title, text, output }, i) => (
              <li
                key={title}
                className="relative pb-14 pl-12 last:pb-0 stage:w-[26rem] stage:shrink-0 stage:pt-14 stage:pr-14 stage:pb-0 stage:pl-0"
              >
                <span
                  aria-hidden="true"
                  className={`absolute top-0 left-0 size-6 rounded-full border-2 transition-colors duration-300 ${i <= reached ? "border-cyan bg-bg shadow-[inset_0_0_0_4px_var(--bg),inset_0_0_0_12px_var(--cyan)]" : "border-control bg-surface"}`}
                />
                <p
                  className={`tnum text-6xl leading-none font-medium tracking-[-0.05em] transition-colors duration-300 stage:text-[clamp(5rem,15vh,9rem)] ${i === reached ? "text-ink" : "text-control"}`}
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-5 text-3xl">{title}</h3>
                <p className="mt-3 max-w-[32ch] text-muted">{text}</p>
                <p className="mt-5 text-[0.95rem]">
                  <span className="text-muted">You receive:</span> {output}
                </p>
              </li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}
