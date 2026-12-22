"use client";

import { useEffect, useRef, useState } from "react";
import * as A from "@/components/studio/audio/engine";
import type { ToolDef } from "@/registry/types";
import { Clock, audioCtx, Chip, download, Note, Panel, Row, Stat, Stats, useDevices } from "./kit";
import { fmt, useTicker, useTitle } from "./time";

type Mode = "voice" | "screen" | "webcam";
interface Take {
  id: number;
  url: string;
  blob: Blob;
  secs: number;
  mime: string;
  at: Date;
}

const pickMime = (video: boolean) => {
  const list = video
    ? ["video/mp4;codecs=avc1,mp4a", "video/webm;codecs=vp9,opus", "video/webm;codecs=vp8,opus", "video/webm", "video/mp4"]
    : ["audio/webm;codecs=opus", "audio/ogg;codecs=opus", "audio/mp4", "audio/webm"];
  return list.find((t) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported?.(t)) ?? "";
};
const extOf = (mime: string) => (mime.includes("mp4") ? (mime.startsWith("audio") ? "m4a" : "mp4") : mime.includes("ogg") ? "ogg" : "webm");

export default function Recorder({ tool }: { tool?: ToolDef }) {
  const mode = ((tool?.params?.mode as Mode) ?? "voice") as Mode;
  const video = mode !== "voice";
  const [mic, setMic] = useState("");
  const [cam, setCam] = useState("");
  const [withMic, setWithMic] = useState(mode !== "screen");
  const [sysAudio, setSysAudio] = useState(true);
  const [quality, setQuality] = useState<"720" | "1080" | "native">("1080");
  const [proc, setProc] = useState(true);
  const [state, setState] = useState<"idle" | "rec" | "paused">("idle");
  const [err, setErr] = useState("");
  const [takes, setTakes] = useState<Take[]>([]);
  const [level, setLevel] = useState(0);
  const [busy, setBusy] = useState("");
  const [count, setCount] = useState(0);
  const mics = useDevices("audioinput", state);
  const cams = useDevices("videoinput", state);
  const stream = useRef<MediaStream | null>(null);
  const rec = useRef<MediaRecorder | null>(null);
  const preview = useRef<HTMLVideoElement>(null);
  const clock = useRef({ acc: 0, since: 0 });
  const now = useTicker(state === "rec", 10);
  const elapsed = clock.current.acc + (state === "rec" ? now - clock.current.since : 0);
  useTitle(state !== "idle" ? `● ${fmt(elapsed, false)} recording` : null);

  const cleanup = () => {
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    if (preview.current) preview.current.srcObject = null;
  };
  useEffect(() => () => cleanup(), []);

  // level meter on the recorded audio
  useEffect(() => {
    const s = stream.current;
    if (state === "idle" || !s || !s.getAudioTracks().length) return;
    const ctx = audioCtx();
    const src = ctx.createMediaStreamSource(s);
    const an = ctx.createAnalyser();
    an.fftSize = 1024;
    src.connect(an);
    const d = new Float32Array(an.fftSize);
    let raf = 0;
    const loop = () => {
      an.getFloatTimeDomainData(d);
      let pk = 0;
      for (const v of d) pk = Math.max(pk, Math.abs(v));
      setLevel(pk);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      src.disconnect();
    };
  }, [state]);

  const start = async () => {
    setErr("");
    try {
      const tracks: MediaStreamTrack[] = [];
      const audioC: MediaTrackConstraints = { deviceId: mic ? { exact: mic } : undefined, echoCancellation: proc, noiseSuppression: proc, autoGainControl: proc };
      if (mode === "screen") {
        const res = quality === "720" ? { width: { ideal: 1280 }, height: { ideal: 720 } } : quality === "1080" ? { width: { ideal: 1920 }, height: { ideal: 1080 } } : {};
        const ds = await navigator.mediaDevices.getDisplayMedia({ video: { frameRate: { ideal: 30 }, ...res }, audio: sysAudio, ...({ selfBrowserSurface: "exclude", systemAudio: sysAudio ? "include" : "exclude" } as object) });
        tracks.push(...ds.getVideoTracks());
        const sys = ds.getAudioTracks();
        let micS: MediaStream | null = null;
        if (withMic) micS = await navigator.mediaDevices.getUserMedia({ audio: audioC });
        // mix system audio + mic into one track so both are recorded
        if (sys.length && micS) {
          const ctx = audioCtx();
          const dst = ctx.createMediaStreamDestination();
          ctx.createMediaStreamSource(new MediaStream(sys)).connect(dst);
          ctx.createMediaStreamSource(micS).connect(dst);
          tracks.push(...dst.stream.getAudioTracks(), ...sys, ...micS.getAudioTracks());
        } else tracks.push(...sys, ...(micS?.getAudioTracks() ?? []));
        ds.getVideoTracks()[0].addEventListener("ended", () => rec.current?.state !== "inactive" && rec.current?.stop());
      } else if (mode === "webcam") {
        const s = await navigator.mediaDevices.getUserMedia({ video: { deviceId: cam ? { exact: cam } : undefined, width: { ideal: quality === "720" ? 1280 : 1920 }, height: { ideal: quality === "720" ? 720 : 1080 } }, audio: withMic ? audioC : false });
        tracks.push(...s.getTracks());
      } else {
        const s = await navigator.mediaDevices.getUserMedia({ audio: audioC });
        tracks.push(...s.getTracks());
      }
      // record video + only the first (mixed) audio track
      const recTracks = [...tracks.filter((t) => t.kind === "video"), ...tracks.filter((t) => t.kind === "audio").slice(0, 1)];
      const all = new MediaStream(tracks);
      stream.current = all;
      const recStream = new MediaStream(recTracks);
      if (preview.current && video) {
        preview.current.srcObject = new MediaStream(recTracks.filter((t) => t.kind === "video"));
        void preview.current.play().catch(() => {});
      }
      // 3-2-1 countdown for screen/webcam
      if (video) {
        for (let c = 3; c > 0; c--) {
          setCount(c);
          await new Promise((r) => setTimeout(r, 700));
        }
        setCount(0);
      }
      const mime = pickMime(video && recTracks.some((t) => t.kind === "video"));
      const r = new MediaRecorder(recStream, { ...(mime ? { mimeType: mime } : {}), ...(video ? { videoBitsPerSecond: quality === "720" ? 4_000_000 : 8_000_000 } : { audioBitsPerSecond: 128_000 }) });
      const chunks: Blob[] = [];
      r.ondataavailable = (e) => e.data.size && chunks.push(e.data);
      r.onstop = () => {
        const type = r.mimeType || mime || (video ? "video/webm" : "audio/webm");
        const blob = new Blob(chunks, { type });
        const secs = (clock.current.acc + (clock.current.since ? performance.now() - clock.current.since : 0)) / 1000;
        if (blob.size) setTakes((t) => [{ id: Date.now(), url: URL.createObjectURL(blob), blob, secs, mime: type, at: new Date() }, ...t]);
        clock.current = { acc: 0, since: 0 };
        cleanup();
        setState("idle");
      };
      r.start(1000);
      rec.current = r;
      clock.current = { acc: 0, since: performance.now() };
      setState("rec");
    } catch (e) {
      cleanup();
      const n = (e as Error).name;
      setCount(0);
      setErr(n === "NotAllowedError" ? "Permission was denied (or the share picker was cancelled). Allow access and try again." : n === "NotFoundError" ? "No suitable device found." : n === "NotReadableError" ? "The device is in use by another app." : `Couldn't start recording (${n || (e as Error).message}).`);
    }
  };
  const stop = () => {
    if (rec.current && rec.current.state !== "inactive") {
      if (state === "rec") clock.current.acc += performance.now() - clock.current.since;
      clock.current.since = 0;
      rec.current.stop();
    }
  };
  const pause = () => {
    const r = rec.current;
    if (!r) return;
    if (r.state === "recording") {
      r.pause();
      clock.current.acc += performance.now() - clock.current.since;
      clock.current.since = 0;
      setState("paused");
    } else if (r.state === "paused") {
      r.resume();
      clock.current.since = performance.now();
      setState("rec");
    }
  };
  const convert = async (t: Take, to: "mp3" | "wav") => {
    setBusy(`Converting to ${to.toUpperCase()}…`);
    try {
      const c = await A.decode(t.blob);
      const b = to === "mp3" ? await A.encodeMp3(c, 128) : A.encodeWav(c);
      download(b, `${mode}-recording-${t.at.toISOString().slice(0, 19).replace(/[:T]/g, "-")}.${to}`);
    } catch {
      setErr("This recording's audio couldn't be converted in this browser. Download the original instead.");
    } finally {
      setBusy("");
    }
  };

  const supported = typeof window === "undefined" || (typeof MediaRecorder !== "undefined" && (mode !== "screen" || !!navigator.mediaDevices?.getDisplayMedia));
  return (
    <div className="rc">
      <Panel label="Recorder">
        {!supported && <Note tone="warn">{mode === "screen" ? "Screen recording isn't available in this browser (most phones can't share their screen with a web page). Use Chrome, Edge or Firefox on a computer." : "Recording isn't supported in this browser."}</Note>}
        {state === "idle" && (
          <>
            <Row>
              {(mode !== "screen" || withMic) && (
                <select className="tk-select" value={mic} onChange={(e) => setMic(e.target.value)} aria-label="Microphone">
                  <option value="">Default microphone</option>
                  {mics.map((d, i) => (
                    <option key={d.deviceId || i} value={d.deviceId}>
                      {d.label || `Microphone ${i + 1}`}
                    </option>
                  ))}
                </select>
              )}
              {mode === "webcam" && (
                <select className="tk-select" value={cam} onChange={(e) => setCam(e.target.value)} aria-label="Camera">
                  <option value="">Default camera</option>
                  {cams.map((d, i) => (
                    <option key={d.deviceId || i} value={d.deviceId}>
                      {d.label || `Camera ${i + 1}`}
                    </option>
                  ))}
                </select>
              )}
              {video && <Chip label="Quality" value={quality} onChange={setQuality} options={[{ value: "720", label: "720p" }, { value: "1080", label: "1080p" }, ...(mode === "screen" ? [{ value: "native" as const, label: "Native" }] : [])]} />}
            </Row>
            <Row>
              {mode === "screen" && (
                <label className="kb-cap">
                  <input type="checkbox" checked={sysAudio} onChange={(e) => setSysAudio(e.target.checked)} /> Tab / system audio
                </label>
              )}
              {video && (
                <label className="kb-cap">
                  <input type="checkbox" checked={withMic} onChange={(e) => setWithMic(e.target.checked)} /> Microphone
                </label>
              )}
              {(mode === "voice" || withMic) && (
                <label className="kb-cap">
                  <input type="checkbox" checked={proc} onChange={(e) => setProc(e.target.checked)} /> Noise suppression
                </label>
              )}
            </Row>
          </>
        )}
        {video && (
          <div className="wc-stage rc-stage" data-live={state !== "idle"}>
            <video ref={preview} playsInline muted style={{ transform: mode === "webcam" ? "scaleX(-1)" : undefined }} aria-label="Recording preview" />
            {state === "idle" && !count && <span className="wc-empty">{mode === "screen" ? "You'll choose a screen, window or tab after pressing Record." : "Camera starts when you press Record."}</span>}
            {count > 0 && <b className="rc-count">{count}</b>}
          </div>
        )}
        <div className="rc-main">
          <span className="rc-dot" data-state={state} aria-hidden="true" />
          <b className="rc-time"><Clock>{fmt(elapsed, false)}</Clock></b>
          <div className="rc-level" aria-hidden="true">
            <i style={{ width: `${Math.min(100, Math.sqrt(level) * 100)}%` }} />
          </div>
        </div>
        <Row>
          {state === "idle" ? (
            <button type="button" className="tg-play rc-rec" onClick={start} disabled={!supported || count > 0}>
              ● Record
            </button>
          ) : (
            <>
              <button type="button" className="tg-play" aria-pressed onClick={stop}>
                ■ Stop
              </button>
              <button type="button" className="btn btn--ghost" onClick={pause}>
                {state === "paused" ? "Resume" : "Pause"}
              </button>
            </>
          )}
        </Row>
        {err && <Note tone="warn">{err}</Note>}
        {busy && <Note>{busy}</Note>}
      </Panel>
      {takes.length > 0 && (
        <Panel label="Recordings">
          <ul className="rc-takes">
            {takes.map((t, i) => (
              <li key={t.id}>
                <div className="rc-take__head">
                  <b>Take {takes.length - i}</b>
                  <span>
                    {fmt(t.secs * 1000, false)} · {(t.blob.size / 1048576).toFixed(2)} MB · {extOf(t.mime).toUpperCase()} · {t.at.toLocaleTimeString()}
                  </span>
                </div>
                {video ? <video src={t.url} controls playsInline className="rc-player" /> : <audio src={t.url} controls className="mt-audio" />}
                <Row>
                  <button type="button" className="btn btn--primary btn--sm" onClick={() => download(t.blob, `${mode}-recording-${t.at.toISOString().slice(0, 19).replace(/[:T]/g, "-")}.${extOf(t.mime)}`)}>
                    Download .{extOf(t.mime)}
                  </button>
                  <button type="button" className="btn btn--ghost btn--sm" onClick={() => convert(t, "mp3")} disabled={!!busy}>
                    {video ? "Audio as MP3" : "As MP3"}
                  </button>
                  {!video && (
                    <button type="button" className="btn btn--ghost btn--sm" onClick={() => convert(t, "wav")} disabled={!!busy}>
                      As WAV
                    </button>
                  )}
                  <button type="button" className="btn btn--quiet btn--sm" onClick={() => { URL.revokeObjectURL(t.url); setTakes((x) => x.filter((y) => y.id !== t.id)); }}>
                    Delete
                  </button>
                </Row>
              </li>
            ))}
          </ul>
          <Stats>
            <Stat label="Takes" value={takes.length} />
            <Stat label="Total length" value={fmt(takes.reduce((s, t) => s + t.secs, 0) * 1000, false)} />
          </Stats>
          <Note>Recordings live only in this tab&apos;s memory until you download them. Closing the tab discards them.</Note>
        </Panel>
      )}
    </div>
  );
}
