"use client";

import { useEffect } from "react";

/**
 * Browsers with CSS scroll-driven animations scrub the strike bars natively.
 * Others get the bars drawn as each line passes the middle of the screen.
 */
export function StrikeFallback() {
  useEffect(() => {
    if (CSS.supports("animation-timeline: view()")) return;
    const els = document.querySelectorAll<HTMLElement>(".strike-text");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("is-struck")),
      { rootMargin: "-40% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
