"use client";

import type { PointerEvent, ReactNode } from "react";

/** Lights the edges of every `.spot` card inside it from the mouse position. */
export function Spotlight({ children, className }: { children: ReactNode; className?: string }) {
  const follow = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    for (const card of event.currentTarget.querySelectorAll<HTMLElement>(".spot")) {
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${event.clientX - box.left}px`);
      card.style.setProperty("--my", `${event.clientY - box.top}px`);
    }
  };
  const clear = (event: PointerEvent<HTMLDivElement>) => {
    for (const card of event.currentTarget.querySelectorAll<HTMLElement>(".spot")) {
      card.style.removeProperty("--mx");
      card.style.removeProperty("--my");
    }
  };
  return (
    <div className={className} onPointerMove={follow} onPointerLeave={clear}>
      {children}
    </div>
  );
}
