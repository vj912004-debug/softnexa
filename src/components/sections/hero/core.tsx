"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CoreScene } from "./scene";

/**
 * The hero sculpture. A still image is part of the page from the start. The
 * live 3D version replaces it once the browser is idle, or on a phone after
 * the first touch or scroll, and only runs while it is on screen.
 */
export function Core() {
  const box = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const node = box.current;
    const surface = canvas.current;
    if (!node || !surface) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const mouse = window.matchMedia("(pointer: fine)").matches;
    const wakeEvents = ["pointerdown", "touchstart", "scroll"] as const;
    let scene: CoreScene | undefined;
    let cancelled = false;
    let started = false;
    let visible = true;
    let timer = 0;

    const run = () => scene?.setRunning(visible && !document.hidden);
    const start = async () => {
      if (started) return;
      started = true;
      try {
        const { createCoreScene } = await import("./scene");
        if (cancelled) return;
        scene = createCoreScene(surface, () => setLive(true));
        run();
      } catch {
        // No WebGL: the still image stays.
      }
    };

    if (mouse) timer = window.setTimeout(start, 1200);
    else
      wakeEvents.forEach((name) =>
        window.addEventListener(name, start, { passive: true, once: true }),
      );

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    observer.observe(node);

    const onPointer = (event: PointerEvent) => {
      if (!scene || !visible) return;
      const rect = node.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = 1 - ((event.clientY - rect.top) / rect.height) * 2;
      const limit = (value: number) => Math.max(-1, Math.min(1, value));
      scene.setPointer(limit(x), limit(y), Math.hypot(x, y) < 0.85);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("visibilitychange", run);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      wakeEvents.forEach((name) => window.removeEventListener(name, start));
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", run);
      observer.disconnect();
      scene?.dispose();
    };
  }, []);

  return (
    <div ref={box} aria-hidden="true" className="relative aspect-square w-full">
      <Image
        src="/core.webp"
        alt=""
        fill
        preload
        sizes="(min-width: 64rem) 56rem, 100vw"
        className={`object-cover transition-opacity duration-700 ${live ? "opacity-0" : ""}`}
      />
      <canvas
        ref={canvas}
        className={`absolute inset-0 size-full transition-opacity duration-700 ${live ? "" : "opacity-0"}`}
      />
    </div>
  );
}
