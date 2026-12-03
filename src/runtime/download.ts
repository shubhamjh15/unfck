import type { OutFile } from "@/registry/types";
import { track } from "./analytics";

/** Triggers a local download. The object URL is revoked shortly after. */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.rel = "noopener";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  track("download_clicked", { kind: name.split(".").pop() ?? "" });
}

export function downloadText(text: string, name: string, type = "text/plain;charset=utf-8") {
  downloadBlob(new Blob([text], { type }), name);
}

/** Packs outputs into one ZIP (store-only for already-compressed formats). */
export async function zipFiles(files: OutFile[]): Promise<Blob> {
  const { zip } = await import("fflate");
  const used = new Set<string>();
  const entries: Record<string, [Uint8Array, { level: 0 | 6 }]> = {};
  for (const f of files) {
    let n = f.name.replace(/[\/:*?"<>|]+/g, "_");
    let k = 1;
    while (used.has(n)) n = f.name.replace(/(\.[^.]+)?$/, ` (${k++})$1`);
    used.add(n);
    const compressed = /\.(png|jpe?g|webp|avif|gif|mp3|mp4|webm|zip|gz|pdf|docx|xlsx|ogg|m4a|flac)$/i.test(n);
    entries[n] = [new Uint8Array(await f.blob.arrayBuffer()), { level: compressed ? 0 : 6 }];
  }
  return new Promise((res, rej) => zip(entries, (err, data) => (err ? rej(err) : res(new Blob([data as BlobPart], { type: "application/zip" })))));
}

export const baseName = (name: string) => name.replace(/\.[^.]+$/, "") || "file";
