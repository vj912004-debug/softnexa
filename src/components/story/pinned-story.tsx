"use client";

import { LayoutGroup, motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { Stamp, statusMark } from "@/components/ui/stamp";
import { order, stages } from "@/data/sample-order";
import { duration, ease, spring } from "@/lib/motion";
import type { StoryKit } from "./kit";
import { ScreenFrame, StageScreen } from "./stage-screens";

/**
 * The record's surface and its values share layoutIds across stages. When the
 * stage changes, the same number, customer and amount travel to their new place
 * and the sheet takes its new shape. The surface sits behind the content, so
 * text never stretches while the sheet is changing size.
 */
const movingKit: StoryKit = {
  Record: ({ className = "", torn, children }) => (
    <div className={`paper relative !bg-transparent ${className}`}>
      <motion.div
        layoutId="record"
        transition={spring.move}
        className={`absolute inset-0 border border-[#0b1f1c] bg-copy-white ${torn ? "" : "cast-far"} ${torn ? "perforated-top" : ""}`}
      />
      <div className="record-body relative">{children}</div>
    </div>
  ),
  Value: ({ id, className = "", children }) => (
    <motion.span
      layoutId={`value-${id}`}
      layout="position"
      transition={spring.move}
      className={`travels relative z-10 inline-block ${className}`}
    >
      {children}
    </motion.span>
  ),
  New: ({ className = "", children }) => (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: duration.base, delay: 0.22, ease }}
      className={className}
    >
      {children}
    </motion.div>
  ),
  Bar: ({ value, className = "" }) => (
    <motion.span
      initial={{ scaleX: 0 }}
      animate={{ scaleX: value }}
      transition={{ ...spring.settle, delay: 0.35 }}
      className={`block h-full origin-left ${className}`}
    />
  ),
  Stamped: ({ status }) => (
    <motion.span
      initial={{ opacity: 0, scale: 1.7, rotate: -3 }}
      animate={{ opacity: 1, scale: 1, rotate: -3 }}
      transition={{ ...spring.press, delay: 0.38 }}
      className="inline-block"
    >
      <Stamp status={status} />
    </motion.span>
  ),
};

/** What the order has collected so far, one ruled column per stage. */
function Trail({ index }: { index: number }) {
  return (
    <dl
      aria-label={`Order ${order.no} so far`}
      className="grid grid-cols-7 border-t border-rule bg-surface text-[0.95rem]"
    >
      {stages.map((stage, i) => (
        <div
          key={stage.id}
          className="relative min-w-0 border-rule px-3 pt-3 pb-2.5 not-first:border-l"
        >
          <span
            aria-hidden="true"
            className={`absolute inset-x-0 top-0 h-1 origin-left transition-transform duration-300 ease-firm ${statusMark(stage.status)} ${i <= index ? "" : "scale-x-0"}`}
          />
          <dt className="text-muted">{stage.name}</dt>
          <dd className="record min-h-6 truncate text-[1.05rem]">
            {i <= index ? (
              <motion.span
                className="block truncate"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ ...spring.press, delay: 0.3 }}
              >
                {stage.gained}
              </motion.span>
            ) : (
              <span className="sr-only">Not yet</span>
            )}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function PinnedStory() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const { scrollYProgress } = useScroll({ target: track, offset: ["start start", "end end"] });
  const rail = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setIndex(Math.min(stages.length - 1, Math.max(0, Math.floor(value * stages.length))));
  });

  const jumpTo = (i: number) => {
    const node = track.current;
    if (!node) return;
    const top = node.getBoundingClientRect().top + window.scrollY;
    const range = node.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + (range * (i + 0.5)) / stages.length, behavior: "instant" });
  };

  const stage = stages[index];

  return (
    <div ref={track} className="h-full">
      <motion.div
        layoutRoot
        className="shell sticky top-(--header-h) grid h-[calc(100svh-var(--header-h))] grid-cols-[minmax(17rem,1fr)_minmax(0,2.5fr)] gap-x-[clamp(2rem,4vw,5rem)] py-8 short:py-4"
      >
        <div className="flex flex-col justify-center">
          <div className="relative pl-6">
            <span className="absolute inset-y-0 left-0 w-1 bg-rule" aria-hidden="true">
              <motion.span className="block h-full origin-top bg-ink" style={{ scaleY: rail }} />
            </span>
            <ol aria-label="Order stages">
              {stages.map((item, i) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(i)}
                    aria-current={i === index ? "step" : undefined}
                    className={`flex min-h-11 w-full short:min-h-9 items-center text-left font-display text-[clamp(1.6rem,2.3vw,2.25rem)] leading-none transition-colors ${
                      i === index
                        ? "font-extrabold [font-stretch:125%]"
                        : "font-semibold text-muted [font-stretch:75%] hover:text-ink"
                    }`}
                  >
                    {item.name}
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <p
            aria-live="polite"
            className="mt-6 min-h-[8.5rem] short:mt-4 short:min-h-[6.5rem] max-w-[34ch]"
          >
            {stage.text}
          </p>
        </div>
        <LayoutGroup id="order-story">
          <div className="relative min-h-0 pt-10 short:pt-5">
            {/* The screens still to come wait behind this one. */}
            {[2, 1].map((n) => (
              <p
                key={n}
                aria-hidden="true"
                className={`absolute inset-x-0 h-24 border border-rule bg-surface px-4 text-[0.85rem] leading-5 text-muted transition-opacity duration-300 ${
                  n === 2 ? "top-0 scale-x-[0.94] short:hidden" : "top-5 scale-x-[0.97] short:top-0"
                } ${stages[index + n] ? "" : "opacity-0"}`}
              >
                {stages[index + n]?.screen}
              </p>
            ))}
            <ScreenFrame title={stage.screen} footer={<Trail index={index} />} fill>
              <StageScreen key={stage.id} id={stage.id} kit={movingKit} />
            </ScreenFrame>
          </div>
        </LayoutGroup>
      </motion.div>
    </div>
  );
}
