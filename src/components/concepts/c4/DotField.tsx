"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadCatalog } from "@/components/app/useSearch";
import { ToolSearch, type CatalogItem } from "@/registry/search";
import { sniff } from "@/runtime/sniff";
import { bytes } from "@/runtime/format";

/**
 * Drop Anything. A dot-matrix field draws a file glyph; the pointer parts the
 * dots. Drop a real file anywhere: it's identified locally (magic bytes), the
 * dots re-form into its type, and the tools that fit rise up.
 */
const GAP = 13;
const MINT = [124, 255, 196];

type Dot = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; b: number; t: number };

function drawFileGlyph(g: CanvasRenderingContext2D, cx: number, cy: number, h: number) {
  const w = h * 0.76, r = h * 0.06, fold = h * 0.24;
  const x = cx - w / 2, y = cy - h / 2;
  g.beginPath();
  g.moveTo(x + r, y);
  g.lineTo(x + w - fold, y);
  g.lineTo(x + w, y + fold);
  g.lineTo(x + w, y + h - r);
  g.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  g.lineTo(x + r, y + h);
  g.quadraticCurveTo(x, y + h, x, y + h - r);
  g.lineTo(x, y + r);
  g.quadraticCurveTo(x, y, x + r, y);
  g.closePath();
  g.lineWidth = h * 0.065;
  g.stroke();
  // folded corner
  g.beginPath();
  g.moveTo(x + w - fold, y);
  g.lineTo(x + w - fold, y + fold);
  g.lineTo(x + w, y + fold);
  g.stroke();
  // down arrow
  g.beginPath();
  g.moveTo(cx, y + h * 0.3);
  g.lineTo(cx, y + h * 0.74);
  g.moveTo(cx - h * 0.15, y + h * 0.59);
  g.lineTo(cx, y + h * 0.74);
  g.lineTo(cx + h * 0.15, y + h * 0.59);
  g.lineCap = "round";
  g.lineJoin = "round";
  g.stroke();
}

export function DotField({ total }: { total: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<Dot[]>([]);
  const pointer = useRef({ x: -9999, y: -9999 });
  const label = useRef<string | null>(null);
  const relayout = useRef<() => void>(() => {});
  const [file, setFile] = useState<{ name: string; size: number; kind: string; ext: string } | null>(null);
  const [tools, setTools] = useState<CatalogItem[]>([]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  // build dots + target mask
  useEffect(() => {
    const c = canvas.current!;
    const g = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0, H = 0, raf = 0, visible = true;
    const mask = document.createElement("canvas");
    const mg = mask.getContext("2d", { willReadFrequently: true })!;

    const layout = () => {
      const r = wrap.current!.getBoundingClientRect();
      W = r.width;
      H = r.height;
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = W * dpr;
      c.height = H * dpr;
      c.style.width = `${W}px`;
      c.style.height = `${H}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.width = W;
      mask.height = H;
      mg.clearRect(0, 0, W, H);
      mg.fillStyle = mg.strokeStyle = "#fff";
      const cx = W / 2, cy = H * 0.4, size = Math.min(H * 0.46, W * 0.5);
      if (label.current) {
        mg.font = `800 ${Math.min(size * 0.62, (W * 0.8) / Math.max(2, label.current.length) * 1.25)}px "Unbounded Variable", sans-serif`;
        mg.textAlign = "center";
        mg.textBaseline = "middle";
        mg.fillText(label.current, cx, cy);
      } else drawFileGlyph(mg, cx, cy, size);
      const data = mg.getImageData(0, 0, W, H).data;
      const old = dots.current;
      const list: Dot[] = [];
      let k = 0;
      for (let y = GAP / 2; y < H; y += GAP)
        for (let x = GAP / 2; x < W; x += GAP) {
          const a = data[(Math.round(y) * W + Math.round(x)) * 4 + 3];
          const prev = old[k];
          list.push({ x: prev?.x ?? x, y: prev?.y ?? y, ox: x, oy: y, vx: prev?.vx ?? 0, vy: prev?.vy ?? 0, b: prev?.b ?? 0, t: a > 60 ? 1 : 0 });
          k++;
        }
      dots.current = list;
    };
    relayout.current = layout;

    const frame = () => {
      g.clearRect(0, 0, W, H);
      const { x: px, y: py } = pointer.current;
      for (const d of dots.current) {
        if (!reduce) {
          const dx = d.x - px, dy = d.y - py, dist2 = dx * dx + dy * dy;
          if (dist2 < 140 * 140) {
            const f = (1 - Math.sqrt(dist2) / 140) * 1.6;
            const inv = 1 / Math.max(1, Math.sqrt(dist2));
            d.vx += dx * inv * f;
            d.vy += dy * inv * f;
          }
          d.vx += (d.ox - d.x) * 0.06;
          d.vy += (d.oy - d.y) * 0.06;
          d.vx *= 0.82;
          d.vy *= 0.82;
          d.x += d.vx;
          d.y += d.vy;
          d.b += (d.t - d.b) * 0.08;
        } else d.b = d.t;
        const lit = d.b;
        const r = 1.1 + lit * 1.6;
        const mix = (a: number, bb: number) => Math.round(a + (bb - a) * lit);
        g.fillStyle = `rgb(${mix(46, MINT[0])},${mix(50, MINT[1])},${mix(48, MINT[2])})`;
        g.beginPath();
        g.arc(d.x, d.y, r, 0, Math.PI * 2);
        g.fill();
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      layout();
      frame();
    });
    const ro = new ResizeObserver(() => {
      layout();
      if (reduce) frame();
    });
    ro.observe(wrap.current!);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => (pointer.current = { x: -9999, y: -9999 });
    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const handle = useCallback(async (f?: File) => {
    if (!f) return;
    const s = await sniff(f);
    const ext = (s?.ext ?? f.name.split(".").pop() ?? "file").toLowerCase().slice(0, 5);
    const kind = s?.label ?? (f.type || "File");
    label.current = ext.toUpperCase();
    relayout.current();
    setFile({ name: f.name, size: f.size, kind, ext });
    try {
      const items = await loadCatalog();
      const eng = new ToolSearch(items);
      const alias: Record<string, string> = { jpg: "jpg jpeg", zip: "zip archive", mp4: "video mp4", webm: "video", wav: "audio wav", mp3: "audio mp3", txt: "text", csv: "csv" };
      const hits = eng.search(alias[ext] ?? ext, 40).filter((t) => t.formats.includes(ext) || t.name.toLowerCase().includes(ext));
      setTools((hits.length ? hits : eng.search(alias[ext] ?? ext, 12)).slice(0, 12));
    } catch {
      setTools([]);
    }
  }, []);

  // drop anywhere on the page
  useEffect(() => {
    const over = (e: DragEvent) => {
      e.preventDefault();
      setOver(true);
    };
    const leave = (e: DragEvent) => {
      if (!e.relatedTarget) setOver(false);
    };
    const drop = (e: DragEvent) => {
      e.preventDefault();
      setOver(false);
      handle(e.dataTransfer?.files[0]);
    };
    addEventListener("dragover", over);
    addEventListener("dragleave", leave);
    addEventListener("drop", drop);
    return () => {
      removeEventListener("dragover", over);
      removeEventListener("dragleave", leave);
      removeEventListener("drop", drop);
    };
  }, [handle]);

  return (
    <div className="d-hero" ref={wrap} data-over={over}>
      <canvas ref={canvas} className="d-canvas" aria-hidden="true" />
      <div className="d-copy">
        {!file ? (
          <>
            <h1>Drop anything.</h1>
            <p>
              A PDF, a photo, a spreadsheet, a song. We&apos;ll show you what you can do with it, right here. It never leaves your device.
            </p>
            <div className="d-actions">
              <button type="button" className="d-btn" onClick={() => input.current?.click()}>
                Choose a file
              </button>
              <Link href="/tools" className="d-link">
                or browse {total} tools →
              </Link>
            </div>
          </>
        ) : (
          <div className="d-result" aria-live="polite">
            <p className="d-file">
              <b>{file.name}</b> · {file.kind} · {bytes(file.size)} · <span>read locally, not uploaded</span>
            </p>
            <ul className="d-tools">
              {tools.map((t, k) => (
                <li key={t.id} style={{ animationDelay: `${k * 40}ms` }}>
                  <Link href={`/tools/${t.id}`}>{t.name}</Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="d-link"
              onClick={() => {
                label.current = null;
                relayout.current();
                setFile(null);
                setTools([]);
              }}
            >
              ← try another file
            </button>
          </div>
        )}
      </div>
      <input ref={input} type="file" hidden onChange={(e) => handle(e.target.files?.[0])} />
    </div>
  );
}
