"use client";

import { useEffect } from "react";

/** Moves the blueprint-grid spotlight with the pointer (CSS vars, rAF-batched). */
export function GridLight() {
  useEffect(() => {
    if (matchMedia("(hover: none)").matches) return;
    let raf = 0, x = 50, y = 30;
    const root = document.documentElement;
    const onMove = (e: PointerEvent) => {
      x = (e.clientX / innerWidth) * 100;
      y = (e.clientY / innerHeight) * 100;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        root.style.setProperty("--mx", `${x}%`);
        root.style.setProperty("--my", `${y}%`);
      });
    };
    addEventListener("pointermove", onMove, { passive: true });
    return () => removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
