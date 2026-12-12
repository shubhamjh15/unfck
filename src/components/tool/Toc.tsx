"use client";

import { useEffect, useState } from "react";

/**
 * Guide contents (DESIGN-PLAN §3b, §9): a sticky rail on desktop that marks the section being read
 * (IntersectionObserver, no scroll listeners), and a "Contents" disclosure on small screens.
 */
export function Toc({ items }: { items: [string, string][] }) {
  const [active, setActive] = useState(items[0]?.[0]);
  useEffect(() => {
    // observe whole sections (tall, so one is always in the reading band), not their headings
    const els = items.map(([id]) => document.getElementById(id)?.closest("section")).filter((e): e is HTMLElement => !!e);
    const seen = new Map<Element, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => seen.set(e.target, e.isIntersecting));
        const k = els.findIndex((el) => seen.get(el));
        const id = k >= 0 ? els[k].querySelector("h2")?.id : undefined;
        if (id) setActive(id);
      },
      { rootMargin: "-96px 0px -55% 0px" },
    );
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, [items]);
  const list = (
    <ol className="toc__list">
      {items.map(([id, label]) => (
        <li key={id}>
          <a href={`#${id}`} aria-current={active === id ? "location" : undefined}>
            {label}
          </a>
        </li>
      ))}
    </ol>
  );
  return (
    <nav className="toc" aria-label="Guide contents">
      <p className="toc__title label">Contents</p>
      <div className="toc__rail">{list}</div>
      <details className="toc__fold">
        <summary>Contents</summary>
        {list}
      </details>
    </nav>
  );
}
