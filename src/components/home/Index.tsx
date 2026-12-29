"use client";

import Link from "next/link";
import { useRef, useState } from "react";

export type IndexRow = { id: string; nav: string; description: string; count: number; top: string[]; img?: string };

/**
 * Chapter 4: the whole toolbox as one giant index. Each category is a line of
 * display type; on pointer devices a preview card (a real studio capture, or
 * the category's most-used tools on paper) trails the cursor.
 */
export function Index({ rows, total }: { rows: IndexRow[]; total: number }) {
  const [hot, setHot] = useState<number | null>(null);
  const card = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0, tx: 0, ty: 0, raf: 0 });

  const follow = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const p = pos.current;
    const box = (e.currentTarget as HTMLElement).getBoundingClientRect();
    p.tx = e.clientX - box.left;
    p.ty = e.clientY - box.top;
    if (!p.raf) {
      const step = () => {
        p.x += (p.tx - p.x) * 0.18;
        p.y += (p.ty - p.y) * 0.18;
        const tilt = Math.max(-8, Math.min(8, (p.tx - p.x) * 0.06));
        if (card.current) card.current.style.transform = `translate3d(${p.x}px, ${p.y}px, 0) translate(-50%, -112%) rotate(${tilt}deg)`;
        p.raf = Math.abs(p.tx - p.x) + Math.abs(p.ty - p.y) > 0.5 ? requestAnimationFrame(step) : 0;
      };
      p.raf = requestAnimationFrame(step);
    }
  };

  const r = hot == null ? null : rows[hot];
  return (
    <div className="ix">
      <header className="ix__head">
        <h2 id="c4" className="ix__h">
          {total} tools. <em>Filed.</em>
        </h2>
        <p className="ix__lede">Every category, every tool, one click away. Or press Ctrl K anywhere and type what you need in your own words.</p>
      </header>
      <div
        className="ix__list"
        onPointerMove={follow}
        onPointerEnter={(e) => {
          const p = pos.current;
          const box = e.currentTarget.getBoundingClientRect();
          p.x = p.tx = e.clientX - box.left;
          p.y = p.ty = e.clientY - box.top;
        }}
        onPointerLeave={() => setHot(null)}
      >
        <ol>
          {rows.map((row, i) => (
            <li key={row.id} data-hot={hot === i} onPointerEnter={(e) => e.pointerType === "mouse" && setHot(i)}>
              <Link prefetch={false} href={`/categories/${row.id}`} onFocus={() => setHot(null)}>
                <span className="ix__name">{row.nav}</span>
                <sup className="ix__count">{row.count}</sup>
                <span className="ix__desc">{row.description}</span>
                <span className="ix__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ol>
        <div className="ix__card" ref={card} data-on={r != null} aria-hidden="true">
          {r &&
            (r.img ? (
              <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/showcase/${r.img}.webp`} alt="" width={1280} height={786} />
                <p className="ix__cardline paper">{r.description}</p>
              </>
            ) : (
              <div className="ix__paper paper">
                <b>{r.nav}</b>
                <p>{r.description}</p>
                <ul>
                  {r.top.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
                <span className="ix__more marker">+{Math.max(0, r.count - r.top.length)} more</span>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
