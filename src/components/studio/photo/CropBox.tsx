"use client";

import { useRef } from "react";

export type CropRect = { x: number; y: number; w: number; h: number };

/**
 * Crop rectangle with 8 handles + move, in fractions of the frame.
 * `ratio` (w/h in pixels) locks the aspect; Shift locks the current one.
 */
export function CropBox({ crop, ratio, docW, docH, scale, onChange }: { crop: CropRect; ratio: number | null; docW: number; docH: number; scale: number; onChange: (c: CropRect, push: boolean) => void }) {
  const drag = useRef<{ kind: string; sx: number; sy: number; c: CropRect; pushed: boolean } | null>(null);
  const W = docW * scale;
  const H = docH * scale;
  const rx = crop.x * W;
  const ry = crop.y * H;
  const rw = crop.w * W;
  const rh = crop.h * H;
  const handles = ["nw", "n", "ne", "e", "se", "s", "sw", "w"];

  const down = (kind: string) => (e: React.PointerEvent) => {
    e.stopPropagation();
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    drag.current = { kind, sx: e.clientX, sy: e.clientY, c: crop, pushed: false };
  };
  const move = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const dx = (e.clientX - g.sx) / W;
    const dy = (e.clientY - g.sy) / H;
    let { x, y, w, h } = g.c;
    const min = 0.02;
    if (g.kind === "move") {
      x = Math.max(0, Math.min(1 - w, x + dx));
      y = Math.max(0, Math.min(1 - h, y + dy));
    } else {
      if (g.kind.includes("w")) {
        const nx = Math.max(0, Math.min(x + w - min, x + dx));
        w += x - nx;
        x = nx;
      }
      if (g.kind.includes("e")) w = Math.max(min, Math.min(1 - x, w + dx));
      if (g.kind.includes("n")) {
        const ny = Math.max(0, Math.min(y + h - min, y + dy));
        h += y - ny;
        y = ny;
      }
      if (g.kind.includes("s")) h = Math.max(min, Math.min(1 - y, h + dy));
      const r = ratio ?? (e.shiftKey ? (g.c.w * docW) / (g.c.h * docH) : null);
      if (r) {
        // derive the dependent side in pixel space, then clamp to the frame
        if (g.kind === "n" || g.kind === "s") w = (h * docH * r) / docW;
        else h = (w * docW) / r / docH;
        if (x + w > 1) {
          w = 1 - x;
          h = (w * docW) / r / docH;
        }
        if (g.kind.includes("n")) y = g.c.y + g.c.h - h;
        if (y < 0) {
          y = 0;
          h = g.c.y + g.c.h;
          w = (h * docH * r) / docW;
        }
        if (y + h > 1) {
          h = 1 - y;
          w = (h * docH * r) / docW;
        }
        if (g.kind.includes("w")) x = g.c.x + g.c.w - w;
        if (x < 0) {
          x = 0;
          w = g.c.x + g.c.w;
          h = (w * docW) / r / docH;
        }
      }
    }
    onChange({ x, y, w, h }, !g.pushed);
    g.pushed = true;
  };
  return (
    <div className="pcrop" onPointerMove={move} onPointerUp={() => (drag.current = null)} onPointerCancel={() => (drag.current = null)}>
      <svg className="pcrop__shade" width={W} height={H} aria-hidden="true">
        <path d={`M0,0H${W}V${H}H0Z M${rx},${ry}V${ry + rh}H${rx + rw}V${ry}Z`} fillRule="evenodd" />
      </svg>
      <div className="pcrop__box" style={{ left: rx, top: ry, width: rw, height: rh }} onPointerDown={down("move")} role="group" aria-label="Crop area">
        <i className="pcrop__grid" />
        {handles.map((k) => (
          <span key={k} className={`pcrop__h pcrop__h--${k}`} onPointerDown={down(k)} aria-hidden="true" />
        ))}
        <b className="pcrop__size">
          {Math.round(crop.w * docW)} × {Math.round(crop.h * docH)}
        </b>
      </div>
    </div>
  );
}
