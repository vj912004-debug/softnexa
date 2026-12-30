"use client";

import { Check, FileText, Sparkles } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { spring } from "@/lib/motion";

/** Two pieces of interface that float in front of the sculpture and drift with the pointer. */
export function HeroPanels() {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, spring.drift);
  const sy = useSpring(y, spring.drift);
  const nearX = useTransform(sx, (v) => v * -26);
  const nearY = useTransform(sy, (v) => v * -20);
  const farX = useTransform(sx, (v) => v * 16);
  const farY = useTransform(sy, (v) => v * 12);

  useEffect(() => {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const move = (event: PointerEvent) => {
      x.set((event.clientX / window.innerWidth) * 2 - 1);
      y.set((event.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduced, x, y]);

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <motion.div
        style={{ x: nearX, y: nearY }}
        className="absolute right-[max(12rem,20%)] bottom-[9%]"
      >
        <div className="appear window w-72 p-4" style={{ "--d": "900ms" } as React.CSSProperties}>
          <p className="flex items-center gap-2.5 font-medium">
            <FileText className="size-4.5 text-sky" />
            Order 1048
          </p>
          <ul className="mt-3 grid gap-2 text-[0.95rem]">
            {["Stock reserved", "Delivery booked", "Invoice ready"].map((line) => (
              <li key={line} className="flex items-center justify-between text-muted">
                {line}
                <Check className="size-4 text-good" strokeWidth={2.5} />
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
      <motion.div style={{ x: farX, y: farY }} className="absolute top-[13%] left-[8%]">
        <div className="appear window w-64 p-4" style={{ "--d": "1050ms" } as React.CSSProperties}>
          <p className="flex items-center gap-2.5 text-[0.95rem] text-muted">
            <Sparkles className="size-4.5 text-cyan" />
            Assistant
          </p>
          <p className="mt-2 leading-snug">Three payments are due this week. Send reminders?</p>
        </div>
      </motion.div>
    </div>
  );
}
