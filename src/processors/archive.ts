import { ToolError, type EngineModule, type OutFile, type ToolInput } from "@/registry/types";
import { ARCHIVE_2026 } from "./files2026";
import { baseName } from "@/runtime/download";
import { sniff } from "@/runtime/sniff";

/* ============================================================
   Archive & file engine (fflate + small tar/hex/sniff helpers).
   Guards: 2 GB uncompressed, 1000:1 ratio, 10,000 entries,
   no absolute or ../ paths. Files are listed and offered as
   downloads, never opened or executed.
   ============================================================ */

const MAX_TOTAL = 2 * 1024 ** 3;
const MAX_RATIO = 1000;
const MAX_ENTRIES = 10000;
const MB = (n: number) => (n >= 1048576 ? `${(n / 1048576).toFixed(2)} MB` : n >= 1024 ? `${(n / 1024).toFixed(1)} KB` : `${n} B`);
const bytes = async (f: Blob) => new Uint8Array(await f.arrayBuffer());
const files = (i: ToolInput, min = 1) => {
  const f = i.files ?? [];
  if (f.length < min) throw new ToolError(min === 1 ? "Choose a file first." : `Choose at least ${min} files.`);
  return f;
};
const blob = (b: Uint8Array, type = "application/octet-stream") => new Blob([b as BlobPart], { type });
const safePath = (n: string) => {
  const p = n.replace(/\\/g, "/");
  if (p.startsWith("/") || /^[a-z]:/i.test(p) || p.split("/").includes("..")) return null;
  return p;
};
const mimeOf = (name: string) => {
  const e = name.split(".").pop()?.toLowerCase() ?? "";
  return ({ txt: "text/plain", json: "application/json", csv: "text/csv", html: "text/html", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif", pdf: "application/pdf", svg: "image/svg+xml", mp3: "audio/mpeg", mp4: "video/mp4", zip: "application/zip" } as Record<string, string>)[e] ?? "application/octet-stream";
};

/* ---------------- tar ---------------- */
function tarParse(d: Uint8Array) {
  const out: { name: string; size: number; data: Uint8Array; mtime: number; type: string }[] = [];
  const str = (o: number, n: number) => new TextDecoder().decode(d.subarray(o, o + n)).replace(/\0.*$/s, "");
  let o = 0;
  let longName: string | null = null;
  while (o + 512 <= d.length) {
    if (d.subarray(o, o + 512).every((b) => b === 0)) break;
    const name0 = str(o, 100);
    const size = parseInt(str(o + 124, 12).trim() || "0", 8);
    const mtime = parseInt(str(o + 136, 12).trim() || "0", 8);
    const type = String.fromCharCode(d[o + 156] || 48);
    const magic = str(o + 257, 6);
    const prefix = magic.startsWith("ustar") ? str(o + 345, 155) : "";
    // header checksum validates this really is a tar
    const sum = parseInt(str(o + 148, 8).trim() || "-1", 8);
    let calc = 0;
    for (let k = 0; k < 512; k++) calc += k >= 148 && k < 156 ? 32 : d[o + k];
    if (sum !== calc) {
      if (!out.length) throw new ToolError("This isn't a valid TAR archive (header checksum mismatch).");
      break;
    }
    const data = d.subarray(o + 512, o + 512 + size);
    if (type === "L") longName = new TextDecoder().decode(data).replace(/\0.*$/s, "");
    else if (type === "x" || type === "g") {
      const m = /\d+ path=([^\n]+)\n/.exec(new TextDecoder().decode(data));
      if (m) longName = m[1];
    } else {
      const name = longName ?? (prefix ? `${prefix}/${name0}` : name0);
      longName = null;
      out.push({ name, size, data, mtime, type: type === "5" ? "dir" : type === "0" || type === "\0" || type === "7" ? "file" : type === "2" ? "symlink" : "other" });
    }
    o += 512 + Math.ceil(size / 512) * 512;
  }
  return out;
}
function tarBuild(entries: { name: string; data: Uint8Array; mtime: number }[]) {
  const enc = new TextEncoder();
  const blocks: Uint8Array[] = [];
  for (const e of entries) {
    const h = new Uint8Array(512);
    let name = e.name,
      prefix = "";
    if (enc.encode(name).length > 100) {
      const cut = name.lastIndexOf("/", 154);
      if (cut > 0 && enc.encode(name.slice(cut + 1)).length <= 100) {
        prefix = name.slice(0, cut);
        name = name.slice(cut + 1);
      } else throw new ToolError(`The path \u201c${e.name.slice(0, 60)}\u2026\u201d is too long for a TAR archive.`);
    }
    const put = (s: string, o: number, n: number) => h.set(enc.encode(s).subarray(0, n), o);
    put(name, 0, 100);
    put("0000644\0", 100, 8);
    put("0000000\0", 108, 8);
    put("0000000\0", 116, 8);
    put(e.data.length.toString(8).padStart(11, "0") + "\0", 124, 12);
    put(Math.floor(e.mtime / 1000).toString(8).padStart(11, "0") + "\0", 136, 12);
    put("        ", 148, 8);
    h[156] = 48; // '0' regular file
    put("ustar\0", 257, 6);
    put("00", 263, 2);
    put(prefix, 345, 155);
    let sum = 0;
    for (const b of h) sum += b;
    put(sum.toString(8).padStart(6, "0") + "\0 ", 148, 8);
    blocks.push(h, e.data, new Uint8Array((512 - (e.data.length % 512)) % 512));
  }
  blocks.push(new Uint8Array(1024));
  const total = blocks.reduce((s, b) => s + b.length, 0);
  const out = new Uint8Array(total);
  let o = 0;
  for (const b of blocks) {
    out.set(b, o);
    o += b.length;
  }
  return out;
}

/* ---------------- zip reading with guards ---------------- */
async function readZip(f: File, password?: unknown) {
  const { unzipSync } = await import("fflate");
  const d = await bytes(f);
  if (!(d[0] === 0x50 && d[1] === 0x4b)) throw new ToolError(`\u201c${f.name}\u201d isn't a ZIP archive.`);
  void password;
  let total = 0,
    count = 0;
  const meta: { name: string; size: number; csize: number; method: number }[] = [];
  let out: Record<string, Uint8Array>;
  try {
    out = unzipSync(d, {
      filter: (fi) => {
        count++;
        if (count > MAX_ENTRIES) throw new ToolError(`This archive has more than ${MAX_ENTRIES.toLocaleString()} entries; it's refused to protect your device.`);
        total += fi.originalSize;
        if (total > MAX_TOTAL) throw new ToolError("This archive would expand to more than 2 GB, which looks like a zip bomb. It wasn't extracted.");
        if (fi.size > 0 && fi.originalSize / fi.size > MAX_RATIO && fi.originalSize > 1048576) throw new ToolError(`\u201c${fi.name}\u201d compresses more than ${MAX_RATIO}:1, which looks like a zip bomb. Nothing was extracted.`);
        meta.push({ name: fi.name, size: fi.originalSize, csize: fi.size, method: fi.compression });
        return true;
      },
    });
  } catch (e) {
    if (e instanceof ToolError) throw e;
    const m = String((e as Error).message);
    if (/encrypt|password/i.test(m) || /unknown compression type 99/i.test(m)) throw new ToolError("This ZIP is password-protected (AES or ZipCrypto). Password-protected archives can't be opened here yet.");
    throw new ToolError(`\u201c${f.name}\u201d couldn't be read as a ZIP (${m.slice(0, 80)}). It may be damaged or use an unsupported compression method.`);
  }
  return { out, meta, total, packed: d.length };
}

function sizeChange(before: number, after: number) {
  if (after > before) return { label: "Added", value: MB(after - before) };
  return { label: "Saved", value: before ? `${Math.round((1 - after / before) * 100)}%` : "0%" };
}

export const processors: EngineModule = {
  async zip(i, o, ctx) {
    const fs = files(i);
    const { zip } = await import("fflate");
    const level = Number(o.level ?? 6) as 0 | 1 | 6 | 9;
    const folder = String(o.folder ?? "").trim().replace(/[\\/:*?"<>|]+/g, "-");
    const map: Record<string, [Uint8Array, { level: 0 | 1 | 6 | 9; mtime: Date }]> = {};
    const used = new Set<string>();
    let raw = 0;
    for (const [k, f] of fs.entries()) {
      ctx.progress(k / fs.length, `Reading ${f.name}`);
      const rel = (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name;
      let name = folder ? `${folder}/${rel}` : rel;
      // de-duplicate identical names
      let n = 2;
      while (used.has(name)) name = name.replace(/(\.[^./]+)?$/, ` (${n++})$1`);
      used.add(name);
      const data = await bytes(f);
      raw += data.length;
      // already-compressed formats gain nothing: store them
      const stored = /\.(zip|gz|7z|rar|jpg|jpeg|png|webp|avif|mp3|mp4|mov|webm|pdf|docx|xlsx|pptx)$/i.test(f.name);
      map[name] = [data, { level: stored ? 0 : level, mtime: new Date(f.lastModified || Date.now()) }];
    }
    ctx.progress(null, "Compressing");
    const out = await new Promise<Uint8Array>((res, rej) => zip(map, { level }, (e, d) => (e ? rej(e) : res(d))));
    const b = blob(out, "application/zip");
    return { files: [{ name: `${folder || (fs.length === 1 ? baseName(fs[0].name) : "archive")}.zip`, blob: b }], stats: [{ label: "Files", value: String(fs.length) }, { label: "Original", value: MB(raw) }, { label: "ZIP", value: MB(b.size) }, sizeChange(raw, b.size)],
      ...(b.size > raw ? { notes: ["This ZIP is larger than the originals. The archive includes file names and a directory. Small or already compressed files may take less space separately."] } : {}) };
  },
  async unzip(i, _o, ctx) {
    const f = files(i)[0];
    ctx.progress(null, "Extracting");
    const z = await readZip(f);
    const out: OutFile[] = [];
    const skipped: string[] = [];
    for (const [name, data] of Object.entries(z.out)) {
      if (name.endsWith("/")) continue;
      const p = safePath(name);
      if (!p) {
        skipped.push(name);
        continue;
      }
      if (/(^|\/)(__MACOSX\/|\.DS_Store$)/.test(p)) continue;
      out.push({ name: p, blob: blob(data, mimeOf(p)) });
    }
    if (!out.length) throw new ToolError("The archive is empty (only folders or system files).");
    return {
      files: out,
      stats: [{ label: "Files", value: String(out.length) }, { label: "Compressed", value: MB(z.packed) }, { label: "Uncompressed", value: MB(z.total) }],
      warnings: skipped.length ? [`Skipped ${skipped.length} entr${skipped.length === 1 ? "y" : "ies"} with unsafe paths (absolute or containing ..): ${skipped.slice(0, 3).join(", ")}`] : undefined,
    };
  },
  async zipInfo(i) {
    const f = files(i)[0];
    const z = await readZip(f);
    const rows = z.meta.map((m) => [m.name, m.name.endsWith("/") ? "folder" : MB(m.size), MB(m.csize), m.size ? `${Math.round((1 - m.csize / m.size) * 100)}%` : "-", m.method === 0 ? "stored" : m.method === 8 ? "deflate" : `method ${m.method}`]);
    return { table: { columns: ["Path", "Size", "Packed", "Saved", "Method"], rows }, stats: [{ label: "Entries", value: String(z.meta.length) }, { label: "Total size", value: MB(z.total) }, { label: "Archive", value: MB(z.packed) }, { label: "Overall ratio", value: z.total ? `${(z.total / z.packed).toFixed(2)}:1` : "-" }] };
  },
  async gzip(i, o) {
    const fs = files(i);
    const { gzipSync } = await import("fflate");
    const out: OutFile[] = [];
    for (const f of fs) {
      const d = await bytes(f);
      out.push({ name: `${f.name}.gz`, blob: blob(gzipSync(d, { level: Number(o.level ?? 9) as 9, filename: f.name, mtime: f.lastModified }), "application/gzip") });
    }
    return { files: out, stats: fs.length === 1 ? [{ label: "Original", value: MB(fs[0].size) }, { label: "Gzipped", value: MB(out[0].blob.size) }, sizeChange(fs[0].size, out[0].blob.size)] : [{ label: "Files", value: String(out.length) }] };
  },
  async gunzip(i) {
    const fs = files(i);
    const { gunzipSync } = await import("fflate");
    const out: OutFile[] = [];
    for (const f of fs) {
      const d = await bytes(f);
      if (!(d[0] === 0x1f && d[1] === 0x8b)) throw new ToolError(`\u201c${f.name}\u201d isn't a GZIP file.`);
      // the ISIZE trailer gives the uncompressed size (mod 4 GB): check before inflating
      const isize = d[d.length - 4] | (d[d.length - 3] << 8) | (d[d.length - 2] << 16) | (d[d.length - 1] << 24);
      if (isize >>> 0 > MAX_TOTAL) throw new ToolError("This file would expand to more than 2 GB. It wasn't decompressed.");
      let data: Uint8Array;
      try {
        data = gunzipSync(d);
      } catch {
        throw new ToolError(`\u201c${f.name}\u201d is damaged and couldn't be decompressed.`);
      }
      // original name from the FNAME header field, else strip .gz
      let name = f.name.replace(/\.(gz|gzip)$/i, "").replace(/\.tgz$/i, ".tar");
      if (d[3] & 8) {
        let e = 10 + (d[3] & 4 ? 2 + (d[10] | (d[11] << 8)) : 0);
        const s = e;
        while (e < d.length && d[e]) e++;
        const n = new TextDecoder("latin1").decode(d.subarray(s, e));
        const safe = safePath(n);
        if (safe && n) name = safe.split("/").pop()!;
      }
      out.push({ name, blob: blob(data, mimeOf(name)) });
    }
    return { files: out };
  },
  async tar(i, _o, ctx) {
    const fs = files(i);
    const entries = [];
    for (const [k, f] of fs.entries()) {
      ctx.progress(k / fs.length, `Reading ${f.name}`);
      entries.push({ name: (f as File & { webkitRelativePath?: string }).webkitRelativePath || f.name, data: await bytes(f), mtime: f.lastModified || Date.now() });
    }
    const t = tarBuild(entries);
    if (ctx.params.gz) {
      const { gzipSync } = await import("fflate");
      return { files: [{ name: "archive.tar.gz", blob: blob(gzipSync(t, { level: 9 }), "application/gzip") }] };
    }
    return { files: [{ name: "archive.tar", blob: blob(t, "application/x-tar") }] };
  },
  async untar(i) {
    const f = files(i)[0];
    let d = await bytes(f);
    if (d[0] === 0x1f && d[1] === 0x8b) {
      const { gunzipSync } = await import("fflate");
      try {
        d = gunzipSync(d);
      } catch {
        throw new ToolError("The .tar.gz is damaged and couldn't be decompressed.");
      }
    }
    if (d.length < 512) throw new ToolError(`\u201c${f.name}\u201d is too small to be a TAR archive.`);
    const list = tarParse(d);
    if (list.length > MAX_ENTRIES) throw new ToolError(`More than ${MAX_ENTRIES} entries; refused.`);
    const out: OutFile[] = [];
    const skipped: string[] = [];
    for (const e of list) {
      if (e.type !== "file") continue;
      const p = safePath(e.name);
      if (!p) {
        skipped.push(e.name);
        continue;
      }
      out.push({ name: p, blob: blob(e.data.slice(), mimeOf(p)) });
    }
    if (!out.length) throw new ToolError("The archive contains no regular files.");
    return { files: out, table: { columns: ["Path", "Size", "Modified"], rows: list.map((e) => [e.name, e.type === "dir" ? "folder" : MB(e.size), e.mtime ? new Date(e.mtime * 1000).toISOString().slice(0, 19).replace("T", " ") : ""]) }, warnings: skipped.length ? [`Skipped unsafe paths: ${skipped.slice(0, 3).join(", ")}`] : undefined };
  },
  async identify(i) {
    const fs = files(i);
    const rows: (string | number)[][] = [];
    for (const f of fs) {
      const s = await sniff(f);
      const head = await bytes(f.slice(0, 65536));
      // Shannon entropy of the first 64 KB: ~8 bits/byte = compressed/encrypted, low = text
      const freq = new Array(256).fill(0);
      for (const b of head) freq[b]++;
      let H = 0;
      for (const c of freq) if (c) H -= (c / head.length) * Math.log2(c / head.length);
      const text = head.length > 0 && head.every((b) => b === 9 || b === 10 || b === 13 || (b >= 32 && b !== 127) || b >= 128);
      const ext = f.name.includes(".") ? f.name.split(".").pop()!.toLowerCase() : "";
      const detected = s?.ext ?? (text ? "text" : "unknown");
      const match = !ext || !s ? "-" : s.ext === ext || (s.ext === "jpg" && ext === "jpeg") || (s.ext === "zip" && /^(docx|xlsx|pptx|epub|odt|ods|jar|apk)$/.test(ext)) ? "yes" : "NO: extension doesn't match the content";
      rows.push([f.name, s?.label ?? (text ? "Plain text" : "Unknown binary"), detected, s?.mime ?? (text ? "text/plain" : "application/octet-stream"), match, `${H.toFixed(2)} bits/byte`, MB(f.size)]);
    }
    return { table: { columns: ["File", "Type", "Real format", "MIME", "Extension matches", "Entropy", "Size"], rows }, notes: ["Identified from the file's magic bytes, not its name. Entropy near 8 bits/byte means compressed or encrypted data."] };
  },
  async hex(i, o) {
    const f = files(i)[0];
    const start = Math.max(0, Number(o.offset || 0));
    const len = Math.min(Number(o.length || 4096), 65536);
    const d = await bytes(f.slice(start, start + len));
    const W = Number(o.width || 16);
    const lines: string[] = [];
    for (let k = 0; k < d.length; k += W) {
      const row = d.subarray(k, k + W);
      const hx = [...row].map((b) => b.toString(16).padStart(2, "0")).join(" ").padEnd(W * 3 - 1);
      const asc = [...row].map((b) => (b >= 32 && b < 127 ? String.fromCharCode(b) : ".")).join("");
      lines.push(`${(start + k).toString(16).padStart(8, "0")}  ${hx}  |${asc}|`);
    }
    return { text: lines.join("\n"), lang: "text", stats: [{ label: "File size", value: `${f.size.toLocaleString()} bytes` }, { label: "Showing", value: `bytes ${start.toLocaleString()}\u2013${(start + d.length - 1).toLocaleString()}` }] };
  },
  async split(i, o) {
    const f = files(i)[0];
    const size = Math.max(1, Number(o.sizeMB || 10)) * 1048576;
    const n = Math.ceil(f.size / size);
    if (n > 1000) throw new ToolError("That would create more than 1,000 parts. Choose a bigger part size.");
    if (n < 2) throw new ToolError(`The file (${MB(f.size)}) is already smaller than one part. Choose a smaller part size.`);
    const out: OutFile[] = [];
    for (let k = 0; k < n; k++) out.push({ name: `${f.name}.${String(k + 1).padStart(3, "0")}`, blob: f.slice(k * size, (k + 1) * size) });
    return { files: out, stats: [{ label: "Parts", value: String(n) }, { label: "Part size", value: MB(size) }], notes: ["Rejoin the parts with File Joiner, or on a computer: copy /b file.001+file.002 file (Windows) or cat file.0* > file (macOS/Linux)."] };
  },
  async join(i) {
    const fs = files(i, 2);
    const total = fs.reduce((s, f) => s + f.size, 0);
    const name = fs[0].name.replace(/\.(\d{3}|part\d+)$/i, "") || "joined.bin";
    return { files: [{ name, blob: new Blob(fs, { type: mimeOf(name) }) }], stats: [{ label: "Parts", value: String(fs.length) }, { label: "Joined size", value: MB(total) }], notes: ["Parts are joined in the order shown; use the arrows to fix the order if needed."] };
  },
  async compare(i) {
    const fs = files(i, 2);
    const [a, b] = fs;
    const digest = async (f: File) => [...new Uint8Array(await crypto.subtle.digest("SHA-256", await f.arrayBuffer()))].map((x) => x.toString(16).padStart(2, "0")).join("");
    const [ha, hb] = await Promise.all([digest(a), digest(b)]);
    let first = -1,
      diffs = 0;
    const CH = 1 << 22;
    const n = Math.min(a.size, b.size);
    for (let o = 0; o < n; o += CH) {
      const [x, y] = await Promise.all([bytes(a.slice(o, o + CH)), bytes(b.slice(o, o + CH))]);
      for (let k = 0; k < x.length; k++)
        if (x[k] !== y[k]) {
          if (first < 0) first = o + k;
          diffs++;
        }
    }
    const same = ha === hb;
    return {
      text: same ? "The files are identical." : `The files differ${first >= 0 ? `, first at byte ${first.toLocaleString()} (0x${first.toString(16)})` : " in length"}.`,
      stats: [
        { label: "Identical", value: same ? "Yes" : "No" },
        { label: a.name, value: `${a.size.toLocaleString()} bytes` },
        { label: b.name, value: `${b.size.toLocaleString()} bytes` },
        { label: "Differing bytes", value: `${diffs.toLocaleString()}${a.size !== b.size ? ` (+${Math.abs(a.size - b.size).toLocaleString()} length difference)` : ""}` },
        { label: "First difference", value: first >= 0 ? `offset ${first.toLocaleString()}` : a.size !== b.size ? `offset ${n.toLocaleString()}` : "-" },
        { label: `SHA-256 ${a.name}`, value: ha },
        { label: `SHA-256 ${b.name}`, value: hb },
      ],
    };
  },
};

// added from the Dec 2026 growth plan
Object.assign(processors, ARCHIVE_2026);
