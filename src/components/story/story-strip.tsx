"use client";

import { useEffect, useRef, useState } from "react";
import { Stamp, statusMark } from "@/components/ui/stamp";
import { order, stages } from "@/data/sample-order";
import { rupees } from "@/lib/format";

/** Mobile: the order stays under the header while its stages scroll past. */
export function StoryStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const items = ref.current?.parentElement?.querySelectorAll<HTMLElement>("[data-stage]");
    if (!items) return;
    // A thin line 45% down the screen: the stage crossing it is the current one.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setIndex(Number((entry.target as HTMLElement).dataset.stage));
        }
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const stage = stages[index];

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="sticky top-(--header-h) z-30 cast border-y border-control bg-surface motion-reduce:hidden"
    >
      <div className="shell flex h-14 overflow-x-clip items-center gap-3">
        <span className="record text-2xl leading-none">{order.no}</span>
        <span className="record text-lg leading-none">
          {stage.priced ? rupees(order.total) : "No price yet"}
        </span>
        <span key={stage.id} className="strip-stamp ml-auto">
          <Stamp status={stage.status} />
        </span>
      </div>
      <div className="flex h-1.5 gap-0.5 bg-surface">
        {stages.map((item, i) => (
          <span key={item.id} className="flex-1 bg-rule">
            <span
              className={`block h-full origin-left ${statusMark(item.status)} transition-transform duration-300 ease-firm ${i <= index ? "" : "scale-x-0"}`}
            />
          </span>
        ))}
      </div>
    </div>
  );
}
