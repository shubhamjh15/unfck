/**
 * File tools added from the Dec 2026 growth plan:
 * - psd-to-png: reads the composite image Photoshop saves inside a PSD (ag-psd, MIT).
 * - file-compressor: one drop zone for any file. Images and PDFs go through the real compressors; everything
 *   else is packed into a ZIP with maximum deflate. Keeps whichever is smallest, never a bigger file.
 */
import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput, type ToolOutput } from "@/registry/types";
import { baseName } from "@/runtime/download";

const kb = (n: number) => (n < 1048576 ? `${Math.max(1, Math.round(n / 1024))} KB` : `${(n / 1048576).toFixed(2)} MB`);

export const IMAGE_2026: EngineModule = {
  "psd-to-png": async (i, o, ctx) => {
    const fs = i.files ?? [];
    if (!fs.length) throw new ToolError("Choose a .psd file first.");
    const { readPsd } = await import("ag-psd");
    const out: OutFile[] = [];
    for (const f of fs) {
      ctx.progress(null, `Reading ${f.name}`);
      let psd;
      try {
        psd = readPsd(await f.arrayBuffer(), { skipLayerImageData: true, skipThumbnail: true });
      } catch (e) {
        throw new ToolError(`“${f.name}” couldn't be read as a Photoshop file (${String((e as Error)?.message ?? e).slice(0, 80)}).`);
      }
      const c = psd.canvas as HTMLCanvasElement | undefined;
      if (!c) throw new ToolError(`“${f.name}” has no saved composite image. In Photoshop, turn on Preferences > File Handling > Maximize PSD Compatibility and save it again.`);
      const type = String(o.format ?? "png") === "jpg" ? "image/jpeg" : "image/png";
      const blob: Blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new ToolError("Couldn't encode the image."))), type, 0.92));
      out.push({ name: `${baseName(f.name)}.${type === "image/png" ? "png" : "jpg"}`, blob });
    }
    return { files: out, stats: [{ label: "Images", value: String(out.length) }], notes: ["This saves the flattened image Photoshop stores in the PSD, exactly as the document looked when saved. Individual layers aren't exported separately."] };
  },
};

async function compressOne(f: File, ctx: ProcessingContext): Promise<{ file: OutFile; how: string }> {
  const sub = { ...ctx, params: {} } as ProcessingContext;
  const input: ToolInput = { files: [f] };
  let best: OutFile = { name: f.name, blob: f };
  let how = "already as small as it gets";
  try {
    if (/^image\/(jpeg|png|webp)$/.test(f.type)) {
      const { processors } = await import("./image");
      const r = (await processors.compress(input, { quality: 75, format: "same" }, sub)) as ToolOutput;
      if (r.files?.[0] && r.files[0].blob.size < best.blob.size) [best, how] = [r.files[0], "image recompressed"];
    } else if (f.type === "application/pdf" || /\.pdf$/i.test(f.name)) {
      const { processors } = await import("./pdf");
      const r = (await processors["compress-pdf"](input, { mode: "lossless" }, sub)) as ToolOutput;
      if (r.files?.[0] && r.files[0].blob.size < best.blob.size) [best, how] = [r.files[0], "PDF repacked losslessly"];
    }
  } catch {
    /* fall through to zip */
  }
  if (how === "already as small as it gets") {
    const { zipSync } = await import("fflate");
    const z = zipSync({ [f.name]: [new Uint8Array(await f.arrayBuffer()), { level: 9 }] });
    if (z.length < best.blob.size * 0.97) [best, how] = [{ name: `${f.name}.zip`, blob: new Blob([z], { type: "application/zip" }) }, "zipped"];
  }
  return { file: best, how };
}

export const ARCHIVE_2026: EngineModule = {
  "file-compressor": async (i, o, ctx) => {
    const fs = i.files ?? [];
    if (!fs.length) throw new ToolError("Choose one or more files.");
    const results: { file: OutFile; how: string; before: number }[] = [];
    for (let k = 0; k < fs.length; k++) {
      ctx.progress(k / fs.length, `Compressing ${fs[k].name}`);
      results.push({ ...(await compressOne(fs[k], ctx)), before: fs[k].size });
    }
    const before = results.reduce((s, r) => s + r.before, 0);
    const rows = results.map((r) => [r.file.name, kb(r.before), kb(r.file.blob.size), r.how]);
    let files = results.map((r) => r.file);
    if (o.bundle !== false && files.length > 1) {
      const { zipSync } = await import("fflate");
      const entries: Record<string, [Uint8Array, { level: 0 | 9 }]> = {};
      for (let k = 0; k < results.length; k++) {
        const r = results[k];
        // a file that was only zipped goes in as itself at maximum deflate, never as a zip inside the zip
        const [nm, blob] = r.how === "zipped" ? [fs[k].name, fs[k] as Blob] : [r.file.name, r.file.blob];
        let key = nm;
        for (let d = 2; entries[key]; d++) key = nm.replace(/(\.[^.]*)?$/, ` (${d})$1`);
        entries[key] = [new Uint8Array(await blob.arrayBuffer()), { level: /\.(zip|jpe?g|png|webp|pdf|mp4|mp3|gz|7z|rar)$/i.test(nm) ? 0 : 9 }];
      }
      files = [{ name: "compressed-files.zip", blob: new Blob([zipSync(entries)], { type: "application/zip" }) }];
    }
    const shipped = files.reduce((s, x) => s + x.blob.size, 0);
    return {
      files,
      stats: [{ label: "Before", value: kb(before) }, { label: "After", value: kb(shipped) }, { label: "Saved", value: before > shipped ? `${Math.round((1 - shipped / before) * 100)}%` : "Already minimal" }],
      table: { columns: ["File", "Before", "After", "How"], rows },
      notes: ["Photos are recompressed, PDFs are repacked without changing their text, and other files are zipped. Already-compressed formats (MP4, MP3, ZIP, most JPGs) rarely shrink further: for those use the Video Compressor or Compress PDF's stronger modes."],
    };
  },
};
