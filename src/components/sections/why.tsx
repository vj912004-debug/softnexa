"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { Reveal } from "@/components/animations/reveal";
import { strengths } from "@/data/content";
import { spring } from "@/lib/motion";

/** Six layers of one structure. Pointing at a strength lifts its layer out. */
export function Why() {
  const [active, setActive] = useState(0);
  return (
    <section
      aria-labelledby="why-title"
      className="shell grid grid-cols-[minmax(0,1fr)] items-center gap-x-16 gap-y-12 py-24 sm:py-32 lg:grid-cols-[repeat(2,minmax(0,1fr))]"
    >
      <div className="lg:sticky lg:top-28 lg:self-start">
        <Reveal>
          <h2 id="why-title" className="display max-w-[12ch]">
            Why choose SoftNxa?
          </h2>
          <p className="mt-5 max-w-[42ch] text-lg text-muted">
            Good software is built in layers. Each of these holds up the next.
          </p>
        </Reveal>
        <div aria-hidden="true" className="relative mx-auto mt-20 h-[21rem] max-w-md sm:h-[27rem]">
          {strengths.map(({ title, icon: Icon }, i) => {
            const on = i === active;
            return (
              <motion.div
                key={title}
                className="absolute inset-x-0"
                style={{ zIndex: strengths.length - i, top: `${i * 12.5}%` }}
                animate={{ y: i < active ? -52 : 0, x: on ? 14 : 0 }}
                transition={spring.move}
              >
                <svg viewBox="0 0 400 150" className="w-full overflow-visible">
                  <path
                    d="M200 126 20 68v13l180 58 180-58V68z"
                    className={`transition-[fill] duration-300 ${on ? "fill-[#1a44b8]" : "fill-[#0a0c10]"}`}
                    stroke="var(--line-strong)"
                  />
                  <path
                    d="M200 10 380 68 200 126 20 68z"
                    className={`transition-[fill] duration-300 ${on ? "fill-blue" : "fill-raised"}`}
                    stroke={on ? "#8fb0ff" : "var(--line-strong)"}
                  />
                </svg>
                <Icon
                  className={`absolute top-[45%] left-1/2 size-8 -translate-1/2 transition-opacity duration-300 ${on || i === 0 ? "" : "opacity-0"}`}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      <ul>
        {strengths.map(({ title, text, icon: Icon }, i) => (
          <motion.li
            key={title}
            onPointerEnter={() => setActive(i)}
            onViewportEnter={() => setActive(i)}
            viewport={{ margin: "-48% 0px -48% 0px" }}
            className={`relative border-t border-line-strong py-8 pl-6 transition-colors last:border-b sm:pl-8 lg:py-11 ${i === active ? "text-ink" : "text-muted"}`}
          >
            {i === active && (
              <motion.span
                layoutId="why-marker"
                transition={spring.move}
                className="absolute inset-y-0 left-0 w-0.5 bg-cyan"
              />
            )}
            <h3 className="flex items-center gap-3.5 text-xl tracking-tight text-ink sm:text-3xl">
              <Icon
                className={`size-6 shrink-0 transition-colors ${i === active ? "text-cyan" : "text-muted"}`}
                aria-hidden="true"
              />
              {title}
            </h3>
            <p className="mt-3 max-w-[46ch]">{text}</p>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
