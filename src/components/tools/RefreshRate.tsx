"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, Note, Panel, Row, Stat, Stats } from "./kit";

const COMMON = [24, 30, 48, 50, 60, 72, 75, 85, 90, 100, 120, 144, 165, 170, 180, 200, 240, 280, 300, 360, 480, 500];

/** Measures frame intervals with requestAnimationFrame; motion strip shows judder and blur. */
export default function RefreshRate() {
  const [hz, setHz] = useState(0);
  const [stats, setStats] = useState({ min: 0, max: 0, jitter: 0, dropped: 0, frames: 0 });
  const [speed, setSpeed] = useState(960);
  const [hist, setHist] = useState<number[]>([]);
  const strip = useRef<HTMLDivElement>(null);
  const ufo = useRef<HTMLDivElement>(null);
  const ufo2 = useRef<HTMLDivElement>(null);
  const graph = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    let raf = 0,
      last = 0,
      x = 0;
    const win: number[] = [];
    let frames = 0,
      dropped = 0;
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop);
      if (last) {
        const dt = t - last;
        if (dt > 0 && dt < 250) {
          win.push(dt);
          if (win.length > 240) win.shift();
          frames++;
        }
        // motion test
        const w = strip.current?.clientWidth ?? 800;
        x = (x + (speed * dt) / 1000) % (w + 80);
        if (ufo.current) ufo.current.style.transform = `translateX(${x - 80}px)`;
        if (ufo2.current) ufo2.current.style.transform = `translateX(${Math.round((x - 80) / 8) * 8}px)`;
      }
      last = t;
      if (frames % 20 === 0 && win.length > 30) {
        const sorted = [...win].sort((a, b) => a - b);
        const med = sorted[Math.floor(sorted.length / 2)];
        const measured = 1000 / med;
        const snap = COMMON.reduce((p, c) => (Math.abs(c - measured) < Math.abs(p - measured) ? c : p));
        const mean = win.reduce((a, b) => a + b, 0) / win.length;
        const jitter = Math.sqrt(win.reduce((s, v) => s + (v - mean) ** 2, 0) / win.length);
        dropped = win.filter((v) => v > med * 1.5).length;
        setHz(Math.abs(snap - measured) / measured < 0.03 ? snap : Math.round(measured));
        setStats({ min: 1000 / sorted[sorted.length - 1], max: 1000 / sorted[0], jitter, dropped, frames });
        setHist(win.slice(-120));
      }
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [speed]);

  useEffect(() => {
    const c = graph.current;
    if (!c || !hist.length) return;
    const x = c.getContext("2d")!;
    const W = (c.width = c.clientWidth * 2),
      H = (c.height = c.clientHeight * 2);
    x.clearRect(0, 0, W, H);
    const max = Math.max(...hist, 1000 / Math.max(hz, 1)) * 1.4;
    x.strokeStyle = "#2c2c28";
    x.setLineDash([6, 6]);
    const yT = H - ((1000 / Math.max(hz, 1)) / max) * H;
    x.beginPath();
    x.moveTo(0, yT);
    x.lineTo(W, yT);
    x.stroke();
    x.setLineDash([]);
    hist.forEach((v, i) => {
      const h = (v / max) * H;
      x.fillStyle = v > (1000 / Math.max(hz, 1)) * 1.5 ? "#ff6b5a" : "#e11d2a";
      x.fillRect((i / hist.length) * W, H - h, W / hist.length - 1, h);
    });
  }, [hist, hz]);

  return (
    <div className="rr">
      <Panel label="Refresh rate">
        <div className="rr-big">
          <b>{hz || "…"}</b>
          <span>Hz</span>
        </div>
        <Stats>
          <Stat label="Frame time" value={hz ? (1000 / hz).toFixed(2) : "–"} unit="ms" />
          <Stat label="Range seen" value={stats.max ? `${stats.min.toFixed(0)}–${stats.max.toFixed(0)}` : "–"} unit="Hz" />
          <Stat label="Jitter" value={stats.jitter ? stats.jitter.toFixed(2) : "–"} unit="ms" />
          <Stat label="Slow frames" value={stats.dropped} unit="of 240" />
          <Stat label="Pixel ratio" value={typeof window !== "undefined" ? devicePixelRatio : "–"} unit="×" />
        </Stats>
        <canvas ref={graph} className="tk-canvas rr-graph" aria-label="Frame time history" />
        <Note>
          Keep this tab focused and don&apos;t move the window while it measures. Browsers sync to the display, so this is your screen&apos;s current refresh rate. If a 120/144 Hz screen reads 60, check the display settings, power-saving mode, or that the browser has hardware acceleration on. Red bars are frames that took noticeably longer.
        </Note>
      </Panel>
      <Panel label="Motion test">
        <Row>
          <Chip label="Speed" value={speed} onChange={setSpeed} options={[{ value: 480, label: "480 px/s" }, { value: 960, label: "960 px/s" }, { value: 1920, label: "1920 px/s" }]} />
        </Row>
        <div ref={strip} className="rr-strip">
          <div className="rr-lane">
            <div ref={ufo} className="rr-ufo" />
            <span>Smooth</span>
          </div>
          <div className="rr-lane">
            <div ref={ufo2} className="rr-ufo rr-ufo--b" />
            <span>8 px steps (judder reference)</span>
          </div>
        </div>
        <Note>Follow the top block with your eyes. On a higher refresh rate it looks sharper and smoother; blur trailing behind it is your panel&apos;s response time.</Note>
      </Panel>
    </div>
  );
}
