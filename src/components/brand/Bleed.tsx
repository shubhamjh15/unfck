"use client";

import { useEffect, useRef, useState, type ElementType } from "react";

type Drip = { x: number; y: number; w: number; h: number; dur: number; delay: number; fall: number };

/** mulberry32 */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Text that bleeds. Each glyph is drawn to an offscreen canvas in the same
 * font; drips are hung only where its ink actually meets the baseline, so it
 * works for any font, size and wrapping. Seeded, so layouts are stable.
 */
export function Bleed({ text, as: Tag = "span", className = "", seed = 11, density = 0.55, length = 1 }: { text: string; as?: ElementType; className?: string; seed?: number; density?: number; length?: number }) {
  const wrap = useRef<HTMLElement>(null);
  const [drips, setDrips] = useState<Drip[]>([]);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const textEl = el.querySelector<HTMLElement>(".bl__t");
    if (!textEl) return;
    let raf = 0;
    const layout = () => {
      const node = textEl.firstChild;
      if (!node || node.nodeType !== 3) return;
      const cs = getComputedStyle(textEl);
      const fs = parseFloat(cs.fontSize);
      const font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
      const c = document.createElement("canvas");
      const x = c.getContext("2d", { willReadFrequently: true })!;
      x.font = font;
      const fm = x.measureText("H");
      const asc = fm.fontBoundingBoxAscent ?? fs * 0.9;
      const desc = fm.fontBoundingBoxDescent ?? fs * 0.25;
      const base = el.getBoundingClientRect();
      const r = rng(seed);
      const out: Drip[] = [];
      const range = document.createRange();
      const str = node.textContent ?? "";
      for (let i = 0; i < str.length; i++) {
        const ch = str[i];
        if (!/\S/.test(ch)) continue;
        range.setStart(node, i);
        range.setEnd(node, i + 1);
        const rect = range.getBoundingClientRect();
        if (!rect.width) continue;
        const cw = Math.ceil(rect.width) + 4;
        const chh = Math.ceil(asc + desc);
        c.width = cw;
        c.height = chh;
        x.font = font;
        x.fillStyle = "#000";
        x.textBaseline = "alphabetic";
        x.fillText(ch, 0, asc);
        const data = x.getImageData(0, 0, cw, chh).data;
        // columns whose lowest ink sits on the baseline
        const cols: number[] = [];
        for (let cx = 0; cx < cw; cx++) {
          let low = -1;
          for (let cy = chh - 1; cy >= 0; cy--)
            if (data[(cy * cw + cx) * 4 + 3] > 140) {
              low = cy;
              break;
            }
          if (low > 0 && Math.abs(low - asc) < fs * 0.04) cols.push(cx);
        }
        if (cols.length < 3) continue;
        // split the baseline contact into runs (stems), maybe drip from each
        const runs: number[][] = [];
        for (const cx of cols) {
          const last = runs[runs.length - 1];
          if (last && cx - last[last.length - 1] <= 1) last.push(cx);
          else runs.push([cx]);
        }
        for (const run of runs) {
          if (run.length < 3 || r() > density) continue;
          const span = run.length;
          const w = Math.max(3, Math.min(span * 0.55, fs * 0.075) * (0.55 + r() * 0.5));
          const cx = run[Math.floor(span * (0.25 + r() * 0.5))];
          out.push({
            x: rect.left - base.left + cx,
            y: rect.top - base.top + asc - 2,
            w,
            h: fs * length * (0.12 + r() * r() * 0.75),
            dur: 2.4 + r() * 4,
            delay: r() * 1.6,
            fall: 3 + r() * 6,
          });
        }
      }
      setDrips(out);
    };
    const schedule = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(layout);
    };
    document.fonts?.ready.then(schedule);
    schedule();
    const ro = new ResizeObserver(schedule);
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.3 });
    io.observe(el);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [text, seed, density, length]);

  return (
    <Tag ref={wrap} className={`bl ${className}`} data-in={inView}>
      <span className="bl__t">{text}</span>
      <span className="bl__drips" aria-hidden="true">
        {drips.map((d, i) => (
          <span
            key={i}
            className="bl__d"
            style={{
              left: d.x,
              top: d.y,
              width: d.w,
              ["--h" as string]: `${d.h}px`,
              ["--dur" as string]: `${d.dur}s`,
              ["--delay" as string]: `${d.delay}s`,
              ["--fall" as string]: `${d.fall}s`,
            }}
          >
            <i />
          </span>
        ))}
      </span>
    </Tag>
  );
}
