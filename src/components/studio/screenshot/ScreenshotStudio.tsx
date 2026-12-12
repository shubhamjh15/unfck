"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { AnnoInspector, AnnoLayer, AnnoRail, type AnnoStyle, type AnnoTool } from "../AnnoLayer";
import type { Anno } from "../annotate";
import { useHistory } from "../history";
import { SI } from "../icons";
import {
  canvasBlob,
  ColorField,
  EmptyDrop,
  ExportMenu,
  loadImage,
  RailButton,
  Section,
  Seg,
  SelectField,
  Slider,
  Studio,
  TextField,
  Toggle,
  UndoRedo,
  useOpenFiles,
  useToast,
  useZoom,
  Viewport,
  ZoomControls,
} from "../Studio";
import { DEFAULT_DOC, edgeColor, GRADIENTS, geometry, imageToOut, MESHES, outToImage, renderDoc, SIZES, SOLIDS, type Align, type BgType, type FrameType, type ShadowType, type SSDoc } from "./render";

type Img = HTMLImageElement | HTMLCanvasElement;

/** One-click looks: background + frame + layout + perspective. */
const LOOKS: { name: string; doc: (d: SSDoc) => SSDoc }[] = [
  { name: "Blood mesh", doc: (d) => ({ ...d, bg: { ...d.bg, type: "mesh", mesh: 0, grain: 12 }, frame: { ...d.frame, type: "mac", theme: "dark" }, layout: { ...d.layout, shadow: "large", pad: 10, radius: 14 }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
  { name: "Sunset tilt", doc: (d) => ({ ...d, bg: { ...d.bg, type: "mesh", mesh: 1, grain: 8 }, frame: { ...d.frame, type: "browser", theme: "light" }, layout: { ...d.layout, shadow: "float", pad: 12, radius: 12 }, persp: { ...d.persp, rx: 14, ry: -18, rz: 4, dist: 3 } }) },
  { name: "Paper", doc: (d) => ({ ...d, bg: { ...d.bg, type: "solid", solid: "#f1eee6", grain: 20 }, frame: { ...d.frame, type: "outline", theme: "light" }, layout: { ...d.layout, shadow: "soft", pad: 9, radius: 18 }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
  { name: "Brutal", doc: (d) => ({ ...d, bg: { ...d.bg, type: "solid", solid: "#ffd60a", grain: 0 }, frame: { ...d.frame, type: "windows", theme: "light" }, layout: { ...d.layout, shadow: "hard", pad: 8, radius: 0 }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
  { name: "Night glass", doc: (d) => ({ ...d, bg: { ...d.bg, type: "mesh", mesh: 3, grain: 14 }, frame: { ...d.frame, type: "glass", theme: "dark" }, layout: { ...d.layout, shadow: "large", pad: 11, radius: 20 }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
  { name: "Isometric", doc: (d) => ({ ...d, bg: { ...d.bg, type: "gradient", g1: "#232526", g2: "#0b0b0c", angle: 160, grain: 10 }, frame: { ...d.frame, type: "mac", theme: "dark" }, layout: { ...d.layout, shadow: "float", pad: 8, radius: 14 }, persp: { rx: 38, ry: 0, rz: -28, dist: 6 } }) },
  { name: "Blurred self", doc: (d) => ({ ...d, bg: { ...d.bg, type: "blur", blur: 70, dim: 10, grain: 6 }, frame: { ...d.frame, type: "mac", theme: "light" }, layout: { ...d.layout, shadow: "large", pad: 10, radius: 14 }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
  { name: "Phone", doc: (d) => ({ ...d, bg: { ...d.bg, type: "mesh", mesh: 2, grain: 6 }, frame: { ...d.frame, type: "phone", theme: "dark" }, layout: { ...d.layout, shadow: "large", pad: 12, radius: 30, size: "4:5" }, persp: { ...d.persp, rx: 0, ry: 0, rz: 0 } }) },
];

const PERSP: { name: string; v: SSDoc["persp"] }[] = [
  { name: "Flat", v: { rx: 0, ry: 0, rz: 0, dist: 3 } },
  { name: "Left", v: { rx: 8, ry: 22, rz: -2, dist: 3 } },
  { name: "Right", v: { rx: 8, ry: -22, rz: 2, dist: 3 } },
  { name: "Lean back", v: { rx: 28, ry: 0, rz: 0, dist: 3 } },
  { name: "Iso", v: { rx: 38, ry: 0, rz: -28, dist: 6 } },
  { name: "Hero", v: { rx: 14, ry: -18, rz: 4, dist: 3 } },
];

/** A sample screenshot drawn locally so people can try the studio without a file. */
function sample(): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = 1440;
  c.height = 900;
  const x = c.getContext("2d")!;
  x.fillStyle = "#0b0b0c";
  x.fillRect(0, 0, 1440, 900);
  x.fillStyle = "#151513";
  x.fillRect(0, 0, 260, 900);
  for (let i = 0; i < 9; i++) {
    x.fillStyle = i === 1 ? "#e11d2a" : "#2c2c28";
    x.beginPath();
    x.roundRect(24, 90 + i * 52, i === 1 ? 210 : 150 + ((i * 37) % 60), 30, 8);
    x.fill();
  }
  x.fillStyle = "#f1eee6";
  x.font = "700 64px system-ui, sans-serif";
  x.fillText("Every tool you need.", 320, 180);
  x.fillStyle = "#8a867c";
  x.fillText("None of the bullshit.", 320, 252);
  x.strokeStyle = "#3a3a35";
  x.setLineDash([10, 8]);
  x.lineWidth = 2;
  x.beginPath();
  x.roundRect(320, 320, 1060, 220, 20);
  x.stroke();
  x.setLineDash([]);
  x.fillStyle = "#e11d2a";
  x.beginPath();
  x.roundRect(370, 380, 100, 100, 22);
  x.fill();
  x.fillStyle = "#f1eee6";
  x.font = "700 40px system-ui, sans-serif";
  x.fillText("Drop anything.", 510, 425);
  x.fillStyle = "#a7a398";
  x.font = "400 22px system-ui, sans-serif";
  x.fillText("It never leaves this device.", 510, 465);
  for (let i = 0; i < 4; i++) {
    x.fillStyle = "#151513";
    x.beginPath();
    x.roundRect(320 + i * 270, 600, 250, 140, 16);
    x.fill();
    x.fillStyle = "#2c2c28";
    x.beginPath();
    x.roundRect(344 + i * 270, 626, 44, 44, 10);
    x.fill();
    x.fillStyle = "#f1eee6";
    x.font = "600 22px system-ui, sans-serif";
    x.fillText(["Merge PDF", "Compress", "Resize", "Convert"][i], 404 + i * 270, 656);
  }
  return c;
}

export default function ScreenshotStudio({ tool }: { tool: ToolDef }) {
  const h = useHistory<SSDoc>(DEFAULT_DOC);
  const d = h.state;
  const [img, setImg] = useState<Img | null>(null);
  const [bgImg, setBgImg] = useState<HTMLImageElement | null>(null);
  const [name, setName] = useState("screenshot");
  const [sel, setSel] = useState<string | null>(null);
  const [annoTool, setAnnoTool] = useState<AnnoTool>("select");
  const [style, setStyle] = useState<AnnoStyle>({ color: "#ff3b30", w: 6, size: 36, fill: false, dash: false });
  const { zoom, setZoom } = useZoom();
  const [scale, setScale] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toast = useToast();

  const openFile = useCallback(
    async (files: File[]) => {
      const f = files[0];
      try {
        const im = await loadImage(f);
        setImg(im);
        setName(f.name.replace(/\.[^.]+$/, "") || "screenshot");
        setSel(null);
        h.reset({ ...h.get(), annos: [], crop: { t: 0, r: 0, b: 0, l: 0 } });
        setZoom("fit");
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't open that file.");
      }
    },
    [h, setZoom, toast],
  );
  const { open, take, dropProps } = useOpenFiles("image/*", openFile);
  const bgPicker = useOpenFiles("image/*", async (fs) => {
    try {
      setBgImg(await loadImage(fs[0]));
      h.set((s) => ({ ...s, bg: { ...s.bg, type: "image" } }));
    } catch (e) {
      toast.show(e instanceof Error ? e.message : "Couldn't open that image.");
    }
  }, false, false);

  const geo = useMemo(() => (img ? geometry(d, img) : null), [d, img]);

  // live preview at display resolution
  useEffect(() => {
    if (!img || !canvasRef.current) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const S = Math.min(scale * dpr, 2);
    const id = requestAnimationFrame(() => {
      if (canvasRef.current) renderDoc(canvasRef.current, d, img, S, bgImg);
    });
    return () => cancelAnimationFrame(id);
  }, [d, img, scale, bgImg]);

  const setBg = (p: Partial<SSDoc["bg"]>, key?: string) => h.set((s) => ({ ...s, bg: { ...s.bg, ...p } }), key);
  const setFrame = (p: Partial<SSDoc["frame"]>, key?: string) => h.set((s) => ({ ...s, frame: { ...s.frame, ...p } }), key);
  const setLayout = (p: Partial<SSDoc["layout"]>, key?: string) => h.set((s) => ({ ...s, layout: { ...s.layout, ...p } }), key);
  const setPersp = (p: Partial<SSDoc["persp"]>, key?: string) => h.set((s) => ({ ...s, persp: { ...s.persp, ...p } }), key);
  const setCrop = (p: Partial<SSDoc["crop"]>, key?: string) => h.set((s) => ({ ...s, crop: { ...s.crop, ...p } }), key);
  const setAnnos = (annos: Anno[], key?: string) => h.set((s) => ({ ...s, annos }), key);
  const liveAnnos = (annos: Anno[]) => h.replace((s) => ({ ...s, annos }));
  const selAnno = d.annos.find((a) => a.id === sel) ?? null;

  const exportBlob = async (o: { format: "png" | "jpeg" | "webp" | "pdf" | "svg"; scale: number; quality: number }) => {
    if (!img || !geo) throw new Error("Open a screenshot first.");
    const c = document.createElement("canvas");
    const S = geo.presetScale * o.scale;
    if (geo.outW * S * geo.outH * S > 268e6) throw new Error("That export is too large for your browser. Pick a smaller scale.");
    renderDoc(c, d, img, S, bgImg, { flatWhite: o.format === "jpeg" && d.bg.type === "none" });
    return canvasBlob(c, o.format, o.quality);
  };

  const status = img && geo && (
    <>
      <span>
        Image <b>{img.width}×{img.height}</b>
      </span>
      <span>
        Output <b>{Math.round(geo.outW * geo.presetScale)}×{Math.round(geo.outH * geo.presetScale)}</b>
      </span>
      <span>
        Annotations <b>{d.annos.length}</b>
      </span>
      <span>
        Tool <b>{annoTool}</b>
      </span>
    </>
  );

  const mapToImage = useCallback(
    (x: number, y: number): [number, number] => (geo ? outToImage(geo, x / scale, y / scale) : [0, 0]),
    [geo, scale],
  );
  const mapToScreen = useCallback(
    (x: number, y: number): [number, number] => {
      if (!geo) return [0, 0];
      const [ox, oy] = imageToOut(geo, d, x, y);
      return [ox * scale, oy * scale];
    },
    [geo, d, scale],
  );
  const ipp = geo ? 1 / (scale * geo.s) : 1;

  const inspector = (
    <>
      <Section title="Looks">
        <div className="looks">
          {LOOKS.map((l) => (
            <button key={l.name} type="button" onClick={() => h.set((s) => l.doc(s))}>
              {l.name}
            </button>
          ))}
        </div>
      </Section>
      {(selAnno || (annoTool !== "select" && annoTool !== "hand")) && (
        <Section title={selAnno ? `Selected · ${selAnno.kind}` : `New ${annoTool}`}>
          <AnnoInspector
            sel={selAnno}
            style={style}
            setStyle={setStyle}
            tool={annoTool}
            onChange={(a, key) => setAnnos(d.annos.map((q) => (q.id === a.id ? a : q)), `anno-${a.id}-${key}`)}
            onDelete={() => {
              setAnnos(d.annos.filter((q) => q.id !== sel));
              setSel(null);
            }}
            onDuplicate={() => {
              if (!selAnno) return;
              const c = { ...selAnno, id: `${selAnno.id}c${Date.now() % 1e5}`, x1: selAnno.x1 + 20, y1: selAnno.y1 + 20, x2: selAnno.x2 + 20, y2: selAnno.y2 + 20, pts: selAnno.pts?.map((v) => v + 20) };
              setAnnos([...d.annos, c]);
              setSel(c.id);
            }}
            onOrder={(dir) => {
              const i = d.annos.findIndex((q) => q.id === sel);
              const j = Math.max(0, Math.min(d.annos.length - 1, i + dir));
              if (i < 0 || i === j) return;
              const next = [...d.annos];
              [next[i], next[j]] = [next[j], next[i]];
              setAnnos(next);
            }}
          />
        </Section>
      )}
      <Section title="Background">
        <Seg<BgType>
          name="Background type"
          value={d.bg.type}
          cols={3}
          options={[
            { value: "mesh", label: "Mesh" },
            { value: "gradient", label: "Gradient" },
            { value: "solid", label: "Solid" },
            { value: "blur", label: "Blur" },
            { value: "image", label: "Image" },
            { value: "none", label: "None" },
          ]}
          onChange={(type) => (type === "image" && !bgImg ? bgPicker.open() : setBg({ type }))}
        />
        {d.bg.type === "mesh" && (
          <div className="spresets">
            {MESHES.map((m, i) => (
              <button
                key={i}
                type="button"
                aria-pressed={d.bg.mesh === i}
                aria-label={`Mesh ${i + 1}`}
                onClick={() => setBg({ mesh: i })}
                style={{ background: `radial-gradient(circle at 20% 20%, ${m.blobs[0][3]}, transparent 60%), radial-gradient(circle at 80% 80%, ${m.blobs[2][3]}, transparent 60%), ${m.base}` }}
              />
            ))}
          </div>
        )}
        {d.bg.type === "gradient" && (
          <>
            <div className="spresets">
              {GRADIENTS.map(([a, b, ang], i) => (
                <button key={i} type="button" aria-pressed={d.bg.g1 === a && d.bg.g2 === b} aria-label={`${a} to ${b}`} onClick={() => setBg({ g1: a, g2: b, angle: ang })} style={{ background: `linear-gradient(${ang}deg, ${a}, ${b})` }} />
              ))}
            </div>
            <div className="srow">
              <ColorField label="From" value={d.bg.g1} onChange={(g1) => setBg({ g1 }, "g1")} />
              <ColorField label="To" value={d.bg.g2} onChange={(g2) => setBg({ g2 }, "g2")} />
            </div>
            <Slider label="Angle" value={d.bg.angle} min={0} max={360} unit="°" onChange={(angle) => setBg({ angle }, "angle")} />
          </>
        )}
        {d.bg.type === "solid" && (
          <>
            <ColorField label="Color" value={d.bg.solid} onChange={(solid) => setBg({ solid }, "solid")} swatches={SOLIDS.slice(0, 10)} />
            <button type="button" className="sbtn" onClick={() => img && setBg({ solid: edgeColor(img) })}>
              <SI.picker size={15} /> Match the screenshot&apos;s edge color
            </button>
          </>
        )}
        {d.bg.type === "blur" && <Slider label="Blur" value={d.bg.blur} min={0} max={100} unit="%" onChange={(blur) => setBg({ blur }, "blur")} />}
        {d.bg.type === "image" && (
          <button type="button" className="sbtn" onClick={bgPicker.open}>
            <SI.image size={15} /> {bgImg ? "Replace background image" : "Choose background image"}
          </button>
        )}
        {d.bg.type !== "none" && (
          <>
            <Slider label="Darken" value={d.bg.dim} min={0} max={80} unit="%" onChange={(dim) => setBg({ dim }, "dim")} />
            <Slider label="Grain" value={d.bg.grain} min={0} max={100} unit="%" onChange={(grain) => setBg({ grain }, "grain")} />
          </>
        )}
      </Section>
      <Section title="Frame">
        <Seg<FrameType>
          name="Frame type"
          value={d.frame.type}
          cols={4}
          options={[
            { value: "none", label: "None" },
            { value: "mac", label: "macOS" },
            { value: "windows", label: "Windows" },
            { value: "browser", label: "Browser" },
            { value: "outline", label: "Border" },
            { value: "glass", label: "Glass" },
            { value: "phone", label: "Phone" },
          ]}
          onChange={(type) => setFrame({ type })}
        />
        {d.frame.type !== "none" && <Seg name="Frame theme" value={d.frame.theme} options={[{ value: "light", label: "Light" }, { value: "dark", label: "Dark" }]} onChange={(theme) => setFrame({ theme })} />}
        {d.frame.type === "browser" && <TextField label="Address bar" value={d.frame.url} onChange={(url) => setFrame({ url }, "url")} />}
        {(d.frame.type === "mac" || d.frame.type === "windows") && (
          <>
            <Toggle label="Window title" checked={d.frame.showTitle} onChange={(showTitle) => setFrame({ showTitle })} />
            {d.frame.showTitle && <TextField label="Title" value={d.frame.title} onChange={(title) => setFrame({ title }, "title")} placeholder="e.g. Dashboard" />}
          </>
        )}
      </Section>
      <Section title="Layout">
        <SelectField label="Canvas size" value={d.layout.size} options={SIZES.map((z) => ({ value: z.id, label: z.label }))} onChange={(size) => setLayout({ size })} />
        <Slider label="Padding" value={d.layout.pad} min={0} max={40} unit="%" onChange={(pad) => setLayout({ pad }, "pad")} />
        <Slider label="Scale" value={d.layout.inset} min={30} max={100} unit="%" onChange={(inset) => setLayout({ inset }, "inset")} />
        <Slider label="Corner radius" value={d.layout.radius} min={0} max={60} unit="px" onChange={(radius) => setLayout({ radius }, "radius")} />
        <Seg<ShadowType>
          label="Shadow"
          value={d.layout.shadow}
          cols={3}
          options={[
            { value: "none", label: "None" },
            { value: "soft", label: "Soft" },
            { value: "medium", label: "Medium" },
            { value: "large", label: "Large" },
            { value: "float", label: "Float" },
            { value: "hard", label: "Hard" },
          ]}
          onChange={(shadow) => setLayout({ shadow })}
        />
        {d.layout.shadow !== "none" && <Slider label="Shadow strength" value={d.layout.shadowOpacity} min={0} max={200} unit="%" onChange={(shadowOpacity) => setLayout({ shadowOpacity }, "so")} />}
        {d.layout.size !== "auto" && (
          <div className="stfield">
            <div className="stfield__label">
              <span>Position</span>
            </div>
            <div className="salign" role="radiogroup" aria-label="Position">
              {(["tl", "t", "tr", "l", "c", "r", "bl", "b", "br"] as Align[]).map((a) => (
                <button key={a} type="button" role="radio" aria-checked={d.layout.align === a} aria-label={a} onClick={() => setLayout({ align: a })}>
                  <i />
                </button>
              ))}
            </div>
          </div>
        )}
      </Section>
      <Section title="Perspective">
        <div className="looks looks--3">
          {PERSP.map((p) => (
            <button key={p.name} type="button" aria-pressed={d.persp.rx === p.v.rx && d.persp.ry === p.v.ry && d.persp.rz === p.v.rz} onClick={() => setPersp(p.v)}>
              {p.name}
            </button>
          ))}
        </div>
        <Slider label="Tilt X" value={d.persp.rx} min={-60} max={60} unit="°" onChange={(rx) => setPersp({ rx }, "rx")} />
        <Slider label="Tilt Y" value={d.persp.ry} min={-60} max={60} unit="°" onChange={(ry) => setPersp({ ry }, "ry")} />
        <Slider label="Rotate" value={d.persp.rz} min={-180} max={180} unit="°" onChange={(rz) => setPersp({ rz }, "rz")} />
        <Slider label="Camera distance" value={d.persp.dist} min={1.2} max={10} step={0.1} onChange={(dist) => setPersp({ dist }, "dist")} format={(v) => v.toFixed(1)} />
      </Section>
      <Section title="Crop screenshot" open={false}>
        <div className="srow">
          <Slider label="Top" value={d.crop.t} min={0} max={45} unit="%" onChange={(t) => setCrop({ t }, "ct")} />
          <Slider label="Bottom" value={d.crop.b} min={0} max={45} unit="%" onChange={(b) => setCrop({ b }, "cb")} />
          <Slider label="Left" value={d.crop.l} min={0} max={45} unit="%" onChange={(l) => setCrop({ l }, "cl")} />
          <Slider label="Right" value={d.crop.r} min={0} max={45} unit="%" onChange={(r) => setCrop({ r }, "cr")} />
        </div>
        <p className="shint">Trims browser bars or empty edges. Annotations stay pinned to the image.</p>
      </Section>
    </>
  );

  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={["Paste a screenshot (Ctrl V), drop one, or open a file.", "Choose a background, then a frame: macOS, Windows or browser window, a border, glass, or none.", "Tilt, perspective and shadow give it depth; padding and size set the canvas.", "Crop the screenshot itself from the Crop section without leaving the studio.", "Export PNG, JPG, WebP, SVG or PDF, at 1×, 2× or 3× for raster formats. Nothing is uploaded."]}
        tool={tool}
        ready={!!img}
        rail={<AnnoRail tool={annoTool} setTool={setAnnoTool} RailButton={RailButton} />}
        inspector={inspector}
        status={status}
        center={
          img && (
            <>
              <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
              <ZoomControls zoom={zoom} setZoom={setZoom} scale={scale} />
            </>
          )
        }
        actions={
          <>
            {img && (
              <button type="button" className="sbtn" onClick={open} title="Open another screenshot (Ctrl+O)">
                <SI.image size={16} /> <span className="hide-sm">Replace</span>
              </button>
            )}
            {img && (
              <button
                type="button"
                className="sbtn"
                onClick={() => {
                  h.reset(DEFAULT_DOC);
                  setSel(null);
                  toast.show("Reset to defaults. Your screenshot is kept.");
                }}
                title="Reset all settings"
              >
                <SI.plus size={16} /> <span className="hide-sm">New</span>
              </button>
            )}
            <ExportMenu
              name={`${name}-unfck`}
              disabled={!img}
              run={exportBlob}
              scales={[1, 2, 3, 4]}
              defaultScale={geo && geo.presetScale !== 1 ? 1 : 2}
              dims={(s) => (geo ? `${Math.round(geo.outW * geo.presetScale * s)} × ${Math.round(geo.outH * geo.presetScale * s)} px` : "")}
            />
          </>
        }
      >
        {!img || !geo ? (
          <EmptyDrop
            title="Make your screenshot beautiful"
            sub="Backgrounds, window frames, 3D tilt, shadows, arrows, redaction and exact social sizes. Paste a screenshot straight from your clipboard."
            formats="PNG · JPG · WebP · AVIF · GIF"
            onOpen={open}
            onDrop={(f) => take(f)}
            extra={
              <button type="button" className="btn btn--ghost" onClick={() => { setImg(sample()); setName("sample"); }}>
                Try a sample
              </button>
            }
          />
        ) : (
          <Viewport docW={geo.outW} docH={geo.outH} zoom={zoom} setZoom={setZoom} onScale={setScale} panTool={annoTool === "hand"}>
            {() => (
              <>
                <canvas ref={canvasRef} aria-label="Screenshot preview" />
                <AnnoLayer
                  annos={d.annos}
                  selected={sel}
                  onSelect={setSel}
                  tool={annoTool}
                  setTool={setAnnoTool}
                  style={style}
                  toImage={mapToImage}
                  toScreen={mapToScreen}
                  ipp={ipp}
                  bounds={{ w: geo.iw, h: geo.ih }}
                  commit={(a) => setAnnos(a)}
                  live={liveAnnos}
                />
              </>
            )}
          </Viewport>
        )}
        {toast.node}
      </Studio>
    </div>
  );
}
