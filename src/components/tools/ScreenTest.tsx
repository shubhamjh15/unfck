"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

const COLORS = [
  { c: "#000000", n: "Black", tip: "Look for bright dots: stuck or hot pixels." },
  { c: "#ffffff", n: "White", tip: "Look for dark dots: dead pixels, and for uneven tint." },
  { c: "#ff0000", n: "Red", tip: "Dots in other colours are stuck sub-pixels." },
  { c: "#00ff00", n: "Green", tip: "Dots in other colours are stuck sub-pixels." },
  { c: "#0000ff", n: "Blue", tip: "Dots in other colours are stuck sub-pixels." },
  { c: "#00ffff", n: "Cyan", tip: "" },
  { c: "#ff00ff", n: "Magenta", tip: "" },
  { c: "#ffff00", n: "Yellow", tip: "" },
  { c: "#808080", n: "Grey 50%", tip: "Check uniformity and dirty-screen effect." },
  { c: "#202020", n: "Grey 12%", tip: "Check backlight bleed and IPS glow in a dark room." },
];

type Mode = "dead" | "gradient" | "fixer" | "info";

/** Fullscreen colour cycler, gradients, stuck-pixel flasher and display info. */
export default function ScreenTest({ tool }: { tool?: ToolDef }) {
  const [mode, setMode] = useState<Mode>((tool?.params?.mode as Mode) ?? "dead");
  const [full, setFull] = useState(false);
  const [i, setI] = useState(0);
  const [custom, setCustom] = useState("#3a7bd5");
  const [ack, setAck] = useState(false);
  const [fixSize, setFixSize] = useState(120);
  const stage = useRef<HTMLDivElement>(null);
  const fixer = useRef<HTMLCanvasElement>(null);
  const list = [...COLORS, { c: custom, n: "Custom", tip: "" }];
  const cur = list[i % list.length];

  const enter = async () => {
    try {
      await stage.current?.requestFullscreen();
    } catch {
      /* some browsers (iOS) don't allow it: we still show the large stage */
    }
    setFull(true);
  };
  const exit = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    setFull(false);
  }, []);
  useEffect(() => {
    const on = () => !document.fullscreenElement && setFull(false);
    document.addEventListener("fullscreenchange", on);
    return () => document.removeEventListener("fullscreenchange", on);
  }, []);
  useEffect(() => {
    if (!full) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") setI((v) => v + 1);
      if (e.key === "ArrowLeft") setI((v) => (v - 1 + list.length) % list.length);
      if (e.key === "Escape") exit();
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [full, exit, list.length]);

  // stuck-pixel fixer: rapidly flashing noise in a small square
  useEffect(() => {
    if (mode !== "fixer" || !ack) return;
    let raf = 0;
    const draw = () => {
      const c = fixer.current;
      if (c) {
        const x = c.getContext("2d")!;
        const d = x.createImageData(c.width, c.height);
        for (let p = 0; p < d.data.length; p += 4) {
          const v = Math.random();
          d.data[p] = v < 0.33 ? 255 : 0;
          d.data[p + 1] = v >= 0.33 && v < 0.66 ? 255 : 0;
          d.data[p + 2] = v >= 0.66 ? 255 : 0;
          d.data[p + 3] = 255;
        }
        x.putImageData(d, 0, 0);
      }
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(raf);
  }, [mode, ack]);

  const info = typeof window !== "undefined" && {
    res: `${screen.width} × ${screen.height}`,
    phys: `${Math.round(screen.width * devicePixelRatio)} × ${Math.round(screen.height * devicePixelRatio)}`,
    dpr: devicePixelRatio,
    vp: `${innerWidth} × ${innerHeight}`,
    depth: screen.colorDepth,
    hdr: matchMedia("(dynamic-range: high)").matches,
    p3: matchMedia("(color-gamut: p3)").matches,
    rec2020: matchMedia("(color-gamut: rec2020)").matches,
    orient: screen.orientation?.type ?? "unknown",
    touch: navigator.maxTouchPoints,
  };

  return (
    <div className="sc">
      <Panel label="Screen tests">
        <Chip label="Test" value={mode} onChange={setMode} options={[{ value: "dead", label: "Dead pixels" }, { value: "gradient", label: "Gradients & banding" }, { value: "fixer", label: "Stuck pixel fixer" }, { value: "info", label: "Display info" }]} />
        {mode === "dead" && (
          <>
            <div className="sc-swatches" role="radiogroup" aria-label="Test colour">
              {list.map((c, k) => (
                <button key={c.n} type="button" role="radio" aria-checked={k === i % list.length} aria-label={c.n} style={{ background: c.c }} onClick={() => setI(k)} />
              ))}
              <label className="sc-custom">
                <input type="color" value={custom} onChange={(e) => { setCustom(e.target.value); setI(list.length - 1); }} aria-label="Custom colour" />
              </label>
            </div>
            <div ref={stage} className={`sc-stage${full ? " is-full" : ""}`} style={{ background: cur.c }} onClick={() => full && setI((v) => v + 1)}>
              {!full && (
                <button type="button" className="btn btn--primary" onClick={enter}>
                  Start fullscreen test
                </button>
              )}
              {full && <span className="sc-tip" style={{ color: cur.c === "#ffffff" || cur.c === "#ffff00" || cur.c === "#00ffff" || cur.c === "#00ff00" ? "#0006" : "#fff6" }}>{cur.n} · click or → for next · Esc to exit</span>}
            </div>
            <Note>{cur.tip || "Clean the screen first: dust looks like a dead pixel. Look closely at every area on each colour."}</Note>
          </>
        )}
        {mode === "gradient" && (
          <div className="sc-grads">
            {[
              ["Greyscale", "linear-gradient(90deg,#000,#fff)"],
              ["Red", "linear-gradient(90deg,#000,#f00)"],
              ["Green", "linear-gradient(90deg,#000,#0f0)"],
              ["Blue", "linear-gradient(90deg,#000,#00f)"],
              ["Hue", "linear-gradient(90deg,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)"],
              ["Near-black (0–10%)", "linear-gradient(90deg,#000,#1a1a1a)"],
              ["Near-white (90–100%)", "linear-gradient(90deg,#e6e6e6,#fff)"],
            ].map(([n, g]) => (
              <div key={n}>
                <span>{n}</span>
                <i style={{ background: g }} />
              </div>
            ))}
            <Note>Smooth gradients should show no visible stripes (banding). Stripes in the near-black strip often mean the panel crushes shadows or the colour depth is limited.</Note>
          </div>
        )}
        {mode === "fixer" && (
          <>
            <Note tone="warn">Warning: this flashes rapidly changing colours. Don&apos;t use it if you are sensitive to flashing light (photosensitive epilepsy).</Note>
            {!ack ? (
              <button type="button" className="btn btn--primary" onClick={() => setAck(true)}>
                I understand, start the flasher
              </button>
            ) : (
              <>
                <Row>
                  <label className="rl-p">
                    Square size{" "}
                    <input type="range" min={40} max={400} value={fixSize} onChange={(e) => setFixSize(+e.target.value)} />
                  </label>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => setAck(false)}>
                    Stop
                  </button>
                </Row>
                <DraggableFixer size={fixSize} canvasRef={fixer} />
                <Note>Drag the square over the stuck pixel and leave it running for 10–30 minutes. It can revive pixels stuck on one colour; it cannot fix dead (always black) pixels.</Note>
              </>
            )}
          </>
        )}
        {mode === "info" && info && (
          <Stats>
            <Stat label="Screen (CSS px)" value={info.res} />
            <Stat label="Physical pixels" value={info.phys} />
            <Stat label="Pixel ratio" value={info.dpr} unit="×" />
            <Stat label="Viewport" value={info.vp} />
            <Stat label="Colour depth" value={info.depth} unit="bit" />
            <Stat label="HDR" value={info.hdr ? "Yes" : "No"} />
            <Stat label="Wide gamut" value={info.rec2020 ? "Rec.2020" : info.p3 ? "Display P3" : "sRGB"} />
            <Stat label="Orientation" value={info.orient.replace("-primary", "")} />
            <Stat label="Touch points" value={info.touch} />
          </Stats>
        )}
      </Panel>
    </div>
  );
}

function DraggableFixer({ size, canvasRef }: { size: number; canvasRef: React.RefObject<HTMLCanvasElement | null> }) {
  const [pos, setPos] = useState({ x: 20, y: 20 });
  const d = useRef<{ x: number; y: number } | null>(null);
  return (
    <div className="sc-fixarea">
      <canvas
        ref={canvasRef}
        width={64}
        height={64}
        className="sc-fixer"
        style={{ width: size, height: size, left: pos.x, top: pos.y }}
        onPointerDown={(e) => {
          (e.target as Element).setPointerCapture(e.pointerId);
          d.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
        }}
        onPointerMove={(e) => d.current && setPos({ x: e.clientX - d.current.x, y: e.clientY - d.current.y })}
        onPointerUp={() => (d.current = null)}
      />
    </div>
  );
}
