"use client";

import { ArrowRight, Bell, Check, ShieldCheck, Smartphone } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import Link from "next/link";
import { useRef, useState, type KeyboardEvent } from "react";
import { Reveal } from "@/components/animations/reveal";
import {
  AssistantScreen,
  OperationsScreen,
  PortalScreen,
} from "@/components/mockups/solution-screens";
import { SampleTag } from "@/components/ui/sample-tag";
import { duration, ease, spring } from "@/lib/motion";

/* TODO: replace with your real products when you are ready to show them. */
const solutions = [
  {
    id: "operations",
    name: "Operations hub",
    text: "Orders, stock, dispatch and invoices on one screen, so the day starts with answers.",
    features: ["Live order status", "Alerts for late work", "Reports without spreadsheets"],
    Screen: OperationsScreen,
    href: "/services/custom-software",
    note: { Icon: Bell, title: "Order 1045 needs steel", text: "Purchase request drafted" },
  },
  {
    id: "portal",
    name: "Customer portal",
    text: "Customers follow their own orders and download documents without calling you.",
    features: ["Order tracking", "Invoices and documents", "One-tap repeat orders"],
    Screen: PortalScreen,
    href: "/services/website-development",
    note: { Icon: Smartphone, title: "Works on any phone", text: "No app to install" },
  },
  {
    id: "assistant",
    name: "Knowledge assistant",
    text: "Staff ask a question and get an answer from your own documents, with the source.",
    features: [
      "Answers with page numbers",
      "Uses only approved files",
      "Passes unclear questions to a person",
    ],
    Screen: AssistantScreen,
    href: "/services/ai-machine-learning",
    note: {
      Icon: ShieldCheck,
      title: "Private by design",
      text: "Access follows each person's role",
    },
  },
] as const;

export function Solutions() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const stage = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: stage, offset: ["start end", "end start"] });
  const floatY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [50, -50]);
  const current = solutions[index];

  const onKeyDown = (event: KeyboardEvent) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (index + step + solutions.length) % solutions.length;
    setIndex(next);
    tabs.current[next]?.focus();
  };

  return (
    <section
      id="solutions"
      tabIndex={-1}
      aria-labelledby="solutions-title"
      className="overflow-clip bg-[linear-gradient(180deg,var(--bg),#0b1020_35%,#0b1020_65%,var(--bg))] py-24 outline-none sm:py-32"
    >
      <div className="shell">
        <Reveal className="mx-auto max-w-4xl text-center">
          <h2 id="solutions-title" className="display">
            See the kind of software we build
          </h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg text-muted">
            These are sample screens, not finished products. They show how your own system could
            look and work.
          </p>
        </Reveal>

        <div
          role="tablist"
          aria-label="Sample solutions"
          onKeyDown={onKeyDown}
          className="mx-auto mt-10 flex max-w-sm flex-col gap-1 rounded-[1.75rem] border sm:w-fit sm:max-w-full sm:flex-row sm:rounded-full border-line-strong bg-bg p-1.5"
        >
          {solutions.map(({ id, name }, i) => (
            <button
              key={id}
              ref={(node) => void (tabs.current[i] = node)}
              type="button"
              role="tab"
              id={`tab-${id}`}
              aria-selected={i === index}
              aria-controls="solution-panel"
              tabIndex={i === index ? 0 : -1}
              onClick={() => setIndex(i)}
              className={`relative min-h-11 rounded-full px-4 text-[0.95rem] font-medium whitespace-nowrap transition-colors sm:px-6 ${i === index ? "text-bg" : "text-muted hover:text-ink"}`}
            >
              {i === index && (
                <motion.span
                  layoutId="solution-tab"
                  transition={spring.snap}
                  className="absolute inset-0 rounded-full bg-ink"
                />
              )}
              <span className="relative">{name}</span>
            </button>
          ))}
        </div>

        <div
          id="solution-panel"
          role="tabpanel"
          aria-labelledby={`tab-${current.id}`}
          ref={stage}
          className="relative mt-10"
        >
          <div className="window relative mx-auto max-w-6xl overflow-clip">
            <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-6">
              <span className="font-medium">{current.name}</span>
              <SampleTag>Sample data</SampleTag>
            </div>
            <div className="min-h-[36rem] md:min-h-[30rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: duration.fast, ease }}
                >
                  <current.Screen />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <motion.div
            style={{ y: floatY }}
            aria-hidden="true"
            className="absolute right-0 -bottom-10 hidden lg:block xl:right-4"
          >
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={spring.move}
              className="window flex items-center gap-3.5 py-4 pr-6 pl-4"
            >
              <span className="grid size-10 place-items-center rounded-full bg-blue">
                <current.note.Icon className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block font-medium">{current.note.title}</span>
                <span className="text-[0.95rem] text-muted">{current.note.text}</span>
              </span>
            </motion.div>
          </motion.div>
        </div>

        <div className="mx-auto mt-10 grid max-w-6xl gap-8 lg:mt-14 lg:grid-cols-[1.2fr_1fr] lg:pr-80">
          <div>
            <p className="max-w-[34ch] text-2xl leading-snug font-medium tracking-tight">
              {current.text}
            </p>
            <Link
              href={current.href}
              className="group mt-4 inline-flex min-h-11 items-center gap-2 font-medium text-sky hover:text-ink"
            >
              Explore how we build this
              <ArrowRight
                className="size-4.5 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
          <ul className="grid content-start gap-2.5">
            {current.features.map((feature) => (
              <li key={feature} className="flex items-center gap-3">
                <Check
                  className="size-4.5 shrink-0 text-cyan"
                  strokeWidth={2.5}
                  aria-hidden="true"
                />
                {feature}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
