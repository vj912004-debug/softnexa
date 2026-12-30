import type { Transition } from "motion/react";

/** One shared set of motion values. Components must not define their own. */
export const spring = {
  /** Buttons, toggles, indicators */
  snap: { type: "spring", stiffness: 480, damping: 36, mass: 0.7 },
  /** Panels and layout changes */
  move: { type: "spring", stiffness: 220, damping: 28, mass: 0.9 },
  /** Pointer-following and large, calm movement */
  drift: { type: "spring", stiffness: 70, damping: 18, mass: 1 },
} as const satisfies Record<string, Transition>;

/** Seconds */
export const duration = { fast: 0.18, base: 0.35, slow: 0.7 } as const;

/** Mirrored as --ease-out-soft in globals.css. */
export const ease = [0.16, 1, 0.3, 1] as const;
