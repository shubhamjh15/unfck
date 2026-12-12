"use client";

import { Fragment, useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { AnnoInspector, AnnoLayer, type AnnoStyle, type AnnoTool } from "../AnnoLayer";
import { ANNO_TOOLS, drawAnno, type Anno } from "../annotate";
import { useHistory } from "../history";
import { SI } from "../icons";
import { canvasBlob, EmptyDrop, ExportMenu, loadImage, RailButton, RailSep, Section, Seg, Slider, Studio, UndoRedo, useKeys, useOpenFiles, useToast, useZoom, Viewport, ZoomControls } from "../Studio";
import { CropBox } from "./CropBox";
import { adjust, autoAdjust, crop as cropCanvas, FILTERS, GEO0, histogram, isZero, orient, orientedSize, ZERO, type Adjust, type Geometry } from "./pipeline";

interface Doc {
  geo: Geometry;
  adj: Adjust;
  filter: string;
  annos: Anno[];
}
const DOC0: Doc = { geo: GEO0, adj: ZERO, filter: "Original", annos: [] };
type Mode = "adjust" | "crop" | AnnoTool;

const ASPECTS: { id: string; label: string; r: number | null }[] = [
  { id: "free", label: "Free", r: null },
  { id: "orig", label: "Original", r: -1 },
  { id: "1:1", label: "1:1", r: 1 },
  { id: "4:5", label: "4:5", r: 4 / 5 },
  { id: "3:2", label: "3:2", r: 3 / 2 },
  { id: "2:3", label: "2:3", r: 2 / 3 },
  { id: "16:9", label: "16:9", r: 16 / 9 },
  { id: "9:16", label: "9:16", r: 9 / 16 },
];

type Row = [keyof Adjust, string, number, number];
const LIGHT: Row[] = [
  ["exposure", "Exposure", -100, 100],
  ["contrast", "Contrast", -100, 100],
  ["highlights", "Highlights", -100, 100],
  ["shadows", "Shadows", -100, 100],
  ["whites", "Whites", -100, 100],
  ["blacks", "Blacks", -100, 100],
];
const COLOR: Row[] = [
  ["temperature", "Temperature", -100, 100],
  ["tint", "Tint", -100, 100],
  ["vibrance", "Vibrance", -100, 100],
  ["saturation", "Saturation", -100, 100],
  ["hue", "Hue shift", -180, 180],
];
const EFFECTS: Row[] = [
  ["sharpen", "Sharpen", 0, 100],
  ["blur", "Soften", 0, 100],
  ["vignette", "Vignette", -100, 100],
  ["grain", "Grain", 0, 100],
  ["fade", "Fade", 0, 100],
];

const downscale = (img: CanvasImageSource & { width: number; height: number }, max: number) => {
  const s = Math.min(1, max / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.max(1, Math.round(img.width * s));
  c.height = Math.max(1, Math.round(img.height * s));
  const x = c.getContext("2d")!;
  x.imageSmoothingQuality = "high";
  x.drawImage(img, 0, 0, c.width, c.height);
  return c;
};

/** Rotate/flip annotation coordinates together with the image. */
function transformAnnos(annos: Anno[], f: (x: number, y: number) => [number, number]) {
  return annos.map((a) => {
    const [x1, y1] = f(a.x1, a.y1);
    const [x2, y2] = f(a.x2, a.y2);
    const pts = a.pts ? a.pts.flatMap((_, i, p) => (i % 2 ? [] : f(p[i], p[i + 1]))) : undefined;
    return { ...a, x1, y1, x2, y2, pts };
  });
}

function Histogram({ data }: { data: ReturnType<typeof histogram> | null }) {
  if (!data) return <div className="phist" />;
  const max = Math.max(...[data.R, data.G, data.B].flatMap((h) => Array.from(h).slice(2, 254))) || 1;
  const path = (h: Uint32Array) => {
    let d = "M0,100";
    for (let i = 0; i < 256; i++) d += ` L${(i / 255) * 256},${100 - Math.min(100, (h[i] / max) * 100)}`;
    return d + " L256,100 Z";
  };
  return (
    <svg className="phist" viewBox="0 0 256 100" preserveAspectRatio="none" role="img" aria-label="Histogram">
      <path d={path(data.R)} fill="#ff4d4d" />
      <path d={path(data.G)} fill="#3ddc84" />
      <path d={path(data.B)} fill="#4d8dff" />
    </svg>
  );
}

function ResetBtn({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" className="sbtn sbtn--icon" onClick={onClick} title="Reset section" aria-label="Reset section">
      <SI.undo size={14} />
    </button>
  );
}

export default function PhotoEditor({ tool }: { tool: ToolDef }) {
  const h = useHistory<Doc>(DOC0);
  const d = h.state;
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [prev, setPrev] = useState<HTMLCanvasElement | null>(null);
  const [name, setName] = useState("photo");
  const [mode, setMode] = useState<Mode>("adjust");
  const [aspect, setAspect] = useState("free");
  const [sel, setSel] = useState<string | null>(null);
  const [style, setStyle] = useState<AnnoStyle>({ color: "#ffffff", w: 8, size: 64, fill: false, dash: false });
  const [compare, setCompare] = useState(false);
  const [hist, setHist] = useState<ReturnType<typeof histogram> | null>(null);
  const [thumbs, setThumbs] = useState<Record<string, string>>({});
  const { zoom, setZoom } = useZoom();
  const [scale, setScale] = useState(1);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const toast = useToast();

  const openFile = useCallback(
    async (files: File[]) => {
      try {
        const im = await loadImage(files[0]);
        setImg(im);
        setPrev(downscale(im, 1800));
        setName(files[0].name.replace(/\.[^.]+$/, "") || "photo");
        h.reset(DOC0);
        setSel(null);
        setMode("adjust");
        setZoom("fit");
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't open that file.");
      }
    },
    [h, setZoom, toast],
  );
  const { open, take, dropProps } = useOpenFiles("image/*", openFile);

  const full = img ? orientedSize(img.width, img.height, d.geo) : { w: 1, h: 1 };
  const crop = d.geo.crop;
  const cropMode = mode === "crop";
  const docW = cropMode ? full.w : Math.max(1, Math.round(full.w * crop.w));
  const docH = cropMode ? full.h : Math.max(1, Math.round(full.h * crop.h));
  const offX = cropMode ? 0 : full.w * crop.x;
  const offY = cropMode ? 0 : full.h * crop.y;
  const pf = prev && img ? prev.width / img.width : 1;

  // live preview at reduced resolution
  useEffect(() => {
    if (!prev || !canvasRef.current) return;
    const id = requestAnimationFrame(() => {
      const out = canvasRef.current;
      if (!out) return;
      const g = cropMode ? { ...d.geo, crop: { x: 0, y: 0, w: 1, h: 1 } } : d.geo;
      const c = cropCanvas(orient(prev, g, 1), g.crop);
      if (!compare && !isZero(d.adj)) {
        const x = c.getContext("2d", { willReadFrequently: true })!;
        const im = x.getImageData(0, 0, c.width, c.height);
        adjust(im, d.adj, pf);
        x.putImageData(im, 0, 0);
      }
      out.width = c.width;
      out.height = c.height;
      const ox = out.getContext("2d")!;
      ox.drawImage(c, 0, 0);
      if (!compare && d.annos.length) {
        ox.save();
        ox.scale(pf, pf);
        ox.translate(-offX, -offY);
        for (const a of d.annos) drawAnno(ox, a, out, pf, [-offX, -offY]);
        ox.restore();
      }
      setHist(histogram(out));
    });
    return () => cancelAnimationFrame(id);
  }, [prev, d, compare, cropMode, pf, offX, offY]);

  // filter thumbnails (once per image + geometry)
  const geoKey = JSON.stringify(d.geo);
  useEffect(() => {
    if (!prev) return;
    const t = setTimeout(() => {
      const base = downscale(cropCanvas(orient(prev, d.geo, 1), d.geo.crop), 120);
      const out: Record<string, string> = {};
      for (const f of FILTERS) {
        const c = document.createElement("canvas");
        c.width = base.width;
        c.height = base.height;
        const x = c.getContext("2d", { willReadFrequently: true })!;
        x.drawImage(base, 0, 0);
        if (Object.keys(f.a).length) {
          const im = x.getImageData(0, 0, c.width, c.height);
          adjust(im, { ...ZERO, ...f.a }, 0.1);
          x.putImageData(im, 0, 0);
        }
        out[f.name] = c.toDataURL("image/jpeg", 0.8);
      }
      setThumbs(out);
    }, 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [prev, geoKey]);

  const setAdj = (k: keyof Adjust, v: number) => h.set((s) => ({ ...s, adj: { ...s.adj, [k]: v } }), `adj-${k}`);
  const setGeo = (p: Partial<Geometry>, key?: string) => h.set((s) => ({ ...s, geo: { ...s.geo, ...p } }), key);
  const resetGroup = (keys: (keyof Adjust)[]) => h.set((s) => ({ ...s, adj: { ...s.adj, ...Object.fromEntries(keys.map((k) => [k, 0])) } }));
  const auto = () => canvasRef.current && h.set((s) => ({ ...s, filter: "Auto", adj: { ...s.adj, ...autoAdjust(canvasRef.current!) } }));

  const rotate = (dir: 1 | -1) =>
    h.set((s) => {
      const { w: W, h: H } = img ? orientedSize(img.width, img.height, s.geo) : { w: 1, h: 1 };
      const rot = ((((s.geo.rot + dir * 90) % 360) + 360) % 360) as Geometry["rot"];
      const c = s.geo.crop;
      const nc = dir === 1 ? { x: 1 - c.y - c.h, y: c.x, w: c.h, h: c.w } : { x: c.y, y: 1 - c.x - c.w, w: c.h, h: c.w };
      const annos = transformAnnos(s.annos, dir === 1 ? (x, y) => [H - y, x] : (x, y) => [y, W - x]);
      return { ...s, geo: { ...s.geo, rot, crop: nc }, annos };
    });
  const flip = (axis: "h" | "v") =>
    h.set((s) => {
      const { w: W, h: H } = img ? orientedSize(img.width, img.height, s.geo) : { w: 1, h: 1 };
      const c = s.geo.crop;
      const sideways = s.geo.rot % 180 !== 0;
      const flipH = axis === "h" ? !sideways : sideways;
      const geo: Geometry = flipH ? { ...s.geo, flipH: !s.geo.flipH } : { ...s.geo, flipV: !s.geo.flipV };
      geo.crop = axis === "h" ? { ...c, x: 1 - c.x - c.w } : { ...c, y: 1 - c.y - c.h };
      const annos = transformAnnos(s.annos, axis === "h" ? (x, y) => [W - x, y] : (x, y) => [x, H - y]);
      return { ...s, geo, annos };
    });

  const applyAspect = (id: string) => {
    setAspect(id);
    const a = ASPECTS.find((x) => x.id === id);
    if (!a || a.r === null || !img) return;
    const r = a.r === -1 ? full.w / full.h : a.r;
    let w = full.w,
      hh = full.w / r;
    if (hh > full.h) {
      hh = full.h;
      w = full.h * r;
    }
    setGeo({ crop: { x: (1 - w / full.w) / 2, y: (1 - hh / full.h) / 2, w: w / full.w, h: hh / full.h } });
  };
  const ratio = (() => {
    const a = ASPECTS.find((x) => x.id === aspect);
    if (!a || a.r === null) return null;
    return a.r === -1 ? full.w / full.h : a.r;
  })();

  useKeys({
    c: () => img && setMode(mode === "crop" ? "adjust" : "crop"),
    enter: () => cropMode && setMode("adjust"),
    "\\": () => setCompare((c) => !c),
    "mod+shift+r": () => rotate(1),
  });

  const exportBlob = async (o: { format: "png" | "jpeg" | "webp" | "pdf" | "svg"; scale: number; quality: number }) => {
    if (!img) throw new Error("Open a photo first.");
    const s = o.scale;
    if (full.w * crop.w * s * full.h * crop.h * s > 200e6) throw new Error("That export is larger than your browser can handle. Choose a smaller size.");
    await new Promise((r) => setTimeout(r, 20));
    const c = cropCanvas(orient(img, d.geo, s), d.geo.crop);
    const x = c.getContext("2d", { willReadFrequently: true })!;
    if (!isZero(d.adj)) {
      const im = x.getImageData(0, 0, c.width, c.height);
      adjust(im, d.adj, s);
      x.putImageData(im, 0, 0);
    }
    if (d.annos.length) {
      const ox = full.w * crop.x;
      const oy = full.h * crop.y;
      x.save();
      x.scale(s, s);
      x.translate(-ox, -oy);
      for (const a of d.annos) drawAnno(x, a, c, s, [-ox, -oy]);
      x.restore();
    }
    if (o.format === "jpeg") {
      const f = document.createElement("canvas");
      f.width = c.width;
      f.height = c.height;
      const fx = f.getContext("2d")!;
      fx.fillStyle = "#fff";
      fx.fillRect(0, 0, f.width, f.height);
      fx.drawImage(c, 0, 0);
      return canvasBlob(f, "jpeg", o.quality);
    }
    return canvasBlob(c, o.format, o.quality);
  };

  const edits = useMemo(
    () => Object.values(d.adj).filter((v) => v !== 0).length + d.annos.length + (d.geo.rot || d.geo.flipH || d.geo.flipV || d.geo.straighten ? 1 : 0) + (crop.w < 1 || crop.h < 1 ? 1 : 0),
    [d, crop],
  );
  const selAnno = d.annos.find((a) => a.id === sel) ?? null;
  const annoMode = mode !== "adjust" && mode !== "crop" && mode !== "hand" && mode !== "select";

  const sliders = (list: Row[]) =>
    list.map(([k, label, min, max]) => <Slider key={k} label={label} value={d.adj[k]} min={min} max={max} onChange={(v) => setAdj(k, v)} format={(v) => (v > 0 ? `+${v}` : `${v}`)} />);

  const cropInspector = (
    <Section title="Crop & rotate">
      <Seg name="Aspect ratio" value={aspect} cols={4} options={ASPECTS.map((a) => ({ value: a.id, label: a.label }))} onChange={applyAspect} />
      <div className="sbtnrow">
        <button type="button" className="sbtn" onClick={() => rotate(-1)} title="Rotate left" aria-label="Rotate left">
          <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
            <SI.rotate size={15} />
          </span>
          Left
        </button>
        <button type="button" className="sbtn" onClick={() => rotate(1)} title="Rotate right" aria-label="Rotate right">
          <SI.rotate size={15} /> Right
        </button>
        <button type="button" className="sbtn" onClick={() => flip("h")} title="Flip horizontal" aria-label="Flip horizontal">
          <SI.flipH size={15} />
        </button>
        <button type="button" className="sbtn" onClick={() => flip("v")} title="Flip vertical" aria-label="Flip vertical">
          <SI.flipV size={15} />
        </button>
      </div>
      <Slider label="Straighten" value={d.geo.straighten} min={-45} max={45} step={0.1} unit="°" onChange={(v) => setGeo({ straighten: v }, "straighten")} />
      <p className="shint">Drag the frame or its handles. Hold Shift to keep the ratio. Enter applies, C toggles crop.</p>
      <div className="sbtnrow">
        <button type="button" className="sbtn" onClick={() => setGeo({ crop: GEO0.crop, straighten: 0 })}>
          Reset
        </button>
        <button type="button" className="sbtn sbtn--primary" onClick={() => setMode("adjust")}>
          <SI.check size={15} /> Done
        </button>
      </div>
    </Section>
  );

  const inspector = cropMode ? (
    cropInspector
  ) : (
    <>
      <Section title="Histogram">
        <Histogram data={hist} />
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={auto}>
            <SI.wand size={15} /> Auto enhance
          </button>
          <button type="button" className="sbtn" onPointerDown={() => setCompare(true)} onPointerUp={() => setCompare(false)} onPointerLeave={() => setCompare(false)} title="Hold to see the original (or press \)">
            <SI.eye size={15} /> Hold: before
          </button>
        </div>
      </Section>
      {(selAnno || annoMode) && (
        <Section title={selAnno ? `Selected · ${selAnno.kind}` : `New ${mode}`}>
          <AnnoInspector
            sel={selAnno}
            style={style}
            setStyle={setStyle}
            tool={annoMode ? (mode as AnnoTool) : "select"}
            onChange={(a, key) => h.set((s) => ({ ...s, annos: s.annos.map((q) => (q.id === a.id ? a : q)) }), `anno-${a.id}-${key}`)}
            onDelete={() => {
              h.set((s) => ({ ...s, annos: s.annos.filter((q) => q.id !== sel) }));
              setSel(null);
            }}
            onDuplicate={() => {
              if (!selAnno) return;
              const c = { ...selAnno, id: `${selAnno.id}c${Date.now() % 1e5}`, x1: selAnno.x1 + 30, y1: selAnno.y1 + 30, x2: selAnno.x2 + 30, y2: selAnno.y2 + 30, pts: selAnno.pts?.map((v) => v + 30) };
              h.set((s) => ({ ...s, annos: [...s.annos, c] }));
              setSel(c.id);
            }}
            onOrder={(dir) =>
              h.set((s) => {
                const i = s.annos.findIndex((q) => q.id === sel);
                const j = Math.max(0, Math.min(s.annos.length - 1, i + dir));
                if (i < 0 || i === j) return s;
                const next = [...s.annos];
                [next[i], next[j]] = [next[j], next[i]];
                return { ...s, annos: next };
              })
            }
          />
        </Section>
      )}
      <Section title="Filters">
        <div className="pfilters">
          {FILTERS.map((f) => (
            <button key={f.name} type="button" aria-pressed={d.filter === f.name} onClick={() => h.set((s) => ({ ...s, filter: f.name, adj: { ...ZERO, ...f.a } }))}>
              {thumbs[f.name] ? <img src={thumbs[f.name]} alt="" /> : <span />}
              <b>{f.name}</b>
            </button>
          ))}
        </div>
      </Section>
      <Section title="Light" right={<ResetBtn onClick={() => resetGroup(LIGHT.map((l) => l[0]))} />}>
        {sliders(LIGHT)}
      </Section>
      <Section title="Color" right={<ResetBtn onClick={() => resetGroup(COLOR.map((l) => l[0]))} />}>
        {sliders(COLOR)}
      </Section>
      <Section title="Effects" right={<ResetBtn onClick={() => resetGroup(EFFECTS.map((l) => l[0]))} />}>
        {sliders(EFFECTS)}
      </Section>
      <Section title="Geometry" open={false}>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => setMode("crop")}>
            <SI.crop size={15} /> Crop
          </button>
          <button type="button" className="sbtn" onClick={() => rotate(1)}>
            <SI.rotate size={15} /> Rotate
          </button>
          <button type="button" className="sbtn" onClick={() => flip("h")} aria-label="Flip horizontal">
            <SI.flipH size={15} />
          </button>
          <button type="button" className="sbtn" onClick={() => flip("v")} aria-label="Flip vertical">
            <SI.flipV size={15} />
          </button>
        </div>
      </Section>
    </>
  );

  const rail = (
    <>
      <RailButton icon="sliders" label="Adjust" kbd="V" active={mode === "adjust"} onClick={() => setMode("adjust")} />
      <RailButton icon="crop" label="Crop & rotate" kbd="C" active={cropMode} onClick={() => setMode(cropMode ? "adjust" : "crop")} />
      <RailButton icon="hand" label="Pan (or hold Space)" active={mode === "hand"} onClick={() => setMode("hand")} />
      <RailSep />
      {ANNO_TOOLS.map((t) => (
        <Fragment key={t.kind}>
          {/* clusters: shapes | markup | freehand */}
          {(t.kind === "highlight" || t.kind === "pen") && <RailSep />}
          <RailButton icon={t.icon} label={t.label} kbd={t.key.toUpperCase()} active={mode === t.kind} onClick={() => setMode(t.kind)} />
        </Fragment>
      ))}
      <RailButton icon="eraser" label="Eraser" kbd="E" active={mode === "eraser"} onClick={() => setMode("eraser")} />
    </>
  );

  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={["Adjust (V) holds light, colour, filters and effects in the right panel. Every slider can be reset per section.", "Crop & rotate (C) crops, straightens and flips at full resolution.", "The tools in the top bar draw on the photo: arrows, shapes, text, numbered steps, pen and pixelate for hiding details.", "Hold \\\\ (or the compare button) to see the original. Ctrl Z undoes anything.", "Export saves JPG, PNG or WebP at full size. Nothing is uploaded."]}
        tool={tool}
        ready={!!img}
        rail={rail}
        inspector={inspector}
        status={
          img && (
            <>
              <span>
                Original <b>{img.width}×{img.height}</b>
              </span>
              <span>
                Output <b>{Math.round(full.w * crop.w)}×{Math.round(full.h * crop.h)}</b>
              </span>
              <span>
                Edits <b>{edits}</b>
              </span>
              {compare && <b style={{ color: "var(--acid)" }}>Showing original</b>}
            </>
          )
        }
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
              <button type="button" className="sbtn" onClick={open} title="Open another photo (Ctrl+O)">
                <SI.image size={16} /> <span className="hide-sm">Open</span>
              </button>
            )}
            {img && (
              <button
                type="button"
                className="sbtn"
                onClick={() => {
                  h.set(DOC0);
                  setSel(null);
                }}
                title="Revert all edits"
              >
                <SI.undo size={16} /> <span className="hide-sm">Revert</span>
              </button>
            )}
            <ExportMenu
              name={`${name}-edited`}
              disabled={!img}
              run={exportBlob}
              formats={["jpeg", "png", "webp"]}
              scales={[0.25, 0.5, 0.75, 1]}
              defaultScale={1}
              dims={(s) => `${Math.round(full.w * crop.w * s)} × ${Math.round(full.h * crop.h * s)} px`}
            />
          </>
        }
      >
        {!img ? (
          <EmptyDrop title="Edit a photo" sub="Light, color, filters, crop, straighten, text and redaction, at full resolution. Nothing is uploaded." formats="JPG · PNG · WebP · AVIF · GIF" onOpen={open} onDrop={(f) => take(f)} />
        ) : (
          <Viewport docW={docW} docH={docH} zoom={zoom} setZoom={setZoom} onScale={setScale} panTool={mode === "hand"} checker>
            {(sc) => (
              <>
                <canvas ref={canvasRef} aria-label="Photo preview" />
                {cropMode ? (
                  <CropBox crop={crop} ratio={ratio} docW={docW} docH={docH} scale={sc} onChange={(c, push) => (push ? setGeo({ crop: c }) : h.replace((s) => ({ ...s, geo: { ...s.geo, crop: c } })))} />
                ) : (
                  <AnnoLayer
                    annos={d.annos}
                    selected={sel}
                    onSelect={setSel}
                    tool={annoMode ? (mode as AnnoTool) : mode === "hand" ? "hand" : "select"}
                    setTool={(t) => setMode(t === "select" ? "adjust" : t)}
                    style={style}
                    toImage={(x, y) => [x / sc + offX, y / sc + offY]}
                    toScreen={(x, y) => [(x - offX) * sc, (y - offY) * sc]}
                    ipp={1 / sc}
                    commit={(a) => h.set((s) => ({ ...s, annos: a }))}
                    live={(a) => h.replace((s) => ({ ...s, annos: a }))}
                  />
                )}
              </>
            )}
          </Viewport>
        )}
        {toast.node}
      </Studio>
    </div>
  );
}
