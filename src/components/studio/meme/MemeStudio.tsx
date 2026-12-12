"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { canvasFont, uiFont } from "../fonts";
import { useHistory } from "../history";
import { SI } from "../icons";
import { canvasBlob, ColorField, ExportMenu, IconBtn, loadImage, Section, Seg, Slider, Studio, TextField, Toggle, UndoRedo, useKeys, useOpenFiles, useToast, useZoom, Viewport, ZoomControls } from "../Studio";

type Layout = "classic" | "caption" | "stack" | "side" | "grid" | "blank";
type FontKey = "impact" | "sans" | "serif";

interface TextLayer {
  id: string;
  text: string;
  cx: number;
  cy: number;
  w: number;
  size: number;
  font: FontKey;
  color: string;
  stroke: string;
  sw: number;
  caps: boolean;
  align: CanvasTextAlign;
  rot: number;
  shadow: boolean;
}
interface Panel {
  img: string | null;
  fit: "cover" | "contain";
}
interface Doc {
  layout: Layout;
  W: number;
  H: number;
  panels: Panel[];
  texts: TextLayer[];
  caption: string;
  captionSize: number;
  bg: string;
  gap: number;
}

const PANELS: Record<Layout, number> = { classic: 1, caption: 1, stack: 2, side: 2, grid: 4, blank: 0 };
let seq = 0;
const tid = () => `t${Date.now().toString(36)}${seq++}`;
const T = (p: Partial<TextLayer>): TextLayer => ({ id: tid(), text: "TEXT", cx: 0.5, cy: 0.5, w: 0.9, size: 0.1, font: "impact", color: "#ffffff", stroke: "#000000", sw: 0.12, caps: true, align: "center", rot: 0, shadow: false, ...p });

function defaults(layout: Layout, W = 1200, H = 1200): Doc {
  const n = PANELS[layout];
  const texts: TextLayer[] =
    layout === "classic"
      ? [T({ text: "When the tool is free", cy: 0.1 }), T({ text: "and actually works", cy: 0.9 })]
      : layout === "caption"
        ? []
        : layout === "blank"
          ? [T({ text: "Your text here", font: "sans", color: "#0b0b0c", sw: 0, caps: false, size: 0.08 })]
          : layout === "grid"
            ? [0.25, 0.75].flatMap((cy) => [0.25, 0.75].map((cx, i) => T({ text: ["Me", "Also me", "Still me", "Me again"][i + (cy > 0.5 ? 2 : 0)], cx, cy: cy + 0.17, w: 0.45, size: 0.055 })))
            : layout === "stack"
              ? [T({ text: "Paying for a PDF tool", cy: 0.42, size: 0.06 }), T({ text: "Doing it locally for free", cy: 0.92, size: 0.06 })]
              : [T({ text: "Before", cx: 0.25, cy: 0.88, w: 0.45, size: 0.07 }), T({ text: "After", cx: 0.75, cy: 0.88, w: 0.45, size: 0.07 })];
  return { layout, W, H: layout === "side" ? Math.round(W * 0.6) : H, panels: Array.from({ length: n }, () => ({ img: null, fit: "cover" })), texts, caption: "When you find out the paid app was running in your browser the whole time", captionSize: 0.055, bg: layout === "blank" ? "#ffd60a" : "#ffffff", gap: 8 };
}

function panelRects(d: Doc, capH: number) {
  const g = d.layout === "classic" || d.layout === "caption" ? 0 : d.gap;
  const top = capH;
  const W = d.W,
    H = d.H - capH;
  switch (d.layout) {
    case "stack":
      return [
        { x: 0, y: top, w: W, h: (H - g) / 2 },
        { x: 0, y: top + (H + g) / 2, w: W, h: (H - g) / 2 },
      ];
    case "side":
      return [
        { x: 0, y: top, w: (W - g) / 2, h: H },
        { x: (W + g) / 2, y: top, w: (W - g) / 2, h: H },
      ];
    case "grid":
      return [0, 1, 2, 3].map((i) => ({ x: i % 2 ? (W + g) / 2 : 0, y: top + (i > 1 ? (H + g) / 2 : 0), w: (W - g) / 2, h: (H - g) / 2 }));
    case "blank":
      return [];
    default:
      return [{ x: 0, y: top, w: W, h: H }];
  }
}

const FONT: Record<FontKey, (s: number, fam: { anton: string; serif: string }) => string> = {
  impact: (s, f) => `400 ${s}px "${f.anton}", Impact, "Arial Narrow", sans-serif`,
  sans: (s) => `800 ${s}px ${uiFont()}, "Segoe UI", sans-serif`,
  serif: (s, f) => `400 ${s}px "${f.serif}", Georgia, serif`,
};

function wrap(x: CanvasRenderingContext2D, text: string, maxW: number) {
  const out: string[] = [];
  for (const para of text.split("\n")) {
    let line = "";
    for (const word of para.split(/\s+/)) {
      const t = line ? `${line} ${word}` : word;
      if (x.measureText(t).width > maxW && line) {
        out.push(line);
        line = word;
      } else line = t;
    }
    out.push(line);
  }
  return out;
}

interface Box {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
}

function render(c: HTMLCanvasElement, d: Doc, imgs: Map<string, HTMLImageElement>, S: number, fam: { anton: string; serif: string }, skip?: string) {
  c.width = Math.round(d.W * S);
  c.height = Math.round(d.H * S);
  const x = c.getContext("2d")!;
  x.setTransform(S, 0, 0, S, 0, 0);
  x.fillStyle = d.bg;
  x.fillRect(0, 0, d.W, d.H);
  // caption bar
  let capH = 0;
  if (d.layout === "caption") {
    const fs = d.captionSize * d.W;
    x.font = FONT.sans(fs, fam);
    const lines = wrap(x, d.caption, d.W * 0.9);
    capH = Math.round(lines.length * fs * 1.22 + fs * 1.4);
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, d.W, capH);
    x.fillStyle = "#111111";
    x.textAlign = "left";
    x.textBaseline = "top";
    lines.forEach((l, i) => x.fillText(l, d.W * 0.05, fs * 0.7 + i * fs * 1.22));
  }
  const rects = panelRects(d, capH);
  rects.forEach((r, i) => {
    const p = d.panels[i];
    const im = p?.img ? imgs.get(p.img) : null;
    x.save();
    x.beginPath();
    x.rect(r.x, r.y, r.w, r.h);
    x.clip();
    if (im) {
      const sc = p.fit === "cover" ? Math.max(r.w / im.width, r.h / im.height) : Math.min(r.w / im.width, r.h / im.height);
      const dw = im.width * sc,
        dh = im.height * sc;
      if (p.fit === "contain") {
        x.fillStyle = "#111";
        x.fillRect(r.x, r.y, r.w, r.h);
      }
      x.drawImage(im, r.x + (r.w - dw) / 2, r.y + (r.h - dh) / 2, dw, dh);
    } else {
      x.fillStyle = "#1c1c1f";
      x.fillRect(r.x, r.y, r.w, r.h);
      x.fillStyle = "#6d6a62";
      x.font = `600 ${Math.max(14, r.w * 0.035)}px ${uiFont()}, sans-serif`;
      x.textAlign = "center";
      x.textBaseline = "middle";
      x.fillText(`Click to add image ${rects.length > 1 ? i + 1 : ""}`.trim(), r.x + r.w / 2, r.y + r.h / 2);
    }
    x.restore();
  });
  // text layers
  const boxes: Box[] = [];
  for (const t of d.texts) {
    const fs = t.size * d.W;
    x.save();
    x.font = FONT[t.font](fs, fam);
    const maxW = t.w * d.W;
    const lines = wrap(x, t.caps ? t.text.toUpperCase() : t.text, maxW);
    const lh = fs * (t.font === "impact" ? 1.08 : 1.18);
    const h = lines.length * lh;
    const cx = t.cx * d.W,
      cy = t.cy * d.H;
    const widest = Math.max(...lines.map((l) => x.measureText(l).width), 10);
    boxes.push({ id: t.id, x: cx - (t.align === "center" ? widest / 2 : t.align === "left" ? 0 : widest) - 8, y: cy - h / 2 - 6, w: widest + 16, h: h + 12 });
    if (t.id === skip) {
      x.restore();
      continue;
    }
    x.translate(cx, cy);
    x.rotate((t.rot * Math.PI) / 180);
    x.textAlign = t.align;
    x.textBaseline = "middle";
    x.lineJoin = "round";
    x.miterLimit = 2;
    lines.forEach((l, i) => {
      const y = -h / 2 + lh / 2 + i * lh;
      const ax = t.align === "center" ? 0 : t.align === "left" ? -maxW / 2 : maxW / 2;
      if (t.shadow) {
        x.shadowColor = "rgba(0,0,0,.55)";
        x.shadowBlur = fs * 0.25;
        x.shadowOffsetY = fs * 0.06;
      }
      if (t.sw > 0) {
        x.strokeStyle = t.stroke;
        x.lineWidth = fs * t.sw;
        x.strokeText(l, ax, y);
        x.shadowColor = "transparent";
      }
      x.fillStyle = t.color;
      x.fillText(l, ax, y);
    });
    x.restore();
  }
  return { rects, boxes, capH };
}

export default function MemeStudio({ tool }: { tool: ToolDef }) {
  const h = useHistory<Doc>(defaults("classic"));
  const d = h.state;
  const imgs = useRef(new Map<string, HTMLImageElement>());
  const [, bump] = useState(0);
  const [sel, setSel] = useState<string | null>(null);
  const [fam, setFam] = useState({ anton: "Impact", serif: "Georgia" });
  const [target, setTarget] = useState(0);
  const { zoom, setZoom } = useZoom();
  const [scale, setScale] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const geo = useRef<ReturnType<typeof render> | null>(null);
  const toast = useToast();

  useEffect(() => {
    Promise.all([canvasFont("anton"), canvasFont("serif")]).then(([anton, serif]) => setFam({ anton, serif }));
  }, []);

  const addImage = useCallback(
    async (files: File[], panel?: number) => {
      try {
        const im = await loadImage(files[0]);
        const id = `i${Date.now().toString(36)}`;
        imgs.current.set(id, im);
        bump((n) => n + 1);
        h.set((s) => {
          const i = panel ?? target;
          const panels = s.panels.map((p, j) => (j === i ? { ...p, img: id } : p));
          // classic/caption: size the canvas to the first image
          const fit = (s.layout === "classic" || s.layout === "caption") && i === 0;
          const W = fit ? Math.min(1600, Math.max(600, im.width)) : s.W;
          const H = fit ? Math.round((W * im.height) / im.width) : s.H;
          return { ...s, panels, W, H };
        });
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't open that image.");
      }
    },
    [h, target, toast],
  );
  const { open, take, dropProps } = useOpenFiles("image/*", (f) => addImage(f));

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    geo.current = render(c, d, imgs.current, Math.min(2, scale * dpr), fam);
  });

  const selT = d.texts.find((t) => t.id === sel) ?? null;
  const setText = (id: string, p: Partial<TextLayer>, key?: string) => h.set((s) => ({ ...s, texts: s.texts.map((t) => (t.id === id ? { ...t, ...p } : t)) }), key);
  const addText = () => {
    const t = T({ text: "NEW TEXT", cy: 0.5, size: 0.08, font: d.layout === "blank" ? "sans" : "impact", color: d.layout === "blank" ? "#0b0b0c" : "#ffffff", sw: d.layout === "blank" ? 0 : 0.12 });
    h.set((s) => ({ ...s, texts: [...s.texts, t] }));
    setSel(t.id);
  };
  const removeText = (id: string) => {
    h.set((s) => ({ ...s, texts: s.texts.filter((t) => t.id !== id) }));
    setSel(null);
  };
  useKeys({
    delete: () => sel && removeText(sel),
    escape: () => setSel(null),
    "mod+d": () => {
      if (!selT) return;
      const c = { ...selT, id: tid(), cy: Math.min(0.95, selT.cy + 0.06) };
      h.set((s) => ({ ...s, texts: [...s.texts, c] }));
      setSel(c.id);
    },
  });

  // dragging text on the canvas
  const drag = useRef<{ id: string; sx: number; sy: number; cx: number; cy: number; pushed: boolean } | null>(null);
  const toDoc = (e: React.PointerEvent) => {
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    return [((e.clientX - r.left) / r.width) * d.W, ((e.clientY - r.top) / r.height) * d.H];
  };
  const onDown = (e: React.PointerEvent) => {
    const [x, y] = toDoc(e);
    const hit = [...(geo.current?.boxes ?? [])].reverse().find((b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h);
    if (hit) {
      const t = d.texts.find((q) => q.id === hit.id)!;
      setSel(hit.id);
      (e.currentTarget as Element).setPointerCapture(e.pointerId);
      drag.current = { id: hit.id, sx: x, sy: y, cx: t.cx, cy: t.cy, pushed: false };
      return;
    }
    setSel(null);
    const pi = (geo.current?.rects ?? []).findIndex((r) => x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h);
    if (pi >= 0) {
      setTarget(pi);
      if (!d.panels[pi]?.img) setTimeout(open, 0);
    }
  };
  const onMove = (e: React.PointerEvent) => {
    const g = drag.current;
    if (!g) return;
    const [x, y] = toDoc(e);
    let cx = g.cx + (x - g.sx) / d.W;
    let cy = g.cy + (y - g.sy) / d.H;
    // snap to centre lines
    if (Math.abs(cx - 0.5) < 0.012) cx = 0.5;
    if (Math.abs(cy - 0.5) < 0.012) cy = 0.5;
    const patch = { cx: Math.max(0, Math.min(1, cx)), cy: Math.max(0, Math.min(1, cy)) };
    if (!g.pushed) {
      setText(g.id, patch);
      g.pushed = true;
    } else h.replace((s) => ({ ...s, texts: s.texts.map((t) => (t.id === g.id ? { ...t, ...patch } : t)) }));
  };

  const selBox = selT && geo.current?.boxes.find((b) => b.id === selT.id);
  const setLayout = (layout: Layout) => {
    const n = defaults(layout, d.W);
    // keep images that already exist
    const inPanels = d.panels.map((p) => p.img).filter(Boolean) as string[];
    // panels first, then any other image opened this session (e.g. after visiting Blank)
    const kept = [...inPanels, ...[...imgs.current.keys()].reverse().filter((id) => !inPanels.includes(id))];
    n.panels = n.panels.map((p, i) => ({ ...p, img: kept[i] ?? null }));
    if ((layout === "classic" || layout === "caption") && kept[0]) {
      const im = imgs.current.get(kept[0])!;
      n.W = Math.min(1600, Math.max(600, im.width));
      n.H = Math.round((n.W * im.height) / im.width);
    }
    h.set(n);
    setSel(null);
  };

  const inspector = (
    <>
      <Section title="Layout">
        <Seg<Layout>
          name="Layout"
          value={d.layout}
          cols={3}
          options={[
            { value: "classic", label: "Classic" },
            { value: "caption", label: "Caption" },
            { value: "stack", label: "Stacked" },
            { value: "side", label: "Side by side" },
            { value: "grid", label: "2 × 2" },
            { value: "blank", label: "Blank" },
          ]}
          onChange={setLayout}
        />
        {d.panels.length > 0 && (
          <div className="mm-panels">
            {d.panels.map((p, i) => (
              <div key={i} className="mm-panel">
                <button type="button" onClick={() => { setTarget(i); open(); }} aria-label={p.img ? `Replace the image in panel ${i + 1}` : `Add an image to panel ${i + 1}`}>
                  {p.img ? <img src={imgs.current.get(p.img)?.src} alt="" /> : <SI.plus size={18} />}
                </button>
                {p.img && (
                  <button type="button" className="mm-fit" aria-label={p.fit === "cover" ? "Image fills the panel; switch to fit" : "Image fits inside the panel; switch to fill"} data-tip={p.fit === "cover" ? "Switch to fit" : "Switch to fill"} onClick={() => h.set((s) => ({ ...s, panels: s.panels.map((q, j) => (j === i ? { ...q, fit: q.fit === "cover" ? "contain" : "cover" } : q)) }))}>
                    {p.fit === "cover" ? "Fill" : "Fit"}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
        {d.layout === "caption" && (
          <>
            <TextField label="Caption" area value={d.caption} onChange={(caption) => h.set((s) => ({ ...s, caption }), "cap")} />
            <Slider label="Caption size" value={Math.round(d.captionSize * 1000)} min={25} max={110} onChange={(v) => h.set((s) => ({ ...s, captionSize: v / 1000 }), "capsize")} />
          </>
        )}
        {(d.layout === "blank" || d.layout === "stack" || d.layout === "side" || d.layout === "grid") && <ColorField label={d.layout === "blank" ? "Background" : "Gap color"} value={d.bg} onChange={(bg) => h.set((s) => ({ ...s, bg }), "bg")} swatches={["#ffffff", "#0b0b0c", "#ffd60a", "#e11d2a", "#ff6b5a", "#0a84ff", "#f1eee6", "#ff6bd5", "#a5f3a1", "#c4a7ff"]} />}
        {d.layout !== "classic" && d.layout !== "caption" && (
          <div className="srow">
            <Slider label="Width" value={d.W} min={400} max={2400} step={10} unit="px" onChange={(W) => h.set((s) => ({ ...s, W }), "W")} />
            <Slider label="Height" value={d.H} min={300} max={2400} step={10} unit="px" onChange={(H) => h.set((s) => ({ ...s, H }), "H")} />
          </div>
        )}
        {d.layout !== "classic" && d.layout !== "caption" && d.layout !== "blank" && <Slider label="Gap" value={d.gap} min={0} max={60} unit="px" onChange={(gap) => h.set((s) => ({ ...s, gap }), "gap")} />}
      </Section>
      <Section
        title={`Text · ${d.texts.length}`}
        right={
          <button type="button" className="sbtn sbtn--icon" onClick={addText} aria-label="Add text" title="Add text">
            <SI.plus size={16} />
          </button>
        }
      >
        <ul className="slist">
          {d.texts.map((t) => (
            <li key={t.id} data-selected={sel === t.id}>
              <button type="button" className="slist__pick" aria-pressed={sel === t.id} onClick={() => setSel(t.id)}>
                <SI.text size={14} />
                <span>{t.text || "(empty)"}</span>
              </button>
              <button type="button" className="sbtn sbtn--icon" aria-label="Delete text" onClick={(e) => { e.stopPropagation(); removeText(t.id); }}>
                <SI.trash size={14} />
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="sbtn" onClick={addText}>
          <SI.plus size={15} /> Add text
        </button>
      </Section>
      {selT && (
        <Section title="Selected text">
          <TextField label="Text" area value={selT.text} onChange={(text) => setText(selT.id, { text }, `tx-${selT.id}`)} autoFocus />
          <Seg<FontKey> name="Typeface" value={selT.font} options={[{ value: "impact", label: "Meme" }, { value: "sans", label: "Sans" }, { value: "serif", label: "Serif" }]} onChange={(font) => setText(selT.id, { font })} />
          <Slider label="Size" value={Math.round(selT.size * 1000)} min={20} max={260} onChange={(v) => setText(selT.id, { size: v / 1000 }, `sz-${selT.id}`)} />
          <Slider label="Wrap width" value={Math.round(selT.w * 100)} min={15} max={100} unit="%" onChange={(v) => setText(selT.id, { w: v / 100 }, `w-${selT.id}`)} />
          <Slider label="Rotate" value={selT.rot} min={-45} max={45} unit="°" onChange={(rot) => setText(selT.id, { rot }, `r-${selT.id}`)} />
          <Seg<CanvasTextAlign> name="Align" value={selT.align} options={[{ value: "left", label: "Left" }, { value: "center", label: "Center" }, { value: "right", label: "Right" }]} onChange={(align) => setText(selT.id, { align })} />
          <ColorField label="Fill" value={selT.color} swatches={["#ffffff", "#0b0b0c", "#ffd60a", "#e11d2a", "#ff3b30", "#0a84ff"]} onChange={(color) => setText(selT.id, { color }, `c-${selT.id}`)} />
          <Slider label="Outline" value={Math.round(selT.sw * 100)} min={0} max={30} onChange={(v) => setText(selT.id, { sw: v / 100 }, `sw-${selT.id}`)} />
          {selT.sw > 0 && <ColorField label="Outline color" value={selT.stroke} swatches={["#000000", "#ffffff", "#ff3b30", "#0a84ff"]} onChange={(stroke) => setText(selT.id, { stroke }, `st-${selT.id}`)} />}
          <Toggle label="ALL CAPS" checked={selT.caps} onChange={(caps) => setText(selT.id, { caps })} />
          <Toggle label="Drop shadow" checked={selT.shadow} onChange={(shadow) => setText(selT.id, { shadow })} />
          <div className="sbtnrow">
            <IconBtn icon="copy" label="Duplicate (Ctrl+D)" onClick={() => { const c = { ...selT, id: tid(), cy: Math.min(0.95, selT.cy + 0.06) }; h.set((s) => ({ ...s, texts: [...s.texts, c] })); setSel(c.id); }} />
            <IconBtn icon="trash" label="Delete" onClick={() => removeText(selT.id)} />
          </div>
        </Section>
      )}
    </>
  );

  const hasImage = d.panels.some((p) => p.img);
  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={["Open an image and pick a layout (classic, caption, stacked, side by side, grid or blank), then add text boxes.", "Click a text box to select it and drag it into place. Size, width and rotation are under Selected text.", "Outline, fill, shadow and ALL CAPS live under Selected text in the right panel.", "Ctrl D duplicates a box; Delete removes it.", "Export JPG, PNG or WebP. Nothing is uploaded."]}
        tool={tool}
        inspector={inspector}
        status={
          <>
            <span>
              Canvas <b>{d.W}×{d.H}</b>
            </span>
            <span>
              Text layers <b>{d.texts.length}</b>
            </span>
            <span>Drag text to move · click a panel to add an image</span>
          </>
        }
        center={
          <>
            <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
            <ZoomControls zoom={zoom} setZoom={setZoom} scale={scale} />
          </>
        }
        actions={
          <>
            <button type="button" className="sbtn" onClick={() => { setTarget(0); open(); }} aria-label={hasImage ? "Replace image" : "Add image"}>
              <SI.image size={16} /> <span className="hide-sm">{hasImage ? "Replace image" : "Add image"}</span>
            </button>
            <ExportMenu
              name="meme"
              formats={["jpeg", "png", "webp"]}
              scales={[0.5, 1, 2]}
              defaultScale={1}
              dims={(s) => `${Math.round(d.W * s)} × ${Math.round(d.H * s)} px`}
              run={async (o) => {
                const c = document.createElement("canvas");
                render(c, d, imgs.current, o.scale, fam);
                return canvasBlob(c, o.format, o.quality);
              }}
            />
          </>
        }
      >
        <Viewport docW={d.W} docH={d.H} zoom={zoom} setZoom={setZoom} onScale={setScale} checker={false}>
          {(s) => (
            <>
              <canvas ref={canvasRef} aria-label="Meme preview" />
              <div className="st-overlay" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onDoubleClick={() => selT && document.querySelector<HTMLTextAreaElement>(".st-insp textarea")?.select()}>
                {selBox && <div className="mm-sel" style={{ left: selBox.x * s, top: selBox.y * s, width: selBox.w * s, height: selBox.h * s }} />}
              </div>
            </>
          )}
        </Viewport>
        {toast.node}
      </Studio>
    </div>
  );
}
