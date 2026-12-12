"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { useHistory } from "../history";
import { SI } from "../icons";
import { EmptyDrop, IconBtn, saveBlob, Section, Seg, Slider, Studio, Toggle, UndoRedo, useKeys, useOpenFiles, useToast } from "../Studio";
import * as A from "./engine";
import type { Clip } from "./engine";

const EMPTY: Clip = { sr: 44100, ch: [new Float32Array(0)] };

function chanPeaks(d: Float32Array, block: number) {
  const m = Math.ceil(d.length / block);
  const lo = new Float32Array(m),
    hi = new Float32Array(m);
  for (let b = 0; b < m; b++) {
    let mn = 1,
      mx = -1;
    const e = Math.min(d.length, (b + 1) * block);
    for (let i = b * block; i < e; i++) {
      const v = d[i];
      if (v < mn) mn = v;
      if (v > mx) mx = v;
    }
    lo[b] = mn;
    hi[b] = mx;
  }
  return { lo, hi };
}

export default function AudioEditor({ tool }: { tool: ToolDef }) {
  const h = useHistory<Clip>(EMPTY);
  const clip = h.state;
  const n = A.len(clip);
  const [name, setName] = useState("audio");
  const [sel, setSel] = useState<{ a: number; b: number } | null>(null);
  const [cursor, setCursor] = useState(0);
  const [view, setView] = useState({ start: 0, spp: 1000 }); // samples per pixel
  const [playing, setPlaying] = useState(false);
  const [head, setHead] = useState(0);
  const [loop, setLoop] = useState(false);
  const [busy, setBusy] = useState("");
  const [gainDb, setGainDb] = useState(3);
  const [rate, setRate] = useState(1.25);
  const [fmt, setFmt] = useState<"mp3" | "wav">("mp3");
  const [kbps, setKbps] = useState(192);
  const [bits, setBits] = useState<16 | 24 | 32>(16);
  const [scope, setScope] = useState<"all" | "sel">("all");
  const clipboard = useRef<Clip | null>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);
  const [W, setW] = useState(900);
  const play = useRef<{ src: AudioBufferSourceNode; t0: number; off: number; end: number } | null>(null);
  const toast = useToast();

  const ready = n > 0;
  // channel peak pyramids (recomputed when the clip changes)
  const pyramids = useMemo(() => clip.ch.map((d) => chanPeaks(d, 256)), [clip]);

  const openFile = useCallback(
    async (files: File[]) => {
      setBusy("Decoding…");
      try {
        const c = await A.decode(files[0]);
        h.reset(c);
        setName(files[0].name.replace(/\.[^.]+$/, "") || "audio");
        setSel(null);
        setCursor(0);
        setHead(0);
        const w = wrap.current?.clientWidth ?? 900;
        setView({ start: 0, spp: Math.max(1, A.len(c) / w) });
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't open that file.");
      } finally {
        setBusy("");
      }
    },
    [h, toast],
  );
  const { open, take, dropProps } = useOpenFiles("audio/*,video/*,.mp3,.wav,.ogg,.m4a,.aac,.flac,.webm,.opus,.mp4", openFile);
  const insertPick = useOpenFiles(
    "audio/*,.mp3,.wav,.ogg,.m4a,.flac,.webm,.opus",
    async (fs) => {
      setBusy("Decoding…");
      try {
        let c = await A.decode(fs[0]);
        c = await A.resample(c, clip.sr);
        h.set((s) => A.insert(s, cursor, c));
        setSel({ a: cursor, b: cursor + A.len(c) });
        toast.show(`Inserted ${A.fmtTime(A.dur(c))} at the cursor.`);
      } catch (e) {
        toast.show(e instanceof Error ? e.message : "Couldn't insert that file.");
      } finally {
        setBusy("");
      }
    },
    false,
    false,
  );

  // size
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setW(el.clientWidth));
    ro.observe(el);
    setW(el.clientWidth);
    return () => ro.disconnect();
  }, [ready]);

  const fitView = useCallback(() => setView({ start: 0, spp: Math.max(1, n / Math.max(100, W)) }), [n, W]);
  const s2x = (s: number) => (s - view.start) / view.spp;
  const x2s = (x: number) => Math.max(0, Math.min(n, Math.round(view.start + x * view.spp)));

  // draw waveform + ruler
  useEffect(() => {
    const c = cv.current;
    if (!c || !ready) return;
    const dpr = Math.min(2, devicePixelRatio || 1);
    const H = c.clientHeight;
    c.width = Math.round(W * dpr);
    c.height = Math.round(H * dpr);
    const x = c.getContext("2d")!;
    x.setTransform(dpr, 0, 0, dpr, 0, 0);
    x.clearRect(0, 0, W, H);
    const ruler = 22;
    const chs = clip.ch.length;
    const laneH = (H - ruler) / chs;
    // ruler ticks
    const secPerPx = view.spp / clip.sr;
    const steps = [0.001, 0.005, 0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5, 10, 15, 30, 60, 120, 300, 600];
    const step = steps.find((s) => s / secPerPx >= 80) ?? 600;
    x.fillStyle = "#121214";
    x.fillRect(0, 0, W, ruler);
    x.strokeStyle = "#3a3a35";
    x.fillStyle = "#8a867c";
    x.font = "10px ui-monospace, monospace";
    const t0 = view.start / clip.sr;
    for (let t = Math.ceil(t0 / step) * step; t < t0 + W * secPerPx; t += step) {
      const px = (t - t0) / secPerPx;
      x.beginPath();
      x.moveTo(px + 0.5, ruler - 8);
      x.lineTo(px + 0.5, ruler);
      x.stroke();
      x.fillText(step < 1 ? `${t.toFixed(step < 0.01 ? 3 : 2)}s` : A.fmtTime(t, false), px + 3, 11);
    }
    // lanes
    clip.ch.forEach((d, ci) => {
      const top = ruler + ci * laneH;
      const mid = top + laneH / 2;
      const amp = laneH / 2 - 4;
      x.fillStyle = ci % 2 ? "#0e0e10" : "#0c0c0d";
      x.fillRect(0, top, W, laneH);
      x.strokeStyle = "#232320";
      x.beginPath();
      x.moveTo(0, mid + 0.5);
      x.lineTo(W, mid + 0.5);
      x.stroke();
      x.fillStyle = "#e11d2a";
      const py = pyramids[ci];
      for (let px = 0; px < W; px++) {
        const s0 = Math.floor(view.start + px * view.spp);
        const s1 = Math.min(d.length, Math.floor(view.start + (px + 1) * view.spp));
        if (s0 >= d.length) break;
        let mn = 1,
          mx = -1;
        if (view.spp >= 256) {
          for (let b = Math.floor(s0 / 256); b <= Math.floor((s1 - 1) / 256) && b < py.lo.length; b++) {
            if (py.lo[b] < mn) mn = py.lo[b];
            if (py.hi[b] > mx) mx = py.hi[b];
          }
        } else
          for (let i = s0; i <= Math.max(s0, s1 - 1); i++) {
            if (d[i] < mn) mn = d[i];
            if (d[i] > mx) mx = d[i];
          }
        if (mx < mn) continue;
        const y1 = mid - mx * amp,
          y2 = mid - mn * amp;
        x.fillRect(px, y1, 1, Math.max(1, y2 - y1));
      }
      if (chs > 1) {
        x.fillStyle = "#5d5b55";
        x.fillText(ci === 0 ? "L" : ci === 1 ? "R" : `${ci + 1}`, 6, top + 14);
      }
    });
  }, [clip, view, W, pyramids, ready]);

  /* ---------------- playback ---------------- */
  const stop = useCallback(() => {
    const p = play.current;
    if (p) {
      try {
        p.src.stop();
      } catch {
        /* already stopped */
      }
      play.current = null;
    }
    setPlaying(false);
  }, []);
  const start = useCallback(
    (from?: number) => {
      stop();
      if (!n) return;
      const ac = A.ctx();
      const a = from ?? (sel ? sel.a : cursor >= n ? 0 : cursor);
      const end = sel && a < sel.b ? sel.b : n;
      const src = ac.createBufferSource();
      src.buffer = A.toBuffer(clip);
      src.connect(ac.destination);
      src.start(0, a / clip.sr, (end - a) / clip.sr);
      play.current = { src, t0: ac.currentTime, off: a, end };
      setPlaying(true);
      src.onended = () => {
        if (play.current?.src !== src) return;
        if (loop && sel) start(sel.a);
        else {
          play.current = null;
          setPlaying(false);
        }
      };
    },
    [clip, cursor, sel, n, loop, stop],
  );
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    const tick = () => {
      const p = play.current;
      if (p) {
        const pos = p.off + (A.ctx().currentTime - p.t0) * clip.sr;
        setHead(Math.min(p.end, pos));
        // follow the playhead
        setView((v) => {
          const px = (pos - v.start) / v.spp;
          return px > W * 0.9 && v.start + W * v.spp < n ? { ...v, start: Math.min(n - W * v.spp * 0.5, pos - W * v.spp * 0.1) } : v;
        });
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, clip.sr, W, n]);
  useEffect(() => stop, [stop]);
  // keep the view, cursor and selection valid when the clip length changes
  useEffect(() => {
    setView((v) => (n && (n < (W * v.spp) * 0.98 || v.start > n) ? { start: 0, spp: Math.max(1, n / Math.max(100, W)) } : v));
    setCursor((c) => Math.min(c, n));
    setSel((s) => (s && s.b > n ? (s.a < n ? { a: s.a, b: n } : null) : s));
  }, [n, W]);
  useEffect(() => {
    if (playing) stop();
    // editing invalidates the playing buffer
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clip]);

  /* ---------------- editing ---------------- */
  const range = () => (sel && sel.b > sel.a ? sel : { a: 0, b: n });
  const apply = async (label: string, f: (c: Clip, a: number, b: number) => Clip | Promise<Clip>, keepSel = true) => {
    if (!n) return;
    const { a, b } = range();
    setBusy(`${label}…`);
    await new Promise((r) => setTimeout(r, 10));
    try {
      const out = await f(clip, a, b);
      h.set(out);
      if (!keepSel) setSel(null);
      toast.show(label);
    } catch (e) {
      toast.show(e instanceof Error ? e.message : `${label} failed.`);
    } finally {
      setBusy("");
    }
  };
  const copy = () => {
    if (!sel || sel.b <= sel.a) return toast.show("Select a region first.");
    clipboard.current = A.slice(clip, sel.a, sel.b);
    toast.show(`Copied ${A.fmtTime((sel.b - sel.a) / clip.sr)}.`);
  };
  const cut = () => {
    if (!sel || sel.b <= sel.a) return toast.show("Select a region first.");
    clipboard.current = A.slice(clip, sel.a, sel.b);
    h.set(A.remove(clip, sel.a, sel.b));
    setCursor(sel.a);
    setSel(null);
  };
  const paste = () => {
    const c = clipboard.current;
    if (!c) return toast.show("Nothing copied yet.");
    const at = sel ? sel.a : cursor;
    const base = sel && sel.b > sel.a ? A.remove(clip, sel.a, sel.b) : clip;
    h.set(A.insert(base, at, c));
    setSel({ a: at, b: at + A.len(c) });
  };
  const del = () => {
    if (!sel || sel.b <= sel.a) return;
    h.set(A.remove(clip, sel.a, sel.b));
    setCursor(sel.a);
    setSel(null);
  };
  const trimTo = () => {
    if (!sel || sel.b <= sel.a) return toast.show("Select the part to keep first.");
    h.set(A.slice(clip, sel.a, sel.b));
    setSel(null);
    setCursor(0);
    setView({ start: 0, spp: Math.max(1, (sel.b - sel.a) / W) });
  };
  const zoomAt = (factor: number, px = W / 2) => {
    const s = view.start + px * view.spp;
    const spp = Math.max(1, Math.min(n / 50 || 1000, view.spp * factor));
    setView({ spp, start: Math.max(0, Math.min(Math.max(0, n - W * spp), s - px * spp)) });
  };

  useKeys({
    space: () => (playing ? stop() : start()),
    "mod+a": () => setSel({ a: 0, b: n }),
    "mod+c": copy,
    "mod+x": cut,
    "mod+v": paste,
    delete: del,
    "mod+t": trimTo,
    escape: () => setSel(null),
    home: () => {
      setCursor(0);
      setView((v) => ({ ...v, start: 0 }));
    },
    end: () => setCursor(n),
    "mod+=": () => zoomAt(0.5),
    "mod+-": () => zoomAt(2),
    "mod+0": fitView,
    l: () => setLoop((v) => !v),
  });

  // pointer: select / seek
  const drag = useRef<{ s: number } | null>(null);
  const onDown = (e: React.PointerEvent) => {
    if (!ready) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const s = x2s(e.clientX - r.left);
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    if (e.shiftKey && (sel || cursor)) {
      const anchor = sel ? (Math.abs(s - sel.a) < Math.abs(s - sel.b) ? sel.b : sel.a) : cursor;
      setSel({ a: Math.min(anchor, s), b: Math.max(anchor, s) });
      drag.current = { s: anchor };
      return;
    }
    drag.current = { s };
    setCursor(s);
    setSel(null);
    if (playing) start(s);
  };
  const onMove = (e: React.PointerEvent) => {
    if (!drag.current) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    const s = x2s(e.clientX - r.left);
    const a = drag.current.s;
    if (Math.abs(s - a) > view.spp * 2) setSel({ a: Math.min(a, s), b: Math.max(a, s) });
  };
  const onWheel = (e: React.WheelEvent) => {
    if (!ready) return;
    const r = (e.currentTarget as HTMLElement).getBoundingClientRect();
    if (e.ctrlKey || e.metaKey) zoomAt(e.deltaY > 0 ? 1.25 : 0.8, e.clientX - r.left);
    else setView((v) => ({ ...v, start: Math.max(0, Math.min(Math.max(0, n - W * v.spp), v.start + (e.deltaX || e.deltaY) * v.spp)) }));
  };
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const prevent = (e: WheelEvent) => e.preventDefault();
    el.addEventListener("wheel", prevent, { passive: false });
    return () => el.removeEventListener("wheel", prevent);
  }, [ready]);

  const exportAudio = async () => {
    if (!n) return;
    const { a, b } = scope === "sel" && sel && sel.b > sel.a ? sel : { a: 0, b: n };
    const part = A.slice(clip, a, b);
    setBusy(fmt === "mp3" ? "Encoding MP3…" : "Writing WAV…");
    try {
      const blob = fmt === "mp3" ? await A.encodeMp3(part, kbps, (f) => setBusy(`Encoding MP3… ${Math.round(f * 100)}%`)) : A.encodeWav(part, bits);
      saveBlob(blob, `${name}${scope === "sel" ? "-selection" : "-edited"}.${fmt}`);
      toast.show(`Saved ${fmt.toUpperCase()} (${(blob.size / 1048576).toFixed(2)} MB).`);
    } catch (e) {
      toast.show(e instanceof Error ? e.message : "Export failed.");
    } finally {
      setBusy("");
    }
  };

  const selLen = sel ? (sel.b - sel.a) / clip.sr : 0;
  const pk = ready ? A.peak(clip, range().a, range().b) : 0;
  const inspector = (
    <>
      <Section title="Edit">
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={cut} title="Cut (Ctrl+X)">
            Cut
          </button>
          <button type="button" className="sbtn" onClick={copy} title="Copy (Ctrl+C)">
            Copy
          </button>
          <button type="button" className="sbtn" onClick={paste} title="Paste (Ctrl+V)">
            Paste
          </button>
          <button type="button" className="sbtn" onClick={del} title="Delete (Del)">
            Delete
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={trimTo} title="Keep only the selection (Ctrl+T)">
            Trim to selection
          </button>
          <button type="button" className="sbtn" onClick={() => apply("Silenced", A.silence)}>
            Silence
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => setSel({ a: 0, b: n })}>
            Select all
          </button>
          <button type="button" className="sbtn" onClick={insertPick.open}>
            <SI.plus size={14} /> Insert file at cursor
          </button>
        </div>
        <p className="shint">{sel && sel.b > sel.a ? `Selection ${A.fmtTime(sel.a / clip.sr)} → ${A.fmtTime(sel.b / clip.sr)} (${A.fmtTime(selLen)})` : "Drag on the waveform to select. Effects apply to the selection, or to everything if nothing is selected."}</p>
      </Section>
      <Section title="Effects">
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => apply("Faded in", A.fadeIn)}>
            Fade in
          </button>
          <button type="button" className="sbtn" onClick={() => apply("Faded out", A.fadeOut)}>
            Fade out
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => apply("Normalized to -1 dB", (c, a, b) => A.normalize(c, a, b, -1))}>
            Normalize
          </button>
          <button type="button" className="sbtn" onClick={() => apply("Reversed", A.reverse)}>
            Reverse
          </button>
        </div>
        <Slider label="Amplify" value={gainDb} min={-24} max={24} step={0.5} unit=" dB" onChange={setGainDb} />
        <button type="button" className="sbtn" onClick={() => apply(`Amplified ${gainDb > 0 ? "+" : ""}${gainDb} dB`, (c, a, b) => A.gain(c, a, b, gainDb))}>
          Apply gain {pk && 20 * Math.log10(pk) + gainDb > 0 ? "(will clip!)" : ""}
        </button>
        <Slider label="Speed (changes pitch)" value={rate} min={0.5} max={2} step={0.05} onChange={setRate} format={(v) => `${v.toFixed(2)}×`} />
        <button type="button" className="sbtn" onClick={() => apply(`Speed ${rate}×`, (c, a, b) => A.onRegion(c, a, b, (x) => A.speed(x, rate)), false)}>
          Apply speed
        </button>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => apply("Removed low rumble (80 Hz high-pass)", (c, a, b) => A.onRegion(c, a, b, (x) => A.highpass(x, 80)))}>
            Remove rumble
          </button>
          <button type="button" className="sbtn" onClick={() => apply("Removed hiss (8 kHz low-pass)", (c, a, b) => A.onRegion(c, a, b, (x) => A.lowpass(x, 8000)))}>
            Soften hiss
          </button>
        </div>
        <button type="button" className="sbtn" onClick={() => apply("Trimmed silence at the ends", (c) => A.trimSilence(c), false)}>
          Trim silence at start/end
        </button>
      </Section>
      <Section title={`Channels · ${clip.ch.length === 1 ? "mono" : clip.ch.length === 2 ? "stereo" : clip.ch.length}`}>
        <div className="sbtnrow">
          <button type="button" className="sbtn" disabled={clip.ch.length === 1} onClick={() => apply("Converted to mono", (c) => A.toMono(c))}>
            To mono
          </button>
          <button type="button" className="sbtn" disabled={clip.ch.length !== 1} onClick={() => apply("Converted to stereo", (c) => A.toStereo(c))}>
            To stereo
          </button>
          <button type="button" className="sbtn" disabled={clip.ch.length !== 2} onClick={() => apply("Swapped L/R", (c) => A.swap(c))}>
            Swap L/R
          </button>
        </div>
      </Section>
      <Section title="Shortcuts" open={false}>
        <dl className="skeys">
          {[
            ["Play / pause", "Space"],
            ["Extend selection", "Shift click"],
            ["Zoom", "Ctrl wheel"],
            ["Cut · copy · paste", "Ctrl X C V"],
            ["Delete selection", "Del"],
            ["Trim to selection", "Ctrl T"],
            ["Loop selection", "L"],
          ].map(([a, k]) => (
            <div key={a}>
              <dt>{a}</dt>
              <dd>
                {k.split(" ").map((x) => (
                  <kbd key={x}>{x}</kbd>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Section>
      <Section title="Export">
        <Seg name="Audio format" value={fmt} options={[{ value: "mp3", label: "MP3" }, { value: "wav", label: "WAV" }]} onChange={setFmt} />
        {fmt === "mp3" ? (
          <Seg name="Bitrate" value={String(kbps)} options={[96, 128, 192, 256, 320].map((k) => ({ value: String(k), label: `${k}` }))} onChange={(v) => setKbps(+v)} />
        ) : (
          <Seg name="Bit depth" value={String(bits)} options={[{ value: "16", label: "16-bit" }, { value: "24", label: "24-bit" }, { value: "32", label: "32 float" }]} onChange={(v) => setBits(+v as 16 | 24 | 32)} />
        )}
        <Seg name="Export scope" value={scope} options={[{ value: "all", label: "Whole file" }, { value: "sel", label: "Selection only" }]} onChange={setScope} />
        <p className="shint">
          Estimated size: {fmt === "mp3" ? `${(((scope === "sel" && selLen ? selLen : A.dur(clip)) * kbps) / 8 / 1024).toFixed(1)} MB` : `${(((scope === "sel" && selLen ? selLen : A.dur(clip)) * clip.sr * clip.ch.length * (bits / 8)) / 1048576).toFixed(1)} MB`}
        </p>
        <button type="button" className="sbtn sbtn--primary" onClick={exportAudio} disabled={!!busy}>
          <SI.download size={15} /> Download {fmt.toUpperCase()}
        </button>
      </Section>
    </>
  );

  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={["Drag across the waveform to select. Space plays, L loops the selection.", "Cut, copy, paste, delete or keep only the selection (Ctrl T) from the Edit section or with shortcuts.", "Effects apply to the selection, or to the whole file if nothing is selected: fade, amplify, normalise, speed and more.", "Zoom with Ctrl + and Ctrl -, and Ctrl 0 fits the whole file.", "Export WAV, MP3 or other formats from the Export section. Nothing is uploaded."]}
        tool={tool}
        ready={ready}
        inspector={inspector}
        status={
          ready && (
            <>
              <span>
                Length <b>{A.fmtTime(A.dur(clip))}</b>
              </span>
              <span>
                Cursor <b>{A.fmtTime((playing ? head : cursor) / clip.sr)}</b>
              </span>
              <span>
                Selection <b>{selLen ? A.fmtTime(selLen) : "–"}</b>
              </span>
              <span>
                <b>{(clip.sr / 1000).toFixed(1)} kHz · {clip.ch.length === 1 ? "mono" : `${clip.ch.length} ch`}</b>
              </span>
              <span>
                Peak <b>{pk ? `${(20 * Math.log10(pk)).toFixed(1)} dB` : "–"}</b>
              </span>
              {busy && <b style={{ color: "var(--acid)" }}>{busy}</b>}
            </>
          )
        }
        center={
          ready && (
            <>
              <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />
              <div className="sgroup">
                <IconBtn icon="zoomOut" label="Zoom out (Ctrl -)" onClick={() => zoomAt(2)} />
                <IconBtn icon="fit" label="Fit (Ctrl 0)" onClick={fitView} />
                <IconBtn icon="zoomIn" label="Zoom in (Ctrl +)" onClick={() => zoomAt(0.5)} />
              </div>
            </>
          )
        }
        actions={
          ready && (
            <button type="button" className="sbtn" onClick={open} title="Open another file (Ctrl+O)">
              <SI.plus size={16} /> <span className="hide-sm">Open</span>
            </button>
          )
        }
      >
        {!ready ? (
          <EmptyDrop title="Edit audio" sub="Cut, trim, fade, normalize, change speed, remove rumble and export MP3 or WAV. Video files work too: their audio is extracted." formats="MP3 · WAV · M4A · OGG · FLAC · WebM" onOpen={open} onDrop={(f) => take(f)} />
        ) : (
          <div className="ae">
            <div className="ae-transport">
              <button type="button" className="ae-play" aria-pressed={playing} data-tip={playing ? "Stop" : "Play"} data-kbd="Space" onClick={() => (playing ? stop() : start())}>
                {playing ? "Stop" : "Play"}
              </button>
              <button type="button" className="sbtn" onClick={() => { stop(); setCursor(0); setHead(0); setView((v) => ({ ...v, start: 0 })); }} aria-label="Go to start">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 5v14M18 6l-9 6 9 6z" />
                </svg>
              </button>
              <Toggle label="Loop selection (L)" checked={loop} onChange={setLoop} />
              <span className="ae-time">{A.fmtTime((playing ? head : cursor) / clip.sr)} / {A.fmtTime(A.dur(clip))}</span>
            </div>
            <div ref={wrap} className="ae-wave" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => (drag.current = null)} onWheel={onWheel}>
              <canvas ref={cv} aria-label="Waveform" />
              {sel && sel.b > sel.a && <div className="ae-sel" style={{ left: s2x(sel.a), width: Math.max(1, (sel.b - sel.a) / view.spp) }} />}
              <div className="ae-cursor" style={{ left: s2x(cursor) }} />
              {playing && <div className="ae-head" style={{ left: s2x(head) }} />}
            </div>
            <input
              type="range"
              className="ae-scroll"
              min={0}
              max={Math.max(0, n - W * view.spp)}
              value={Math.min(view.start, Math.max(0, n - W * view.spp))}
              onChange={(e) => setView({ ...view, start: +e.target.value })}
              aria-label="Scroll waveform"
              disabled={n <= W * view.spp}
            />
          </div>
        )}
        {toast.node}
      </Studio>
    </div>
  );
}
