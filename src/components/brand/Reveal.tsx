"use client";

import { useEffect, useRef, useState, type ElementType, type ReactNode } from "react";

/**
 * Sets data-in="true" on its element the first time it scrolls into view, so
 * CSS can run a one-shot transition (cheaper than scroll-linked animation,
 * which repaints on every scroll frame).
 */
export function Reveal({ as: Tag = "div", className, children, threshold = 0.35 }: { as?: ElementType; className?: string; children: ReactNode; threshold?: number }) {
  const ref = useRef<HTMLElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setOn(true);
          io.disconnect();
        }
      },
      { threshold },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return (
    <Tag ref={ref} className={className} data-in={on}>
      {children}
    </Tag>
  );
}
