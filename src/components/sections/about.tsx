"use client";

import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { Reveal } from "@/components/animations/reveal";
import { aboutStatement, principles } from "@/data/content";

/** Lights up as the reader scrolls through the statement. Never below readable contrast. */
function Word({
  children,
  progress,
  range,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.5, 1]);
  return <motion.span style={{ opacity }}>{children} </motion.span>;
}

export function About() {
  const statement = useRef<HTMLParagraphElement>(null);
  const figure = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: statement, offset: ["start 0.85", "end 0.45"] });
  const drawn = useScroll({ target: figure, offset: ["start 0.95", "end 0.6"] }).scrollYProgress;
  const words = aboutStatement.split(" ");

  return (
    <section
      id="about"
      tabIndex={-1}
      aria-labelledby="about-title"
      className="shell py-24 outline-none sm:py-36"
    >
      <Reveal>
        <h2 id="about-title" className="display max-w-[15ch]">
          Technology With Purpose. Innovation Without Limits.
        </h2>
      </Reveal>
      <div className="mt-16 grid gap-x-16 gap-y-16 lg:mt-24 lg:grid-cols-[1fr_1.35fr]">
        <div ref={figure} aria-hidden="true" className="order-last lg:order-none lg:row-span-2">
          <svg viewBox="0 0 320 400" className="mx-auto w-full max-w-[26rem] lg:sticky lg:top-28">
            <g fill="none" stroke="var(--line-strong)">
              {Array.from({ length: 9 }, (_, i) => (
                <path key={i} d={`M${i * 40} 0V400`} strokeOpacity=".45" />
              ))}
              {Array.from({ length: 11 }, (_, i) => (
                <path key={i} d={`M0 ${i * 40}H320`} strokeOpacity=".45" />
              ))}
              <circle cx="160" cy="200" r="140" />
              <circle cx="160" cy="200" r="198" strokeOpacity=".5" />
            </g>
            <motion.path
              d="M260 80 181 175M139 225 60 320"
              fill="none"
              stroke="var(--cyan)"
              strokeWidth="34"
              style={{ pathLength: reduced ? 1 : drawn }}
            />
            <motion.path
              d="M60 360V80l200 240V40"
              fill="none"
              stroke="#f4f6f9"
              strokeWidth="34"
              strokeLinejoin="round"
              style={{ pathLength: reduced ? 1 : drawn }}
            />
          </svg>
        </div>
        <p
          ref={statement}
          className="text-[clamp(1.6rem,3vw,2.6rem)] leading-[1.22] font-medium tracking-[-0.03em]"
        >
          {words.map((word, i) => (
            <Word
              key={i}
              progress={scrollYProgress}
              range={[i / words.length, Math.min(1, (i + 3) / words.length)]}
            >
              {word}
            </Word>
          ))}
        </p>
        <dl className="self-end">
          {principles.map(({ title, text, icon: Icon }) => (
            <Reveal
              key={title}
              className="group grid gap-x-8 gap-y-2 border-t border-line-strong py-7 sm:grid-cols-[14rem_1fr]"
              y={16}
            >
              <dt className="flex items-center gap-3 self-start text-lg font-medium">
                <Icon className="size-5 text-cyan" aria-hidden="true" />
                {title}
              </dt>
              <dd className="text-muted">{text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
