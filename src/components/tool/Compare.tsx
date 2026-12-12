"use client";

import { useEffect, useRef, useState } from "react";
import "@/app/v2/compare.css";

/**
 * Before/after slider for one image in, one image out: judge the quality of
 * a compression or edit at full size before downloading. Drag, click,
 * or use the arrow keys (the range input is the accessible control).
 */
export function Compare({ before, after }: { before: Blob; after: Blob }) {
  const [urls, setUrls] = useState<[string, string] | null>(null);
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const a = URL.createObjectURL(before), b = URL.createObjectURL(after);
    setUrls([a, b]);
    return () => {
      URL.revokeObjectURL(a);
      URL.revokeObjectURL(b);
    };
  }, [before, after]);

  const at = (clientX: number) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setPos(Math.max(0, Math.min(100, ((clientX - r.left) / r.width) * 100)));
  };
  if (!urls) return null;
  return (
    <figure className="cmp">
      <div
        ref={box}
        className="cmp__box"
        onPointerDown={(e) => {
          dragging.current = true;
          (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
          at(e.clientX);
        }}
        onPointerMove={(e) => dragging.current && at(e.clientX)}
        onPointerUp={() => (dragging.current = false)}
        onPointerCancel={() => (dragging.current = false)}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="cmp__img" src={urls[1]} alt="After" draggable={false} />
        <div className="cmp__before" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="cmp__img" src={urls[0]} alt="Before" draggable={false} />
        </div>
        <span className="cmp__line" style={{ left: `${pos}%` }} aria-hidden="true">
          <span className="cmp__knob">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 7 4 12l5 5M15 7l5 5-5 5" />
            </svg>
          </span>
        </span>
        <span className="cmp__tag cmp__tag--l">Before</span>
        <span className="cmp__tag cmp__tag--r">After</span>
      </div>
      <label className="cmp__range">
        <span className="sr-only">Compare before and after</span>
        <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))} />
      </label>
    </figure>
  );
}
