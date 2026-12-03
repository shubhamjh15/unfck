"use client";

import { useEffect, useRef, useState } from "react";
import { Chip, download, Note, Panel, Row, Stat, Stats, useDevices, useMedia } from "./kit";

const RES = [
  { id: "auto", label: "Auto" },
  { id: "480", label: "480p", w: 640, h: 480 },
  { id: "720", label: "720p", w: 1280, h: 720 },
  { id: "1080", label: "1080p", w: 1920, h: 1080 },
  { id: "1440", label: "1440p", w: 2560, h: 1440 },
  { id: "2160", label: "4K", w: 3840, h: 2160 },
];

export default function WebcamTest() {
  const { stream, error, start, stop } = useMedia();
  const devices = useDevices("videoinput", stream);
  const [dev, setDev] = useState("");
  const [res, setRes] = useState("auto");
  const [mirror, setMirror] = useState(true);
  const [grid, setGrid] = useState(false);
  const [fps, setFps] = useState(0);
  const [dims, setDims] = useState({ w: 0, h: 0 });
  const [shots, setShots] = useState<{ url: string; blob: Blob }[]>([]);
  const video = useRef<HTMLVideoElement>(null);
  const track = stream?.getVideoTracks()[0];
  const s = track?.getSettings();
  const caps = (track as MediaStreamTrack & { getCapabilities?: () => MediaTrackCapabilities })?.getCapabilities?.();

  const go = () => {
    const r = RES.find((x) => x.id === res)!;
    return start({ video: { deviceId: dev ? { exact: dev } : undefined, ...(r.w ? { width: { ideal: r.w }, height: { ideal: r.h } } : {}), frameRate: { ideal: 60 } }, audio: false });
  };

  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.srcObject = stream;
    if (!stream) return;
    v.play().catch(() => {});
    let frames = 0,
      t0 = performance.now(),
      alive = true;
    const vv = v as HTMLVideoElement & { requestVideoFrameCallback?: (cb: () => void) => number };
    const tick = () => {
      if (!alive) return;
      frames++;
      const t = performance.now();
      if (t - t0 >= 1000) {
        setFps(Math.round((frames * 1000) / (t - t0)));
        frames = 0;
        t0 = t;
      }
      setDims((d) => (d.w !== v.videoWidth || d.h !== v.videoHeight ? { w: v.videoWidth, h: v.videoHeight } : d));
      if (vv.requestVideoFrameCallback) vv.requestVideoFrameCallback(tick);
      else requestAnimationFrame(tick);
    };
    if (vv.requestVideoFrameCallback) vv.requestVideoFrameCallback(tick);
    else requestAnimationFrame(tick);
    return () => {
      alive = false;
    };
  }, [stream]);

  const snap = () => {
    const v = video.current;
    if (!v || !v.videoWidth) return;
    const c = document.createElement("canvas");
    c.width = v.videoWidth;
    c.height = v.videoHeight;
    const x = c.getContext("2d")!;
    if (mirror) {
      x.translate(c.width, 0);
      x.scale(-1, 1);
    }
    x.drawImage(v, 0, 0);
    c.toBlob((b) => b && setShots((s) => [{ url: URL.createObjectURL(b), blob: b }, ...s].slice(0, 8)), "image/png");
  };

  return (
    <div className="wc">
      <Panel label="Webcam">
        <Row>
          <select className="tk-select" value={dev} onChange={(e) => setDev(e.target.value)} aria-label="Camera">
            <option value="">Default camera</option>
            {devices.map((d, i) => (
              <option key={d.deviceId || i} value={d.deviceId}>
                {d.label || `Camera ${i + 1}`}
              </option>
            ))}
          </select>
          <Chip label="Resolution" value={res} onChange={setRes} options={RES.map((r) => ({ value: r.id, label: r.label }))} />
          {!stream ? (
            <button type="button" className="btn btn--primary" onClick={go}>
              Start camera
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
        <div className="wc-stage">
          <video ref={video} playsInline muted style={{ transform: mirror ? "scaleX(-1)" : undefined }} aria-label="Camera preview" />
          {grid && <i className="wc-grid" aria-hidden="true" />}
          {!stream && <span className="wc-empty">Camera is off. Nothing is recorded or sent anywhere.</span>}
        </div>
        <Row>
          <label className="kb-cap">
            <input type="checkbox" checked={mirror} onChange={(e) => setMirror(e.target.checked)} /> Mirror
          </label>
          <label className="kb-cap">
            <input type="checkbox" checked={grid} onChange={(e) => setGrid(e.target.checked)} /> Rule-of-thirds grid
          </label>
          <button type="button" className="btn btn--primary btn--sm" disabled={!stream} onClick={snap}>
            Take snapshot
          </button>
        </Row>
        <Stats>
          <Stat big label="Resolution" value={dims.w ? `${dims.w}×${dims.h}` : "–"} />
          <Stat label="Frame rate" value={stream ? fps : "–"} unit="fps" />
          <Stat label="Requested fps" value={s?.frameRate ? Math.round(s.frameRate) : "–"} />
          <Stat label="Aspect" value={dims.w ? (dims.w / dims.h).toFixed(3) : "–"} />
          <Stat label="Max supported" value={caps?.width && "max" in caps.width ? `${caps.width.max}×${(caps.height as { max?: number })?.max}` : "–"} />
          <Stat label="Facing" value={s?.facingMode ?? "–"} />
          <Stat label="Device" value={track?.label || "–"} />
        </Stats>
        <Note>Low frame rate in a dim room is normal: many webcams lengthen exposure (and drop to 15–20 fps) when there isn&apos;t enough light.</Note>
      </Panel>
      {shots.length > 0 && (
        <Panel label="Snapshots">
          <div className="wc-shots">
            {shots.map((s, i) => (
              <button key={s.url} type="button" onClick={() => download(s.blob, `webcam-${i + 1}.png`)} title="Download">
                <img src={s.url} alt={`Snapshot ${i + 1}`} />
              </button>
            ))}
          </div>
          <Note>Click a snapshot to download it as PNG.</Note>
        </Panel>
      )}
    </div>
  );
}
