"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as C from "@/processors/colorlib";
import { Chip, download, Note, Panel, Row, Stat, Stats, useStored } from "./kit";

type HSVA = { h: number; s: number; v: number; a: number };
const toHsva = (c: C.RGBA): HSVA => ({ ...C.toHsv(c), a: c.a });
const fromHsva = (x: HSVA) => C.fromHsv(x.h, x.s, x.v, x.a);
const hexOf = (c: C.RGBA) => C.toHex(c);
/** label colour on a swatch: whichever of near-black or white reads better against it */
const ink = (c: C.RGBA) => {
  const bg = C.over(c, { r: 255, g: 255, b: 255, a: 1 });
  return C.contrast({ r: 17, g: 17, b: 17, a: 1 }, bg) >= C.contrast({ r: 255, g: 255, b: 255, a: 1 }, bg) ? "#111" : "#fff";
};

function Swatch({ c, label, onPick, big }: { c: C.RGBA; label?: string; onPick: (c: C.RGBA) => void; big?: boolean }) {
  return (
    <button type="button" className={`cs-sw${big ? " cs-sw--big" : ""}`} style={{ background: hexOf(c), color: ink(c) }} onClick={() => onPick(c)} title={`Use ${hexOf(c)}`}>
      {label && <em>{label}</em>}
      <b>{hexOf(c).slice(0, 7)}</b>
    </button>
  );
}

export default function ColorStudio() {
  const [hsva, setHsva] = useState<HSVA>({ h: 153, s: 51, v: 100, a: 1 });
  const [text, setText] = useState("");
  const [bg, setBg] = useState("#0b0b0c");
  const [harm, setHarm] = useState("analogous");
  const [saved, setSaved] = useStored<string[]>("unfck:palette", []);
  const [copied, setCopied] = useState("");
  const sv = useRef<HTMLDivElement>(null);
  const c = useMemo(() => fromHsva(hsva), [hsva]);
  const f = useMemo(() => C.formats(c), [c]);
  const bgC = C.parseColor(bg) ?? { r: 11, g: 11, b: 12, a: 1 };
  const ratio = C.contrast(c, bgC);

  useEffect(() => setText(f.hex), [f.hex]);
  const set = (x: C.RGBA) => setHsva((h) => {
    const n = toHsva(x);
    // keep hue when the new colour is grey (hue undefined)
    return { ...n, h: n.s < 0.5 ? h.h : n.h };
  });
  const copy = async (v: string) => {
    try {
      await navigator.clipboard.writeText(v);
      setCopied(v);
      setTimeout(() => setCopied(""), 1200);
    } catch {
      /* clipboard blocked */
    }
  };
  const pickSV = (e: React.PointerEvent) => {
    if (e.type === "pointermove" && !(e.buttons & 1)) return;
    const r = sv.current!.getBoundingClientRect();
    const s = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * 100;
    const v = (1 - Math.max(0, Math.min(1, (e.clientY - r.top) / r.height))) * 100;
    setHsva((x) => ({ ...x, s, v }));
  };
  const eyedrop = async () => {
    const ED = (window as unknown as { EyeDropper?: new () => { open: () => Promise<{ sRGBHex: string }> } }).EyeDropper;
    if (!ED) return;
    try {
      const r = await new ED().open();
      const p = C.parseColor(r.sRGBHex);
      if (p) set(p);
    } catch {
      /* cancelled */
    }
  };
  const exportPalette = (kind: "css" | "tw" | "json" | "png") => {
    const list = saved.length ? saved : [f.hex];
    if (kind === "png") {
      const cv = document.createElement("canvas");
      cv.width = list.length * 160;
      cv.height = 220;
      const x = cv.getContext("2d")!;
      list.forEach((h, i) => {
        x.fillStyle = h;
        x.fillRect(i * 160, 0, 160, 220);
        const col = C.parseColor(h)!;
        x.fillStyle = ink(col);
        x.font = "600 18px ui-monospace, monospace";
        x.fillText(h.toUpperCase(), i * 160 + 14, 200);
      });
      cv.toBlob((b) => b && download(b, "palette.png"), "image/png");
      return;
    }
    const body = kind === "css" ? `:root {\n${list.map((h, i) => `  --color-${i + 1}: ${h};`).join("\n")}\n}\n` : kind === "tw" ? `colors: {\n${list.map((h, i) => `  'color-${i + 1}': '${h}',`).join("\n")}\n}\n` : JSON.stringify(list.map((h) => ({ ...C.formats(C.parseColor(h)!), hex: h })), null, 2);
    download(new Blob([body], { type: "text/plain" }), `palette.${kind === "json" ? "json" : kind === "tw" ? "js" : "css"}`);
  };

  const rows: [string, string][] = [
    ["HEX", f.hex],
    ["RGB", f.rgbLegacy],
    ["HSL", f.hsl],
    ["HWB", f.hwb],
    ["HSV", f.hsv],
    ["CMYK", f.cmyk],
    ["Lab", f.lab],
    ["OKLCH", f.oklch],
    ["OKLab", f.oklab],
  ];
  const hasED = typeof window !== "undefined" && "EyeDropper" in window;

  return (
    <div className="cs">
      <Panel label="Picker">
        <div className="cs-top">
          <div className="cs-picker">
            <div ref={sv} className="cs-sv" style={{ background: `hsl(${hsva.h} 100% 50%)` }} onPointerDown={(e) => { (e.target as Element).setPointerCapture(e.pointerId); pickSV(e); }} onPointerMove={pickSV} role="slider" aria-label="Saturation and brightness" aria-valuetext={f.hex} tabIndex={0}
              onKeyDown={(e) => {
                const d = e.shiftKey ? 10 : 1;
                if (e.key === "ArrowRight") setHsva((x) => ({ ...x, s: Math.min(100, x.s + d) }));
                if (e.key === "ArrowLeft") setHsva((x) => ({ ...x, s: Math.max(0, x.s - d) }));
                if (e.key === "ArrowUp") setHsva((x) => ({ ...x, v: Math.min(100, x.v + d) }));
                if (e.key === "ArrowDown") setHsva((x) => ({ ...x, v: Math.max(0, x.v - d) }));
              }}>
              <i style={{ left: `${hsva.s}%`, top: `${100 - hsva.v}%`, background: f.hex }} />
            </div>
            <input type="range" className="cs-hue" min={0} max={360} value={hsva.h} onChange={(e) => setHsva((x) => ({ ...x, h: +e.target.value }))} aria-label="Hue" />
            <input type="range" className="cs-alpha" min={0} max={100} value={Math.round(hsva.a * 100)} onChange={(e) => setHsva((x) => ({ ...x, a: +e.target.value / 100 }))} aria-label="Opacity" style={{ "--c": hexOf({ ...c, a: 1 }) } as React.CSSProperties} />
          </div>
          <div className="cs-side">
            <div className="cs-big" style={{ background: hexOf(c) }}>
              <span style={{ color: ink(c) }}>{f.name.exact ? f.name.name : `≈ ${f.name.name}`}</span>
            </div>
            <Row>
              <input className="tk-input cs-input" value={text} onChange={(e) => { setText(e.target.value); const p = C.parseColor(e.target.value); if (p) set(p); }} aria-label="Colour value" spellCheck={false} placeholder="#hex, rgb(), hsl(), oklch(), name" />
              {hasED && (
                <button type="button" className="btn btn--ghost btn--sm" onClick={eyedrop} title="Pick a colour from anywhere on screen">
                  Eyedropper
                </button>
              )}
              <button type="button" className="btn btn--primary btn--sm" onClick={() => setSaved([...new Set([...saved, f.hex])].slice(0, 24))}>
                + Save
              </button>
            </Row>
            <ul className="cs-formats">
              {rows.map(([k, v]) => (
                <li key={k}>
                  <span>{k}</span>
                  <button type="button" onClick={() => copy(v)} title="Copy">
                    {v}
                  </button>
                  {copied === v && <em>Copied</em>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Panel>
      <Panel label="Contrast">
        <Row>
          <label className="rl-diag">
            Against
            <input className="tk-input" value={bg} onChange={(e) => setBg(e.target.value)} aria-label="Background colour" style={{ width: 130 }} />
          </label>
          {["#0b0b0c", "#ffffff", "#f1eee6"].map((b) => (
            <button key={b} type="button" className="cs-mini" style={{ background: b }} onClick={() => setBg(b)} aria-label={`Background ${b}`} />
          ))}
        </Row>
        <div className="cs-preview" style={{ background: hexOf(bgC) }}>
          <b style={{ color: hexOf(c) }}>The quick brown fox</b>
          <span style={{ color: hexOf(c) }}>Body text at 16px should reach 4.5:1 for WCAG AA.</span>
        </div>
        <Stats>
          <Stat big label="Ratio" value={`${ratio.toFixed(2)}:1`} />
          <Stat label="AA text" value={ratio >= 4.5 ? "Pass" : "Fail"} />
          <Stat label="AA large / UI" value={ratio >= 3 ? "Pass" : "Fail"} />
          <Stat label="AAA text" value={ratio >= 7 ? "Pass" : "Fail"} />
          <Stat label="APCA Lc" value={C.apca(c, bgC).toFixed(0)} />
        </Stats>
        {ratio < 4.5 && (() => {
          const fix = C.fixContrast(c, bgC, 4.5);
          return fix ? (
            <Row>
              <span className="rl-p">Closest passing colour:</span>
              <Swatch c={fix} onPick={set} />
            </Row>
          ) : null;
        })()}
      </Panel>
      <Panel label="Harmonies and shades">
        <Chip label="Harmony" value={harm} onChange={setHarm} options={["analogous", "complementary", "triadic", "tetradic", "split", "monochromatic"].map((h) => ({ value: h, label: h[0].toUpperCase() + h.slice(1) }))} />
        <div className="cs-row">
          {C.harmony({ ...c, a: 1 }, harm).map((x, i) => (
            <Swatch key={i} c={x} onPick={set} big />
          ))}
        </div>
        <div className="cs-row cs-row--scale">
          {C.scale({ ...c, a: 1 }).map((x) => (
            <Swatch key={x.step} c={x.color} label={String(x.step)} onPick={set} />
          ))}
        </div>
        <Note>Click any swatch to make it the current colour. Harmonies and shades are computed in OKLCH for even perceived lightness.</Note>
      </Panel>
      <Panel label="Saved palette">
        {saved.length ? (
          <div className="cs-row">
            {saved.map((h) => (
              <div key={h} className="cs-saved">
                <Swatch c={C.parseColor(h)!} onPick={set} />
                <button type="button" aria-label={`Remove ${h}`} onClick={() => setSaved(saved.filter((x) => x !== h))}>
                  ×
                </button>
              </div>
            ))}
          </div>
        ) : (
          <p className="rl-p">Press + Save to collect colours here. They're kept in this browser.</p>
        )}
        <Row>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => exportPalette("css")}>
            CSS variables
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => exportPalette("tw")}>
            Tailwind
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => exportPalette("json")}>
            JSON
          </button>
          <button type="button" className="btn btn--ghost btn--sm" onClick={() => exportPalette("png")}>
            PNG image
          </button>
        </Row>
      </Panel>
    </div>
  );
}
