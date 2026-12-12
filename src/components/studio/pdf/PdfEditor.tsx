"use client";

import { Fragment, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { useHistory } from "../history";
import { SI, type SIName } from "../icons";
import { ColorField, EmptyDrop, ExportMenu, IconBtn, RailButton, RailSep, Section, Seg, Slider, Studio, TextField, Toggle, UndoRedo, useKeys, useOpenFiles, useToast } from "../Studio";
import { FONT_CSS, LINE_H, measureText, oid, readForm, savePdf, type FontId, type ObjType, type PObj, eraseObjs } from "./editModel";
import { openSource, pdfBlob, renderPage, type Source } from "./pdfdoc";
import { SignaturePad, type Sig } from "./SignaturePad";

type Tool = "select" | "text" | "sign" | "image" | "date" | "eraser" | ObjType;
const TOOLS: { id: Tool; icon: SIName; label: string; key: string }[] = [
  { id: "text", icon: "text", label: "Add text", key: "t" },
  { id: "sign", icon: "sign", label: "Signature", key: "s" },
  { id: "image", icon: "image", label: "Image", key: "i" },
  { id: "date", icon: "date", label: "Today's date", key: "d" },
  { id: "check", icon: "check", label: "Check mark", key: "k" },
  { id: "cross", icon: "x", label: "Cross mark", key: "x" },
  { id: "rect", icon: "rect", label: "Rectangle", key: "r" },
  { id: "ellipse", icon: "ellipse", label: "Ellipse", key: "o" },
  { id: "line", icon: "line", label: "Line", key: "l" },
  { id: "arrow", icon: "arrow", label: "Arrow", key: "a" },
  { id: "ink", icon: "pen", label: "Draw", key: "p" },
  { id: "highlight", icon: "highlight", label: "Highlight", key: "h" },
  { id: "whiteout", icon: "whiteout", label: "Whiteout: cover text in the PDF", key: "w" },
  { id: "redact", icon: "blur", label: "Redact: delete content for good", key: "b" },
  { id: "eraser", icon: "eraser", label: "Eraser: removes what you added", key: "e" },
];
/** toolbar groups: fill in, shapes, mark up, remove */
const GROUP_START = new Set(["rect", "ink", "whiteout"]);
const TIPS = [
  "Pick a tool in the top bar, then click on the page (text, signature, date, marks) or drag (shapes, highlight, whiteout, redact).",
  "Choose Select (V) to move, resize or delete anything you added. Double-click text to edit it.",
  "To change text that is already in the PDF, cover it with Whiteout (W) and add new text on top. Redact (B) removes the content for good.",
  "The eraser removes only what you added in this session, not the PDF's own content.",
  "Save PDF writes a new file to your device. Nothing is uploaded at any point.",
];
/** eraser diameter in screen px */
const ERASER_PX = 22;
const DRAG: Tool[] = ["rect", "ellipse", "line", "arrow", "ink", "highlight", "whiteout", "redact"];
const COLORS = ["#111111", "#ffffff", "#1a3fb8", "#0a84ff", "#0b6e4f", "#34c759", "#b3261e", "#ff3b30", "#ff9500", "#ffcc00"];
const BOXY: ObjType[] = ["rect", "ellipse", "highlight", "whiteout", "redact", "image", "check", "cross", "text"];

interface Defaults {
  color: string;
  size: number;
  font: FontId;
  bold: boolean;
  sw: number;
  fill: string | null;
  hl: string;
}

/* ------------------------------------------------------------------ */

function PageCanvas({ src, index, W, H, scale }: { src: Source; index: number; W: number; H: number; scale: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setSeen(true), { rootMargin: "600px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!seen) return;
    let alive = true;
    const t = setTimeout(async () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const c = await renderPage(src, index, Math.round(W * scale * dpr));
      const el = ref.current;
      if (!alive || !el) return;
      el.width = c.width;
      el.height = c.height;
      el.getContext("2d")!.drawImage(c, 0, 0);
    }, 90);
    return () => {
      alive = false;
      clearTimeout(t);
    };
  }, [seen, src, index, W, scale]);
  return <canvas ref={ref} className="pe-page__canvas" style={{ width: W * scale, height: H * scale }} aria-hidden="true" />;
}

function ObjView({ o, s, selected, editing, onText, onDoneEdit }: { o: PObj; s: number; selected: boolean; editing: boolean; onText: (t: string) => void; onDoneEdit: () => void }) {
  const base: React.CSSProperties = { left: o.x * s, top: o.y * s, width: o.w * s, height: o.h * s, opacity: o.opacity ?? 1 };
  switch (o.type) {
    case "text": {
      const st: React.CSSProperties = { ...base, width: undefined, height: undefined, fontFamily: FONT_CSS[o.font ?? "helv"], fontSize: (o.size ?? 14) * s, lineHeight: LINE_H, fontWeight: o.bold ? 700 : 400, color: o.color };
      return editing ? (
        <textarea
          className="pe-obj pe-text pe-text--edit"
          style={{ ...st, width: Math.max(o.w, 60) * s + 12, height: o.h * s + 4 }}
          value={o.text}
          ref={(el) => {
            if (el && document.activeElement !== el) {
              el.focus();
              el.select();
            }
          }}
          onChange={(e) => onText(e.target.value)}
          onBlur={onDoneEdit}
          onKeyDown={(e) => {
            if (e.key === "Escape" || (e.key === "Enter" && (e.ctrlKey || e.metaKey))) {
              e.preventDefault();
              e.stopPropagation();
              e.currentTarget.blur();
            }
          }}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Text"
        />
      ) : (
        <div className="pe-obj pe-text" style={st} data-id={o.id}>
          {o.text}
        </div>
      );
    }
    case "image":
      return <img className="pe-obj" style={base} src={o.src} alt="" draggable={false} data-id={o.id} />;
    case "rect":
      return <div className="pe-obj" data-id={o.id} style={{ ...base, border: `${(o.sw ?? 2) * s}px solid ${o.color}`, background: o.fill ?? "transparent" }} />;
    case "ellipse":
      return <div className="pe-obj" data-id={o.id} style={{ ...base, border: `${(o.sw ?? 2) * s}px solid ${o.color}`, background: o.fill ?? "transparent", borderRadius: "50%" }} />;
    case "highlight":
      return <div className="pe-obj pe-hl" data-id={o.id} style={{ ...base, background: o.color, opacity: 0.38 }} />;
    case "whiteout":
      return <div className="pe-obj" data-id={o.id} style={{ ...base, background: "#fff", outline: selected ? undefined : "1px dashed rgba(0,0,0,.12)" }} />;
    case "redact":
      return (
        <div className="pe-obj pe-redact" data-id={o.id} style={base}>
          <span>REDACTED</span>
        </div>
      );
    case "check":
    case "cross":
      return (
        <svg className="pe-obj" data-id={o.id} style={base} viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d={o.type === "check" ? "M12 55 L40 82 L90 18" : "M15 15 L85 85 M85 15 L15 85"} stroke={o.color} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        </svg>
      );
    default:
      return null;
  }
}

/** Lines, arrows and ink: one SVG per page so hit areas are exact. */
function VectorLayer({ objs, s, W, H, sel }: { objs: PObj[]; s: number; W: number; H: number; sel: string | null }) {
  return (
    <svg className="pe-vec" width={W * s} height={H * s} aria-hidden="true">
      <defs>
        {objs
          .filter((o) => o.type === "arrow")
          .map((o) => (
            <marker key={o.id} id={`ah-${o.id}`} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse" markerUnits="strokeWidth">
              <path d="M0,0 L10,5 L0,10" fill="none" stroke={o.color} strokeWidth={1.6} strokeLinecap="round" />
            </marker>
          ))}
      </defs>
      {objs.map((o) => {
        const sw = (o.sw ?? 2) * s;
        const common = { stroke: o.color, strokeWidth: sw, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, fill: "none", opacity: o.opacity ?? 1, "data-id": o.id };
        const hit = { stroke: "transparent", strokeWidth: Math.max(14, sw + 10), fill: "none", "data-id": o.id, style: { pointerEvents: "stroke" as const, cursor: "move" } };
        if (o.type === "ink") {
          const d = (o.pts ?? []).reduce((acc, v, i, p) => (i % 2 ? acc : acc + `${i ? "L" : "M"}${p[i] * s},${p[i + 1] * s} `), "");
          return (
            <g key={o.id}>
              <path d={d} {...common} />
              <path d={d} {...hit} />
              {sel === o.id && <path d={d} stroke="var(--acid)" strokeWidth={1} fill="none" strokeDasharray="4 3" />}
            </g>
          );
        }
        const pts = { x1: o.x * s, y1: o.y * s, x2: (o.x2 ?? o.x) * s, y2: (o.y2 ?? o.y) * s };
        return (
          <g key={o.id}>
            <line {...pts} {...common} markerEnd={o.type === "arrow" ? `url(#ah-${o.id})` : undefined} />
            <line {...pts} {...hit} />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ */

export default function PdfEditor({ tool }: { tool: ToolDef }) {
  const h = useHistory<PObj[]>([]);
  const objs = h.state;
  const [src, setSrc] = useState<Source | null>(null);
  const [tool_, setTool] = useState<Tool>("select");
  const [sel, setSel] = useState<string | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [def, setDef] = useState<Defaults>({ color: "#111111", size: 14, font: "helv", bold: false, sw: 2, fill: null, hl: "#ffeb3b" });
  const [zoom, setZoom] = useState<number | null>(null);
  const [fitScale, setFitScale] = useState(1);
  const [sigOpen, setSigOpen] = useState(false);
  const [sigs, setSigs] = useState<Sig[]>([]);
  const [pending, setPending] = useState<{ url: string; w: number; h: number; kind: "image" | "sign" } | null>(null);
  const [form, setForm] = useState<{ name: string; kind: string; value: string | boolean; options: string[] }[]>([]);
  const [formVals, setFormVals] = useState<Record<string, string | boolean>>({});
  const [flatten, setFlatten] = useState(false);
  const [rememberSig, setRememberSig] = useState(false);
  const [curPage, setCurPage] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const toast = useToast();
  const scale = zoom ?? fitScale;

  // remembered signatures (only if the user opted in)
  useEffect(() => {
    try {
      const raw = localStorage.getItem("unfck:signatures");
      if (raw) {
        setSigs(JSON.parse(raw));
        setRememberSig(true);
      }
    } catch {
      /* ignore */
    }
  }, []);
  useEffect(() => {
    try {
      if (rememberSig) localStorage.setItem("unfck:signatures", JSON.stringify(sigs.slice(0, 6)));
      else localStorage.removeItem("unfck:signatures");
    } catch {
      /* storage full or blocked */
    }
  }, [rememberSig, sigs]);

  const openFile = useCallback(
    async (files: File[]) => {
      try {
        const s = await openSource(files[0], 0);
        if (s.kind !== "pdf") throw new Error("Open a PDF to edit. (To turn images into a PDF, use the PDF Organizer.)");
        setSrc(s);
        h.reset([]);
        setSel(null);
        setZoom(null);
        const f = await readForm(s.bytes);
        setForm(f);
        setFormVals({});
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't open that PDF.");
      }
    },
    [h, toast],
  );
  const { open, take, dropProps } = useOpenFiles("application/pdf,.pdf", openFile);
  const imgPick = useOpenFiles(
    "image/png,image/jpeg,image/webp,image/gif",
    async (fs) => {
      const f = fs[0];
      const bmp = await createImageBitmap(f).catch(() => null);
      if (!bmp) return toast.show("That image couldn't be opened.");
      const c = document.createElement("canvas");
      const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
      c.width = Math.round(bmp.width * k);
      c.height = Math.round(bmp.height * k);
      c.getContext("2d")!.drawImage(bmp, 0, 0, c.width, c.height);
      const jpg = f.type === "image/jpeg";
      setPending({ url: c.toDataURL(jpg ? "image/jpeg" : "image/png", 0.92), w: c.width, h: c.height, kind: "image" });
      setTool("image");
      toast.show("Click on a page to place the image.");
    },
    false,
    false,
  );

  const pages = useMemo(() => (src ? src.sizes.map((z) => (z.rot % 180 ? { W: z.h, H: z.w } : { W: z.w, H: z.h })) : []), [src]);

  // fit width
  useLayoutEffect(() => {
    const el = scrollRef.current;
    if (!el || !pages.length) return;
    const ro = new ResizeObserver(() => {
      const maxW = Math.max(...pages.map((p) => p.W));
      setFitScale(Math.max(0.3, Math.min(2, (el.clientWidth - 80) / maxW)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [pages]);

  // track current page
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const on = () => {
      const kids = [...el.querySelectorAll<HTMLElement>("[data-page]")];
      const mid = el.getBoundingClientRect().top + el.clientHeight / 3;
      const i = kids.findIndex((k) => k.getBoundingClientRect().bottom > mid);
      setCurPage(Math.max(0, i));
    };
    el.addEventListener("scroll", on, { passive: true });
    return () => el.removeEventListener("scroll", on);
  }, [src]);

  const selObj = objs.find((o) => o.id === sel) ?? null;
  const update = (id: string, patch: Partial<PObj>, key?: string) =>
    h.set(
      (os) =>
        os.map((o) => {
          if (o.id !== id) return o;
          const n = { ...o, ...patch };
          if (n.type === "text" && ("text" in patch || "size" in patch || "font" in patch || "bold" in patch)) Object.assign(n, measureText(n));
          return n;
        }),
      key,
    );
  const remove = (id: string) => {
    h.set((os) => os.filter((o) => o.id !== id));
    setSel(null);
    setEditing(null);
  };
  const duplicate = () => {
    if (!selObj) return;
    const c: PObj = { ...selObj, id: oid(), x: selObj.x + 12, y: selObj.y + 12, x2: selObj.x2 !== undefined ? selObj.x2 + 12 : undefined, y2: selObj.y2 !== undefined ? selObj.y2 + 12 : undefined, pts: selObj.pts?.map((v) => v + 12) };
    h.set((os) => [...os, c]);
    setSel(c.id);
  };
  const nudge = (dx: number, dy: number) => selObj && update(selObj.id, { x: selObj.x + dx, y: selObj.y + dy, x2: selObj.x2 !== undefined ? selObj.x2 + dx : undefined, y2: selObj.y2 !== undefined ? selObj.y2 + dy : undefined, pts: selObj.pts?.map((v, i) => v + (i % 2 ? dy : dx)) }, `nudge-${selObj.id}`);
  const order = (dir: 1 | -1) =>
    h.set((os) => {
      const i = os.findIndex((o) => o.id === sel);
      const j = Math.max(0, Math.min(os.length - 1, i + dir));
      if (i < 0 || i === j) return os;
      const n = [...os];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });

  const pickTool = (t: Tool) => {
    setEditing(null);
    if (t === "sign") {
      if (sigs.length) {
        const s = sigs[0];
        setPending({ ...s, kind: "sign" });
        setTool("sign");
        toast.show("Click on a page to place your signature.");
      } else setSigOpen(true);
      return;
    }
    if (t === "image") return imgPick.open();
    setPending(null);
    setTool(t);
  };
  const step = (e: KeyboardEvent) => (e.shiftKey ? 10 : 1);
  useKeys({
    v: () => pickTool("select"),
    escape: () => {
      setSel(null);
      setEditing(null);
      setTool("select");
      setPending(null);
    },
    delete: () => sel && !editing && remove(sel),
    "mod+d": duplicate,
    enter: () => selObj?.type === "text" && setEditing(selObj.id),
    arrowleft: (e) => nudge(-step(e), 0),
    arrowright: (e) => nudge(step(e), 0),
    arrowup: (e) => nudge(0, -step(e)),
    arrowdown: (e) => nudge(0, step(e)),
    "shift+arrowleft": (e) => nudge(-step(e), 0),
    "shift+arrowright": (e) => nudge(step(e), 0),
    "shift+arrowup": (e) => nudge(0, -step(e)),
    "shift+arrowdown": (e) => nudge(0, step(e)),
    "mod+=": () => setZoom(Math.min(4, scale * 1.2)),
    "mod+-": () => setZoom(Math.max(0.25, scale / 1.2)),
    "mod+0": () => setZoom(null),
    ...Object.fromEntries(TOOLS.map((t) => [t.key, () => pickTool(t.id)])),
  });

  /* ---------- pointer interaction on a page ---------- */
  const drag = useRef<null | { mode: "new" | "move" | "resize" | "p1" | "p2" | "erase"; id: string; page: number; sx: number; sy: number; orig: PObj; corner?: string; pushed: boolean }>(null);
  const ptOf = (e: React.PointerEvent | PointerEvent, page: number): [number, number] => {
    const el = scrollRef.current!.querySelector<HTMLElement>(`[data-page="${page}"] .pe-page__ov`)!;
    const r = el.getBoundingClientRect();
    return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale];
  };

  const onPageDown = (e: React.PointerEvent, page: number) => {
    if (e.button !== 0) return;
    // keep focus where we put it (new text boxes), not on the page background
    e.preventDefault();
    (document.activeElement as HTMLElement | null)?.blur?.();
    const [x, y] = ptOf(e, page);
    const target = e.target as Element;
    const handle = target.closest<HTMLElement>("[data-handle]");
    const objEl = target.closest<HTMLElement>("[data-id]");
    (e.currentTarget as Element).setPointerCapture(e.pointerId);

    if (handle && selObj) {
      const c = handle.dataset.handle!;
      drag.current = { mode: c === "p1" ? "p1" : c === "p2" ? "p2" : "resize", corner: c, id: selObj.id, page, sx: x, sy: y, orig: selObj, pushed: false };
      return;
    }
    if (tool_ === "eraser") {
      setSel(null);
      setEditing(null);
      drag.current = { mode: "erase", id: "", page, sx: x, sy: y, orig: objs[0], pushed: false };
      eraseTo(x, y);
      return;
    }
    if (tool_ === "select") {
      const id = objEl?.dataset.id ?? null;
      if (id !== editing) setEditing(null);
      setSel(id);
      const o = objs.find((q) => q.id === id);
      if (o) drag.current = { mode: "move", id: o.id, page, sx: x, sy: y, orig: o, pushed: false };
      return;
    }
    const c = { color: def.color, opacity: 1 };
    let o: PObj | null = null;
    if (tool_ === "text" || tool_ === "date") {
      const text = tool_ === "date" ? new Date().toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "Type here";
      o = { id: oid(), page, type: "text", x, y: y - def.size * 0.6, w: 0, h: 0, text, font: def.font, size: def.size, bold: def.bold, ...c };
      Object.assign(o, measureText(o));
      h.set((os) => [...os, o!]);
      setSel(o.id);
      if (tool_ === "text") setEditing(o.id);
      setTool("select");
      return;
    }
    if ((tool_ === "image" || tool_ === "sign") && pending) {
      const w = pending.kind === "sign" ? 150 : Math.min(240, pending.w * 0.75);
      const hh = (w * pending.h) / pending.w;
      o = { id: oid(), page, type: "image", x: x - w / 2, y: y - hh / 2, w, h: hh, src: pending.url, label: pending.kind, ...c };
      h.set((os) => [...os, o!]);
      setSel(o.id);
      setTool("select");
      setPending(null);
      return;
    }
    if (tool_ === "check" || tool_ === "cross") {
      const z = Math.max(10, def.size * 1.2);
      o = { id: oid(), page, type: tool_, x: x - z / 2, y: y - z / 2, w: z, h: z, ...c };
      h.set((os) => [...os, o!]);
      setSel(o.id);
      return;
    }
    if (DRAG.includes(tool_)) {
      const t = tool_ as ObjType;
      o = { id: oid(), page, type: t, x, y, w: 0, h: 0, x2: x, y2: y, sw: def.sw, fill: t === "rect" || t === "ellipse" ? def.fill : null, pts: t === "ink" ? [x, y] : undefined, ...c, color: t === "highlight" ? def.hl : def.color };
      h.set((os) => [...os, o!]);
      drag.current = { mode: "new", id: o.id, page, sx: x, sy: y, orig: o, pushed: true };
    }
  };
  /** erase along the segment from the last point, so fast strokes leave no gaps */
  const eraseTo = (x: number, y: number) => {
    const d = drag.current!;
    const r = ERASER_PX / 2 / scale;
    const steps = Math.max(1, Math.ceil(Math.hypot(x - d.sx, y - d.sy) / (r * 0.5)));
    const cur = h.get();
    let next = cur;
    for (let i = 1; i <= steps; i++) next = eraseObjs(next, d.page, d.sx + ((x - d.sx) * i) / steps, d.sy + ((y - d.sy) * i) / steps, r, oid);
    d.sx = x;
    d.sy = y;
    if (next === cur) return;
    if (!d.pushed) {
      d.pushed = true;
      h.set(() => next);
    } else h.replace(() => next);
  };
  const onPageMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d) return;
    const [x, y] = ptOf(e, d.page);
    if (d.mode === "erase") return eraseTo(x, y);
    const o = d.orig;
    const push = !d.pushed;
    d.pushed = true;
    const set = (patch: Partial<PObj>) => (push ? update(d.id, patch) : h.replace((os) => os.map((q) => (q.id === d.id ? { ...q, ...patch } : q))));
    if (d.mode === "new") {
      if (o.type === "ink") {
        h.replace((os) => os.map((q) => (q.id === d.id ? { ...q, pts: [...(q.pts ?? []), x, y] } : q)));
        return;
      }
      if (o.type === "line" || o.type === "arrow") {
        let [ex, ey] = [x, y];
        if (e.shiftKey) {
          const a = Math.round(Math.atan2(y - o.y, x - o.x) / (Math.PI / 4)) * (Math.PI / 4);
          const L = Math.hypot(x - o.x, y - o.y);
          ex = o.x + Math.cos(a) * L;
          ey = o.y + Math.sin(a) * L;
        }
        h.replace((os) => os.map((q) => (q.id === d.id ? { ...q, x2: ex, y2: ey } : q)));
        return;
      }
      let w = x - d.sx,
        hh = y - d.sy;
      if (e.shiftKey) {
        const m = Math.max(Math.abs(w), Math.abs(hh));
        w = Math.sign(w || 1) * m;
        hh = Math.sign(hh || 1) * m;
      }
      h.replace((os) => os.map((q) => (q.id === d.id ? { ...q, x: Math.min(d.sx, d.sx + w), y: Math.min(d.sy, d.sy + hh), w: Math.abs(w), h: Math.abs(hh) } : q)));
      return;
    }
    const dx = x - d.sx,
      dy = y - d.sy;
    if (d.mode === "move") set({ x: o.x + dx, y: o.y + dy, x2: o.x2 !== undefined ? o.x2 + dx : undefined, y2: o.y2 !== undefined ? o.y2 + dy : undefined, pts: o.pts?.map((v, i) => v + (i % 2 ? dy : dx)) });
    else if (d.mode === "p1") set({ x, y });
    else if (d.mode === "p2") set({ x2: x, y2: y });
    else {
      const c = d.corner!;
      let nx = o.x,
        ny = o.y,
        nw = o.w,
        nh = o.h;
      if (c.includes("e")) nw = Math.max(4, o.w + dx);
      if (c.includes("s")) nh = Math.max(4, o.h + dy);
      if (c.includes("w")) {
        nw = Math.max(4, o.w - dx);
        nx = o.x + o.w - nw;
      }
      if (c.includes("n")) {
        nh = Math.max(4, o.h - dy);
        ny = o.y + o.h - nh;
      }
      const keep = o.type === "image" || o.type === "check" || o.type === "cross" || o.type === "text" || e.shiftKey;
      if (keep) {
        const k = Math.max(nw / o.w, nh / o.h);
        nw = o.w * k;
        nh = o.h * k;
        if (c.includes("w")) nx = o.x + o.w - nw;
        if (c.includes("n")) ny = o.y + o.h - nh;
      }
      if (o.type === "text") set({ x: nx, y: ny, w: nw, h: nh, size: Math.max(4, Math.round((o.size ?? 14) * (nh / o.h) * 10) / 10) });
      else set({ x: nx, y: ny, w: nw, h: nh });
    }
  };
  const onPageUp = () => {
    const d = drag.current;
    drag.current = null;
    // the eraser only removes things added here; say what to use for the PDF's own content
    if (d?.mode === "erase" && !d.pushed) {
      toast.show("Nothing you added is under the eraser. To hide text or images that are part of the PDF, cover them with Whiteout (W), or remove them for good with Redact (B).", 6000);
      return;
    }
    if (!d || d.mode !== "new") return;
    const o = h.get().find((q) => q.id === d.id);
    if (!o) return;
    const tiny = o.type === "ink" ? (o.pts?.length ?? 0) < 6 : o.type === "line" || o.type === "arrow" ? Math.hypot((o.x2 ?? o.x) - o.x, (o.y2 ?? o.y) - o.y) < 3 : o.w < 3 || o.h < 3;
    if (tiny) h.replace((os) => os.filter((q) => q.id !== d.id));
    else if (o.type !== "ink" && o.type !== "highlight") {
      setSel(o.id);
      setTool("select");
    }
  };

  const doSave = async () => {
    if (!src) throw new Error("Open a PDF first.");
    const bytes = await savePdf(src.bytes, objs, {
      formValues: formVals,
      flattenForm: flatten,
      renderPage: (p, sc) => renderPage(src, p, Math.round(pages[p].W * sc)),
    });
    return pdfBlob(bytes);
  };

  /* ---------- inspector ---------- */
  const objSection = selObj && (
    <Section title={`Selected · ${selObj.label === "sign" ? "signature" : selObj.type}`}>
      {selObj.type === "text" && (
        <>
          <TextField label="Text" area value={selObj.text ?? ""} onChange={(t) => update(selObj.id, { text: t }, `t-${selObj.id}`)} />
          <Seg name="Font" value={selObj.font ?? "helv"} options={[{ value: "helv", label: "Sans" }, { value: "times", label: "Serif" }, { value: "cour", label: "Mono" }]} onChange={(font) => { update(selObj.id, { font }); setDef({ ...def, font }); }} />
          <Slider label="Size" value={selObj.size ?? 14} min={4} max={96} step={0.5} unit="pt" onChange={(size) => { update(selObj.id, { size }, `s-${selObj.id}`); setDef({ ...def, size }); }} />
          <Toggle label="Bold" checked={!!selObj.bold} onChange={(bold) => { update(selObj.id, { bold }); setDef({ ...def, bold }); }} />
        </>
      )}
      {!["image", "whiteout", "redact"].includes(selObj.type) && <ColorField label="Color" value={selObj.color} swatches={COLORS} onChange={(color) => { update(selObj.id, { color }, `c-${selObj.id}`); setDef(selObj.type === "highlight" ? { ...def, hl: color } : { ...def, color }); }} />}
      {["rect", "ellipse", "line", "arrow", "ink"].includes(selObj.type) && <Slider label="Stroke" value={selObj.sw ?? 2} min={0} max={20} step={0.5} unit="pt" onChange={(sw) => { update(selObj.id, { sw }, `w-${selObj.id}`); setDef({ ...def, sw }); }} />}
      {(selObj.type === "rect" || selObj.type === "ellipse") && (
        <>
          <Toggle label="Fill" checked={!!selObj.fill} onChange={(v) => update(selObj.id, { fill: v ? "#ffeb3b" : null })} />
          {selObj.fill && <ColorField label="Fill color" value={selObj.fill} swatches={COLORS} onChange={(fill) => update(selObj.id, { fill }, `f-${selObj.id}`)} />}
        </>
      )}
      {!["whiteout", "redact", "highlight"].includes(selObj.type) && <Slider label="Opacity" value={Math.round((selObj.opacity ?? 1) * 100)} min={10} max={100} unit="%" onChange={(v) => update(selObj.id, { opacity: v / 100 }, `o-${selObj.id}`)} />}
      {selObj.type === "redact" && <p className="shint">On save, this page is flattened to an image with the box burnt in, so the text underneath is truly removed (not just hidden).</p>}
      {selObj.type === "whiteout" && <p className="shint">Whiteout covers content visually. The original text is still in the file; use Redact for sensitive information.</p>}
      <div className="sbtnrow">
        <IconBtn icon="up" label="Bring forward" onClick={() => order(1)} />
        <IconBtn icon="down" label="Send backward" onClick={() => order(-1)} />
        <IconBtn icon="copy" label="Duplicate (Ctrl+D)" onClick={duplicate} />
        <IconBtn icon="trash" label="Delete (Del)" onClick={() => remove(selObj.id)} />
      </div>
    </Section>
  );

  const inspector = (
    <>
      {objSection}
      {!selObj && (
        <Section title="Tool">
          {tool_ === "select" ? (
            <p className="shint">Pick a tool in the top bar, then click or drag on a page. Select anything to move, resize or edit it. Double-click text to type.</p>
          ) : tool_ === "eraser" ? (
            <p className="shint">Eraser: rub over a drawing to cut it; touch any other object you added to remove it. It never touches the original PDF content. Ctrl+Z brings things back.</p>
          ) : (
            <>
              <p className="shint">{TOOLS.find((t) => t.id === tool_)?.label}: {DRAG.includes(tool_) ? "drag on a page. Shift keeps it square or straight." : "click on a page to place it."}</p>
              {tool_ === "highlight" ? (
                <ColorField label="Highlight" value={def.hl} swatches={["#ffeb3b", "#a5f3a1", "#9ad7ff", "#ffb3d1", "#ffc979"]} onChange={(hl) => setDef({ ...def, hl })} />
              ) : (
                <ColorField label="Color" value={def.color} swatches={COLORS} onChange={(color) => setDef({ ...def, color })} />
              )}
              {(tool_ === "text" || tool_ === "date") && <Slider label="Size" value={def.size} min={4} max={96} step={0.5} unit="pt" onChange={(size) => setDef({ ...def, size })} />}
              {["rect", "ellipse", "line", "arrow", "ink"].includes(tool_) && <Slider label="Stroke" value={def.sw} min={0.5} max={20} step={0.5} unit="pt" onChange={(sw) => setDef({ ...def, sw })} />}
            </>
          )}
        </Section>
      )}
      <Section title="Signatures">
        {sigs.length > 0 && (
          <div className="pe-sigs">
            {sigs.map((s, i) => (
              <div key={i} className="pe-sig">
                <button
                  type="button"
                  onClick={() => {
                    setPending({ ...s, kind: "sign" });
                    setTool("sign");
                    toast.show("Click on a page to place your signature.");
                  }}
                  aria-label={`Place signature ${i + 1}`}
                >
                  <img src={s.url} alt="" />
                </button>
                <button type="button" className="pe-sig__x" aria-label="Remove signature" onClick={() => setSigs(sigs.filter((_, j) => j !== i))}>
                  <SI.x size={12} />
                </button>
              </div>
            ))}
          </div>
        )}
        <button type="button" className="sbtn" onClick={() => setSigOpen(true)}>
          <SI.sign size={15} /> New signature
        </button>
        <Toggle label="Remember on this device" checked={rememberSig} onChange={setRememberSig} />
      </Section>
      {form.length > 0 && (
        <Section title={`Form fields · ${form.length}`}>
          {form.map((f) =>
            f.kind === "CheckBox" ? (
              <Toggle key={f.name} label={f.name} checked={Boolean(formVals[f.name] ?? f.value)} onChange={(v) => setFormVals({ ...formVals, [f.name]: v })} />
            ) : f.options.length ? (
              <label key={f.name} className="snum">
                <span>{f.name}</span>
                <select className="sinput" value={String(formVals[f.name] ?? f.value)} onChange={(e) => setFormVals({ ...formVals, [f.name]: e.target.value })}>
                  <option value="">-</option>
                  {f.options.map((o) => (
                    <option key={o}>{o}</option>
                  ))}
                </select>
              </label>
            ) : (
              <TextField key={f.name} label={f.name} value={String(formVals[f.name] ?? f.value)} onChange={(v) => setFormVals({ ...formVals, [f.name]: v })} />
            ),
          )}
          <Toggle label="Flatten (make fields uneditable)" checked={flatten} onChange={setFlatten} />
        </Section>
      )}
      <Section title={`Pages · ${pages.length}`} open={pages.length <= 40}>
        <div className="pe-jump">
          {pages.map((_, i) => (
            <button key={i} type="button" aria-current={curPage === i} aria-label={`Go to page ${i + 1}`} onClick={() => scrollRef.current?.querySelector(`[data-page="${i}"]`)?.scrollIntoView({ behavior: "smooth", block: "start" })}>
              {i + 1}
              {objs.some((o) => o.page === i) && <i />}
            </button>
          ))}
        </div>
      </Section>
    </>
  );

  const rail = (
    <>
      <RailButton icon="select" label="Select" kbd="V" active={tool_ === "select"} onClick={() => pickTool("select")} />
      <RailSep />
      {TOOLS.map((t, k) => (
        <Fragment key={t.id}>
          {k > 0 && GROUP_START.has(t.id) && <RailSep />}
          <RailButton icon={t.icon} label={t.label} kbd={t.key.toUpperCase()} active={tool_ === t.id} onClick={() => pickTool(t.id)} />
        </Fragment>
      ))}
    </>
  );

  const handles = (o: PObj, s: number) => {
    if (o.type === "line" || o.type === "arrow")
      return (
        <>
          <span data-handle="p1" className="pe-h" style={{ left: o.x * s - 6, top: o.y * s - 6 }} />
          <span data-handle="p2" className="pe-h" style={{ left: (o.x2 ?? o.x) * s - 6, top: (o.y2 ?? o.y) * s - 6 }} />
        </>
      );
    if (!BOXY.includes(o.type)) return null;
    return (
      <div className="pe-selbox" style={{ left: o.x * s, top: o.y * s, width: o.w * s, height: o.h * s }}>
        {["nw", "ne", "sw", "se"].map((c) => (
          <span key={c} data-handle={c} className={`pe-h pe-h--${c}`} />
        ))}
      </div>
    );
  };

  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={TIPS}
        tool={tool}
        ready={!!src}
        rail={rail}
        inspector={inspector}
        status={
          src && (
            <>
              <span>
                Page <b>{curPage + 1}/{pages.length}</b>
              </span>
              <span>
                Objects <b>{objs.length}</b>
              </span>
              <span>
                Zoom <b>{Math.round(scale * 100)}%</b>
              </span>
              {objs.some((o) => o.type === "redact") && <b style={{ color: "var(--acid)" }}>Redactions flatten their pages on save</b>}
            </>
          )
        }
        center={
          src && (
            <>
              <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
              <div className="sgroup">
                <IconBtn icon="zoomOut" label="Zoom out" onClick={() => setZoom(Math.max(0.25, scale / 1.2))} />
                <button type="button" className="sbtn st-zoomval" data-tip={zoom === null ? "Zoom to 100%" : "Fit to width"} onClick={() => setZoom(zoom === null ? 1 : null)}>
                  {Math.round(scale * 100)}%
                </button>
                <IconBtn icon="zoomIn" label="Zoom in" onClick={() => setZoom(Math.min(4, scale * 1.2))} />
                <IconBtn icon="fit" label="Fit width" active={zoom === null} onClick={() => setZoom(null)} />
              </div>
            </>
          )
        }
        actions={
          <>
            {src && (
              <button type="button" className="sbtn" onClick={open} title="Open another PDF (Ctrl+O)">
                <SI.page size={16} /> <span className="hide-sm">Open</span>
              </button>
            )}
            <ExportMenu label="Save PDF" formats={["pdf"]} scales={[1]} name={`${(src?.name ?? "document").replace(/\.pdf$/i, "")}-edited`} disabled={!src} run={doSave} dims={() => `${pages.length} pages · ${objs.length} edits${Object.keys(formVals).length ? ` · ${Object.keys(formVals).length} fields` : ""}`} />
          </>
        }
      >
        {!src ? (
          <EmptyDrop title="Edit a PDF" sub="Add text, sign, fill forms, insert images, draw, highlight, cover or permanently redact. The file never leaves your device." formats="PDF" onOpen={open} onDrop={(f) => take(f)} />
        ) : (
          <div ref={scrollRef} className="pe-scroll" data-tool={tool_}>
            {pages.map((p, i) => (
              <div key={i} className="pe-page" data-page={i} style={{ width: p.W * scale, height: p.H * scale }}>
                <PageCanvas src={src} index={i} W={p.W} H={p.H} scale={scale} />
                <div className="pe-page__ov" onPointerDown={(e) => onPageDown(e, i)} onPointerMove={onPageMove} onPointerUp={onPageUp} onPointerCancel={onPageUp} onDoubleClick={(e) => {
                  const id = (e.target as Element).closest<HTMLElement>("[data-id]")?.dataset.id;
                  const o = objs.find((q) => q.id === id);
                  if (o?.type === "text") setEditing(o.id);
                }}>
                  {objs
                    .filter((o) => o.page === i && o.type !== "line" && o.type !== "arrow" && o.type !== "ink")
                    .map((o) => (
                      <ObjView key={o.id} o={o} s={scale} selected={sel === o.id} editing={editing === o.id} onText={(t) => update(o.id, { text: t }, `t-${o.id}`)} onDoneEdit={() => setEditing(null)} />
                    ))}
                  <VectorLayer objs={objs.filter((o) => o.page === i && (o.type === "line" || o.type === "arrow" || o.type === "ink"))} s={scale} W={p.W} H={p.H} sel={sel} />
                  {selObj && selObj.page === i && editing !== selObj.id && handles(selObj, scale)}
                </div>
                <span className="pe-page__n">{i + 1}</span>
              </div>
            ))}
          </div>
        )}
        {sigOpen && (
          <SignaturePad
            onClose={() => setSigOpen(false)}
            onDone={(s) => {
              setSigs((x) => [s, ...x]);
              setSigOpen(false);
              setPending({ ...s, kind: "sign" });
              setTool("sign");
              toast.show("Click on a page to place your signature.");
            }}
          />
        )}
        {toast.node}
      </Studio>
    </div>
  );
}

