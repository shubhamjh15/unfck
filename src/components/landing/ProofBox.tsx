"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";
import { downloadBlob } from "@/runtime/download";
import { bytes } from "@/runtime/format";

type Result = { url: string; blob: Blob; name: string; before: number; after: number; ms: number; requests: number };

/**
 * Live proof of the privacy claim. Drop an image: it's converted to WebP right
 * here, and we count every network request the page makes while it works.
 * The engine is loaded BEFORE timing starts, so the count is honest: it's the
 * number of requests your file caused, measured with PerformanceObserver.
 */
export function ProofBox({ imageCount }: { imageCount: number }) {
  const [over, setOver] = useState(false);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [res, setRes] = useState<Result | null>(null);
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => () => {
    if (res) URL.revokeObjectURL(res.url);
  }, [res]);

  async function handle(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/") && !/\.(heic|heif|avif|jfif)$/i.test(file.name)) {
      setErr("That's not an image. Try a photo or screenshot; the full toolbox handles PDFs, audio and more.");
      return;
    }
    setErr(null);
    setBusy(true);
    try {
      const { processors } = await import("@/processors/image");
      // measurement window starts after the engine is loaded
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
      if (res) URL.revokeObjectURL(res.url);
      setRes({ url: URL.createObjectURL(f.blob), blob: f.blob, name: f.name, before: file.size, after: f.blob.size, ms, requests });
    } catch (e) {
      setErr((e as Error).message || "Couldn't convert that image in this browser.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="pbox"
      data-over={over}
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
      {res ? (
        <div className="pbox__done">
          <div className="pbox__img">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={res.url} alt="Your image, converted to WebP on this device" />
            <div className="pbox__actions">
              <button type="button" className="btn btn--primary btn--sm" onClick={() => downloadBlob(res.blob, res.name)}>
                <I.download size={16} /> Download
              </button>
              <button type="button" className="btn btn--ghost btn--sm" style={{ background: "var(--ink)" }} onClick={() => input.current?.click()}>
                Another
              </button>
            </div>
          </div>
          <dl className="pbox__stats" aria-live="polite">
            <div>
              <dt>Before</dt>
              <dd>{bytes(res.before)}</dd>
            </div>
            <div>
              <dt>WebP</dt>
              <dd>{bytes(res.after)}</dd>
            </div>
            <div>
              <dt>Time</dt>
              <dd>{res.ms < 1000 ? `${Math.round(res.ms)} ms` : `${(res.ms / 1000).toFixed(1)} s`}</dd>
            </div>
            <div className={res.requests === 0 ? "zero" : ""}>
              <dt>Network requests</dt>
              <dd>{res.requests}</dd>
            </div>
          </dl>
        </div>
      ) : (
        <div className="pbox__idle">
          <span className="drop__glyph" style={{ width: 64, height: 64 }}>
            <I.upload size={28} />
          </span>
          <p className="pbox__big">{busy ? "Converting…" : over ? "Drop it." : "Prove it. Drop a photo."}</p>
          <p>We'll convert it to WebP right here and count every network request the page makes while it works.</p>
          <button type="button" className="btn btn--ghost" onClick={() => input.current?.click()} disabled={busy}>
            Choose an image
          </button>
          {err && (
            <p role="alert" style={{ color: "var(--danger)", fontSize: "0.88rem" }}>
              {err}
            </p>
          )}
          <p style={{ fontSize: "0.8rem", color: "var(--bone-3)" }}>
            Want more than WebP? <Link href="/categories/image">{imageCount} image tools</Link>.
          </p>
        </div>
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
