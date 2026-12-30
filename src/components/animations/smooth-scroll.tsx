"use client";

import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Smooth wheel scrolling (Lenis) and smooth section links. Loaded after the
 * page is idle, for mouse users only. Touch and reduced motion stay native.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: no-preference) and (pointer: fine)").matches)
      return;
    let cancelled = false;
    let stop = () => {};

    const start = async () => {
      const { default: Lenis } = await import("lenis");
      if (cancelled) return;
      const lenis = new Lenis({ autoRaf: true, lerp: 0.14 });

      const onClick = (event: MouseEvent) => {
        if (
          event.defaultPrevented ||
          event.button ||
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey
        )
          return;
        const link = (event.target as Element).closest<HTMLAnchorElement>('a[href*="#"]');
        if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
        const target = document.getElementById(link.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        history.pushState(null, "", link.hash);
        lenis.scrollTo(target, {
          duration: 1.1,
          onComplete: () => target.focus({ preventScroll: true }),
        });
      };
      document.addEventListener("click", onClick, true);
      stop = () => {
        document.removeEventListener("click", onClick, true);
        lenis.destroy();
      };
    };

    const timer = window.setTimeout(start, 600);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      stop();
    };
  }, [pathname]);

  return null;
}
