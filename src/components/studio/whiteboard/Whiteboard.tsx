"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { uiFont } from "../fonts";
import { useHistory } from "../history";
import { SI, type SIName } from "../icons";
import { canvasBlob, ColorField, ExportMenu, IconBtn, RailButton, RailSep, Section, Seg, Slider, Studio, Toggle, UndoRedo, useKeys, useToast } from "../Studio";

type Kind = "path" | "hl" | "rect" | "ellipse" | "line" | "arrow" | "text" | "note" | "image";
type Tool = "select" | "hand" | "pen" | "hl" | "eraser" | "rect" | "ellipse" | "line" | "arrow" | "text" | "note";
interface El {
  id: string;
  k: Kind;
  x: number;
  y: number;
  w: number;
  h: number;
  pts?: number[];
  stroke: string;
  fill: string | null;
  sw: number;
  text?: string;
  fs?: number;
  src?: string;
}
interface Board {
  els: El[];
  bg: string;
}

const COLORS = ["#111111", "#f1eee6", "#ff3b30", "#ff9500", "#ffcc00", "#34c759", "#e11d2a", "#0a84ff", "#5e5ce6", "#ff2d92"];
const NOTES = ["#fff3a3", "#ffd6e0", "#cdeffd", "#d7f8d0", "#e9ddff", "#ffe2c4"];
const KEY = "unfck:whiteboard";
let n = 0;
const nid = () => `e${Date.now().toString(36)}${(n++).toString(36)}`;

const norm = (e: El): El => (e.k === "line" || e.k === "arrow" || e.k === "path" || e.k === "hl" ? e : { ...e, x: Math.min(e.x, e.x + e.w), y: Math.min(e.y, e.y + e.h), w: Math.abs(e.w), h: Math.abs(e.h) });

function bounds(e: El) {
  if (e.pts?.length) {
    const xs = e.pts.filter((_, i) => i % 2 === 0),
      ys = e.pts.filter((_, i) => i % 2 === 1);
    const x = Math.min(...xs),
      y = Math.min(...ys);
    return { x: x - e.sw, y: y - e.sw, w: Math.max(...xs) - x + e.sw * 2, h: Math.max(...ys) - y + e.sw * 2 };
  }
  if (e.k === "line" || e.k === "arrow") return { x: Math.min(e.x, e.x + e.w) - e.sw, y: Math.min(e.y, e.y + e.h) - e.sw, w: Math.abs(e.w) + e.sw * 2, h: Math.abs(e.h) + e.sw * 2 };
  return { x: e.x, y: e.y, w: e.w, h: e.h };
}
function smooth(p: number[]) {
  if (p.length < 4) return "";
  let d = `M${p[0]},${p[1]}`;
  for (let i = 2; i < p.length - 2; i += 2) d += ` Q${p[i]},${p[i + 1]} ${(p[i] + p[i + 2]) / 2},${(p[i + 1] + p[i + 3]) / 2}`;
  return d + ` L${p[p.length - 2]},${p[p.length - 1]}`;
}
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** One element as SVG markup (used for both on-screen and export). */
function ElSvg({ e, font }: { e: El; font: string }) {
  const common = { "data-id": e.id };
  switch (e.k) {
    case "path":
    case "hl":
      return <path {...common} d={smooth(e.pts ?? [])} stroke={e.stroke} strokeWidth={e.sw} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={e.k === "hl" ? 0.38 : 1} />;
    case "rect":
      return <rect {...common} x={e.x} y={e.y} width={e.w} height={e.h} rx={Math.min(10, e.w / 6, e.h / 6)} stroke={e.stroke} strokeWidth={e.sw} fill={e.fill ?? "transparent"} />;
    case "ellipse":
      return <ellipse {...common} cx={e.x + e.w / 2} cy={e.y + e.h / 2} rx={e.w / 2} ry={e.h / 2} stroke={e.stroke} strokeWidth={e.sw} fill={e.fill ?? "transparent"} />;
    case "line":
    case "arrow": {
      const x2 = e.x + e.w,
        y2 = e.y + e.h;
      const a = Math.atan2(e.h, e.w);
      const hl = Math.max(12, e.sw * 4);
      return (
        <g {...common}>
          <line x1={e.x} y1={e.y} x2={x2} y2={y2} stroke={e.stroke} strokeWidth={e.sw} strokeLinecap="round" />
          {e.k === "arrow" && <path d={`M${x2 - Math.cos(a - 0.45) * hl},${y2 - Math.sin(a - 0.45) * hl} L${x2},${y2} L${x2 - Math.cos(a + 0.45) * hl},${y2 - Math.sin(a + 0.45) * hl}`} stroke={e.stroke} strokeWidth={e.sw} fill="none" strokeLinecap="round" strokeLinejoin="round" />}
          <line x1={e.x} y1={e.y} x2={x2} y2={y2} stroke="transparent" strokeWidth={Math.max(16, e.sw + 12)} />
        </g>
      );
    }
    case "note":
      return (
        <g {...common}>
          <rect x={e.x + 3} y={e.y + 5} width={e.w} height={e.h} rx={6} fill="rgba(0,0,0,.18)" />
          <rect x={e.x} y={e.y} width={e.w} height={e.h} rx={6} fill={e.fill ?? NOTES[0]} />
          <TextBlock e={e} font={font} color="#1d1b16" pad={14} />
        </g>
      );
    case "text":
      return (
        <g {...common}>
          <rect x={e.x} y={e.y} width={e.w} height={e.h} fill="transparent" />
          <TextBlock e={e} font={font} color={e.stroke} pad={0} />
        </g>
      );
    case "image":
      return <image {...common} href={e.src} x={e.x} y={e.y} width={e.w} height={e.h} preserveAspectRatio="none" />;
  }
}

/** Wrapped text in SVG (word wrap measured with a canvas). */
let mctx: CanvasRenderingContext2D | null = null;
function wrapLines(text: string, maxW: number, fs: number, font: string) {
  mctx ??= document.createElement("canvas").getContext("2d")!;
  mctx.font = `600 ${fs}px ${font}`;
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const w of para.split(" ")) {
      const t = line ? `${line} ${w}` : w;
      if (mctx.measureText(t).width > maxW && line) {
        out.push(line);
        line = w;
      } else line = t;
    }
    out.push(line);
  }
  return out;
}
function TextBlock({ e, font, color, pad }: { e: El; font: string; color: string; pad: number }) {
  const fs = e.fs ?? 22;
  const lines = typeof document === "undefined" ? [e.text ?? ""] : wrapLines(e.text ?? "", Math.max(20, e.w - pad * 2), fs, font);
  return (
    <text x={e.x + pad} y={e.y + pad + fs} fontFamily={font} fontSize={fs} fontWeight={600} fill={color}>
      {lines.map((l, i) => (
        <tspan key={i} x={e.x + pad} dy={i ? fs * 1.25 : 0}>
          {l || " "}
        </tspan>
      ))}
    </text>
  );
}

export default function Whiteboard({ tool }: { tool: ToolDef }) {
  const h = useHistory<Board>({ els: [], bg: "#f6f4ee" });
  const d = h.state;
  const [toolSel, setTool] = useState<Tool>("pen");
  const [color, setColor] = useState("#111111");
  const [sw, setSw] = useState(4);
  const [fill, setFill] = useState(false);
  const [noteColor, setNoteColor] = useState(NOTES[0]);
  const [view, setView] = useState({ x: 0, y: 0, z: 1 });
  const [sel, setSel] = useState<string[]>([]);
  const [editing, setEditing] = useState<string | null>(null);
  const [grid, setGrid] = useState(true);
  const [autosave, setAutosave] = useState(true);
  const [marquee, setMarquee] = useState<{ x: number; y: number; w: number; h: number } | null>(null);
  const [space, setSpace] = useState(false);
  const svg = useRef<SVGSVGElement>(null);
  const toast = useToast();
  const font = useMemo(() => (typeof document !== "undefined" ? uiFont() : "system-ui"), []);

  // restore + autosave (local only)
  useEffect(() => {
    try {
      const s = localStorage.getItem(KEY);
      if (s) h.reset(JSON.parse(s));
      if (localStorage.getItem(`${KEY}:off`)) setAutosave(false);
    } catch {
      /* ignore */
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (!autosave) return;
    const t = setTimeout(() => {
      try {
        localStorage.setItem(KEY, JSON.stringify(d));
      } catch {
        toast.show("Board too large to autosave (images?). Export it to keep a copy.");
      }
    }, 500);
    return () => clearTimeout(t);
  }, [d, autosave, toast]);

  const toWorld = useCallback(
    (cx: number, cy: number) => {
      const r = svg.current!.getBoundingClientRect();
      return { x: (cx - r.left - view.x) / view.z, y: (cy - r.top - view.y) / view.z };
    },
    [view],
  );
  const selEls = d.els.filter((e) => sel.includes(e.id));
  const setEls = (f: (els: El[]) => El[], key?: string) => h.set((b) => ({ ...b, els: f(b.els) }), key);
  const liveEls = (f: (els: El[]) => El[]) => h.replace((b) => ({ ...b, els: f(b.els) }));

  /* ---------- images: paste / drop ---------- */
  const addImage = useCallback(
    async (file: Blob, at?: { x: number; y: number }) => {
      const bmp = await createImageBitmap(file).catch(() => null);
      if (!bmp) return toast.show("That image couldn't be opened.");
      const k = Math.min(1, 1200 / Math.max(bmp.width, bmp.height));
      const c = document.createElement("canvas");
      c.width = Math.round(bmp.width * k);
      c.height = Math.round(bmp.height * k);
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      const src = c.toDataURL(file.type === "image/jpeg" ? "image/jpeg" : "image/png", 0.9);
      const r = svg.current!.getBoundingClientRect();
      const p = at ?? toWorld(r.left + r.width / 2, r.top + r.height / 2);
      const w = Math.min(480, c.width),
        hh = (w * c.height) / c.width;
      const e: El = { id: nid(), k: "image", x: p.x - w / 2, y: p.y - hh / 2, w, h: hh, stroke: "none", fill: null, sw: 0, src };
      setEls((els) => [...els, e]);
      setSel([e.id]);
      setTool("select");
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [toWorld, toast],
  );
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      if ((e.target as HTMLElement).tagName === "TEXTAREA" || (e.target as HTMLElement).tagName === "INPUT") return;
      const f = [...(e.clipboardData?.files ?? [])].find((x) => x.type.startsWith("image/"));
      if (f) {
        e.preventDefault();
        void addImage(f);
        return;
      }
      const t = e.clipboardData?.getData("text/plain");
      if (t) {
        e.preventDefault();
        const r = svg.current!.getBoundingClientRect();
        const p = toWorld(r.left + r.width / 2, r.top + r.height / 2);
        const el: El = { id: nid(), k: "text", x: p.x - 150, y: p.y - 20, w: 300, h: 60, stroke: color, fill: null, sw: 0, text: t.slice(0, 2000), fs: 22 };
        setEls((els) => [...els, el]);
        setSel([el.id]);
      }
    };
    addEventListener("paste", onPaste);
    return () => removeEventListener("paste", onPaste);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [addImage, toWorld, color]);

  /* ---------- keyboard ---------- */
  const del = () => {
    if (!sel.length) return;
    setEls((els) => els.filter((e) => !sel.includes(e.id)));
    setSel([]);
  };
  const dup = () => {
    if (!sel.length) return;
    const copies = selEls.map((e) => ({ ...e, id: nid(), x: e.x + 24, y: e.y + 24, pts: e.pts?.map((v) => v + 24) }));
    setEls((els) => [...els, ...copies]);
    setSel(copies.map((c) => c.id));
  };
  const order = (front: boolean) => setEls((els) => (front ? [...els.filter((e) => !sel.includes(e.id)), ...els.filter((e) => sel.includes(e.id))] : [...els.filter((e) => sel.includes(e.id)), ...els.filter((e) => !sel.includes(e.id))]));
  const nudge = (dx: number, dy: number) => sel.length && setEls((els) => els.map((e) => (sel.includes(e.id) ? { ...e, x: e.x + dx, y: e.y + dy, pts: e.pts?.map((v, i) => v + (i % 2 ? dy : dx)) } : e)), "nudge");
  const T: Record<string, Tool> = { v: "select", p: "pen", m: "hl", e: "eraser", r: "rect", o: "ellipse", l: "line", a: "arrow", t: "text", n: "note", h: "hand" };
  useKeys({
    ...Object.fromEntries(Object.entries(T).map(([k, t]) => [k, () => setTool(t)])),
    delete: del,
    "mod+d": dup,
    "mod+a": () => setSel(d.els.map((e) => e.id)),
    escape: () => {
      setSel([]);
      setEditing(null);
    },
    "]": () => order(true),
    "[": () => order(false),
    arrowleft: (e) => nudge(e.shiftKey ? -10 : -1, 0),
    arrowright: (e) => nudge(e.shiftKey ? 10 : 1, 0),
    arrowup: (e) => nudge(0, e.shiftKey ? -10 : -1),
    arrowdown: (e) => nudge(0, e.shiftKey ? 10 : 1),
    "mod+0": () => setView({ x: 0, y: 0, z: 1 }),
    "shift+1": () => fitAll(),
  });
  useEffect(() => {
    const dn = (e: KeyboardEvent) => {
      if (e.code !== "Space" || (e.target as HTMLElement).closest("textarea,input,select,button")) return;
      e.preventDefault(); // Space pans the board, never scrolls the page
      setSpace(true);
    };
    const up = (e: KeyboardEvent) => e.code === "Space" && setSpace(false);
    addEventListener("keydown", dn);
    addEventListener("keyup", up);
    return () => {
      removeEventListener("keydown", dn);
      removeEventListener("keyup", up);
    };
  }, []);

  /* ---------- pointer ---------- */
  const drag = useRef<null | { mode: "draw" | "move" | "pan" | "marquee" | "resize" | "erase"; id?: string; sx: number; sy: number; vx: number; vy: number; orig?: El[]; pushed: boolean; cx: number; cy: number }>(null);
  const hitId = (t: EventTarget | null) => (t as Element | null)?.closest?.("[data-id]")?.getAttribute("data-id") ?? null;
  const eraseAt = (target: EventTarget | null) => {
    const id = hitId(target);
    if (id) liveEls((els) => els.filter((e) => e.id !== id));
  };
  const onDown = (e: React.PointerEvent) => {
    // keep focus where we put it (text editors), not on the page
    e.preventDefault();
    if (editing) {
      (document.activeElement as HTMLElement | null)?.blur?.();
      return;
    }
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    const p = toWorld(e.clientX, e.clientY);
    const base = { sx: p.x, sy: p.y, vx: view.x, vy: view.y, cx: e.clientX, cy: e.clientY, pushed: false };
    if (toolSel === "hand" || space || e.button === 1) return void (drag.current = { mode: "pan", ...base });
    if ((e.target as Element).getAttribute("data-handle")) {
      drag.current = { mode: "resize", id: sel[0], orig: selEls, ...base };
      return;
    }
    if (toolSel === "eraser") {
      h.set((b) => b); // boundary for undo
      h.seal();
      h.set((b) => ({ ...b }));
      drag.current = { mode: "erase", ...base, pushed: true };
      eraseAt(e.target);
      return;
    }
    if (toolSel === "select") {
      const id = hitId(e.target);
      if (id) {
        const next = e.shiftKey ? (sel.includes(id) ? sel.filter((x) => x !== id) : [...sel, id]) : sel.includes(id) ? sel : [id];
        setSel(next);
        drag.current = { mode: "move", orig: d.els.filter((x) => next.includes(x.id)), ...base };
      } else {
        if (!e.shiftKey) setSel([]);
        drag.current = { mode: "marquee", ...base };
        setMarquee({ x: p.x, y: p.y, w: 0, h: 0 });
      }
      return;
    }
    if (toolSel === "text" || toolSel === "note") {
      const el: El =
        toolSel === "note"
          ? { id: nid(), k: "note", x: p.x - 100, y: p.y - 80, w: 200, h: 160, stroke: "#1d1b16", fill: noteColor, sw: 0, text: "", fs: 20 }
          : { id: nid(), k: "text", x: p.x, y: p.y - 18, w: 320, h: 44, stroke: color, fill: null, sw: 0, text: "", fs: Math.max(16, sw * 5) };
      setEls((els) => [...els, el]);
      setSel([el.id]);
      setEditing(el.id);
      setTool("select");
      return;
    }
    const k: Kind = toolSel === "pen" ? "path" : (toolSel as Kind);
    const el: El = { id: nid(), k, x: p.x, y: p.y, w: 0, h: 0, stroke: color, fill: fill && (k === "rect" || k === "ellipse") ? color + "33" : null, sw: k === "hl" ? sw * 4 : sw, pts: k === "path" || k === "hl" ? [p.x, p.y] : undefined };
    setEls((els) => [...els, el]);
    drag.current = { mode: "draw", id: el.id, ...base, pushed: true };
  };
  const onMove = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const p = toWorld(e.clientX, e.clientY);
    if (g.mode === "pan") return setView((v) => ({ ...v, x: g.vx + (e.clientX - g.cx), y: g.vy + (e.clientY - g.cy) }));
    if (g.mode === "erase") return eraseAt(document.elementFromPoint(e.clientX, e.clientY));
    if (g.mode === "draw")
      return liveEls((els) =>
        els.map((x) => {
          if (x.id !== g.id) return x;
          if (x.pts) {
            const lx = x.pts[x.pts.length - 2],
              ly = x.pts[x.pts.length - 1];
            return Math.hypot(p.x - lx, p.y - ly) > 1.5 / view.z ? { ...x, pts: [...x.pts, p.x, p.y] } : x;
          }
          let w = p.x - g.sx,
            hh = p.y - g.sy;
          if (e.shiftKey) {
            if (x.k === "line" || x.k === "arrow") {
              const a = Math.round(Math.atan2(hh, w) / (Math.PI / 4)) * (Math.PI / 4);
              const L = Math.hypot(w, hh);
              w = Math.cos(a) * L;
              hh = Math.sin(a) * L;
            } else {
              const m = Math.max(Math.abs(w), Math.abs(hh));
              w = Math.sign(w || 1) * m;
              hh = Math.sign(hh || 1) * m;
            }
          }
          return { ...x, w, h: hh };
        }),
      );
    if (g.mode === "marquee") return setMarquee({ x: Math.min(g.sx, p.x), y: Math.min(g.sy, p.y), w: Math.abs(p.x - g.sx), h: Math.abs(p.y - g.sy) });
    const dx = p.x - g.sx,
      dy = p.y - g.sy;
    const push = !g.pushed;
    g.pushed = true;
    const apply = (f: (els: El[]) => El[]) => (push ? setEls(f) : liveEls(f));
    if (g.mode === "move") {
      const ids = g.orig!.map((o) => o.id);
      apply((els) => els.map((x) => (ids.includes(x.id) ? (() => { const o = g.orig!.find((q) => q.id === x.id)!; return { ...x, x: o.x + dx, y: o.y + dy, pts: o.pts?.map((v, i) => v + (i % 2 ? dy : dx)) }; })() : x)));
    } else if (g.mode === "resize") {
      const o = g.orig![0];
      apply((els) =>
        els.map((x) => {
          if (x.id !== o.id) return x;
          if (o.pts) {
            const b = bounds(o);
            const sx = Math.max(0.05, (b.w + dx) / b.w),
              sy = Math.max(0.05, (b.h + dy) / b.h);
            return { ...x, pts: o.pts.map((v, i) => (i % 2 ? b.y + (v - b.y) * sy : b.x + (v - b.x) * sx)) };
          }
          if (o.k === "line" || o.k === "arrow") return { ...x, w: o.w + dx, h: o.h + dy };
          const keep = o.k === "image" || e.shiftKey;
          let w = Math.max(16, o.w + dx),
            hh = Math.max(16, o.h + dy);
          if (keep) hh = (w * o.h) / o.w;
          return { ...x, w, h: hh };
        }),
      );
    }
  };
  const onUp = () => {
    const g = drag.current;
    drag.current = null;
    if (!g) return;
    if (g.mode === "marquee" && marquee) {
      const m = marquee;
      const inside = d.els.filter((e) => {
        const b = bounds(e);
        return b.x >= m.x && b.y >= m.y && b.x + b.w <= m.x + m.w && b.y + b.h <= m.y + m.h;
      });
      setSel((s) => [...new Set([...s, ...inside.map((e) => e.id)])]);
      setMarquee(null);
    }
    if (g.mode === "draw") {
      const el = h.get().els.find((x) => x.id === g.id);
      if (!el) return;
      const tiny = el.pts ? el.pts.length < 4 : Math.hypot(el.w, el.h) < 4;
      if (tiny) liveEls((els) => els.filter((x) => x.id !== g.id));
      else liveEls((els) => els.map((x) => (x.id === g.id ? norm(x) : x)));
    }
  };
  const onWheel = (e: React.WheelEvent) => {
    const r = svg.current!.getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) {
      const z = Math.max(0.1, Math.min(8, view.z * Math.exp(-e.deltaY * 0.0022)));
      const mx = e.clientX - r.left,
        my = e.clientY - r.top;
      setView({ z, x: mx - ((mx - view.x) / view.z) * z, y: my - ((my - view.y) / view.z) * z });
    } else setView((v) => ({ ...v, x: v.x - e.deltaX, y: v.y - e.deltaY }));
  };
  useEffect(() => {
    const el = svg.current;
    if (!el) return;
    const p = (e: WheelEvent) => e.preventDefault();
    el.addEventListener("wheel", p, { passive: false });
    return () => el.removeEventListener("wheel", p);
  }, []);

  const contentBounds = () => {
    if (!d.els.length) return { x: 0, y: 0, w: 800, h: 600 };
    const bs = d.els.map(bounds);
    const x = Math.min(...bs.map((b) => b.x)),
      y = Math.min(...bs.map((b) => b.y));
    return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y };
  };
  const fitAll = () => {
    const r = svg.current!.getBoundingClientRect();
    const b = contentBounds();
    const z = Math.min(3, Math.max(0.1, Math.min((r.width - 120) / b.w, (r.height - 120) / b.h)));
    setView({ z, x: r.width / 2 - (b.x + b.w / 2) * z, y: r.height / 2 - (b.y + b.h / 2) * z });
  };

  /* ---------- export ---------- */
  const svgString = (pad = 40) => {
    const b = contentBounds();
    const inner = svg.current!.querySelector("[data-layer]")!.innerHTML;
    return {
      w: Math.ceil(b.w + pad * 2),
      h: Math.ceil(b.h + pad * 2),
      xml: `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.ceil(b.w + pad * 2)}" height="${Math.ceil(b.h + pad * 2)}" viewBox="${b.x - pad} ${b.y - pad} ${b.w + pad * 2} ${b.h + pad * 2}"><rect x="${b.x - pad}" y="${b.y - pad}" width="${b.w + pad * 2}" height="${b.h + pad * 2}" fill="${esc(d.bg)}"/><style>text{font-family:${esc(font)},system-ui,sans-serif}</style>${inner}</svg>`,
    };
  };
  const exportRun = async (o: { format: "png" | "jpeg" | "webp" | "pdf" | "svg"; scale: number; quality: number }) => {
    if (!d.els.length) throw new Error("The board is empty.");
    setSel([]);
    await new Promise((r) => setTimeout(r, 30));
    const s = svgString();
    if (o.format === "svg") return new Blob([s.xml], { type: "image/svg+xml" });
    const img = new Image();
    img.src = URL.createObjectURL(new Blob([s.xml], { type: "image/svg+xml" }));
    await img.decode();
    const c = document.createElement("canvas");
    c.width = Math.round(s.w * o.scale);
    c.height = Math.round(s.h * o.scale);
    c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(img.src);
    return canvasBlob(c, o.format, o.quality);
  };

  const editEl = d.els.find((e) => e.id === editing);
  const one = selEls.length === 1 ? selEls[0] : null;
  const selBox = selEls.length ? (() => {
    const bs = selEls.map(bounds);
    const x = Math.min(...bs.map((b) => b.x)),
      y = Math.min(...bs.map((b) => b.y));
    return { x, y, w: Math.max(...bs.map((b) => b.x + b.w)) - x, h: Math.max(...bs.map((b) => b.y + b.h)) - y };
  })() : null;

  const tools: { t: Tool; icon: SIName; label: string; key: string }[] = [
    { t: "select", icon: "select", label: "Select", key: "V" },
    { t: "hand", icon: "hand", label: "Pan (Space)", key: "H" },
    { t: "pen", icon: "pen", label: "Pen", key: "P" },
    { t: "hl", icon: "highlight", label: "Highlighter", key: "M" },
    { t: "eraser", icon: "eraser", label: "Eraser", key: "E" },
    { t: "rect", icon: "rect", label: "Rectangle", key: "R" },
    { t: "ellipse", icon: "ellipse", label: "Ellipse", key: "O" },
    { t: "line", icon: "line", label: "Line", key: "L" },
    { t: "arrow", icon: "arrow", label: "Arrow", key: "A" },
    { t: "text", icon: "text", label: "Text", key: "T" },
    { t: "note", icon: "sticker", label: "Sticky note", key: "N" },
  ];

  const inspector = (
    <>
      <Section title="Style">
        <ColorField label="Colour" value={one?.k === "note" ? (one.fill ?? noteColor) : (one?.stroke ?? color)} swatches={COLORS} onChange={(c) => { setColor(c); if (selEls.length) setEls((els) => els.map((e) => (sel.includes(e.id) && e.k !== "note" && e.k !== "image" ? { ...e, stroke: c, fill: e.fill ? c + "33" : e.fill } : e)), "color"); }} />
        <Slider label="Stroke" value={one ? one.sw || sw : sw} min={1} max={24} unit="px" onChange={(v) => { setSw(v); if (selEls.length) setEls((els) => els.map((e) => (sel.includes(e.id) && e.sw ? { ...e, sw: e.k === "hl" ? v * 4 : v } : e)), "sw"); }} />
        <Toggle label="Fill shapes" checked={fill} onChange={(v) => { setFill(v); if (selEls.length) setEls((els) => els.map((e) => (sel.includes(e.id) && (e.k === "rect" || e.k === "ellipse") ? { ...e, fill: v ? e.stroke + "33" : null } : e))); }} />
        <div className="stfield">
          <div className="stfield__label">
            <span>Sticky note colour</span>
          </div>
          <div className="wb-notes">
            {NOTES.map((c) => (
              <button key={c} type="button" style={{ background: c }} aria-label={c} aria-pressed={noteColor === c} onClick={() => { setNoteColor(c); if (selEls.length) setEls((els) => els.map((e) => (sel.includes(e.id) && e.k === "note" ? { ...e, fill: c } : e))); }} />
            ))}
          </div>
        </div>
        {one && (one.k === "text" || one.k === "note") && <Slider label="Text size" value={one.fs ?? 22} min={10} max={96} unit="px" onChange={(v) => setEls((els) => els.map((e) => (e.id === one.id ? { ...e, fs: v } : e)), "fs")} />}
      </Section>
      {selEls.length > 0 && (
        <Section title={`Selection · ${selEls.length}`}>
          <div className="sbtnrow">
            <IconBtn icon="copy" label="Duplicate (Ctrl+D)" onClick={dup} />
            <IconBtn icon="up" label="Bring to front (])" onClick={() => order(true)} />
            <IconBtn icon="down" label="Send to back ([)" onClick={() => order(false)} />
            <IconBtn icon="trash" label="Delete (Del)" onClick={del} />
          </div>
          {one && (one.k === "text" || one.k === "note") && (
            <button type="button" className="sbtn" onClick={() => setEditing(one.id)}>
              <SI.text size={14} /> Edit text (or double-click)
            </button>
          )}
        </Section>
      )}
      <Section title="Board">
        <Seg name="Background" value={d.bg} options={[{ value: "#f6f4ee", label: "Paper" }, { value: "#ffffff", label: "White" }, { value: "#151517", label: "Dark" }, { value: "#0f3d2e", label: "Chalk" }]} onChange={(bg) => h.set((b) => ({ ...b, bg }))} />
        <Toggle label="Grid" checked={grid} onChange={setGrid} />
        <Toggle label="Autosave in this browser" checked={autosave} onChange={(v) => { setAutosave(v); try { if (v) localStorage.removeItem(`${KEY}:off`); else { localStorage.setItem(`${KEY}:off`, "1"); localStorage.removeItem(KEY); } } catch { /* ignore */ } }} />
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={fitAll}>
            Fit all (Shift+1)
          </button>
          <button type="button" className="sbtn" onClick={() => { if (d.els.length && confirm("Clear the whole board? (You can undo.)")) { h.set((b) => ({ ...b, els: [] })); setSel([]); } }}>
            Clear
          </button>
        </div>
        <label className="sbtn" style={{ cursor: "pointer" }}>
          <SI.image size={14} /> Add image
          <input type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; if (f) void addImage(f); e.target.value = ""; }} />
        </label>
        <p className="shint">Paste images or text with Ctrl+V. Space-drag or the hand tool pans; Ctrl+wheel zooms. Your board is saved only in this browser.</p>
      </Section>
    </>
  );

  const dark = d.bg === "#151517" || d.bg === "#0f3d2e";
  const gridSize = 28 * view.z;
  return (
    <div className="st-wrap">
      <Studio
        tips={["Pick a tool in the top bar: pen, shapes, arrows, sticky notes, text or images.", "Select (V) to move and resize; drag on empty space to select several.", "Space and drag pans the board; Ctrl and scroll zooms. Fit all brings everything into view.", "Bring forward or send back with ] and [; Ctrl D duplicates; Delete removes.", "The board can autosave in this browser. Export PNG or SVG; nothing is uploaded."]}
        tool={tool}
        rail={
          <>
            {tools.map((t, i) => (
              <span key={t.t} style={{ display: "contents" }}>
                {i === 2 && <RailSep />}
                <RailButton icon={t.icon} label={t.label} kbd={t.key} active={toolSel === t.t} onClick={() => setTool(t.t)} />
              </span>
            ))}
          </>
        }
        inspector={inspector}
        status={
          <>
            <span>
              Elements <b>{d.els.length}</b>
            </span>
            <span>
              Selected <b>{sel.length}</b>
            </span>
            <span>
              Zoom <b>{Math.round(view.z * 100)}%</b>
            </span>
            <span>{autosave ? "Autosaved locally" : "Autosave off"}</span>
          </>
        }
        center={
          <>
            <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
            <div className="sgroup">
              <IconBtn icon="zoomOut" label="Zoom out" onClick={() => setView((v) => ({ ...v, z: Math.max(0.1, v.z / 1.25) }))} />
              <button type="button" className="sbtn st-zoomval" data-tip="Reset to 100%" onClick={() => setView({ x: 0, y: 0, z: 1 })}>
                {Math.round(view.z * 100)}%
              </button>
              <IconBtn icon="zoomIn" label="Zoom in" onClick={() => setView((v) => ({ ...v, z: Math.min(8, v.z * 1.25) }))} />
              <IconBtn icon="fit" label="Fit all" onClick={fitAll} />
            </div>
          </>
        }
        actions={<ExportMenu name="whiteboard" formats={["png", "svg", "jpeg"]} scales={[1, 2, 3]} defaultScale={2} run={exportRun} disabled={!d.els.length} />}
      >
        <div
          className="wb"
          data-tool={space ? "hand" : toolSel}
          style={{ background: d.bg, backgroundImage: grid ? `radial-gradient(circle at 1px 1px, ${dark ? "rgba(255,255,255,.14)" : "rgba(0,0,0,.14)"} 1px, transparent 0)` : undefined, backgroundSize: `${gridSize}px ${gridSize}px`, backgroundPosition: `${view.x}px ${view.y}px` }}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const f = [...e.dataTransfer.files].find((x) => x.type.startsWith("image/"));
            if (f) void addImage(f, toWorld(e.clientX, e.clientY));
          }}
        >
          <svg ref={svg} className="wb-svg" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} onWheel={onWheel} onDoubleClick={(e) => { const id = hitId(e.target); const el = d.els.find((x) => x.id === id); if (el && (el.k === "text" || el.k === "note")) setEditing(el.id); }} role="img" aria-label="Whiteboard">
            <g transform={`translate(${view.x},${view.y}) scale(${view.z})`}>
              <g data-layer>
                {d.els.map((e) => (e.id === editing ? null : <ElSvg key={e.id} e={e} font={font} />))}
              </g>
              {selBox && !editing && (
                <g className="wb-sel">
                  <rect x={selBox.x - 4 / view.z} y={selBox.y - 4 / view.z} width={selBox.w + 8 / view.z} height={selBox.h + 8 / view.z} strokeWidth={1.5 / view.z} strokeDasharray={`${5 / view.z} ${4 / view.z}`} />
                  {one && <rect data-handle="se" className="wb-handle" x={selBox.x + selBox.w - 6 / view.z} y={selBox.y + selBox.h - 6 / view.z} width={12 / view.z} height={12 / view.z} strokeWidth={1.5 / view.z} />}
                </g>
              )}
              {marquee && <rect className="wb-marquee" x={marquee.x} y={marquee.y} width={marquee.w} height={marquee.h} strokeWidth={1 / view.z} />}
            </g>
          </svg>
          {editEl && (
            <textarea
              className="wb-edit"
              ref={(el) => {
                if (el && document.activeElement !== el) el.focus();
              }}
              value={editEl.text ?? ""}
              placeholder={editEl.k === "note" ? "Write a note…" : "Type…"}
              style={{
                left: view.x + editEl.x * view.z,
                top: view.y + editEl.y * view.z,
                width: editEl.w * view.z,
                height: Math.max(editEl.h, (editEl.fs ?? 22) * 2) * view.z,
                fontSize: (editEl.fs ?? 22) * view.z,
                padding: editEl.k === "note" ? 14 * view.z : 0,
                background: editEl.k === "note" ? (editEl.fill ?? NOTES[0]) : "transparent",
                color: editEl.k === "note" ? "#1d1b16" : editEl.stroke,
                fontFamily: font,
              }}
              onChange={(e) => {
                const t = e.target.value;
                setEls((els) => els.map((x) => (x.id === editEl.id ? { ...x, text: t, h: x.k === "text" ? Math.max(44, (t.split("\n").length + 0.4) * (x.fs ?? 22) * 1.25) : x.h } : x)), `txt-${editEl.id}`);
              }}
              onBlur={() => {
                const el = h.get().els.find((x) => x.id === editEl.id);
                if (el && el.k === "text" && !el.text?.trim()) liveEls((els) => els.filter((x) => x.id !== el.id));
                setEditing(null);
              }}
              onKeyDown={(e) => {
                if (e.key === "Escape") (e.target as HTMLTextAreaElement).blur();
              }}
            />
          )}
          {!d.els.length && !editing && <p className="wb-empty">Draw, type, drop images or add sticky notes. Everything stays on this device.</p>}
        </div>
        {toast.node}
      </Studio>
    </div>
  );
}
