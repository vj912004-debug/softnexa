"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

const PinnedStory = dynamic(() => import("./pinned-story").then((mod) => mod.PinnedStory), {
  ssr: false,
});

/** Loads the pinned story shortly before it scrolls into view. Never loads where it is hidden. */
export function PinnedStoryLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "1200px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="h-full">
      {near && <PinnedStory />}
    </div>
  );
}
