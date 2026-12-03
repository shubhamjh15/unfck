"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { SearchResults } from "@/components/app/SearchResults";
import { loadCatalog, useCatalog, useSearchBox } from "@/components/app/useSearch";
import { ToolSearch, type CatalogItem } from "@/registry/search";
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
const BLOOD: [number, number, number] = [214, 22, 34];
const DIM: [number, number, number] = [46, 38, 38];

/** A drip hanging from the bottom edge of a lit letter dot. */
type Drip = { i: number; len: number; max: number; v: number; w: number; drop: { y: number; vy: number; a: number } | null; wait: number; a: number };
/** seeded PRNG so drips are stable per layout */
const rng = (seed: number) => () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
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
  const drips = useRef<Drip[]>([]);
  const dripKey = useRef("");
  const lastT = useRef(0);
  const burst = useRef(0);

  const [demo, setDemo] = useState(0);
  const [typed, setTyped] = useState("");
  const [user, setUser] = useState(false);
  const [file, setFile] = useState<{ name: string; size: number; kind: string; ext: string } | null>(null);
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
  }, []);

  /* ---------- canvas ---------- */
  useEffect(() => {
    const c = canvas.current!;
    const g = c.getContext("2d")!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = matchMedia("(pointer: coarse)").matches;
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
      const data = mg.getImageData(0, 0, mask.width, mask.height).data;
      const old = dots.current;
      const list: Dot[] = [];
      let k = 0;
      for (let y = GAP / 2; y < H; y += GAP)
        for (let x = GAP / 2; x < W; x += GAP) {
          const a = data[(Math.round(y) * mask.width + Math.round(x)) * 4 + 3];
          const p = old[k];
          list.push({ x: p?.x ?? x, y: p?.y ?? y, ox: x, oy: y, vx: p?.vx ?? 0, vy: p?.vy ?? 0, b: p?.b ?? 0, t: a > 70 ? 1 : 0 });
          k++;
        }
      dots.current = list;
      // drips hang from lit dots whose neighbour below is dark (the bottom edge of each stroke)
      const cols = Math.ceil((W - GAP / 2) / GAP);
      const rnd = rng(labelRef.current ? [...labelRef.current].reduce((a, ch) => a * 31 + ch.charCodeAt(0), 7) : 7);
      const next: Drip[] = [];
      list.forEach((d, i) => {
        if (!d.t) return;
        const below = list[i + cols];
        if (below && below.t) return;
        if (rnd() > (narrow ? 0.4 : 0.32)) return;
        const big = rnd() < 0.22;
        next.push({ i, len: 0, max: GAP * (big ? 6 + rnd() * 9 : 1.5 + rnd() * 4), v: 9 + rnd() * 26, w: 2.6 + rnd() * 1.6, drop: null, wait: rnd() * 1.2, a: 1 });
      });
      const key = `${labelRef.current}|${Math.round(W)}x${Math.round(H)}`;
      if (key === dripKey.current) {
        // same word, same size (e.g. a resize observer tick): keep every drip's progress
        const live = new Map(drips.current.filter((q) => q.max > 0).map((q) => [q.i, q]));
        drips.current = [...drips.current.filter((q) => q.max === 0 && q.a > 0.05), ...next.map((q) => live.get(q.i) ?? q)];
        return;
      }
      dripKey.current = key;
      // old drips drain away while the new word starts to bleed
      drips.current = [...drips.current.filter((q) => q.a > 0.05).map((q) => ({ ...q, max: 0, a: Math.min(q.a, 0.9) })), ...next];
    };
    relayout.current = layout;

    const frame = () => {
      g.clearRect(0, 0, W, H);
      const { x: px, y: py } = pointer.current;
      const R = coarse ? 0 : 150;
      const kick = burst.current;
      burst.current *= 0.9;
      for (const d of dots.current) {
        if (!reduce) {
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
            d.vx += (Math.sin(d.ox * 0.05 + d.oy * 0.03) * kick) * 1.6;
            d.vy += (Math.cos(d.oy * 0.05) * kick) * 1.6;
          }
          d.vx += (d.ox - d.x) * 0.07;
          d.vy += (d.oy - d.y) * 0.07;
          d.vx *= 0.8;
          d.vy *= 0.8;
          d.x += d.vx;
          d.y += d.vy;
          d.b += (d.t - d.b) * 0.09;
        } else d.b = d.t;
        const lit = d.b;
        const r = (1 + lit * 2.05) * (GAP / 12);
        g.fillStyle = `rgb(${Math.round(DIM[0] + (BLOOD[0] - DIM[0]) * lit)},${Math.round(DIM[1] + (BLOOD[1] - DIM[1]) * lit)},${Math.round(DIM[2] + (BLOOD[2] - DIM[2]) * lit)})`;
        g.beginPath();
        g.arc(d.x, d.y, r, 0, Math.PI * 2);
        g.fill();
        // wet highlight on lit dots
        if (lit > 0.6) {
          g.fillStyle = `rgba(255,190,180,${0.35 * lit})`;
          g.beginPath();
          g.arc(d.x - r * 0.35, d.y - r * 0.4, r * 0.32, 0, Math.PI * 2);
          g.fill();
        }
      }
      // blood: drips grow from the bottom edge, swell, release drops, regrow (time-based)
      const now = performance.now();
      const dt = Math.min(0.1, (now - (lastT.current || now)) / 1000);
      lastT.current = now;
      const list = dots.current;
      for (const q of drips.current) {
        const d = list[q.i];
        if (!d) continue;
        if (q.max === 0) {
          q.len *= Math.pow(0.02, dt);
          q.a *= Math.pow(0.04, dt);
        } else if (d.b > 0.7) {
          if (q.wait > 0) q.wait -= dt;
          else if (q.len < q.max) q.len = reduce ? q.max : q.len + q.v * dt * (1 + q.len / 90);
          else if (!q.drop && !reduce) {
            q.drop = { y: d.y + q.len, vy: 30, a: 1 };
            q.len *= 0.55;
            q.wait = 0.8 + ((q.i * 37) % 300) / 100;
          }
        }
        if (q.len > 0.6 && q.a > 0.02) {
          const x = d.x, y0 = d.y, y1 = d.y + q.len;
          const w = q.w * Math.min(1, 0.55 + q.len / 40);
          const grd = g.createLinearGradient(0, y0, 0, y1 + w);
          grd.addColorStop(0, `rgba(214,22,34,${q.a})`);
          grd.addColorStop(1, `rgba(122,10,18,${q.a})`);
          g.fillStyle = grd;
          g.beginPath();
          // tapered neck, swollen bulb at the end
          g.moveTo(x - w * 0.55, y0);
          g.quadraticCurveTo(x - w * 0.22, (y0 + y1) / 2, x - w * 0.42, y1 - w * 0.2);
          g.arc(x, y1, w * 0.62, Math.PI, 0, true);
          g.quadraticCurveTo(x + w * 0.22, (y0 + y1) / 2, x + w * 0.55, y0);
          g.closePath();
          g.fill();
          g.fillStyle = `rgba(255,200,190,${0.28 * q.a})`;
          g.beginPath();
          g.arc(x - w * 0.22, y1 - w * 0.1, w * 0.18, 0, Math.PI * 2);
          g.fill();
        }
        if (q.drop) {
          const o = q.drop;
          o.vy += 1100 * dt;
          o.y += o.vy * dt;
          const stretch = Math.min(3, 1 + o.vy * 0.004);
          g.fillStyle = `rgba(190,16,28,${o.a * q.a})`;
          g.beginPath();
          g.ellipse(d.x, o.y, q.w * 0.5, q.w * 0.5 * stretch, 0, 0, Math.PI * 2);
          g.fill();
          if (o.y > H) q.drop = null;
        }
      }
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    };

    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      const h = document.querySelector(".h-l1");
      if (h) fontRef.current = getComputedStyle(h).fontFamily;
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
      if (visible && !reduce) raf = requestAnimationFrame(frame);
    });
    io.observe(c);
    const onMove = (e: PointerEvent) => {
      const r = c.getBoundingClientRect();
      pointer.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };
    const onLeave = () => (pointer.current = { x: -9999, y: -9999 });
    addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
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
      const s = await sniff(f);
      const ext = (s?.ext ?? f.name.split(".").pop() ?? "file").toLowerCase().slice(0, 5);
      setFile({ name: f.name, size: f.size, kind: s?.label ?? (f.type || "File"), ext });
      setLabel(ext.toUpperCase());
      try {
        const eng = new ToolSearch(await loadCatalog());
        const alias: Record<string, string> = { jpg: "jpg jpeg", mp4: "mp4 video", webm: "webm video", wav: "wav audio", mp3: "mp3 audio", txt: "text", gz: "gzip" };
        const q = alias[ext] ?? ext;
        const hits = eng.search(q, 60).filter((t) => t.formats.includes(ext) || t.name.toLowerCase().includes(ext));
        const ranked = (hits.length ? hits : eng.search(q, 12)).sort((a, b) => Number(b.featured) - Number(a.featured));
        setFits(ranked.slice(0, 12));
      } catch {
        setFits([]);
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
      <h1 id="h-title" className="h-top" aria-label="The internet, unfcked.">
        <span className="h-l1">The internet,</span>
        <span className="h-l2" aria-hidden="true" />
      </h1>
      <div className="h-copy">
        {!file ? (
          <>
            <p className="h-sub">
              Stop paying for basic tools. {total} free tools that run in your browser. <b>No accounts. No paywalls. No uploads.</b>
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
              <b>{file.name}</b> · {file.kind} · {bytes(file.size)} · <span>read on your device, not uploaded</span>
            </p>
            <ul>
              {fits.map((t, k) => (
                <li key={t.id} style={{ animationDelay: `${k * 45}ms` }}>
                  <Link href={`/tools/${t.id}`}>{t.name}</Link>
                </li>
              ))}
            </ul>
            <button
              type="button"
              className="h-again"
              onClick={() => {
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
      <div className="h-ticker" aria-label="What UNFCK costs you">
        <span>
          <i>$0.00</i> spent
        </span>
        <span>
          <i>0</i> accounts
        </span>
        <span>
          <i>0</i> bytes uploaded
        </span>
        <span>
          <i>∞</i> files per day
        </span>
      </div>
      <input ref={fileInput} type="file" hidden onChange={(e) => handle(e.target.files?.[0])} />
    </section>
  );
}
