"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/** [FIG. 04] A small, faithful replica of the dashboard: the ⌘K palette types and results filter. */
type Item = { id: string; name: string; cat: string };
const QUERIES = ["compress", "heic", "json", "split", "qr"];

export function DashPreview({ items, cats, total }: { items: Item[]; cats: { name: string; count: number }[]; total: number }) {
  const [q, setQ] = useState("");
  const [n, setN] = useState(0);
  const box = useRef<HTMLDivElement>(null);
  const live = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => (live.current = e.isIntersecting), { threshold: 0.3 });
    if (box.current) io.observe(box.current);
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setQ(QUERIES[0]);
      return () => io.disconnect();
    }
    let k = 0, dir = 1, word = 0, pause = 0;
    const t = setInterval(() => {
      if (!live.current) return;
      if (pause > 0) {
        pause--;
        return;
      }
      const w = QUERIES[word];
      k += dir;
      setQ(w.slice(0, Math.max(0, k)));
      if (k >= w.length) {
        dir = -1;
        pause = 22;
      } else if (k <= 0) {
        dir = 1;
        word = (word + 1) % QUERIES.length;
        setN(word);
        pause = 4;
      }
    }, 90);
    return () => {
      clearInterval(t);
      io.disconnect();
    };
  }, []);

  const hits = q ? items.filter((x) => (x.name + " " + x.cat).toLowerCase().includes(q.toLowerCase())).slice(0, 6) : items.slice(0, 6);
  return (
    <div className="dash-p" ref={box} data-n={n}>
      <div className="dash-p__side" aria-hidden="true">
        <span className="dash-p__logo">UNFCK</span>
        {cats.slice(0, 9).map((c, k) => (
          <span key={c.name} className={k === 0 ? "is-on" : ""}>
            {c.name} <i>{c.count}</i>
          </span>
        ))}
      </div>
      <div className="dash-p__main">
        <div className="dash-p__search" aria-hidden="true">
          <span className="dash-p__icon">⌕</span>
          <span className="dash-p__q">{q || <em>Search {total} tools…</em>}</span>
          <span className="dash-p__caret" />
          <span className="dash-p__kbd">⌘K</span>
        </div>
        <ul className="dash-p__grid">
          {hits.map((h) => (
            <li key={h.id}>
              <Link href={`/tools/${h.id}`} tabIndex={-1}>
                <span>{h.cat}</span>
                <b>{h.name}</b>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
