"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SearchResults } from "@/components/app/SearchResults";
import { loadCatalog, useCatalog, useSearchBox } from "@/components/app/useSearch";
import { fileChoices, fileKind, setHandoff } from "@/runtime/handoff";
import type { CatalogItem } from "@/registry/search";
import { bytes } from "@/runtime/format";
import { sniff } from "@/runtime/sniff";

/* ============================================================
   Hero: a dot-matrix field that listens. The command bar types real
   tasks and the dots spell what they act on; type yourself and the
   dots follow; drop any file and the dots become its type while the
   tools that fit rise up. Identification happens locally.
   ============================================================ */

/** dot pitch: finer on phones so the stacked word stays legible */
let GAP = 12;
const RED: [number, number, number] = [225, 29, 42];
const DIM: [number, number, number] = [46, 38, 38];

const DEMO = [
  { q: "compress pdf", id: "compress-pdf", label: "PDF" },
  { q: "png to webp", id: "png-to-webp", label: "WEBP" },
  { q: "format json", id: "json-formatter", label: "{ }" },
  { q: "qr code", id: "qr-code-generator", label: "QR" },
  { q: "merge pdf", id: "merge-pdf", label: "PDF+" },
  { q: "word counter", id: "word-counter", label: "Aa" },
];

type Dot = { x: number; y: number; ox: number; oy: number; vx: number; vy: number; b: number; t: number };

function fileGlyph(g: CanvasRenderingContext2D, cx: number, cy: number, h: number) {
  const w = h * 0.76, r = h * 0.06, fold = h * 0.24, x = cx - w / 2, y = cy - h / 2;
  g.lineWidth = h * 0.07;
  g.lineCap = "round";
  g.lineJoin = "round";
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
  g.stroke();
  g.beginPath();
  g.moveTo(x + w - fold, y);
  g.lineTo(x + w - fold, y + fold);
  g.lineTo(x + w, y + fold);
  g.stroke();
  g.beginPath();
  g.moveTo(cx, y + h * 0.3);
  g.lineTo(cx, y + h * 0.74);
  g.moveTo(cx - h * 0.15, y + h * 0.59);
  g.lineTo(cx, y + h * 0.74);
  g.lineTo(cx + h * 0.15, y + h * 0.59);
  g.stroke();
}

export function Hero({ total }: { total: number }) {
  const router = useRouter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const dots = useRef<Dot[]>([]);
  const pointer = useRef({ x: -9999, y: -9999 });
  const HOME = "UNFCKED";
  const labelRef = useRef<string | null>(HOME);
  const fontRef = useRef("sans-serif");
  const relayout = useRef<() => void>(() => {});
  const burst = useRef(0);
  const wakeRef = useRef<() => void>(() => {});

  const [demo, setDemo] = useState(0);
  const [typed, setTyped] = useState("");
  const [user, setUser] = useState(false);
  const [file, setFile] = useState<{ source: File; kind: string } | null>(null);
  const choice = useRef(0);
  const [choosing, setChoosing] = useState(false);
  const [fits, setFits] = useState<CatalogItem[]>([]);
  const [over, setOver] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const { engine, want } = useCatalog();
  const box = useSearchBox(engine, { limit: 6, onPick: (it) => router.push(`/tools/${it.id}`) });

  const setLabel = useCallback((l0: string | null) => {
    const l = l0 ?? HOME;
    if (labelRef.current === l) return;
    labelRef.current = l;
    burst.current = 1;
    relayout.current();
    wakeRef.current();
  }, []);

  /* ---------- canvas ---------- */
  useEffect(() => {
    const c = canvas.current;
    if (!c || !wrap.current || typeof ResizeObserver === "undefined" || typeof IntersectionObserver === "undefined") return;
    const g = c.getContext("2d");
    if (!g) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;
    let W = 0, H = 0, raf = 0, visible = true;
    let ready = false;
    let alive = true; // fonts/timers can resolve after unmount (client navigation away)
    const mask = document.createElement("canvas");
    const mg = mask.getContext("2d", { willReadFrequently: true });
    if (!mg) return;

    const layout = () => {
      if (!alive || !wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      W = r.width;
      H = r.height;
      // Chrome can place a tab in a zero-width viewport. Canvas reads at
      // that size throw, even while the search and file inputs remain usable.
      // ResizeObserver rebuilds the dots once a real layout is available.
      if (W < 1 || H < 1) return;
      const dpr = Math.min(2, devicePixelRatio || 1);
      c.width = W * dpr;
      c.height = H * dpr;
      c.style.width = `${W}px`;
      c.style.height = `${H}px`;
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      mask.width = Math.ceil(W);
      mask.height = Math.ceil(H);
      mg.clearRect(0, 0, W, H);
      mg.fillStyle = mg.strokeStyle = "#fff";
      const narrow = W < 700;
      GAP = narrow ? 8 : 12;
      const cx = W / 2, cy = narrow ? H * 0.31 : H * 0.36;
      const l = labelRef.current;
      if (l && l !== "FILE") {
        mg.font = `600 100px ${fontRef.current}`;
        // on phones the brand word stacks (UN / FCKED) so it can be twice the size
        const lines = narrow && l === HOME ? ["UN", "FCKED"] : [l];
        const w100 = Math.max(...lines.map((t) => mg.measureText(t).width)) || 1;
        const maxH = H * (narrow ? (lines.length > 1 ? 0.34 : 0.22) : l === HOME ? 0.36 : 0.3);
        const fs = Math.min((W * (narrow ? 0.94 : 0.9) * 100) / w100, maxH / (0.72 * lines.length + 0.12 * (lines.length - 1)));
        mg.font = `600 ${fs}px ${fontRef.current}`;
        mg.textAlign = "center";
        mg.textBaseline = "middle";
        const lh = fs * 0.84;
        lines.forEach((t, j) => mg.fillText(t, cx, cy + fs * 0.04 + (j - (lines.length - 1) / 2) * lh));
      } else fileGlyph(mg, cx, cy, H * 0.3);
      let data: Uint8ClampedArray;
      try {
        data = mg.getImageData(0, 0, mask.width, mask.height).data;
      } catch {
        // Browsers can also disable pixel reads. Skip the decoration only.
        dots.current = [];
        return;
      }
      const old = dots.current;
      // phones: the first word appears already formed. The dot-by-dot fade-in
      // costs ~60 frames of work on a slow CPU right while the page hydrates.
      const instant = coarse && old.length === 0;
      const list: Dot[] = [];
      let k = 0;
      for (let y = GAP / 2; y < H; y += GAP)
        for (let x = GAP / 2; x < W; x += GAP) {
          const a = data[(Math.round(y) * mask.width + Math.round(x)) * 4 + 3];
          const p = old[k];
          const t = a > 70 ? 1 : 0;
          list.push({ x: p?.x ?? x, y: p?.y ?? y, ox: x, oy: y, vx: p?.vx ?? 0, vy: p?.vy ?? 0, b: p?.b ?? (instant ? t : 0), t });
          k++;
        }
      dots.current = list;
    };
    relayout.current = layout;

    // Perf: every dot is drawn into a few batched paths (one fill per colour
    // level, not one per dot), and the loop sleeps once everything settles.
    // Pointer moves and word changes wake it (wake()).
    const LEVELS = 6;
    const levelColor = Array.from({ length: LEVELS + 1 }, (_, l) => {
      const k = l / LEVELS;
      return `rgb(${Math.round(DIM[0] + (RED[0] - DIM[0]) * k)},${Math.round(DIM[1] + (RED[1] - DIM[1]) * k)},${Math.round(DIM[2] + (RED[2] - DIM[2]) * k)})`;
    });
    const frame = () => {
      raf = 0;
      if (!alive || W < 1 || H < 1) return;
      g.clearRect(0, 0, W, H);
      const { x: px, y: py } = pointer.current;
      const R = coarse ? 0 : 150;
      const kick = burst.current;
      burst.current = kick < 0.01 ? 0 : kick * 0.9;
      const u = GAP / 12;
      // two-plate print: a bone outline plate sits off-register under the red
      // dots; a new word knocks the plates apart, then they settle back.
      const reg = u * (2.2 + kick * 16);
      const ox = reg, oy = reg * 0.8;
      let moving = kick > 0.01;
      const list = dots.current;
      for (const d of list) {
        if (reduce) {
          d.b = d.t;
          d.x = d.ox;
          d.y = d.oy;
          continue;
        }
        if (R) {
          const dx = d.x - px, dy = d.y - py, dd = dx * dx + dy * dy;
          if (dd < R * R) {
            const dist = Math.sqrt(dd) || 1;
            const f = (1 - dist / R) * 1.7;
            d.vx += (dx / dist) * f;
            d.vy += (dy / dist) * f;
          }
        }
        if (kick > 0.05 && d.t) {
          d.vx += Math.sin(d.ox * 0.05 + d.oy * 0.03) * kick * 1.6;
          d.vy += Math.cos(d.oy * 0.05) * kick * 1.6;
        }
        d.vx = (d.vx + (d.ox - d.x) * 0.07) * 0.8;
        d.vy = (d.vy + (d.oy - d.y) * 0.07) * 0.8;
        d.x += d.vx;
        d.y += d.vy;
        const db = (d.t - d.b) * 0.09;
        d.b += db;
        if (!moving && (Math.abs(d.vx) + Math.abs(d.vy) > 0.02 || Math.abs(db) > 0.002)) moving = true;
      }
      // 1) dim field: tiny squares, one path
      const s0 = 2 * u;
      g.fillStyle = levelColor[0];
      g.beginPath();
      for (const d of list) if (d.b < 0.5 / LEVELS) g.rect(d.x - s0 / 2, d.y - s0 / 2, s0, s0);
      g.fill();
      // 2) bone plate under lit dots, one path
      g.strokeStyle = "rgba(242,235,225,0.5)";
      g.lineWidth = Math.max(1, u);
      g.beginPath();
      for (const d of list)
        if (d.b > 0.4) {
          const r = (1 + d.b * 2.05) * u;
          g.moveTo(d.x + ox + r, d.y + oy);
          g.arc(d.x + ox, d.y + oy, r, 0, Math.PI * 2);
        }
      g.stroke();
      // 3) lit dots, one path per brightness level
      for (let l = 1; l <= LEVELS; l++) {
        const r = (1 + (l / LEVELS) * 2.05) * u;
        g.fillStyle = levelColor[l];
        g.beginPath();
        for (const d of list) {
          if (Math.round(d.b * LEVELS) !== l) continue;
          g.moveTo(d.x + r, d.y);
          g.arc(d.x, d.y, r, 0, Math.PI * 2);
        }
        g.fill();
      }
      if (visible && !reduce && moving) raf = requestAnimationFrame(frame);
    };
    const wake = () => {
      if (alive && !raf && visible && W >= 1 && H >= 1) raf = requestAnimationFrame(frame);
    };
    wakeRef.current = wake;

    // start drawing once the browser is idle, so it never competes with hydration
    const idle = (fn: () => void) => ("requestIdleCallback" in window ? requestIdleCallback(fn, { timeout: 1200 }) : setTimeout(fn, 150));
    (document.fonts?.ready ?? Promise.resolve()).then(() =>
      idle(() => {
        if (!alive) return;
        const h = document.querySelector(".h-l1");
        if (h) fontRef.current = getComputedStyle(h).fontFamily;
        ready = true;
        layout();
        frame();
      }),
    );
    const ro = new ResizeObserver(() => {
      if (!ready) return; // the first layout happens in the idle start above
      layout();
      wake();
    });
    ro.observe(wrap.current!);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      raf = 0;
      if (visible) wake();
    });
    io.observe(c);
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
      if (!coarse && e.clientY < r.bottom + 160 && e.clientY > r.top - 160) wake();
    };
    const onLeave = () => {
      pointer.current = { x: -9999, y: -9999 };
      wake();
    };
    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  /* ---------- auto-typing demo drives the dots ---------- */
  useEffect(() => {
    if (user || file) return;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const d = DEMO[demo];
    if (reduce) {
      setTyped(d.q);
      setLabel(d.label);
      return;
    }
    let k = 0;
    setTyped("");
    const start = setTimeout(() => {
      const t = setInterval(() => {
        k++;
        setTyped(d.q.slice(0, k));
        if (k >= d.q.length) {
          clearInterval(t);
          setLabel(d.label);
        }
      }, 65);
      timers.push(t);
    }, 3200);
    const timers: ReturnType<typeof setInterval>[] = [];
    const next = setTimeout(() => {
      setLabel(null);
      setDemo((x) => (x + 1) % DEMO.length);
    }, 3200 + d.q.length * 65 + 2600);
    return () => {
      clearTimeout(start);
      clearTimeout(next);
      timers.forEach(clearInterval);
    };
  }, [demo, user, file, setLabel]);

  /* typing yourself: dots spell your first word */
  useEffect(() => {
    if (!user || file) return;
    const w = box.q.trim().split(/\s+/)[0] ?? "";
    setLabel(w ? w.slice(0, 5).toUpperCase() : null);
  }, [box.q, user, file, setLabel]);

  /* ---------- drop anywhere ---------- */
  const handle = useCallback(
    async (f?: File) => {
      if (!f) return;
      const token = ++choice.current;
      setFile({source:f, kind:f.type || "File"});
      setFits([]);
      setChoosing(true);
      try {
        const [s, items] = await Promise.all([sniff(f), loadCatalog()]);
        if (choice.current !== token) return;
        const {ext, label} = fileKind(f,s);
        setFile({source:f, kind:label});
        setLabel((ext || "file").slice(0, 5).toUpperCase());
        setFits(fileChoices(items,f,s,12));
      } catch {
        if (choice.current === token) setFits([]);
      } finally {
        if (choice.current === token) setChoosing(false);
      }
    },
    [setLabel],
  );
  useEffect(() => {
    let depth = 0;
    const enter = (e: DragEvent) => {
      if (!e.dataTransfer?.types.includes("Files")) return;
      depth++;
      setOver(true);
    };
    const leave = () => {
      depth = Math.max(0, depth - 1);
      if (!depth) setOver(false);
    };
    const overFn = (e: DragEvent) => e.preventDefault();
    const drop = (e: DragEvent) => {
      e.preventDefault();
      depth = 0;
      setOver(false);
      if (e.dataTransfer?.files[0]) {
        handle(e.dataTransfer.files[0]);
        wrap.current?.scrollIntoView({ behavior: "smooth" });
      }
    };
    addEventListener("dragenter", enter);
    addEventListener("dragleave", leave);
    addEventListener("dragover", overFn);
    addEventListener("drop", drop);
    return () => {
      removeEventListener("dragenter", enter);
      removeEventListener("dragleave", leave);
      removeEventListener("dragover", overFn);
      removeEventListener("drop", drop);
    };
  }, [handle]);

  const d = DEMO[demo];
  return (
    <section className="h-hero" ref={wrap} data-over={over} aria-labelledby="h-title">
      <canvas ref={canvas} className="h-canvas" aria-hidden="true" />
      {over && (
        <div className="h-dropveil" aria-hidden="true">
          <span>Drop it. It stays on your device.</span>
        </div>
      )}
      <h1 id="h-title" className="h-top">
        <span className="h-l1">The internet,</span>
        {/* the visible word is drawn by .h-l2; real text so crawlers and screen readers get the whole heading */}
        <span className="sr-only"> unfcked.</span>
        <span className="h-l2" aria-hidden="true" />
      </h1>
      <div className="h-copy">
        {!file ? (
          <>
            <h2 className="h-sub h-tag">Free online tools for PDFs, images, video, audio, text and code.</h2>
            <p className="h-sub">
              {total} free tools that do the job and get out of the way. Merge a PDF, shrink a photo for an exam form, cut a ringtone or format JSON, all inside your browser. <b>No account, no daily limit, no watermark, and your files never leave your device.</b>
            </p>
            <form
              className="h-bar"
              onSubmit={(e) => {
                e.preventDefault();
                if (user && box.list[box.active]) router.push(`/tools/${box.list[box.active].id}`);
                else if (user && box.q.trim()) router.push(`/tools?q=${encodeURIComponent(box.q.trim())}`);
                else router.push(`/tools/${d.id}`);
              }}
            >
              <span className="h-bar__prompt" aria-hidden="true">
                unfck&nbsp;›
              </span>
              <input
                value={user ? box.q : typed}
                className={user ? "" : "is-auto"}
                size={user ? undefined : Math.max(1, typed.length)}
                onFocus={() => {
                  want();
                  if (!user) {
                    setUser(true);
                    box.setQ("");
                    setLabel(null);
                  }
                }}
                onChange={(e) => box.setQ(e.target.value)}
                onKeyDown={box.onKeyDown}
                placeholder="what do you need?"
                aria-label="What do you need to do? Search tools"
                role="combobox"
                aria-expanded={user && box.q.trim().length > 0}
                aria-controls="h-results"
                autoComplete="off"
                spellCheck={false}
              />
              {!user && <span className="h-bar__caret" aria-hidden="true" />}
              <span className="h-bar__spacer" />
              <button type="submit" className="h-bar__go">
                {user ? "Search" : "Open"} <span aria-hidden="true">↵</span>
              </button>
              {user && box.q.trim() && (
                <div className="h-bar__results">
                  <SearchResults id="h-results" q={box.q} results={box.results} suggestions={box.suggestions} active={box.active} setActive={box.setActive} loading={!engine} />
                </div>
              )}
            </form>
            <p className="h-alt">
              <button type="button" onClick={() => fileInput.current?.click()}>
                or drop any file on this page
              </button>
              <span aria-hidden="true">·</span>
              <Link href="/tools">browse all {total} tools →</Link>
            </p>
          </>
        ) : (
          <div className="h-fits" aria-live="polite">
            <p className="h-file">
              <b>{file.source.name}</b> · {file.kind} · {bytes(file.source.size)} · <span>read on your device, not uploaded</span>
            </p>
            {!fits.length && <p>{choosing ? "Finding tools…" : "No matching tools loaded. Try another file or use search."}</p>}
            <ul>
              {fits.map((t, k) => (
                <li key={t.id} style={{ animationDelay: `${k * 45}ms` }}>
                  <Link href={`/tools/${t.id}`} prefetch={false} onNavigate={() => setHandoff([file.source], t.id)}>{t.name}</Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="h-again"
              onClick={() => {
                choice.current++;
                setFile(null);
                setFits([]);
                setLabel(null);
              }}
            >
              ← try another file
            </button>
          </div>
        )}
      </div>
      <input ref={fileInput} type="file" hidden onChange={(e) => { handle(e.target.files?.[0]); e.target.value = ""; }} />
    </section>
  );
}
