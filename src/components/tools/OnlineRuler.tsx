"use client";

import { useEffect, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { Chip, Note, Panel, Range, Row, Stat, Stats, useStored } from "./kit";

const CARD_MM = 85.6; // ISO/IEC 7810 ID-1 (credit card) width
const CARD_H_MM = 53.98;
const DEFAULT_PXMM = 96 / 25.4; // CSS reference pixel

type Mode = "ruler" | "measure" | "protractor";

function useWidth(ref: React.RefObject<HTMLElement | null>) {
  const [w, setW] = useState(800);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, [ref]);
  return w;
}

function Ruler({ pxmm, length, vertical, offset }: { pxmm: number; length: number; vertical: boolean; offset: number }) {
  const mm = Math.floor((length - offset) / pxmm);
  const pxin = pxmm * 25.4;
  const sixteenths = Math.floor(((length - offset) / pxin) * 16);
  const T = 92; // ruler thickness
  const ticks: React.ReactNode[] = [];
  for (let i = 0; i <= mm; i++) {
    const p = offset + i * pxmm;
    const h = i % 10 === 0 ? 26 : i % 5 === 0 ? 17 : 10;
    ticks.push(vertical ? <line key={`m${i}`} x1={0} x2={h} y1={p} y2={p} /> : <line key={`m${i}`} y1={0} y2={h} x1={p} x2={p} />);
    if (i % 10 === 0 && i > 0)
      ticks.push(
        <text key={`ml${i}`} x={vertical ? 30 : p} y={vertical ? p + 4 : 40} textAnchor={vertical ? "start" : "middle"} className="rl-num">
          {i / 10}
        </text>,
      );
  }
  for (let i = 0; i <= sixteenths; i++) {
    const p = offset + (i / 16) * pxin;
    const h = i % 16 === 0 ? 26 : i % 8 === 0 ? 20 : i % 4 === 0 ? 15 : i % 2 === 0 ? 11 : 7;
    ticks.push(vertical ? <line key={`i${i}`} x1={T} x2={T - h} y1={p} y2={p} /> : <line key={`i${i}`} y1={T} y2={T - h} x1={p} x2={p} />);
    if (i % 16 === 0 && i > 0)
      ticks.push(
        <text key={`il${i}`} x={vertical ? T - 30 : p} y={vertical ? p + 4 : T - 32} textAnchor={vertical ? "end" : "middle"} className="rl-num">
          {i / 16}
        </text>,
      );
  }
  return (
    <svg className="rl-svg" width={vertical ? T : length} height={vertical ? length : T} role="img" aria-label="Ruler with centimetres and inches">
      <rect x={0} y={0} width={vertical ? T : length} height={vertical ? length : T} className="rl-body" />
      <g className="rl-ticks">{ticks}</g>
      <text x={vertical ? 4 : offset + 6} y={vertical ? offset + 14 : 56} className="rl-unit">
        cm
      </text>
      <text x={vertical ? T - 18 : offset + 6} y={vertical ? offset + 30 : T - 50} className="rl-unit">
        in
      </text>
    </svg>
  );
}

export default function OnlineRuler({ tool }: { tool?: ToolDef }) {
  const [pxmm, setPxmm] = useStored<number>("unfck:ruler:pxmm", DEFAULT_PXMM);
  const [calibrated, setCalibrated] = useStored<boolean>("unfck:ruler:calibrated", false);
  const [mode, setMode] = useState<Mode>((tool?.params?.mode as Mode) ?? "ruler");
  const [vertical, setVertical] = useState(false);
  const [cal, setCal] = useState<"card" | "diag">("card");
  const [diag, setDiag] = useState(15.6);
  const [draft, setDraft] = useState(pxmm);
  useEffect(() => setDraft(pxmm), [pxmm]);
  const box = useRef<HTMLDivElement>(null);
  const width = useWidth(box);

  // measuring
  const [line, setLine] = useState<{ x1: number; y1: number; x2: number; y2: number } | null>(null);
  const drawing = useRef(false);
  const area = useRef<HTMLDivElement>(null);
  const pt = (e: React.PointerEvent) => {
    const r = area.current!.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  };
  const lenPx = line ? Math.hypot(line.x2 - line.x1, line.y2 - line.y1) : 0;
  const lenMm = lenPx / pxmm;
  const ang = line ? (Math.atan2(-(line.y2 - line.y1), line.x2 - line.x1) * 180) / Math.PI : 0;

  // protractor
  const [deg, setDeg] = useState(45);
  const proRef = useRef<SVGSVGElement>(null);
  const proDrag = (e: React.PointerEvent) => {
    if (!(e.buttons & 1)) return;
    const r = proRef.current!.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height - 20;
    const a = (Math.atan2(cy - e.clientY, e.clientX - cx) * 180) / Math.PI;
    setDeg(Math.max(0, Math.min(180, Math.round(a * 10) / 10)));
  };

  const screenDiagCss = typeof window !== "undefined" ? Math.hypot(screen.width, screen.height) : 1900;
  const fromDiag = screenDiagCss / (diag * 25.4);
  const cardW = CARD_MM * draft;

  return (
    <div className="rl">
      <Panel label="Calibration">
        <Row>
          <Chip label="Mode" value={mode} onChange={setMode} options={[{ value: "ruler", label: "Ruler" }, { value: "measure", label: "Measure" }, { value: "protractor", label: "Protractor" }]} />
          {mode === "ruler" && <Chip label="Orientation" value={vertical ? "v" : "h"} onChange={(v) => setVertical(v === "v")} options={[{ value: "h", label: "Horizontal" }, { value: "v", label: "Vertical" }]} />}
          <span className={`rl-badge${calibrated ? " is-ok" : ""}`}>{calibrated ? `Calibrated · ${(pxmm * 25.4).toFixed(1)} px/in` : "Not calibrated yet"}</span>
        </Row>
        {!calibrated && <Note tone="warn">Calibrate once for true-to-life measurements. Until then the ruler uses the browser&apos;s nominal 96 px per inch, which is rarely your screen&apos;s real size.</Note>}
      </Panel>

      {mode === "ruler" && (
        <div ref={box} className={`rl-stage${vertical ? " rl-stage--v" : ""}`}>
          <Ruler pxmm={pxmm} length={vertical ? Math.max(400, Math.min(1400, typeof window !== "undefined" ? window.innerHeight * 0.8 : 700)) : width} vertical={vertical} offset={2} />
        </div>
      )}

      {mode === "measure" && (
        <Panel label="Measure">
          <div
            ref={area}
            className="rl-area"
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture(e.pointerId);
              const p = pt(e);
              drawing.current = true;
              setLine({ x1: p.x, y1: p.y, x2: p.x, y2: p.y });
            }}
            onPointerMove={(e) => {
              if (!drawing.current) return;
              let p = pt(e);
              if (e.shiftKey && line) {
                const a = Math.round(Math.atan2(p.y - line.y1, p.x - line.x1) / (Math.PI / 4)) * (Math.PI / 4);
                const L = Math.hypot(p.x - line.x1, p.y - line.y1);
                p = { x: line.x1 + Math.cos(a) * L, y: line.y1 + Math.sin(a) * L };
              }
              setLine((l) => (l ? { ...l, x2: p.x, y2: p.y } : l));
            }}
            onPointerUp={() => (drawing.current = false)}
          >
            {line && (
              <svg className="rl-measure" aria-hidden="true">
                <line x1={line.x1} y1={line.y1} x2={line.x2} y2={line.y2} />
                <circle cx={line.x1} cy={line.y1} r={5} />
                <circle cx={line.x2} cy={line.y2} r={5} />
              </svg>
            )}
            {!line && <span className="rl-hint">Drag anywhere in this box to measure. Hold Shift to snap to 45°.</span>}
          </div>
          <Stats>
            <Stat big label="Length" value={(lenMm / 10).toFixed(2)} unit="cm" />
            <Stat label="Millimetres" value={lenMm.toFixed(1)} unit="mm" />
            <Stat label="Inches" value={(lenMm / 25.4).toFixed(3)} unit="in" />
            <Stat label="Pixels (CSS)" value={lenPx.toFixed(0)} unit="px" />
            <Stat label="Angle" value={ang.toFixed(1)} unit="°" />
          </Stats>
        </Panel>
      )}

      {mode === "protractor" && (
        <Panel label="Protractor">
          <svg ref={proRef} className="rl-pro" viewBox="0 0 420 240" onPointerDown={proDrag} onPointerMove={proDrag} role="img" aria-label={`Protractor at ${deg} degrees`}>
            <path d="M10 220 A200 200 0 0 1 410 220 Z" className="rl-pro__body" />
            {Array.from({ length: 181 }, (_, i) => {
              const a = (i * Math.PI) / 180;
              const r1 = 200,
                r2 = i % 10 === 0 ? 180 : i % 5 === 0 ? 188 : 194;
              return <line key={i} x1={210 + Math.cos(a) * r1} y1={220 - Math.sin(a) * r1} x2={210 + Math.cos(a) * r2} y2={220 - Math.sin(a) * r2} className="rl-pro__tick" />;
            })}
            {Array.from({ length: 19 }, (_, i) => {
              const a = (i * 10 * Math.PI) / 180;
              return (
                <text key={i} x={210 + Math.cos(a) * 166} y={224 - Math.sin(a) * 166} textAnchor="middle" className="rl-num">
                  {i * 10}
                </text>
              );
            })}
            <line x1={210} y1={220} x2={410} y2={220} className="rl-pro__base" />
            <line x1={210} y1={220} x2={210 + Math.cos((deg * Math.PI) / 180) * 205} y2={220 - Math.sin((deg * Math.PI) / 180) * 205} className="rl-pro__arm" />
            <circle cx={210} cy={220} r={5} className="rl-pro__pivot" />
          </svg>
          <Stats>
            <Stat big label="Angle" value={deg.toFixed(1)} unit="°" />
            <Stat label="Supplement" value={(180 - deg).toFixed(1)} unit="°" />
            <Stat label="Radians" value={((deg * Math.PI) / 180).toFixed(4)} />
          </Stats>
          <Note>Drag the arm. On a phone, lay the object along the base line with its corner on the pivot.</Note>
        </Panel>
      )}

      <Panel label="Calibrate">
        <h2 className="rl-h">Calibrate to your screen</h2>
        <Chip label="Calibration method" value={cal} onChange={setCal} options={[{ value: "card", label: "Match a card" }, { value: "diag", label: "Screen size" }]} />
        {cal === "card" ? (
          <>
            <p className="rl-p">Hold any bank card, ID card or loyalty card (they&apos;re all 85.6 mm wide) against the screen and adjust until the outline matches it exactly.</p>
            <div className="rl-card" style={{ width: cardW, height: CARD_H_MM * draft }}>
              <span className="rl-card__chip" />
              <span className="rl-card__label">85.60 × 53.98 mm</span>
            </div>
            <Range label="Card width on screen" value={Math.round(cardW)} min={160} max={720} onChange={(v) => setDraft(v / CARD_MM)} unit=" px" />
          </>
        ) : (
          <>
            <p className="rl-p">Enter your screen&apos;s diagonal size (in inches, as advertised). Works best on laptops and phones at native resolution and 100% zoom.</p>
            <Row>
              <label className="rl-diag">
                Diagonal
                <input type="number" className="tk-input" min={3} max={100} step={0.1} value={diag} onChange={(e) => setDiag(+e.target.value)} />
                inches
              </label>
              <span className="rl-p">
                Screen: {typeof window !== "undefined" ? `${screen.width}×${screen.height}` : ""} CSS px → {(fromDiag * 25.4).toFixed(1)} px/in
              </span>
            </Row>
          </>
        )}
        <Row>
          <button type="button" className="btn btn--primary" onClick={() => { setPxmm(cal === "card" ? draft : fromDiag); setCalibrated(true); }}>
            Save calibration
          </button>
          <button type="button" className="btn btn--ghost" onClick={() => { setPxmm(DEFAULT_PXMM); setCalibrated(false); setDraft(DEFAULT_PXMM); }}>
            Reset
          </button>
        </Row>
        <Note>Calibration is stored only in this browser. Zooming the page (Ctrl +/−) changes the scale; keep browser zoom at 100%.</Note>
      </Panel>
    </div>
  );
}
