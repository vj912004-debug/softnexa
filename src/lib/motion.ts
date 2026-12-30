import type { Transition } from "motion/react";

/** One shared set of motion values. Components must not define their own. */
export const spring = {
  /** Buttons, toggles, stamps */
  press: { type: "spring", stiffness: 520, damping: 32, mass: 0.7 },
  /** Things that travel: the order record, dragged copies */
  move: { type: "spring", stiffness: 210, damping: 27, mass: 0.9 },
  /** Large, calm changes */
  settle: { type: "spring", stiffness: 120, damping: 22, mass: 1 },
} as const satisfies Record<string, Transition>;

/** Seconds. Mirrored as --dur-* in globals.css. */
export const duration = { fast: 0.14, base: 0.26, slow: 0.5 } as const;

/** Mirrored as --ease-out-firm in globals.css. */
export const ease = [0.2, 0.7, 0.2, 1] as const;
