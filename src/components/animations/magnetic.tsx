"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";
import { spring } from "@/lib/motion";

/** Leans its content a few pixels toward the mouse. Does nothing on touch. */
export function Magnetic({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, spring.move);
  const springY = useSpring(y, spring.move);

  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== "mouse") return;
    const box = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - box.left - box.width / 2) * 0.18);
    y.set((event.clientY - box.top - box.height / 2) * 0.28);
  };
  const release = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ x: springX, y: springY }}
      onPointerMove={follow}
      onPointerLeave={release}
    >
      {children}
    </motion.div>
  );
}
