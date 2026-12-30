"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useState } from "react";
import { spring } from "@/lib/motion";

/** Scroll progress along the top edge, and a way back up on long pages. */
export function PageTools() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, spring.move);
  const [far, setFar] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => {
    const nearEnd = y + window.innerHeight > document.documentElement.scrollHeight - 700;
    setFar(y > window.innerHeight * 1.5 && !nearEnd);
  });

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-cyan"
        style={{ scaleX: progress }}
      />
      <AnimatePresence>
        {far && (
          <motion.a
            href="#home"
            onClick={(event) => {
              if (document.getElementById("home")) return;
              event.preventDefault();
              window.scrollTo({ top: 0 });
            }}
            aria-label="Back to top"
            title="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={spring.snap}
            className="fixed right-4 bottom-4 z-30 hidden size-12 place-items-center rounded-full border border-line-strong bg-raised hover:border-ink sm:right-6 sm:bottom-6 sm:grid"
          >
            <ArrowUp className="size-5" aria-hidden="true" />
          </motion.a>
        )}
      </AnimatePresence>
    </>
  );
}
