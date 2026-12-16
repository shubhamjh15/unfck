/**
 * Background removal for photos of people with MODNet (Apache-2.0 weights, Xenova/modnet) through transformers.js
 * (Apache-2.0). About 26 MB, downloaded once from Hugging Face and cached; the photo never leaves the device.
 *
 * Why not a general-object model: BiRefNet_lite (MIT) was tried on 2026-12-16. Its Concat layers need 17 storage
 * buffers per shader, above the 16 most GPUs allow under WebGPU (onnxruntime-web 1.31 refuses it), and its fixed
 * 1024 x 1024 input runs out of WebAssembly memory on the CPU. MODNet runs on both, so the page says plainly that
 * it is for people, and points logos and products on plain backgrounds to Make Background Transparent.
 */
import { ToolError, type ProcessingContext } from "@/registry/types";

const MODEL = "Xenova/modnet";
/**
 * onnxruntime-web's WebGPU build needs a 26.9 MB wasm file, over Cloudflare's 25 MiB per-file limit. postbuild ships it
 * gzipped (6.7 MB) at this versioned path and removes the original; we inflate it here and hand ORT the bytes. postbuild
 * fails the build if the installed onnxruntime-web version no longer matches this path.
 */
export const ORT_WASM_GZ = "/ort/1.31.0-dev.20260914-8d85527a0/ort-wasm-simd-threaded.asyncify.wasm.gz";

async function ortWasm(): Promise<ArrayBuffer> {
  const r = await fetch(ORT_WASM_GZ);
  if (!r.ok || !r.body) throw new Error(`load failed: runtime ${r.status}`);
  return new Response(r.body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer();
}

type TF = typeof import("@huggingface/transformers");
let loading: Promise<{ tf: TF; model: any; processor: any; device: string }> | null = null;

async function load(ctx: ProcessingContext) {
  if (!loading)
    loading = (async () => {
      const tf = await import("@huggingface/transformers");
      tf.env.allowLocalModels = false;
      tf.env.useBrowserCache = true;
      const onnx = tf.env.backends.onnx as { wasm?: { wasmBinary?: ArrayBuffer } };
      if (onnx.wasm && !onnx.wasm.wasmBinary) {
        ctx.progress(null, "Loading the AI runtime");
        onnx.wasm.wasmBinary = await ortWasm();
      }
      const adapter = typeof navigator !== "undefined" && "gpu" in navigator ? await (navigator as any).gpu.requestAdapter().catch(() => null) : null;
      const files: Record<string, { loaded: number; total: number }> = {};
      const progress_callback = (p: any) => {
        if (p.status === "progress" && p.file) {
          files[p.file] = { loaded: p.loaded ?? 0, total: p.total ?? 0 };
          const all = Object.values(files);
          const done = all.reduce((s, f) => s + f.loaded, 0), total = all.reduce((s, f) => s + f.total, 0);
          if (total) ctx.progress(Math.min(0.95, done / total), `Downloading the model once (${Math.round(done / 1048576)} of ${Math.round(total / 1048576)} MB)`);
        }
      };
      let device = adapter ? "webgpu" : "wasm";
      let model;
      try {
        model = await tf.AutoModel.from_pretrained(MODEL, { dtype: "fp32", device: device as "webgpu" | "wasm", progress_callback });
      } catch (e) {
        if (device !== "webgpu") throw e;
        // a GPU that can't run it: the CPU path always can
        device = "wasm";
        model = await tf.AutoModel.from_pretrained(MODEL, { dtype: "fp32", device: "wasm", progress_callback });
      }
      const processor = await tf.AutoProcessor.from_pretrained(MODEL, {});
      return { tf, model, processor, device };
    })().catch((e) => {
      loading = null;
      throw e;
    });
  return loading;
}

/** Returns a PNG of the photo with the background made transparent. */
export async function removeBackground(file: File, ctx: ProcessingContext): Promise<{ blob: Blob; device: string; w: number; h: number }> {
  // decode first: a file that isn't an image fails at once, before the 26 MB model download
  let bmp: ImageBitmap;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    throw new ToolError(`“${file.name}” couldn't be opened as an image. Use a JPG, PNG or WebP photo.`);
  }
  let m;
  try {
    m = await load(ctx);
  } catch (e) {
    const msg = String((e as Error)?.message ?? e);
    throw new ToolError(/fetch|network|load failed/i.test(msg) ? "The background-removal model couldn't download. Check your connection and try again; it's a one-time 26 MB download that your browser then keeps." : `This browser couldn't start the background-removal model (${msg.slice(0, 100)}). A recent Chrome, Edge, Safari or Firefox should work.`);
  }
  ctx.progress(null, "Finding the person");
  let image;
  try {
    image = await m.tf.RawImage.fromBlob(file);
  } catch {
    throw new ToolError(`“${file.name}” couldn't be opened as an image. Use a JPG, PNG or WebP photo.`);
  }
  let mask;
  try {
    const { pixel_values } = await m.processor(image);
    const { output } = await m.model({ input: pixel_values });
    mask = await m.tf.RawImage.fromTensor(output[0].mul(255).to("uint8")).resize(image.width, image.height);
  } catch (e) {
    throw new ToolError(`The model couldn't process this photo (${String((e as Error)?.message ?? e).slice(0, 100)}). Try a smaller photo, or a recent Chrome or Edge.`);
  }
  const canvas = new OffscreenCanvas(image.width, image.height);
  const g = canvas.getContext("2d")!;
  g.drawImage(bmp, 0, 0, image.width, image.height);
  bmp.close();
  const px = g.getImageData(0, 0, image.width, image.height);
  const a = mask.data as Uint8Array;
  const ch = mask.channels ?? 1;
  let kept = 0;
  for (let k = 0; k < image.width * image.height; k++) {
    const v = a[k * ch];
    px.data[k * 4 + 3] = v;
    if (v > 128) kept++;
  }
  if (kept < image.width * image.height * 0.01) throw new ToolError("No person was found in this photo. This tool is for photos of people; for a logo, product or signature on a plain background, use Make Background Transparent.");
  g.putImageData(px, 0, 0);
  return { blob: await canvas.convertToBlob({ type: "image/png" }), device: m.device, w: image.width, h: image.height };
}
