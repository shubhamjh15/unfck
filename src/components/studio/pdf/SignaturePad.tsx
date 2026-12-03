"use client";

import { useEffect, useRef, useState } from "react";
import { SI } from "../icons";
import { Seg, Slider } from "../Studio";

export interface Sig {
  url: string;
  w: number;
  h: number;
}

const INKS = ["#111111", "#1a3fb8", "#0b6e4f", "#b3261e"];
const SCRIPTS = [
  { id: "a", css: '"Segoe Script", "Brush Script MT", "Snell Roundhand", cursive', label: "Script" },
  { id: "b", css: '"Lucida Handwriting", "Apple Chancery", "URW Chancery L", cursive', label: "Chancery" },
  { id: "c", css: '"Ink Free", "Bradley Hand", "Comic Sans MS", cursive', label: "Hand" },
  { id: "d", css: 'Georgia, "Times New Roman", serif', label: "Formal", italic: true },
];

/** Crop to the inked area and return a transparent PNG. */
function trim(c: HTMLCanvasElement): Sig | null {
  const x = c.getContext("2d", { willReadFrequently: true })!;
  const d = x.getImageData(0, 0, c.width, c.height).data;
  let x0 = c.width,
    y0 = c.height,
    x1 = -1,
    y1 = -1;
  for (let y = 0; y < c.height; y++)
    for (let xx = 0; xx < c.width; xx++)
      if (d[(y * c.width + xx) * 4 + 3] > 10) {
        if (xx < x0) x0 = xx;
        if (xx > x1) x1 = xx;
        if (y < y0) y0 = y;
        if (y > y1) y1 = y;
      }
  if (x1 < 0) return null;
  const pad = 6;
  x0 = Math.max(0, x0 - pad);
  y0 = Math.max(0, y0 - pad);
  x1 = Math.min(c.width - 1, x1 + pad);
  y1 = Math.min(c.height - 1, y1 + pad);
  const o = document.createElement("canvas");
  o.width = x1 - x0 + 1;
  o.height = y1 - y0 + 1;
  o.getContext("2d")!.drawImage(c, x0, y0, o.width, o.height, 0, 0, o.width, o.height);
  return { url: o.toDataURL("image/png"), w: o.width, h: o.height };
}

export function SignaturePad({ onDone, onClose }: { onDone: (s: Sig) => void; onClose: () => void }) {
  const [tab, setTab] = useState<"draw" | "type" | "upload">("draw");
  const [ink, setInk] = useState(INKS[0]);
  const [width, setWidth] = useState(3);
  const [name, setName] = useState("");
  const [script, setScript] = useState("a");
  const [up, setUp] = useState<HTMLCanvasElement | null>(null);
  const [thresh, setThresh] = useState(70);
  const [err, setErr] = useState("");
  const pad = useRef<HTMLCanvasElement>(null);
  const strokes = useRef<{ x: number; y: number; t: number }[][]>([]);
  const cur = useRef<{ x: number; y: number; t: number }[] | null>(null);
  const [n, setN] = useState(0);

  // draw pad (variable width by speed, smoothed with quadratic curves)
  const redraw = () => {
    const c = pad.current;
    if (!c) return;
    const x = c.getContext("2d")!;
    x.clearRect(0, 0, c.width, c.height);
    x.lineCap = "round";
    x.lineJoin = "round";
    x.strokeStyle = ink;
    x.fillStyle = ink;
    const s = c.width / c.clientWidth;
    for (const st of [...strokes.current, ...(cur.current ? [cur.current] : [])]) {
      if (st.length === 1) {
        x.beginPath();
        x.arc(st[0].x * s, st[0].y * s, width * s * 0.6, 0, Math.PI * 2);
        x.fill();
        continue;
      }
      for (let i = 1; i < st.length; i++) {
        const a = st[i - 1],
          b = st[i];
        const v = Math.hypot(b.x - a.x, b.y - a.y) / Math.max(1, b.t - a.t);
        x.lineWidth = Math.max(width * 0.45, width * (1.35 - Math.min(1, v * 0.6))) * s;
        x.beginPath();
        const p = st[i - 2] ?? a;
        x.moveTo(((p.x + a.x) / 2) * s, ((p.y + a.y) / 2) * s);
        x.quadraticCurveTo(a.x * s, a.y * s, ((a.x + b.x) / 2) * s, ((a.y + b.y) / 2) * s);
        x.stroke();
      }
    }
  };
  useEffect(redraw);

  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [onClose]);

  const pos = (e: React.PointerEvent) => {
    const r = pad.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top, t: e.timeStamp };
  };

  const typed = () => {
    const c = document.createElement("canvas");
    c.width = 1400;
    c.height = 360;
    const x = c.getContext("2d")!;
    const sc = SCRIPTS.find((s) => s.id === script)!;
    x.font = `${sc.italic ? "italic " : ""}400 150px ${sc.css}`;
    x.fillStyle = ink;
    x.textBaseline = "middle";
    x.fillText(name || " ", 30, 190, 1340);
    return c;
  };
  const uploaded = () => {
    if (!up) return null;
    const c = document.createElement("canvas");
    c.width = up.width;
    c.height = up.height;
    const x = c.getContext("2d", { willReadFrequently: true })!;
    x.drawImage(up, 0, 0);
    const id = x.getImageData(0, 0, c.width, c.height);
    const d = id.data;
    const t = 255 - thresh;
    for (let i = 0; i < d.length; i += 4) {
      const L = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
      if (L > t) d[i + 3] = 0;
      else d[i + 3] = Math.min(255, Math.round(((t - L) / Math.max(1, t - 40)) * 255 * 1.4));
    }
    x.putImageData(id, 0, 0);
    return c;
  };

  const done = () => {
    setErr("");
    const c = tab === "draw" ? pad.current : tab === "type" ? typed() : uploaded();
    if (!c) return setErr("Add a signature first.");
    const t = trim(c);
    if (!t) return setErr(tab === "type" ? "Type your name first." : "Draw your signature first.");
    onDone(t);
  };

  return (
    <div className="sig" role="dialog" aria-modal="true" aria-label="Create signature" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="sig__card">
        <header className="sig__head">
          <h2>Your signature</h2>
          <button type="button" className="sbtn sbtn--icon" onClick={onClose} aria-label="Close">
            <SI.x size={18} />
          </button>
        </header>
        <Seg name="Signature method" value={tab} options={[{ value: "draw", label: "Draw" }, { value: "type", label: "Type" }, { value: "upload", label: "Upload" }]} onChange={setTab} />
        {tab === "draw" && (
          <>
            <canvas
              ref={(el) => {
                pad.current = el;
                if (el && el.width !== el.clientWidth * 2) {
                  el.width = el.clientWidth * 2;
                  el.height = el.clientHeight * 2;
                }
              }}
              className="sig__pad"
              aria-label="Signature drawing area"
              onPointerDown={(e) => {
                (e.target as Element).setPointerCapture(e.pointerId);
                cur.current = [pos(e)];
                redraw();
              }}
              onPointerMove={(e) => {
                if (!cur.current) return;
                cur.current.push(pos(e));
                redraw();
              }}
              onPointerUp={() => {
                if (cur.current) strokes.current.push(cur.current);
                cur.current = null;
                setN((v) => v + 1);
              }}
            />
            <div className="sig__row">
              <span className="sig__hint">Sign above with your mouse, pen or finger.</span>
              <button type="button" className="sbtn" disabled={!n} onClick={() => { strokes.current.pop(); setN((v) => v + 1); }}>
                <SI.undo size={14} /> Undo
              </button>
              <button type="button" className="sbtn" disabled={!n} onClick={() => { strokes.current = []; setN(0); }}>
                Clear
              </button>
            </div>
            <Slider label="Pen width" value={width} min={1} max={8} step={0.5} unit="px" onChange={setWidth} />
          </>
        )}
        {tab === "type" && (
          <>
            <input className="sinput sig__name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Type your full name" aria-label="Your name" autoFocus />
            <div className="sig__scripts">
              {SCRIPTS.map((s) => (
                <button key={s.id} type="button" aria-pressed={script === s.id} onClick={() => setScript(s.id)} style={{ fontFamily: s.css, fontStyle: s.italic ? "italic" : undefined, color: ink }}>
                  {name || "Your Name"}
                </button>
              ))}
            </div>
          </>
        )}
        {tab === "upload" && (
          <>
            <label className="sbtn sig__upload">
              <SI.image size={15} /> {up ? "Choose another image" : "Choose a photo or scan of your signature"}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={async (e) => {
                  const f = e.target.files?.[0];
                  if (!f) return;
                  try {
                    const b = await createImageBitmap(f);
                    const s = Math.min(1, 1400 / b.width);
                    const c = document.createElement("canvas");
                    c.width = Math.round(b.width * s);
                    c.height = Math.round(b.height * s);
                    c.getContext("2d")!.drawImage(b, 0, 0, c.width, c.height);
                    setUp(c);
                  } catch {
                    setErr("That image couldn't be opened.");
                  }
                }}
              />
            </label>
            {up && (
              <>
                <UploadPreview make={uploaded} dep={`${thresh}:${up.width}x${up.height}`} />
                <Slider label="Remove background" value={thresh} min={10} max={160} onChange={setThresh} />
              </>
            )}
          </>
        )}
        {tab !== "upload" && (
          <div className="sig__inks" role="radiogroup" aria-label="Ink color">
            {INKS.map((c) => (
              <button key={c} type="button" role="radio" aria-checked={ink === c} aria-label={c} style={{ background: c }} onClick={() => setInk(c)} />
            ))}
          </div>
        )}
        {err && <p className="sig__err">{err}</p>}
        <footer className="sig__foot">
          <span>Your signature stays on this device.</span>
          <button type="button" className="sbtn sbtn--primary" onClick={done}>
            <SI.check size={15} /> Use signature
          </button>
        </footer>
      </div>
    </div>
  );
}

function UploadPreview({ make, dep }: { make: () => HTMLCanvasElement | null; dep: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = make();
    const o = ref.current;
    if (!c || !o) return;
    o.width = c.width;
    o.height = c.height;
    o.getContext("2d")!.drawImage(c, 0, 0);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);
  return <canvas ref={ref} className="sig__preview" aria-label="Background-removed preview" />;
}
