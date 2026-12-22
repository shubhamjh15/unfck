"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "./tools.css";

/** Bordered work surface for interactive tools. */
export function Panel({ children, className = "", label }: { children: React.ReactNode; className?: string; label?: string }) {
  return (
    <section className={`tk-panel ${className}`} aria-label={label}>
      {children}
    </section>
  );
}

export function Stat({ label, value, unit, big }: { label: string; value: React.ReactNode; unit?: string; big?: boolean }) {
  return (
    <div className={`tk-stat${big ? " tk-stat--big" : ""}`}>
      <span>{label}</span>
      <b>
        {value}
        {unit && <em>{unit}</em>}
      </b>
    </div>
  );
}

/** Digits that don't jitter, with normal-width separators (Schibsted's tabular set also widens the colon and the point). */
export function Clock({ children }: { children: string }) {
  return (
    <>
      {children.split(/([:.])/).map((p, k) => (k % 2 ? <i key={k} className="clk-sep">{p}</i> : p))}
    </>
  );
}

export function Stats({ children }: { children: React.ReactNode }) {
  return <div className="tk-stats">{children}</div>;
}

export function Row({ children, wrap = true }: { children: React.ReactNode; wrap?: boolean }) {
  return <div className="tk-row" style={{ flexWrap: wrap ? "wrap" : "nowrap" }}>{children}</div>;
}

export function Chip<T extends string | number>({ value, options, onChange, label }: { value: T; options: { value: T; label: React.ReactNode }[]; onChange: (v: T) => void; label: string }) {
  return (
    <div className="tk-chips" role="radiogroup" aria-label={label}>
      {options.map((o) => (
        <button key={String(o.value)} type="button" role="radio" aria-checked={o.value === value} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

export function Range({ label, value, min, max, step = 1, onChange, unit = "", fmt }: { label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string; fmt?: (v: number) => string }) {
  return (
    <label className="tk-range">
      <span>
        {label}
        <output>{fmt ? fmt(value) : `${value}${unit}`}</output>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(+e.target.value)} aria-label={label} style={{ "--p": `${((value - min) / (max - min)) * 100}%` } as React.CSSProperties} />
    </label>
  );
}

export function Note({ children, tone = "info" }: { children: React.ReactNode; tone?: "info" | "warn" | "ok" }) {
  return <p className={`tk-note tk-note--${tone}`}>{children}</p>;
}

/** Ask for a media stream with friendly errors. */
export function useMedia() {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [error, setError] = useState("");
  const ref = useRef<MediaStream | null>(null);
  const stop = useCallback(() => {
    ref.current?.getTracks().forEach((t) => t.stop());
    ref.current = null;
    setStream(null);
  }, []);
  const start = useCallback(
    async (c: MediaStreamConstraints) => {
      setError("");
      stop();
      try {
        if (!navigator.mediaDevices?.getUserMedia) throw Object.assign(new Error(""), { name: "NotSupported" });
        const s = await navigator.mediaDevices.getUserMedia(c);
        ref.current = s;
        setStream(s);
        return s;
      } catch (e) {
        const n = (e as Error).name;
        setError(
          n === "NotAllowedError"
            ? "Permission was denied. Allow access in your browser's address bar (the camera/mic icon), then try again."
            : n === "NotFoundError" || n === "OverconstrainedError"
              ? "No matching device was found. Check it's plugged in and not disabled."
              : n === "NotReadableError"
                ? "The device is busy. Close other apps or tabs using it (Zoom, Meet, OBS…) and try again."
                : n === "NotSupported"
                  ? "This browser can't access media devices here. Use a recent Chrome, Edge, Firefox or Safari over HTTPS."
                  : `Couldn't start the device (${n || "unknown error"}).`,
        );
        return null;
      }
    },
    [stop],
  );
  useEffect(() => stop, [stop]);
  return { stream, error, start, stop };
}

export function useDevices(kind: MediaDeviceKind, refresh: unknown) {
  const [list, setList] = useState<MediaDeviceInfo[]>([]);
  useEffect(() => {
    const load = () => navigator.mediaDevices?.enumerateDevices().then((d) => setList(d.filter((x) => x.kind === kind))).catch(() => {});
    load();
    navigator.mediaDevices?.addEventListener?.("devicechange", load);
    return () => navigator.mediaDevices?.removeEventListener?.("devicechange", load);
  }, [kind, refresh]);
  return list;
}

/** Shared AudioContext (created on first user gesture). */
let actx: AudioContext | null = null;
export function audioCtx() {
  if (!actx || actx.state === "closed") actx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
  if (actx.state === "suspended") void actx.resume();
  return actx;
}

export function download(blob: Blob, name: string) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/** Persist a small preference in localStorage (opt-in features only). */
export function useStored<T>(key: string, init: T) {
  const [v, setV] = useState<T>(init);
  useEffect(() => {
    try {
      const s = localStorage.getItem(key);
      if (s) setV(JSON.parse(s));
    } catch {
      /* ignore */
    }
  }, [key]);
  const set = useCallback(
    (n: T) => {
      setV(n);
      try {
        localStorage.setItem(key, JSON.stringify(n));
      } catch {
        /* ignore */
      }
    },
    [key],
  );
  return [v, set] as const;
}
