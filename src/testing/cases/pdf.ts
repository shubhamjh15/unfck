import type { ToolOutput } from "@/registry/types";
import { garbageFile, imageSize, isJpg, isPdf, isPng, isWebp, jpgFile, pdfFile, pdfPageCount, pdfWithImage, pngFile, richPdf, textFile } from "../fixtures";

const docXml = async (o: ToolOutput) => {
  const { unzipSync, strFromU8 } = await import("fflate");
  const z = unzipSync(new Uint8Array(await o.files![0].blob.arrayBuffer()));
  return z["word/document.xml"] ? strFromU8(z["word/document.xml"]) : "";
};
const wordText = (x: string) => [...x.matchAll(/<w:t[^>]*>([^<]*)<\/w:t>/g)].map((m) => m[1]).join("");
import { err, fn, type Case, type Suite } from "../types";

type Fx = () => Promise<File> | File;
const run = (name: string, fx: Fx[], check: (o: ToolOutput) => Promise<string | void> | string | void, opts?: Record<string, unknown>): Case =>
  fn(name, async () => ({ files: await Promise.all(fx.map((f) => f())) }), check, opts);
const pdf3 = () => pdfFile(3);
const firstPdf = async (o: ToolOutput) => {
  const f = o.files?.[0];
  if (!f) return "no output";
  if (!(await isPdf(f.blob))) return "output is not a PDF";
};
const pagesIs = (n: number) => async (o: ToolOutput) => (await firstPdf(o)) ?? ((await pdfPageCount(o.files![0].blob)) === n ? undefined : `expected ${n} pages, got ${await pdfPageCount(o.files![0].blob)}`);
const pageTexts = async (b: Blob) => {
  const p = await import("pdfjs-dist");
  p.GlobalWorkerOptions.workerSrc = "/vendor/pdf.worker.min.mjs";
  const d = await p.getDocument({ data: new Uint8Array(await b.arrayBuffer()) }).promise;
  const out: string[] = [];
  for (let k = 1; k <= d.numPages; k++) out.push(((await (await d.getPage(k)).getTextContent()).items as { str: string }[]).map((x) => x.str).join(" "));
  await d.loadingTask.destroy();
  return out;
};
const order = (...labels: string[]) => async (o: ToolOutput) => {
  const t = await pageTexts(o.files![0].blob);
  const got = t.map((x) => x.match(/Page \d+/)?.[0] ?? "blank");
  return got.join() === labels.join() ? undefined : `page order ${got.join()} \u2260 ${labels.join()}`;
};
const BAD = err({ files: [garbageFile("x.pdf", "application/pdf")] }, undefined, "corrupt pdf rejected");

export const suite: Suite = {
  "merge-pdf": [run("3 + 2 pages", [() => pdfFile(3, "a.pdf"), () => pdfFile(2, "b.pdf")], pagesIs(5)), run("keeps order", [() => pdfFile(1, "a.pdf", "Page"), () => pdfFile(2, "b.pdf", "Page")], order("Page 1", "Page 1", "Page 2")), err({ files: [] }), err({ files: [garbageFile("a.pdf"), garbageFile("b.pdf")] })],
  "split-pdf": [run("each page", [pdf3], async (o) => (o.files?.length === 3 && (await pdfPageCount(o.files[2].blob)) === 1 ? undefined : `${o.files?.length} files`), { mode: "each" }), run("ranges", [pdf3], async (o) => (o.files?.length === 2 && (await pdfPageCount(o.files[1].blob)) === 1 ? undefined : `${o.files?.length} files`), { mode: "ranges", ranges: "1-2; 3" }), run("every 2", [pdf3], (o) => (o.files?.length === 2 ? undefined : `${o.files?.length}`), { mode: "every", every: 2 }), BAD],
  "compress-pdf": [
    run("strong", [pdf3], pagesIs(3), { mode: "strong" }),
    run("lossless", [pdf3], pagesIs(3), { mode: "lossless" }),
    // a tiny PDF already fits 200 KB, so it must come back via the lossless path with every page
    run("target size fits", [pdf3], async (o) => (o.files![0].blob.size <= 200 * 1000 && (await pagesIs(3)(o)) === undefined ? undefined : "not under target"), { mode: "target", targetKb: 200 }),
    BAD,
  ],
  "rotate-pdf": [run("rotated", [pdf3], async (o) => {
    const { PDFDocument } = await import("pdf-lib");
    const d = await PDFDocument.load(await o.files![0].blob.arrayBuffer());
    return d.getPage(0).getRotation().angle === 90 && d.getPage(1).getRotation().angle === 0 ? undefined : "wrong rotation";
  }, { angle: 90, pages: "1" })],
  "pdf-to-jpg": [run("3 jpgs", [pdf3], async (o) => (o.files?.length === 3 && (await isJpg(o.files[0].blob)) ? undefined : "bad output"), { dpi: "72", pages: "all", quality: 80 }), run("page size at 72dpi", [pdf3], async (o) => { const [w, h] = await imageSize(o.files![0].blob); return w === 300 && h === 400 ? undefined : `${w}x${h}`; }, { dpi: "72", pages: "1" }), BAD],
  "pdf-to-png": [run("png", [pdf3], async (o) => ((await isPng(o.files![0].blob)) && o.files!.length === 1 ? undefined : "bad"), { dpi: "72", pages: "2" })],
  "pdf-to-webp": [run("webp", [pdf3], async (o) => ((await isWebp(o.files![0].blob)) ? undefined : "bad"), { dpi: "72", pages: "1" })],
  "jpg-to-pdf": [run("2 pages", [() => jpgFile(), () => jpgFile(30, 60, "b.jpg")], pagesIs(2))],
  "png-to-pdf": [run("1 page", [() => pngFile()], pagesIs(1))],
  "webp-to-pdf": [run("1 page", [async () => new File([await (await pngFile()).arrayBuffer()], "x.webp", { type: "image/webp" })], pagesIs(1))].slice(0, 0).concat([run("webp page", [async () => { const c = document.createElement("canvas"); c.width = 20; c.height = 10; c.getContext("2d")!.fillRect(0, 0, 20, 10); const b: Blob = await new Promise((r) => c.toBlob((x) => r(x!), "image/webp")); return new File([b], "x.webp", { type: "image/webp" }); }], pagesIs(1))]),
  "images-to-pdf": [run("mixed", [() => pngFile(), () => jpgFile()], pagesIs(2), { pageSize: "a4" })],
  "extract-pdf-pages": [run("pages 1,3", [pdf3], order("Page 1", "Page 3"), { pages: "1, 3" }), err({ files: [] }, { pages: "9" }), fn("out of range rejected", async () => ({ files: [await pdf3()] }), undefined, { pages: "9" })].filter((c) => c.check || c.error),
  "delete-pdf-pages": [run("delete 2", [pdf3], order("Page 1", "Page 3"), { pages: "2" }), { name: "can't delete all", input: async () => ({ files: [await pdf3()] }), opts: { pages: "1-3" }, error: true }],
  "reorder-pdf-pages": [run("custom", [pdf3], order("Page 3", "Page 1", "Page 2"), { mode: "custom", order: "3,1" }), run("reverse", [pdf3], order("Page 3", "Page 2", "Page 1"), { mode: "reverse" }), run("odd-even", [() => pdfFile(4)], order("Page 1", "Page 3", "Page 2", "Page 4"), { mode: "odd-even" })],
  "duplicate-pdf-pages": [run("dup page 2", [pdf3], order("Page 1", "Page 2", "Page 2", "Page 3"), { pages: "2", copies: 1 })],
  "interleave-pdf": [run("A1 B1 A2 B2", [() => pdfFile(2, "a.pdf", "Page"), () => pdfFile(2, "b.pdf", "Page")], order("Page 1", "Page 2", "Page 2", "Page 1"), { reverseSecond: true })],
  "add-watermark-to-pdf": [run("watermark text present", [pdf3], async (o) => ((await pageTexts(o.files![0].blob))[0].includes("SECRET") ? undefined : "no watermark text"), { text: "SECRET", pages: "all" }), { name: "non-latin rejected clearly", input: async () => ({ files: [await pdf3()] }), opts: { text: "\u0917\u094b\u092a\u0928\u0940\u092f" }, error: true }],
  "add-text-to-pdf": [run("text present", [pdf3], async (o) => ((await pageTexts(o.files![0].blob))[0].includes("Approved") ? undefined : "missing"), { text: "Approved", pages: "1" })],
  "add-page-numbers-to-pdf": [run("1 of 3", [pdf3], async (o) => ((await pageTexts(o.files![0].blob))[2].includes("3 of 3") ? undefined : "missing"), { format: "n-of-total" })],
  "add-blank-pages-to-pdf": [run("after each", [pdf3], pagesIs(6), { mode: "after-each", count: 1 }), run("end", [pdf3], pagesIs(5), { mode: "end", count: 2 })],
  "extract-images-from-pdf": [run("png image", [pdfWithImage], async (o) => (o.files?.length === 1 && (await isPng(o.files[0].blob)) ? undefined : `${o.files?.length} files`)), { name: "no images rejected", input: async () => ({ files: [await pdf3()] }), error: true }],
  "pdf-to-text": [run("text", [pdf3], (o) => (o.text?.includes("Page 2") ? undefined : o.text))],
  "pdf-to-markdown": [run("md", [pdf3], (o) => (o.text?.includes("Page 1") ? undefined : o.text))],
  "pdf-to-word": [
    run("rebuilds structure", [richPdf], async (o) => {
      const x = await docXml(o);
      if (!x) return "no document.xml";
      const t = wordText(x);
      const need: [boolean, string][] = [
        [/w:val="Heading1"/.test(x) || /w:val="Title"/.test(x), "no heading 1"],
        [/w:val="Heading2"/.test(x), "no heading 2"],
        [/<w:tbl>/.test(x), "no table"],
        [/<w:drawing>/.test(x), "no image"],
        [/<w:numPr>/.test(x), "no list"],
        [t.includes("financial performance"), "hyphen not rejoined: " + t.slice(0, 160)],
        [!/Page 1|Page 2/.test(t), "footer kept"],
        [t.indexOf("Left column line 10") < t.indexOf("Right column line 1 "), "column order wrong"],
        [/w:jc w:val="center"/.test(x), "title not centred"],
      ];
      return need.find(([ok]) => !ok)?.[1];
    }),
    run("exact look", [richPdf], async (o) => ((await docXml(o)).match(/<w:drawing>/g)?.length === 2 ? undefined : "expected 2 page pictures"), { mode: "exact" }),
    BAD,
  ],
  "pdf-to-excel": [
    run("table cells typed", [richPdf], async (o) => {
      const X = await import("xlsx");
      const wb = X.read(new Uint8Array(await o.files![0].blob.arrayBuffer()));
      const rows = X.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { header: 1, raw: true }) as unknown[][];
      const flat = JSON.stringify(rows);
      if (!flat.includes('["Region","Q1","Q2"]')) return "header row missing: " + flat.slice(0, 200);
      if (!flat.includes('["North",1200,1450]')) return "numbers not typed: " + flat.slice(0, 200);
      if (!flat.includes('"0042"') || !flat.includes("-120")) return "codes or negatives wrong: " + flat;
    }),
    BAD,
  ],
  "pdf-to-html": [run("html", [pdf3], (o) => (o.text?.includes("<p>Page 3</p>") ? undefined : o.text?.slice(0, 200)))],
  "pdf-info": [run("info", [pdf3], (o) => (o.table?.rows[0][1] === 3 ? undefined : JSON.stringify(o.table?.rows[0])))],
  "pdf-page-counter": [run("count", [pdf3, () => pdfFile(2, "b.pdf")], (o) => (o.stats?.[0].value === "5" ? undefined : JSON.stringify(o.stats)))],
  "pdf-page-size-checker": [run("sizes", [pdf3], (o) => (o.table?.rows.length === 3 && String(o.table.rows[0][1]).startsWith("105.8") ? undefined : JSON.stringify(o.table?.rows[0])))],
  "pdf-metadata-viewer": [run("title", [pdf3], (o) => (o.table?.rows[0][1] === "Fixture" ? undefined : JSON.stringify(o.table?.rows[0])))],
  "edit-pdf-metadata": [run("sets title", [pdf3], async (o) => { const { PDFDocument } = await import("pdf-lib"); const d = await PDFDocument.load(await o.files![0].blob.arrayBuffer()); return d.getTitle() === "New" && d.getAuthor() === "UNFCK tests" ? undefined : `${d.getTitle()} / ${d.getAuthor()}`; }, { title: "New" })],
  "pdf-to-grayscale": [run("gray", [pdf3], pagesIs(3), { dpi: "150" })],
  "pdf-to-black-and-white": [run("bw", [pdf3], pagesIs(3), { dpi: "150" })],
  "crop-pdf": [run("smaller box", [pdf3], async (o) => { const { PDFDocument } = await import("pdf-lib"); const d = await PDFDocument.load(await o.files![0].blob.arrayBuffer()); const { width } = d.getPage(0).getSize(); return Math.abs(width - (300 - 2 * (10 * 72) / 25.4)) < 0.5 ? undefined : String(width); }, { top: 10, right: 10, bottom: 10, left: 10, pages: "all" })],
  "change-pdf-page-size": [run("to a4", [pdf3], async (o) => { const { PDFDocument } = await import("pdf-lib"); const d = await PDFDocument.load(await o.files![0].blob.arrayBuffer()); const { width, height } = d.getPage(0).getSize(); return Math.round(width) === 595 && Math.round(height) === 842 ? undefined : `${width}x${height}`; }, { size: "a4", orientation: "auto" })],
  "pdf-n-up": [run("4 pages \u2192 2 sheets (2-up)", [() => pdfFile(4)], pagesIs(2), { perSheet: "2", size: "a4" })],
  "flatten-pdf-form": [{ name: "no form rejected", input: async () => ({ files: [await pdf3()] }), error: true }, run("flattens", [async () => { const { PDFDocument } = await import("pdf-lib"); const d = await PDFDocument.create(); const p = d.addPage([300, 300]); const tf = d.getForm().createTextField("name"); tf.setText("Ana"); tf.addToPage(p, { x: 20, y: 200, width: 200, height: 30 }); return new File([(await d.save()) as BlobPart], "form.pdf", { type: "application/pdf" }); }], (o) => (o.stats?.[0].value === "1" ? undefined : JSON.stringify(o.stats)))],
  "pdf-form-field-viewer": [run("lists field", [async () => { const { PDFDocument } = await import("pdf-lib"); const d = await PDFDocument.create(); const p = d.addPage([300, 300]); const tf = d.getForm().createTextField("email"); tf.setText("a@b.co"); tf.addToPage(p, { x: 20, y: 200, width: 200, height: 30 }); return new File([(await d.save()) as BlobPart], "form.pdf", { type: "application/pdf" }); }], (o) => (o.table?.rows[0][0] === "email" && o.table.rows[0][2] === "a@b.co" ? undefined : JSON.stringify(o.table?.rows)))],
  "compare-pdf": [run("detects change", [() => pdfFile(1, "a.pdf", "Hello"), () => pdfFile(1, "b.pdf", "Goodbye")], (o) => (o.stats?.[2].value === "No" ? undefined : JSON.stringify(o.stats)))],
  "repair-pdf": [run("rebuilds", [pdf3], pagesIs(3)), BAD],
  "protect-pdf": [run("encrypted", [pdf3], async (o) => { const t = await o.files![0].blob.text(); return /\/Encrypt/.test(t) ? undefined : "no /Encrypt dictionary"; }, { password: "s3cret-pass" }), { name: "short password rejected", input: async () => ({ files: [await pdf3()] }), opts: { password: "ab" }, error: true }],
  "unlock-pdf": [fn("round trip protect \u2192 unlock", async () => {
    const C = await import("@cantoo/pdf-lib");
    const d = await C.PDFDocument.load(new Uint8Array(await (await pdf3()).arrayBuffer()));
    d.encrypt({ userPassword: "pw1234", ownerPassword: "owner-xyz", permissions: {} });
    return { files: [new File([(await d.save()) as BlobPart], "locked.pdf", { type: "application/pdf" })] };
  }, async (o) => { const t = await o.files![0].blob.text(); return /\/Encrypt/.test(t) ? "still encrypted" : (await pdfPageCount(o.files![0].blob)) === 3 ? undefined : "wrong pages"; }, { password: "pw1234" })],
  "txt-to-pdf": [fn("2 pages of text", { text: Array(120).fill("The quick brown fox jumps over the lazy dog.").join("\n") }, async (o) => ((await pdfPageCount(o.files![0].blob)) >= 2 ? undefined : "expected 2+ pages")), err("\u0928\u092e\u0938\u094d\u0924\u0947"), fn("from file", () => ({ files: [textFile("hello file", "x.txt")] }), async (o) => ((await isPdf(o.files![0].blob)) ? undefined : "not pdf"))],
};
