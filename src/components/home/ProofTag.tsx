"use client";

import { useEffect, useRef, useState } from "react";
import { downloadBlob } from "@/runtime/download";
import { bytes } from "@/runtime/format";

type Result = { url: string; blob: Blob; name: string; before: number; after: number; ms: number; requests: number };

/**
 * "Exhibit A": live proof of the privacy claim, drawn as an evidence tag.
 * Drop an image: it's converted to WebP here and every network request the
 * page makes meanwhile is counted with PerformanceObserver. The engine loads
 * BEFORE the window opens, so the number is the requests your file caused.
 */
export function ProofTag() {
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<Result | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (res) URL.revokeObjectURL(res.url);
    },
    [res],
  );

  async function handle(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/") && !/\.(heic|heif|avif|jfif)$/i.test(file.name)) {
      setErr("That's not an image. Try a photo or a screenshot.");
      return;
    }
    setErr(null);
    setBusy(true);
    try {
      const { processors } = await import("@/processors/image");
      let requests = 0;
      const po = new PerformanceObserver((list) => {
        requests += list.getEntries().length;
      });
      po.observe({ type: "resource", buffered: false });
      const t0 = performance.now();
      const out = await processors.convert({ files: [file] }, { quality: 80 }, { signal: new AbortController().signal, progress: () => {}, params: { to: "webp" } });
      const ms = performance.now() - t0;
      await new Promise((r) => setTimeout(r, 50));
      po.disconnect();
      const f = out.files![0];
      setRes({ url: URL.createObjectURL(f.blob), blob: f.blob, name: f.name, before: file.size, after: f.blob.size, ms, requests });
    } catch (e) {
      setErr((e as Error).message || "Couldn't convert that image in this browser.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="tag paper"
      data-over={over}
      data-done={!!res}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        handle(e.dataTransfer.files[0]);
      }}
    >
      <span className="tag__hole" aria-hidden="true" />
      <span className="tag__string" aria-hidden="true" />
      <p className="tag__kicker">
        <span className="stamp">Exhibit A</span>
        <span>Case: your file vs. the cloud</span>
      </p>
      {res ? (
        <>
          <div className="tag__img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={res.url} alt="Your image, converted to WebP on this device" />
          </div>
          <dl className="tag__facts" aria-live="polite">
            <div>
              <dt>Before</dt>
              <dd>{bytes(res.before)}</dd>
            </div>
            <div>
              <dt>After (WebP)</dt>
              <dd>{bytes(res.after)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{res.ms < 1000 ? `${Math.round(res.ms)} ms` : `${(res.ms / 1000).toFixed(1)} s`}</dd>
            </div>
            <div className="tag__req" data-zero={res.requests === 0}>
              <dt>Network requests</dt>
              <dd>{res.requests}</dd>
            </div>
          </dl>
          <div className="tag__actions">
            <button type="button" className="tag__btn tag__btn--go" onClick={() => downloadBlob(res.blob, res.name)}>
              Download it
            </button>
            <button type="button" className="tag__btn" onClick={() => input.current?.click()}>
              Another
            </button>
          </div>
        </>
      ) : (
        <>
          <p className="tag__big">{busy ? "Converting…" : over ? "Drop it." : "Don't trust us. Test us."}</p>
          <p className="tag__body">Drop a photo here. It gets converted to WebP in this tab while we count every network request the page makes.</p>
          <button type="button" className="tag__btn tag__btn--go" onClick={() => input.current?.click()} disabled={busy}>
            {busy ? "Working…" : "Choose a photo"}
          </button>
          {err && (
            <p role="alert" className="tag__err">
              {err}
            </p>
          )}
        </>
      )}
      <input
        ref={input}
        type="file"
        accept="image/*,.heic,.heif,.avif"
        hidden
        onChange={(e) => {
          handle(e.target.files?.[0]);
          e.target.value = "";
        }}
      />
    </div>
  );
}
