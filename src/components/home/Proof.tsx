"use client";

import { useEffect, useRef, useState } from "react";
import { Compare } from "@/components/tool/Compare";
import { useCount } from "@/components/tool/Output";
import { Marks } from "@/components/v2/Marks";
import type { ToolDef } from "@/registry/types";
import { egressBytes, installEgressMeter, onEgress, signalLocalRun } from "@/runtime/egress";
import { bytes } from "@/runtime/format";
import { runTool } from "@/runtime/run";

/** Seeded PRNG (mulberry32): the sample is the same picture on every visit. */
function rng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draws the sample: a dusk landscape with film grain, 1600 × 1000, as a lossless PNG. Made in this tab. */
async function drawSample(): Promise<File> {
  const W = 1600,
    H = 1000;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const g = c.getContext("2d")!;
  const r = rng(762);
  const sky = g.createLinearGradient(0, 0, 0, H * 0.7);
  sky.addColorStop(0, "#1b1a2e");
  sky.addColorStop(0.45, "#6b3a4a");
  sky.addColorStop(0.8, "#e0704a");
  sky.addColorStop(1, "#f3b07a");
  g.fillStyle = sky;
  g.fillRect(0, 0, W, H);
  const sun = g.createRadialGradient(W * 0.62, H * 0.6, 0, W * 0.62, H * 0.6, 260);
  sun.addColorStop(0, "rgba(255,226,180,1)");
  sun.addColorStop(0.18, "rgba(255,200,150,0.9)");
  sun.addColorStop(1, "rgba(255,160,110,0)");
  g.fillStyle = sun;
  g.fillRect(0, 0, W, H);
  const ridges = ["#3a2433", "#2a1b27", "#1c1319", "#120c10"];
  ridges.forEach((col, k) => {
    const base = H * (0.58 + k * 0.1);
    g.beginPath();
    g.moveTo(0, H);
    let y = base;
    for (let x = 0; x <= W; x += 8) {
      y += (r() - 0.5) * (18 - k * 3);
      y = Math.max(base - 90 + k * 10, Math.min(base + 40, y));
      g.lineTo(x, y);
    }
    g.lineTo(W, H);
    g.closePath();
    g.fillStyle = col;
    g.fill();
  });
  // film grain, so the file behaves like a real photo
  const img = g.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (r() - 0.5) * 22;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  g.putImageData(img, 0, 0);
  const blob = await new Promise<Blob>((res) => c.toBlob((b) => res(b!), "image/png"));
  return new File([blob], "dusk-sample.png", { type: "image/png" });
}

type Run = { input: File; output: Blob; ms: number; mine: boolean };

/**
 * Home chapter 2, the proof (DESIGN-PLAN §3a.2): a real compression, run in this tab when the
 * chapter comes into view, with the meter's reading beside it. Visitors can run it on their own photo.
 */
export function Proof({ tool }: { tool: ToolDef }) {
  const root = useRef<HTMLDivElement>(null);
  const pick = useRef<HTMLInputElement>(null);
  const [run, setRun] = useState<Run | null>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [sent, setSent] = useState(0);

  const go = async (input: File, mine: boolean) => {
    setBusy(true);
    setErr(null);
    signalLocalRun();
    try {
      const t0 = performance.now();
      const out = await runTool(tool, { files: [input] }, { format: "webp", quality: 75 });
      const f = out.files?.[0];
      if (!f) throw new Error("No output");
      setRun({ input, output: f.blob, ms: performance.now() - t0, mine });
    } catch (e) {
      setErr(mine ? `That file didn’t compress here: ${(e as Error).message}` : "The demo couldn’t run in this browser.");
    } finally {
      setBusy(false);
    }
  };

  useEffect(() => {
    installEgressMeter();
    setSent(egressBytes());
    const off = onEgress(setSent);
    const el = root.current;
    if (!el) return off;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        drawSample().then((f) => go(f, false));
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      off();
      io.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const before = run?.input.size ?? 0,
    after = run?.output.size ?? 0;
  const shown = useCount(after, before || after);
  const pct = before ? Math.round((1 - after / before) * 100) : 0;

  return (
    <div className="proof" ref={root}>
      <Marks className="proof__stage" live={!!run}>
        {run ? (
          <Compare before={run.input} after={run.output} />
        ) : (
          <div className="proof__wait">
            <p>{busy ? "Drawing a 1600 × 1000 sample and compressing it…" : "The demo runs when this comes into view."}</p>
          </div>
        )}
      </Marks>
      <div className="proof__read">
        <dl className="proof__nums">
          <div>
            <dt className="label">Before</dt>
            <dd className="num">{run ? bytes(before) : "—"}</dd>
          </div>
          <div>
            <dt className="label">After</dt>
            <dd className="num">{run ? bytes(Math.round(shown)) : "—"}</dd>
          </div>
          <div>
            <dt className="label">Smaller by</dt>
            <dd className="num proof__pct">{run ? `${pct}%` : "—"}</dd>
          </div>
          <div>
            <dt className="label">Uploaded</dt>
            <dd className="num proof__up">{bytes(sent)}</dd>
          </div>
        </dl>
        <p className="proof__line">
          {run && !run.mine ? (
            <>
              A PNG drawn in this tab a moment ago, turned into WebP in {(run.ms / 1000).toFixed(1)} s. Open your browser’s Network tab and run it again: nothing goes out.
            </>
          ) : run ? (
            <>
              Your photo, {run.input.name}, compressed in {(run.ms / 1000).toFixed(1)} s on this device. It was never uploaded.
            </>
          ) : (
            <>Open your browser’s Network tab and watch: nothing goes out.</>
          )}
        </p>
        {err && (
          <p className="proof__err" role="alert">
            {err}
          </p>
        )}
        <div className="proof__acts">
          <button type="button" className="btn btn--primary btn--lg" onClick={() => pick.current?.click()} disabled={busy} data-busy={busy || undefined}>
            {busy ? "Working…" : "Try it with your photo"}
          </button>
        </div>
        <input
          ref={pick}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const f = e.target.files?.[0];
            e.target.value = "";
            if (f) go(f, true);
          }}
        />
      </div>
    </div>
  );
}
