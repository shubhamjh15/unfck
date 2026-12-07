"use client";

import { useRef, useState, Fragment } from "react";
import { annoBounds, annoId, ANNO_COLORS, ANNO_TOOLS, eraseAt, hitAnno, moveAnno, TWO_POINT, type Anno, type AnnoKind } from "./annotate";
import { ColorField, Slider, TextField, Toggle, useKeys } from "./Studio";
import { SI } from "./icons";

export type AnnoTool = "select" | "hand" | "eraser" | AnnoKind;
export interface AnnoStyle {
  color: string;
  w: number;
  size: number;
  fill: boolean;
  dash: boolean;
  /** eraser diameter in display px */
  er?: number;
}

interface Props {
  annos: Anno[];
  selected: string | null;
  onSelect: (id: string | null) => void;
  tool: AnnoTool;
  setTool: (t: AnnoTool) => void;
  style: AnnoStyle;
  /** display px (relative to overlay) -> image px */
  toImage: (x: number, y: number) => [number, number];
  /** image px -> display px */
  toScreen: (x: number, y: number) => [number, number];
  /** image px per display px (for hit tolerance) */
  ipp: number;
  /** push an undo step */
  commit: (annos: Anno[]) => void;
  /** update without an undo step (during a drag) */
  live: (annos: Anno[]) => void;
  /** image bounds for clamping new shapes */
  bounds?: { w: number; h: number };
  disabled?: boolean;
}

/** Transparent overlay that draws/edits annotations; the host renders them into its canvas. */
export function AnnoLayer({ annos, selected, onSelect, tool, setTool, style, toImage, toScreen, ipp, commit, live, disabled, bounds }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<null | { mode: "new" | "move" | "p1" | "p2" | "erase"; id: string; sx: number; sy: number; orig: Anno; pushed: boolean }>(null);
  const [ring, setRing] = useState<{ x: number; y: number } | null>(null);
  const erD = style.er ?? 24; // display px
  /** erase along the segment from the last point to (x, y), so fast strokes leave no gaps */
  const eraseTo = (x: number, y: number, push: boolean) => {
    const d = drag.current!;
    const r = (erD / 2) * ipp;
    const steps = Math.max(1, Math.ceil(Math.hypot(x - d.sx, y - d.sy) / (r * 0.5)));
    let next = cur.current;
    for (let i = 1; i <= steps; i++) next = eraseAt(next, d.sx + ((x - d.sx) * i) / steps, d.sy + ((y - d.sy) * i) / steps, r);
    d.sx = x;
    d.sy = y;
    if (next === cur.current) return;
    if (push && !d.pushed) {
      d.pushed = true;
      commit(next);
    } else live(next);
    cur.current = next;
  };
  const cur = useRef(annos);
  cur.current = annos;
  const pos = (e: React.PointerEvent) => {
    const r = ref.current!.getBoundingClientRect();
    return toImage(e.clientX - r.left, e.clientY - r.top);
  };
  const sel = annos.find((a) => a.id === selected) ?? null;

  const update = (id: string, fn: (a: Anno) => Anno, push: boolean) => {
    const next = cur.current.map((a) => (a.id === id ? fn(a) : a));
    if (push) commit(next);
    else live(next);
  };
  const remove = (id: string) => {
    commit(cur.current.filter((a) => a.id !== id));
    onSelect(null);
  };
  const duplicate = () => {
    if (!sel) return;
    const off = 16 * ipp;
    const copy = { ...moveAnno(sel, off, off), id: annoId() };
    commit([...cur.current, copy]);
    onSelect(copy.id);
  };
  const nudge = (dx: number, dy: number) => sel && update(sel.id, (a) => moveAnno(a, dx, dy), true);
  const n = (e: KeyboardEvent) => (e.shiftKey ? 10 : 1);
  useKeys(
    {
      delete: () => sel && remove(sel.id),
      escape: () => onSelect(null),
      "mod+d": duplicate,
      arrowleft: (e) => nudge(-n(e), 0),
      arrowright: (e) => nudge(n(e), 0),
      arrowup: (e) => nudge(0, -n(e)),
      arrowdown: (e) => nudge(0, n(e)),
      "shift+arrowleft": (e) => nudge(-n(e), 0),
      "shift+arrowright": (e) => nudge(n(e), 0),
      "shift+arrowup": (e) => nudge(0, -n(e)),
      "shift+arrowdown": (e) => nudge(0, n(e)),
      v: () => setTool("select"),
      e: () => setTool("eraser"),
      ...Object.fromEntries(ANNO_TOOLS.map((t) => [t.key, () => setTool(t.kind)])),
    },
    !disabled,
  );

  const onDown = (e: React.PointerEvent) => {
    if (disabled || e.button !== 0 || tool === "hand") return;
    let [x, y] = pos(e);
    const tol = 8 * ipp;
    ref.current!.setPointerCapture(e.pointerId);
    if (bounds && tool !== "select") {
      // new shapes start on the image (anything off it would be clipped away)
      x = Math.max(0, Math.min(bounds.w - 1, x));
      y = Math.max(0, Math.min(bounds.h - 1, y));
    }
    if (tool === "eraser") {
      onSelect(null);
      drag.current = { mode: "erase", id: "", sx: x, sy: y, orig: annos[0], pushed: false };
      eraseTo(x, y, true);
      return;
    }
    if (tool === "select") {
      // endpoint handles of the selected shape first
      if (sel && TWO_POINT.includes(sel.kind)) {
        if (Math.hypot(x - sel.x1, y - sel.y1) < tol * 1.3) return void (drag.current = { mode: "p1", id: sel.id, sx: x, sy: y, orig: sel, pushed: false });
        if (Math.hypot(x - sel.x2, y - sel.y2) < tol * 1.3) return void (drag.current = { mode: "p2", id: sel.id, sx: x, sy: y, orig: sel, pushed: false });
      }
      const hit = [...annos].reverse().find((a) => hitAnno(a, x, y, tol));
      onSelect(hit?.id ?? null);
      if (hit) drag.current = { mode: "move", id: hit.id, sx: x, sy: y, orig: hit, pushed: false };
      return;
    }
    const a: Anno = {
      id: annoId(),
      kind: tool,
      x1: x,
      y1: y,
      x2: x,
      y2: y,
      color: tool === "highlight" ? (style.color === "#ffffff" || style.color === "#111111" ? "#ffcc00" : style.color) : style.color,
      w: style.w,
      size: tool === "text" ? style.size : tool === "step" ? Math.max(14, style.size * 0.7) : tool === "blur" ? Math.max(6, style.w * 3) : style.size,
      fill: style.fill,
      dash: style.dash,
      pts: tool === "pen" ? [x, y] : undefined,
    };
    if (tool === "text") {
      a.text = "Double-click to edit";
      commit([...annos, a]);
      onSelect(a.id);
      setTool("select");
      return;
    }
    if (tool === "step") {
      a.n = annos.filter((q) => q.kind === "step").reduce((m, q) => Math.max(m, q.n ?? 0), 0) + 1;
      commit([...annos, a]);
      onSelect(a.id);
      return;
    }
    commit([...annos, a]);
    drag.current = { mode: "new", id: a.id, sx: x, sy: y, orig: a, pushed: true };
  };
  const onMove = (e: React.PointerEvent) => {
    if (tool === "eraser") {
      const r = ref.current!.getBoundingClientRect();
      setRing({ x: e.clientX - r.left, y: e.clientY - r.top });
    }
    const d = drag.current;
    if (!d) return;
    let [x, y] = pos(e);
    if (d.mode === "erase") return eraseTo(x, y, true);
    const o = d.orig;
    if (e.shiftKey && (d.mode === "new" || d.mode === "p2" || d.mode === "p1")) {
      const ax = d.mode === "p1" ? o.x2 : o.x1;
      const ay = d.mode === "p1" ? o.y2 : o.y1;
      if (o.kind === "arrow" || o.kind === "line") {
        const ang = Math.round(Math.atan2(y - ay, x - ax) / (Math.PI / 4)) * (Math.PI / 4);
        const L = Math.hypot(x - ax, y - ay);
        x = ax + Math.cos(ang) * L;
        y = ay + Math.sin(ang) * L;
      } else {
        const L = Math.max(Math.abs(x - ax), Math.abs(y - ay));
        x = ax + Math.sign(x - ax || 1) * L;
        y = ay + Math.sign(y - ay || 1) * L;
      }
    }
    const push = !d.pushed;
    d.pushed = true;
    if (d.mode === "new") update(d.id, (a) => (a.kind === "pen" ? { ...a, pts: [...(a.pts ?? []), x, y], x2: x, y2: y } : { ...a, x2: x, y2: y }), false);
    else if (d.mode === "move") update(d.id, () => moveAnno(o, x - d.sx, y - d.sy), push);
    else if (d.mode === "p1") update(d.id, (a) => ({ ...a, x1: x, y1: y }), push);
    else update(d.id, (a) => ({ ...a, x2: x, y2: y }), push);
  };
  const onUp = () => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.mode !== "new") return;
    // (erase strokes were committed on their first change)
    const a = cur.current.find((q) => q.id === d.id);
    if (!a) return;
    const tiny = a.kind === "pen" ? (a.pts?.length ?? 0) < 6 : Math.hypot(a.x2 - a.x1, a.y2 - a.y1) < 4 * ipp;
    if (tiny) live(cur.current.filter((q) => q.id !== d.id));
    else onSelect(a.id);
  };

  // selection chrome in display px
  let chrome: React.ReactNode = null;
  if (sel) {
    const b = annoBounds(sel);
    const corners = [toScreen(b.x, b.y), toScreen(b.x + b.w, b.y), toScreen(b.x + b.w, b.y + b.h), toScreen(b.x, b.y + b.h)];
    const pts = corners.map((p) => p.join(",")).join(" ");
    chrome = (
      <svg className="anno-sel" aria-hidden="true">
        <polygon points={pts} />
        {TWO_POINT.includes(sel.kind) &&
          [toScreen(sel.x1, sel.y1), toScreen(sel.x2, sel.y2)].map(([hx, hy], i) => <rect key={i} x={hx - 5} y={hy - 5} width={10} height={10} rx={2} />)}
      </svg>
    );
  }
  const cursor = tool === "select" ? "default" : tool === "hand" ? "grab" : tool === "text" ? "text" : tool === "eraser" ? "none" : "crosshair";
  return (
    <div
      ref={ref}
      className="st-overlay"
      style={{ cursor }}
      onPointerDown={onDown}
      onPointerMove={onMove}
      onPointerUp={onUp}
      onPointerCancel={onUp}
      onPointerLeave={() => setRing(null)}
      onDoubleClick={(e) => {
        const [x, y] = pos(e as unknown as React.PointerEvent);
        const hit = [...annos].reverse().find((a) => a.kind === "text" && hitAnno(a, x, y, 8 * ipp));
        if (hit) {
          onSelect(hit.id);
          setTimeout(() => (document.querySelector<HTMLTextAreaElement>("[data-anno-text-wrap] textarea") ?? null)?.select(), 30);
        }
      }}
    >
      {chrome}
      {tool === "eraser" && ring && <span className="anno-eraser" style={{ left: ring.x, top: ring.y, width: erD, height: erD }} aria-hidden="true" />}
    </div>
  );
}

/** Rail buttons for every annotation tool. */
export function AnnoRail({ tool, setTool, RailButton }: { tool: AnnoTool; setTool: (t: AnnoTool) => void; RailButton: (p: { icon: keyof typeof SI; label: string; active?: boolean; onClick: () => void; kbd?: string }) => React.ReactElement }) {
  return (
    <>
      <RailButton icon="select" label="Select / move" kbd="V" active={tool === "select"} onClick={() => setTool("select")} />
      <RailButton icon="hand" label="Pan (or hold Space)" active={tool === "hand"} onClick={() => setTool("hand")} />
      <span className="st-railsep" aria-hidden="true" />
      {ANNO_TOOLS.map((t) => (
        <Fragment key={t.kind}>
          {/* clusters: shapes | markup | freehand */}
          {(t.kind === "highlight" || t.kind === "pen") && <span className="st-railsep" aria-hidden="true" />}
          <RailButton icon={t.icon} label={t.label} kbd={t.key.toUpperCase()} active={tool === t.kind} onClick={() => setTool(t.kind)} />
        </Fragment>
      ))}
      <RailButton icon="eraser" label="Eraser" kbd="E" active={tool === "eraser"} onClick={() => setTool("eraser")} />
    </>
  );
}

/** Inspector for the selected annotation, or the style for the next one. */
export function AnnoInspector({ sel, style, setStyle, onChange, onDelete, onDuplicate, onOrder, tool }: { sel: Anno | null; style: AnnoStyle; setStyle: (s: AnnoStyle) => void; onChange: (a: Anno, key: string) => void; onDelete: () => void; onDuplicate: () => void; onOrder: (d: 1 | -1) => void; tool: AnnoTool }) {
  if (tool === "eraser" && !sel)
    return (
      <>
        <Slider label="Eraser size" value={style.er ?? 24} min={6} max={120} unit="px" onChange={(v) => setStyle({ ...style, er: v })} />
        <p className="shint">Rub over a pen stroke to cut it; touch any other shape to remove it. Ctrl+Z brings it back.</p>
      </>
    );
  const kind = sel?.kind ?? (tool !== "select" && tool !== "hand" && tool !== "eraser" ? tool : null);
  const color = sel?.color ?? style.color;
  const w = sel?.w ?? style.w;
  const size = sel?.size ?? style.size;
  const fill = sel?.fill ?? style.fill;
  const dash = sel?.dash ?? style.dash;
  const set = (patch: Partial<Anno>, key: string) => {
    if (sel) onChange({ ...sel, ...patch }, key);
    setStyle({ ...style, ...(patch as Partial<AnnoStyle>) });
  };
  if (!kind) return <p className="shint">Pick a tool in the top bar (arrow, box, text, redact, steps…) and drag on the image. Select a shape to edit it; Delete removes it.</p>;
  return (
    <>
      {sel?.kind === "text" && (
        <Field2>
          <TextField label="Text" area value={sel.text ?? ""} onChange={(t) => onChange({ ...sel, text: t }, "text")} />
        </Field2>
      )}
      {kind !== "blur" && <ColorField label="Color" value={color} onChange={(c) => set({ color: c }, "color")} swatches={ANNO_COLORS} />}
      {(kind === "arrow" || kind === "line" || kind === "rect" || kind === "ellipse" || kind === "pen") && <Slider label="Stroke" value={w} min={1} max={40} unit="px" onChange={(v) => set({ w: v }, "w")} />}
      {kind === "text" && <Slider label="Font size" value={size} min={10} max={240} unit="px" onChange={(v) => set({ size: v }, "size")} />}
      {kind === "step" && <Slider label="Size" value={size} min={10} max={120} unit="px" onChange={(v) => set({ size: v }, "size")} />}
      {kind === "blur" && <Slider label="Block size" value={size} min={4} max={60} unit="px" onChange={(v) => set({ size: v }, "size")} />}
      {(kind === "rect" || kind === "ellipse") && <Toggle label="Tinted fill" checked={fill} onChange={(v) => set({ fill: v }, "fill")} />}
      {kind === "text" && <Toggle label="Label background" checked={fill} onChange={(v) => set({ fill: v }, "fill")} />}
      {(kind === "arrow" || kind === "line" || kind === "rect" || kind === "ellipse") && <Toggle label="Dashed" checked={dash} onChange={(v) => set({ dash: v }, "dash")} />}
      {sel?.kind === "step" && <Slider label="Number" value={sel.n ?? 1} min={1} max={99} onChange={(v) => onChange({ ...sel, n: v }, "n")} />}
      {sel && (
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => onOrder(1)} title="Bring forward">
            <SI.up size={15} />
          </button>
          <button type="button" className="sbtn" onClick={() => onOrder(-1)} title="Send backward">
            <SI.down size={15} />
          </button>
          <button type="button" className="sbtn" onClick={onDuplicate} title="Duplicate (Ctrl+D)">
            <SI.copy size={15} />
          </button>
          <button type="button" className="sbtn sbtn--danger" onClick={onDelete} title="Delete (Del)">
            <SI.trash size={15} />
          </button>
        </div>
      )}
      {sel?.kind === "blur" && <p className="shint">Redaction replaces the pixels in the export. The original detail can&apos;t be recovered from the saved image.</p>}
      {!sel && <p className="shint">{kind === "text" || kind === "step" ? "Click on the image to place it." : "Drag on the image to draw. Hold Shift to snap."}</p>}
    </>
  );
}
function Field2({ children }: { children: React.ReactNode }) {
  return <div data-anno-text-wrap>{children}</div>;
}
