"use client";

import { useEffect } from "react";

/** Adds .is-in to [data-draw] / .b-svg / .o-in elements when they scroll into view (once). */
export function DrawOnView() {
  useEffect(() => {
    const els = document.querySelectorAll(".b-svg, [data-reveal]");
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.25 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
