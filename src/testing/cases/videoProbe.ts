import { probe } from "@/runtime/ffmpeg";

/** Probe a produced blob with the same FFmpeg instance. */
export async function probeBlob(b: Blob, name: string) {
  const ctx = { signal: new AbortController().signal, progress: () => {}, params: {} };
  return probe(new File([b], name), ctx);
}
