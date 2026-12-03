"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, download, Note, Panel, Range, Row, Stat, Stats } from "./kit";

type Mode = "slider" | "side" | "blink" | "diff";
interface Img {
  url: string;
  bmp: ImageBitmap;
  name: string;
}

async function load(f: File): Promise<Img> {
  const bmp = await createImageBitmap(f);
  return { url: URL.createObjectURL(f), bmp, name: f.name };
}

/** Pixel difference of B against A (B scaled to A's size). */
function diff(a: ImageBitmap, b: ImageBitmap, threshold: number, amplify: number) {
  const W = a.width,
    H = a.height;
  const c = (src: ImageBitmap) => {
    const cv = new OffscreenCanvas(W, H);
    const x = cv.getContext("2d")!;
    x.drawImage(src, 0, 0, W, H);
    return x.getImageData(0, 0, W, H).data;
  };
  const da = c(a),
    db = c(b);
  const out = new ImageData(W, H);
  let changed = 0,
    sum = 0;
  for (let i = 0; i < da.length; i += 4) {
    const d = (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2])) / 3;
    sum += d;
    const L = 0.299 * da[i] + 0.587 * da[i + 1] + 0.114 * da[i + 2];
    if (d > threshold) {
      changed++;
      const k = Math.min(255, d * amplify);
      out.data[i] = 255;
      out.data[i + 1] = 255 - k * 0.8;
      out.data[i + 2] = 64;
      out.data[i + 3] = 255;
    } else {
      out.data[i] = out.data[i + 1] = out.data[i + 2] = L * 0.35;
      out.data[i + 3] = 255;
    }
  }
  const cv = document.createElement("canvas");
  cv.width = W;
  cv.height = H;
  cv.getContext("2d")!.putImageData(out, 0, 0);
  return { canvas: cv, changed: changed / (W * H), mean: sum / (W * H) };
}

export default function ImageCompare() {
  const [a, setA] = useState<Img | null>(null);
  const [b, setB] = useState<Img | null>(null);
  const [mode, setMode] = useState<Mode>("slider");
  const [pos, setPos] = useState(50);
  const [vertical, setVertical] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [blinkA, setBlinkA] = useState(true);
  const [speed, setSpeed] = useState(600);
  const [threshold, setThreshold] = useState(12);
  const [res, setRes] = useState<ReturnType<typeof diff> | null>(null);
  const [err, setErr] = useState("");
  const stage = useRef<HTMLDivElement>(null);
  const diffBox = useRef<HTMLDivElement>(null);

  const pick = async (which: "a" | "b", f?: File) => {
    if (!f) return;
    try {
      const im = await load(f);
      (which === "a" ? setA : setB)(im);
      setErr("");
    } catch {
      setErr(`"${f.name}" couldn't be opened as an image.`);
    }
  };
  useEffect(() => {
    if (mode !== "blink") return;
    const t = setInterval(() => setBlinkA((v) => !v), speed);
    return () => clearInterval(t);
  }, [mode, speed]);
  useEffect(() => {
    if (mode !== "diff" || !a || !b) return;
    const r = diff(a.bmp, b.bmp, threshold, 4);
    setRes(r);
    const box = diffBox.current;
    if (box) {
      box.innerHTML = "";
      r.canvas.style.width = `${zoom * 100}%`;
      box.appendChild(r.canvas);
    }
  }, [mode, a, b, threshold, zoom]);

  const drag = (e: React.PointerEvent) => {
    if (!(e.buttons & 1) && e.type !== "pointerdown") return;
    const r = stage.current!.getBoundingClientRect();
    setPos(Math.max(0, Math.min(100, vertical ? ((e.clientY - r.top) / r.height) * 100 : ((e.clientX - r.left) / r.width) * 100)));
  };
  const sameSize = a && b && a.bmp.width === b.bmp.width && a.bmp.height === b.bmp.height;
  const drop = (which: "a" | "b") => ({
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      void pick(which, e.dataTransfer.files[0]);
    },
  });

  const slot = (which: "a" | "b", im: Img | null, label: string) => (
    <label className="ic-slot" {...drop(which)}>
      {im ? <img src={im.url} alt="" /> : <span>+</span>}
      <b>{label}</b>
      <em>{im ? `${im.name} · ${im.bmp.width}×${im.bmp.height}` : "Choose or drop an image"}</em>
      <input type="file" accept="image/*" hidden onChange={(e) => void pick(which, e.target.files?.[0])} aria-label={`${label} image`} />
    </label>
  );

  return (
    <div className="ic">
      <Panel label="Images">
        <div className="ic-slots">
          {slot("a", a, "Before (A)")}
          <button type="button" className="btn btn--ghost btn--sm ic-swap" onClick={() => { setA(b); setB(a); }} disabled={!a && !b} aria-label="Swap images">
            ⇄
          </button>
          {slot("b", b, "After (B)")}
        </div>
        {err && <Note tone="warn">{err}</Note>}
        {a && b && !sameSize && <Note>The images are different sizes ({a.bmp.width}×{a.bmp.height} vs {b.bmp.width}×{b.bmp.height}); B is scaled to A for comparison.</Note>}
      </Panel>
      {a && b && (
        <Panel label="Compare">
          <Row>
            <Chip label="Mode" value={mode} onChange={setMode} options={[{ value: "slider", label: "Slider" }, { value: "side", label: "Side by side" }, { value: "blink", label: "Blink" }, { value: "diff", label: "Difference" }]} />
            {mode === "slider" && <Chip label="Direction" value={vertical ? "v" : "h"} onChange={(v) => setVertical(v === "v")} options={[{ value: "h", label: "↔" }, { value: "v", label: "↕" }]} />}
            <Range label="Zoom" value={zoom} min={1} max={6} step={0.25} onChange={setZoom} fmt={(v) => `${v}×`} />
            {mode === "blink" && <Range label="Blink speed" value={speed} min={150} max={2000} step={50} unit=" ms" onChange={setSpeed} />}
            {mode === "diff" && <Range label="Ignore differences below" value={threshold} min={0} max={80} onChange={setThreshold} />}
          </Row>
          <div className="ic-scroll">
            {mode === "slider" && (
              <div ref={stage} className="ic-stage" style={{ width: `${zoom * 100}%`, aspectRatio: `${a.bmp.width} / ${a.bmp.height}`, cursor: vertical ? "ns-resize" : "ew-resize" }} onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); drag(e); }} onPointerMove={drag}>
                <img src={b.url} alt="After" />
                <img src={a.url} alt="Before" style={{ clipPath: vertical ? `inset(0 0 ${100 - pos}% 0)` : `inset(0 ${100 - pos}% 0 0)` }} />
                <i className="ic-bar" style={vertical ? { top: `${pos}%`, left: 0, right: 0, height: 2 } : { left: `${pos}%`, top: 0, bottom: 0, width: 2 }} />
                <span className="ic-tag ic-tag--a">A</span>
                <span className="ic-tag ic-tag--b">B</span>
              </div>
            )}
            {mode === "side" && (
              <div className="ic-side" style={{ width: `${zoom * 100}%` }}>
                <figure>
                  <img src={a.url} alt="Before" />
                  <figcaption>A · {a.bmp.width}×{a.bmp.height}</figcaption>
                </figure>
                <figure>
                  <img src={b.url} alt="After" />
                  <figcaption>B · {b.bmp.width}×{b.bmp.height}</figcaption>
                </figure>
              </div>
            )}
            {mode === "blink" && (
              <div className="ic-stage" style={{ width: `${zoom * 100}%`, aspectRatio: `${a.bmp.width} / ${a.bmp.height}` }}>
                <img src={blinkA ? a.url : b.url} alt={blinkA ? "Before" : "After"} />
                <span className="ic-tag ic-tag--a">{blinkA ? "A" : "B"}</span>
              </div>
            )}
            {mode === "diff" && <div ref={diffBox} className="ic-diff" />}
          </div>
          {mode === "diff" && res && (
            <>
              <Stats>
                <Stat big label="Pixels changed" value={(res.changed * 100).toFixed(2)} unit="%" />
                <Stat label="Mean difference" value={res.mean.toFixed(2)} unit="/ 255" />
                <Stat label="Identical?" value={res.changed === 0 ? "Yes" : "No"} />
              </Stats>
              <Row>
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => res.canvas.toBlob((bl) => bl && download(bl, "difference.png"), "image/png")}>
                  Download difference map
                </button>
              </Row>
            </>
          )}
          <Note>{mode === "slider" ? "Drag across the image to move the divider." : mode === "diff" ? "Changed pixels are highlighted in red/yellow on a dimmed copy of A; raise the threshold to ignore compression noise." : "Images never leave your device."}</Note>
        </Panel>
      )}
    </div>
  );
}
