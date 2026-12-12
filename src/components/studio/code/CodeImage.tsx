"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type PrismNS from "prismjs";
import type { ToolDef } from "@/registry/types";
import { canvasFont, uiFont } from "../fonts";
import { useHistory } from "../history";
import { canvasBlob, ColorField, ExportMenu, Section, Seg, SelectField, Slider, Studio, TextField, Toggle, UndoRedo, useZoom, Viewport, ZoomControls } from "../Studio";
import { GRADIENTS } from "../screenshot/render";
import { detect, LANGS, prism, tokenize, type Tok } from "./prism";
import { layout, renderCode, THEMES, type CodeDoc } from "./render";

const SAMPLE = `// Debounce: run fn once input settles
export function debounce<T extends (...a: any[]) => void>(fn: T, ms = 250) {
  let t: ReturnType<typeof setTimeout> | undefined;
  return (...args: Parameters<T>) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), ms);
  };
}

const search = debounce((q: string) => console.log("searching", q), 300);
search("unfck");`;

const DOC0: CodeDoc = {
  code: SAMPLE,
  lang: "typescript",
  auto: true,
  theme: 0,
  frame: "mac",
  title: "debounce.ts",
  bg: "gradient",
  g1: "#ff4b3e",
  g2: "#5a0610",
  angle: 135,
  solid: "#f1eee6",
  pad: 64,
  radius: 14,
  shadow: true,
  font: 15,
  lh: 1.6,
  numbers: true,
  start: 1,
  highlight: "",
  minWidth: 40,
};

export default function CodeImage({ tool }: { tool: ToolDef }) {
  const h = useHistory<CodeDoc>(DOC0);
  const d = h.state;
  const [P, setP] = useState<typeof PrismNS | null>(null);
  const [family, setFamily] = useState("monospace");
  const [dims, setDims] = useState({ W: 800, H: 500 });
  const { zoom, setZoom } = useZoom();
  const [scale, setScale] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    prism().then(setP);
    canvasFont("mono").then(async (f) => {
      await canvasFont("mono5");
      setFamily(f);
    });
  }, []);

  const lang = d.auto ? detect(d.code) : d.lang;
  const lines: Tok[][] = useMemo(() => (P ? tokenize(P, d.code.replace(/\s+$/, ""), lang) : d.code.split("\n").map((l) => [{ t: l, type: "" }])), [P, d.code, lang]);

  useEffect(() => {
    const c = canvasRef.current ?? document.createElement("canvas");
    const L = layout(d, lines, c.getContext("2d")!, family);
    setDims({ W: L.W, H: L.H });
  }, [d, lines, family]);

  useEffect(() => {
    const c = canvasRef.current;
    if (!c) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    renderCode(c, d, lines, family, Math.max(0.5, Math.min(3, scale * dpr)), uiFont());
  }, [d, lines, family, scale, dims]);

  const set = (p: Partial<CodeDoc>, key?: string) => h.set((s) => ({ ...s, ...p }), key);
  const name = (d.title || "code").replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-") || "code";

  const inspector = (
    <>
      <Section title="Code">
        <textarea className="sinput sarea ci-code" value={d.code} onChange={(e) => set({ code: e.target.value }, "code")} spellCheck={false} aria-label="Code" rows={12} />
        <div className="srow">
          <SelectField label={d.auto ? `Language (auto: ${LANGS.find((l) => l.id === lang)?.label})` : "Language"} value={d.auto ? "auto" : d.lang} options={[{ value: "auto", label: "Auto-detect" }, ...LANGS.map((l) => ({ value: l.id, label: l.label }))]} onChange={(v) => (v === "auto" ? set({ auto: true }) : set({ auto: false, lang: v }))} />
          <TextField label="File name" value={d.title} onChange={(title) => set({ title }, "title")} placeholder="untitled" />
        </div>
      </Section>
      <Section title="Theme">
        <div className="ci-themes">
          {THEMES.map((t, i) => (
            <button key={t.name} type="button" aria-pressed={d.theme === i} onClick={() => set({ theme: i })} style={{ background: t.bg, color: t.fg }}>
              <span style={{ color: t.c.keyword }}>const</span> <span style={{ color: t.c.function }}>f</span>
              <span style={{ color: t.c.string }}>&apos;x&apos;</span>
              <b>{t.name}</b>
            </button>
          ))}
        </div>
      </Section>
      <Section title="Window">
        <Seg name="Window style" value={d.frame} options={[{ value: "mac", label: "macOS" }, { value: "windows", label: "Windows" }, { value: "none", label: "None" }]} onChange={(frame) => set({ frame })} />
        <Slider label="Font size" value={d.font} min={10} max={32} unit="px" onChange={(font) => set({ font }, "font")} />
        <Slider label="Line height" value={d.lh} min={1.2} max={2.2} step={0.05} onChange={(lh) => set({ lh }, "lh")} format={(v) => v.toFixed(2)} />
        <Slider label="Min width" value={d.minWidth} min={20} max={120} unit=" ch" onChange={(minWidth) => set({ minWidth }, "mw")} />
        <Slider label="Corner radius" value={d.radius} min={0} max={32} unit="px" onChange={(radius) => set({ radius }, "r")} />
        <Toggle label="Line numbers" checked={d.numbers} onChange={(numbers) => set({ numbers })} />
        {d.numbers && <Slider label="First line number" value={d.start} min={1} max={9999} onChange={(start) => set({ start }, "start")} />}
        <TextField label="Highlight lines (e.g. 2, 4-6)" value={d.highlight} onChange={(highlight) => set({ highlight }, "hl")} placeholder="none" />
        <Toggle label="Shadow" checked={d.shadow} onChange={(shadow) => set({ shadow })} />
      </Section>
      <Section title="Background">
        <Seg name="Background type" value={d.bg} options={[{ value: "gradient", label: "Gradient" }, { value: "solid", label: "Solid" }, { value: "none", label: "None" }]} onChange={(bg) => set({ bg })} />
        {d.bg === "gradient" && (
          <>
            <div className="spresets">
              {GRADIENTS.map(([a, b, ang], i) => (
                <button key={i} type="button" aria-label={`${a} to ${b}`} aria-pressed={d.g1 === a && d.g2 === b} style={{ background: `linear-gradient(${ang}deg, ${a}, ${b})` }} onClick={() => set({ g1: a, g2: b, angle: ang })} />
              ))}
            </div>
            <Slider label="Angle" value={d.angle} min={0} max={360} unit="°" onChange={(angle) => set({ angle }, "angle")} />
          </>
        )}
        {d.bg === "solid" && <ColorField label="Color" value={d.solid} onChange={(solid) => set({ solid }, "solid")} swatches={["#f1eee6", "#ffffff", "#0b0b0c", "#e11d2a", "#ffd60a", "#ff6b5a", "#0a84ff", "#e8e1d4", "#2b2d42", "#ffccd5"]} />}
        {d.bg !== "none" && <Slider label="Padding" value={d.pad} min={0} max={200} unit="px" onChange={(pad) => set({ pad }, "pad")} />}
      </Section>
    </>
  );

  return (
    <div className="st-wrap">
      <Studio
        tips={["Paste your code in the Code section; the language is detected and highlighted.", "Pick a theme, a window style and a background.", "Highlight lines by number (for example 2, 4-6) to draw attention to them.", "Export a PNG or SVG, or copy the image straight to the clipboard."]}
        tool={tool}
        inspector={inspector}
        status={
          <>
            <span>
              Language <b>{LANGS.find((l) => l.id === lang)?.label}</b>
            </span>
            <span>
              Lines <b>{lines.length}</b>
            </span>
            <span>
              Size <b>{Math.round(dims.W)}×{Math.round(dims.H)}</b>
            </span>
          </>
        }
        center={
          <>
            <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
            <ZoomControls zoom={zoom} setZoom={setZoom} scale={scale} />
          </>
        }
        actions={
          <ExportMenu
            name={name}
            scales={[1, 2, 3, 4]}
            defaultScale={2}
            dims={(s) => `${Math.round(dims.W * s)} × ${Math.round(dims.H * s)} px`}
            run={async (o) => {
              const c = document.createElement("canvas");
              renderCode(c, d, lines, family, o.scale, uiFont());
              if (o.format === "jpeg" && d.bg === "none") {
                const f = document.createElement("canvas");
                f.width = c.width;
                f.height = c.height;
                const x = f.getContext("2d")!;
                x.fillStyle = "#fff";
                x.fillRect(0, 0, f.width, f.height);
                x.drawImage(c, 0, 0);
                return canvasBlob(f, "jpeg", o.quality);
              }
              return canvasBlob(c, o.format, o.quality);
            }}
          />
        }
      >
        <Viewport docW={dims.W} docH={dims.H} zoom={zoom} setZoom={setZoom} onScale={setScale}>
          {() => <canvas ref={canvasRef} aria-label="Code image preview" />}
        </Viewport>
      </Studio>
    </div>
  );
}
