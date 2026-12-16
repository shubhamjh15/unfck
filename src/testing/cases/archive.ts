import { gzipSync, strToU8, unzipSync, zipSync } from "fflate";
import { pngFile, textFile, zipFile } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

const text = async (b: Blob) => new TextDecoder().decode(await b.arrayBuffer());
const files = (o: { files?: { name: string; blob: Blob }[] }) => o.files ?? [];
const zipBomb = () => {
  // 50 MB of zeros compresses to ~50 KB (ratio ~1000:1+)
  const z = zipSync({ "zeros.bin": [new Uint8Array(50 * 1048576), { level: 9 }] });
  return new File([z as BlobPart], "bomb.zip", { type: "application/zip" });
};
const traversal = () => new File([zipSync({ "../evil.txt": strToU8("x"), "ok.txt": strToU8("fine") }) as BlobPart], "trav.zip", { type: "application/zip" });

export const suite: Suite = {
  "file-compressor": [
    fn("text file gets zipped smaller", async () => ({ files: [new File(["hello world ".repeat(5000)], "notes.txt", { type: "text/plain" })] }), async (o) => {
      const f = o.files?.[0];
      return f && f.name === "notes.txt.zip" && f.blob.size < 60000 / 10 ? undefined : `${f?.name} ${f?.blob.size}`;
    }),
    fn("several files bundle into one zip", async () => ({ files: [new File(["a ".repeat(3000)], "a.txt"), new File(["b ".repeat(3000)], "b.txt")] }), (o) => (o.files?.length === 1 && o.files[0].name === "compressed-files.zip" ? undefined : `${o.files?.length}`), { bundle: true }),
  ],
  "zip-files": [
    fn("zips two files", { files: [textFile("hello", "a.txt"), textFile("world", "b.txt")] }, async (o) => {
      const z = unzipSync(new Uint8Array(await files(o)[0].blob.arrayBuffer()));
      return new TextDecoder().decode(z["b.txt"]) === "world" && Object.keys(z).length === 2 ? undefined : Object.keys(z).join(",");
    }),
    fn("folder option + duplicate names", { files: [textFile("1", "x.txt"), textFile("2", "x.txt")] }, async (o) => {
      const z = unzipSync(new Uint8Array(await files(o)[0].blob.arrayBuffer()));
      const k = Object.keys(z).sort();
      return k.join("|") === "pack/x (2).txt|pack/x.txt" ? undefined : k.join("|");
    }, { folder: "pack" }),
  ],
  "unzip-files": [
    fn("extracts files", async () => ({ files: [await zipFile()] }), async (o) => (files(o).length === 2 && (await text(files(o).find((f) => f.name === "dir/b.txt")!.blob)) === "bravo" ? undefined : files(o).map((f) => f.name).join(","))),
    { name: "zip bomb is refused", input: () => ({ files: [zipBomb()] }), error: true },
    fn("path traversal entries skipped", () => ({ files: [traversal()] }), (o) => (files(o).length === 1 && files(o)[0].name === "ok.txt" && o.warnings?.length ? undefined : files(o).map((f) => f.name).join(","))),
    err({ files: [textFile("not a zip", "x.zip", "application/zip")] }, undefined, "not a zip"),
  ],
  "zip-viewer": [fn("lists entries", async () => ({ files: [await zipFile()] }), (o) => (o.table?.rows.length === 2 ? undefined : `rows ${o.table?.rows.length}`))],
  "gzip-compress": [fn("gz round trip keeps name", { files: [textFile("a".repeat(5000), "log.txt")] }, async (o) => (files(o)[0].name === "log.txt.gz" && files(o)[0].blob.size < 200 ? undefined : `${files(o)[0].name} ${files(o)[0].blob.size}`))],
  "gzip-decompress": [
    fn("restores content and original name", () => ({ files: [new File([gzipSync(strToU8("payload"), { filename: "orig.txt" }) as BlobPart], "x.gz", { type: "application/gzip" })] }), async (o) => (files(o)[0].name === "orig.txt" && (await text(files(o)[0].blob)) === "payload" ? undefined : files(o)[0].name)),
    err({ files: [textFile("plain", "y.gz", "application/gzip")] }, undefined, "not gzip"),
  ],
  "tar-create": [fn("tar contains file", { files: [textFile("hello tar", "t.txt")] }, async (o) => {
    const d = new Uint8Array(await files(o)[0].blob.arrayBuffer());
    return new TextDecoder().decode(d.subarray(257, 262)) === "ustar" && d.length % 512 === 0 ? undefined : "bad tar";
  })],
  "targz-create": [fn("gzip magic", { files: [textFile("hello", "t.txt")] }, async (o) => {
    const d = new Uint8Array(await files(o)[0].blob.slice(0, 2).arrayBuffer());
    return d[0] === 0x1f && d[1] === 0x8b ? undefined : "not gz";
  })],
  "tar-extract": [
    fn("round trip through create TAR", async () => {
      const { processors } = await import("@/processors/archive");
      const out = await processors.tar({ files: [textFile("alpha", "a.txt"), textFile("beta", "dir-b.txt")] }, {}, { signal: new AbortController().signal, progress: () => {}, params: { gz: true } });
      return { files: [new File([out.files![0].blob], "x.tar.gz", { type: "application/gzip" })] };
    }, async (o) => (files(o).length === 2 && (await text(files(o)[1].blob)) === "beta" ? undefined : files(o).map((f) => f.name).join(","))),
    err({ files: [textFile("x".repeat(2000), "bad.tar", "application/x-tar")] }, undefined, "garbage tar"),
  ],
  "file-type-identifier": [
    fn("spots a PNG named .txt", async () => ({ files: [new File([await pngFile()], "secret.txt", { type: "text/plain" })] }), (o) => {
      const r = o.table?.rows[0] ?? [];
      return r[2] === "png" && /^NO/.test(String(r[4])) ? undefined : JSON.stringify(r);
    }),
  ],
  "hex-viewer": [fn("hexdump", { files: [textFile("ABC", "a.txt")] }, (o) => (o.text?.startsWith("00000000  41 42 43") && o.text.includes("|ABC|") ? undefined : o.text))],
  "file-splitter": [
    fn("splits into parts", { files: [new File([new Uint8Array(2.5 * 1048576)], "big.bin")] }, (o) => (files(o).length === 3 && files(o)[2].name === "big.bin.003" ? undefined : files(o).map((f) => f.name).join(",")), { sizeMB: 1 }),
    err({ files: [textFile("tiny", "t.txt")] }, { sizeMB: 10 }, "already small"),
  ],
  "file-joiner": [fn("joins parts", { files: [textFile("hel", "f.txt.001"), textFile("lo", "f.txt.002")] }, async (o) => (files(o)[0].name === "f.txt" && (await text(files(o)[0].blob)) === "hello" ? undefined : files(o)[0].name))],
  "file-compare": [
    fn("identical", { files: [textFile("same", "a.txt"), textFile("same", "b.txt")] }, (o) => (o.text === "The files are identical." ? undefined : o.text)),
    fn("first difference", { files: [textFile("abcd", "a.txt"), textFile("abXd", "b.txt")] }, (o) => (/byte 2 /.test(o.text ?? "") ? undefined : o.text)),
  ],
};
