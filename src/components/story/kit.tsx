import type { ComponentType, ReactNode } from "react";
import { Stamp, type StampStatus } from "@/components/ui/stamp";

/**
 * Every stage screen is built from these parts. The same screens are used twice:
 * as plain HTML (mobile, reduced motion, no script) and with shared layout
 * animation (pinned desktop story). Only the kit changes.
 */
export type StoryKit = {
  /** The order record itself: the white original. `torn` gives it a perforated top. */
  Record: ComponentType<{ className?: string; torn?: boolean; children: ReactNode }>;
  /** A value that travels with the record from stage to stage */
  Value: ComponentType<{
    id: "no" | "customer" | "item" | "amount";
    className?: string;
    children: ReactNode;
  }>;
  /** Data gained at this stage */
  New: ComponentType<{ className?: string; children: ReactNode }>;
  /** Bar from 0 to 1 */
  Bar: ComponentType<{ value: number; className?: string }>;
  Stamped: ComponentType<{ status: StampStatus }>;
};

export const staticKit: StoryKit = {
  Record: ({ className = "", torn, children }) => (
    <div
      className={`paper cast border border-[#0b1f1c] ${torn ? "perforated-top" : ""} ${className}`}
    >
      {children}
    </div>
  ),
  Value: ({ className = "", children }) => (
    <span className={`inline-block ${className}`}>{children}</span>
  ),
  New: ({ className = "", children }) => <div className={className}>{children}</div>,
  Bar: ({ value, className = "" }) => (
    <span
      className={`block h-full origin-left ${className}`}
      style={{ transform: `scaleX(${value})` }}
    />
  ),
  Stamped: ({ status }) => <Stamp status={status} className="-rotate-3" />,
};
