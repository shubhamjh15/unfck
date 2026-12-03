import type { Capability } from "@/registry/types";

/**
 * Browser capability detection (PRD \u00a77.4). Each check is cheap and synchronous
 * where possible; codec checks are async.
 */
const sync: Partial<Record<Capability, () => boolean>> = {
  canvas: () => typeof document !== "undefined" && !!document.createElement("canvas").getContext,
  webcrypto: () => typeof crypto !== "undefined" && !!crypto.subtle,
  webaudio: () => typeof window !== "undefined" && ("AudioContext" in window || "webkitAudioContext" in window),
  wasm: () => typeof WebAssembly === "object",
  worker: () => typeof Worker !== "undefined",
  ffmpeg: () => typeof WebAssembly === "object" && typeof Worker !== "undefined",
  "media-recorder": () => typeof MediaRecorder !== "undefined",
  clipboard: () => typeof navigator !== "undefined" && !!navigator.clipboard,
  "compression-stream": () => typeof CompressionStream !== "undefined",
  microphone: () => typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia,
  barcode: () => true,
};

const asyncChecks: Partial<Record<Capability, () => Promise<boolean>>> = {
  "webp-encode": async () => {
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    return c.toDataURL("image/webp").startsWith("data:image/webp");
  },
  "avif-decode": () =>
    new Promise((res) => {
      const img = new Image();
      img.onload = () => res(img.width > 0);
      img.onerror = () => res(false);
      img.src = "data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAAB0AAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAIAAAACAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQ0MAAAAABNjb2xybmNseAACAAIAAYAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAACVtZGF0EgAKCBgANogQEAwgMg8f8D///8WfhwB8+ErK42A=";
    }),
};

const LABEL: Record<Capability, string> = {
  canvas: "Canvas 2D",
  webcrypto: "Web Crypto",
  webaudio: "Web Audio",
  wasm: "WebAssembly",
  worker: "Web Workers",
  ffmpeg: "WebAssembly + Web Workers",
  "media-recorder": "MediaRecorder",
  clipboard: "Clipboard access",
  "compression-stream": "CompressionStream",
  "avif-decode": "AVIF decoding",
  "webp-encode": "WebP encoding",
  microphone: "Microphone access",
  barcode: "Barcode rendering",
};

export async function missingCapabilities(caps: Capability[]): Promise<string[]> {
  const missing: string[] = [];
  for (const c of caps) {
    const ok = sync[c] ? sync[c]!() : asyncChecks[c] ? await asyncChecks[c]!() : true;
    if (!ok) missing.push(LABEL[c]);
  }
  return missing;
}
