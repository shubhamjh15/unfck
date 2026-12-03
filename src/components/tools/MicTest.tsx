"use client";

import { useEffect, useRef, useState } from "react";
import { audioCtx, download, Note, Panel, Row, Stat, Stats, useDevices, useMedia } from "./kit";

const db = (v: number) => (v > 0 ? 20 * Math.log10(v) : -Infinity);

export default function MicTest() {
  const { stream, error, start, stop } = useMedia();
  const devices = useDevices("audioinput", stream);
  const [dev, setDev] = useState("");
  const [proc, setProc] = useState(true);
  const [level, setLevel] = useState({ rms: -Infinity, peak: -Infinity, hold: -Infinity, clip: false });
  const [rec, setRec] = useState<{ state: "idle" | "rec"; url: string | null; blob: Blob | null; secs: number }>({ state: "idle", url: null, blob: null, secs: 0 });
  const wave = useRef<HTMLCanvasElement>(null);
  const spec = useRef<HTMLCanvasElement>(null);
  const mr = useRef<MediaRecorder | null>(null);
  const holdT = useRef(0);
  const track = stream?.getAudioTracks()[0];
  const settings = track?.getSettings();

  const go = () =>
    start({ audio: { deviceId: dev ? { exact: dev } : undefined, echoCancellation: proc, noiseSuppression: proc, autoGainControl: proc } });

  useEffect(() => {
    if (!stream) return;
    const ctx = audioCtx();
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser();
    an.fftSize = 2048;
    an.smoothingTimeConstant = 0.6;
    src.connect(an);
    const td = new Float32Array(an.fftSize);
    const fd = new Uint8Array(an.frequencyBinCount);
    let raf = 0;
    let hold = -Infinity;
    const loop = () => {
      an.getFloatTimeDomainData(td);
      an.getByteFrequencyData(fd);
      let sum = 0,
        pk = 0;
      for (const v of td) {
        sum += v * v;
        pk = Math.max(pk, Math.abs(v));
      }
      const rms = db(Math.sqrt(sum / td.length));
      const peak = db(pk);
      const now = performance.now();
      if (peak > hold || now - holdT.current > 1500) {
        hold = peak;
        holdT.current = now;
      }
      setLevel({ rms, peak, hold, clip: pk >= 0.99 });
      // waveform
      const w = wave.current;
      if (w) {
        const x = w.getContext("2d")!;
        const W = (w.width = w.clientWidth * 2),
          H = (w.height = w.clientHeight * 2);
        x.clearRect(0, 0, W, H);
        x.strokeStyle = "#2c2c28";
        x.beginPath();
        x.moveTo(0, H / 2);
        x.lineTo(W, H / 2);
        x.stroke();
        x.strokeStyle = "#e11d2a";
        x.lineWidth = 2.5;
        x.beginPath();
        for (let i = 0; i < td.length; i++) {
          const X = (i / td.length) * W,
            Y = H / 2 - td[i] * H * 0.45;
          if (i) x.lineTo(X, Y);
          else x.moveTo(X, Y);
        }
        x.stroke();
      }
      // spectrum (log frequency axis)
      const s = spec.current;
      if (s) {
        const x = s.getContext("2d")!;
        const W = (s.width = s.clientWidth * 2),
          H = (s.height = s.clientHeight * 2);
        x.clearRect(0, 0, W, H);
        const nyq = ctx.sampleRate / 2;
        const bars = 96;
        for (let b = 0; b < bars; b++) {
          const f0 = 30 * Math.pow(nyq / 30, b / bars),
            f1 = 30 * Math.pow(nyq / 30, (b + 1) / bars);
          const i0 = Math.floor((f0 / nyq) * fd.length),
            i1 = Math.max(i0 + 1, Math.floor((f1 / nyq) * fd.length));
          let m = 0;
          for (let i = i0; i < i1 && i < fd.length; i++) m = Math.max(m, fd[i]);
          const h = (m / 255) * H;
          x.fillStyle = `rgba(225, 29, 42,${0.35 + (m / 255) * 0.65})`;
          x.fillRect((b / bars) * W + 1, H - h, W / bars - 2, h);
        }
        x.fillStyle = "#8a867c";
        x.font = "20px monospace";
        for (const f of [100, 1000, 10000]) x.fillText(f >= 1000 ? `${f / 1000}k` : String(f), (Math.log(f / 30) / Math.log(nyq / 30)) * W + 4, 22);
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      src.disconnect();
    };
  }, [stream]);

  useEffect(() => {
    if (rec.state !== "rec") return;
    const t = setInterval(() => setRec((r) => ({ ...r, secs: r.secs + 0.1 })), 100);
    return () => clearInterval(t);
  }, [rec.state]);

  const record = () => {
    if (!stream) return;
    const types = ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4", "audio/webm"];
    const mime = types.find((t) => MediaRecorder.isTypeSupported?.(t)) ?? "";
    const m = new MediaRecorder(stream, mime ? { mimeType: mime } : undefined);
    const chunks: Blob[] = [];
    m.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    m.onstop = () => {
      const blob = new Blob(chunks, { type: m.mimeType || "audio/webm" });
      setRec((r) => {
        if (r.url) URL.revokeObjectURL(r.url);
        return { state: "idle", url: URL.createObjectURL(blob), blob, secs: r.secs };
      });
    };
    m.start(200);
    mr.current = m;
    setRec((r) => ({ ...r, state: "rec", secs: 0 }));
  };
  const meterPct = (v: number) => Math.max(0, Math.min(100, ((v + 60) / 60) * 100));
  const verdict = !stream ? "" : level.peak < -55 ? "No sound detected: check the right mic is selected and not muted." : level.clip ? "Clipping: too loud. Lower the input gain." : level.rms < -45 ? "Very quiet. Speak closer or raise the input gain." : "Working. Your microphone is picking up sound.";

  return (
    <div className="mt">
      <Panel label="Microphone">
        <Row>
          <select className="tk-select" value={dev} onChange={(e) => setDev(e.target.value)} aria-label="Microphone">
            <option value="">Default microphone</option>
            {devices.map((d, i) => (
              <option key={d.deviceId || i} value={d.deviceId}>
                {d.label || `Microphone ${i + 1}`}
              </option>
            ))}
          </select>
          <label className="kb-cap">
            <input type="checkbox" checked={proc} onChange={(e) => setProc(e.target.checked)} /> Noise suppression & echo cancel
          </label>
          {!stream ? (
            <button type="button" className="btn btn--primary" onClick={go}>
              Start microphone
            </button>
          ) : (
            <>
              <button type="button" className="btn btn--ghost" onClick={go}>
                Apply
              </button>
              <button type="button" className="btn btn--ghost" onClick={stop}>
                Stop
              </button>
            </>
          )}
        </Row>
        {error && <Note tone="warn">{error}</Note>}
        {stream && <Note tone={level.peak < -55 || level.clip || level.rms < -45 ? "warn" : "ok"}>{verdict}</Note>}
        <div className="mt-meter" aria-label="Input level" role="meter" aria-valuemin={-60} aria-valuemax={0} aria-valuenow={Math.round(Math.max(-60, level.rms))}>
          <i style={{ width: `${meterPct(level.rms)}%` }} />
          <b style={{ left: `${meterPct(level.hold)}%` }} />
          <span>-60</span>
          <span>-40</span>
          <span>-20</span>
          <span>0 dB</span>
        </div>
        <canvas ref={wave} className="tk-canvas mt-wave" aria-label="Waveform" />
        <canvas ref={spec} className="tk-canvas mt-spec" aria-label="Frequency spectrum" />
        <Stats>
          <Stat label="RMS level" value={Number.isFinite(level.rms) ? level.rms.toFixed(1) : "–"} unit="dBFS" />
          <Stat label="Peak" value={Number.isFinite(level.peak) ? level.peak.toFixed(1) : "–"} unit="dBFS" />
          <Stat label="Sample rate" value={settings?.sampleRate ? (settings.sampleRate / 1000).toFixed(1) : stream ? (audioCtx().sampleRate / 1000).toFixed(1) : "–"} unit="kHz" />
          <Stat label="Channels" value={settings?.channelCount ?? "–"} />
          <Stat label="Echo cancel" value={settings ? (settings.echoCancellation ? "On" : "Off") : "–"} />
          <Stat label="Device" value={track?.label || "–"} />
        </Stats>
      </Panel>
      <Panel label="Record and play back">
        <Row>
          {rec.state === "rec" ? (
            <button type="button" className="btn btn--primary" onClick={() => mr.current?.stop()}>
              Stop recording ({rec.secs.toFixed(1)}s)
            </button>
          ) : (
            <button type="button" className="btn btn--primary" disabled={!stream} onClick={record}>
              Record a test clip
            </button>
          )}
          {rec.url && <audio src={rec.url} controls className="mt-audio" />}
          {rec.blob && (
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => download(rec.blob!, `mic-test.${rec.blob!.type.includes("mp4") ? "m4a" : rec.blob!.type.includes("ogg") ? "ogg" : "webm"}`)}>
              Download
            </button>
          )}
        </Row>
        <Note>Recordings stay in this tab. Listen back on headphones to judge noise, echo and clarity.</Note>
      </Panel>
    </div>
  );
}
