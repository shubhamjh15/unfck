/**
 * Test fixtures generated at runtime (no binary blobs in the repo).
 * Every fixture is a real, valid file of its type.
 */

export const textFile = (content: string, name = "file.txt", type = "text/plain") => new File([content], name, { type });

export async function canvasImage(w = 64, h = 48, type = "image/png", name?: string, opts: { alpha?: boolean; quality?: number } = {}): Promise<File> {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  if (!opts.alpha) {
    g.fillStyle = "#ffffff";
    g.fillRect(0, 0, w, h);
  }
  // deterministic pattern: four coloured quadrants
  g.fillStyle = "#ff0000";
  g.fillRect(0, 0, w / 2, h / 2);
  g.fillStyle = "#00ff00";
  g.fillRect(w / 2, 0, w / 2, h / 2);
  g.fillStyle = "#0000ff";
  g.fillRect(0, h / 2, w / 2, h / 2);
  if (!opts.alpha) {
    g.fillStyle = "#000000";
    g.fillRect(w / 2, h / 2, w / 2, h / 2);
  }
  const blob: Blob = await new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("toBlob failed"))), type, opts.quality ?? 0.92));
  const ext = type.split("/")[1].replace("jpeg", "jpg");
  return new File([blob], name ?? `fixture.${ext}`, { type: blob.type });
}

export const pngFile = (w = 64, h = 48, name = "fixture.png") => canvasImage(w, h, "image/png", name);
export const alphaPng = (w = 64, h = 48) => canvasImage(w, h, "image/png", "alpha.png", { alpha: true });
export const jpgFile = (w = 64, h = 48, name = "fixture.jpg") => canvasImage(w, h, "image/jpeg", name);
export const webpFile = (w = 64, h = 48) => canvasImage(w, h, "image/webp", "fixture.webp");

export function svgFile(w = 40, h = 30) {
  return new File([`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#ff0000"/><circle cx="${w / 2}" cy="${h / 2}" r="${h / 4}" fill="#0000ff"/></svg>`], "fixture.svg", { type: "image/svg+xml" });
}

export function bmpFile(w = 8, h = 4) {
  const rowSize = Math.ceil((w * 3) / 4) * 4;
  const size = 54 + rowSize * h;
  const b = new Uint8Array(size);
  const dv = new DataView(b.buffer);
  b[0] = 0x42;
  b[1] = 0x4d;
  dv.setUint32(2, size, true);
  dv.setUint32(10, 54, true);
  dv.setUint32(14, 40, true);
  dv.setInt32(18, w, true);
  dv.setInt32(22, h, true);
  dv.setUint16(26, 1, true);
  dv.setUint16(28, 24, true);
  dv.setUint32(34, rowSize * h, true);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const o = 54 + y * rowSize + x * 3;
    b[o] = 255; // blue
    b[o + 1] = x * 30;
    b[o + 2] = y * 60;
  }
  return new File([b], "fixture.bmp", { type: "image/bmp" });
}

export async function gifFile(frames = 3, w = 16, h = 16): Promise<File> {
  const { GIFEncoder, quantize, applyPalette } = await import("gifenc");
  const gif = GIFEncoder();
  for (let f = 0; f < frames; f++) {
    const data = new Uint8ClampedArray(w * h * 4);
    for (let p = 0; p < w * h; p++) {
      data[p * 4] = f === 0 ? 255 : 0;
      data[p * 4 + 1] = f === 1 ? 255 : 0;
      data[p * 4 + 2] = f === 2 ? 255 : 0;
      data[p * 4 + 3] = 255;
    }
    const pal = quantize(data, 16);
    gif.writeFrame(applyPalette(data, pal), w, h, { palette: pal, delay: 100 });
  }
  gif.finish();
  return new File([gif.bytes() as BlobPart], "fixture.gif", { type: "image/gif" });
}

export async function pdfFile(pages = 3, name = "fixture.pdf", text = "Page"): Promise<File> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  for (let p = 0; p < pages; p++) {
    const page = doc.addPage([300, 400]);
    page.drawText(`${text} ${p + 1}`, { x: 40, y: 340, size: 24, font, color: rgb(0, 0, 0) });
    page.drawRectangle({ x: 40, y: 100, width: 100, height: 100, color: rgb(1, 0, 0) });
  }
  doc.setTitle("Fixture");
  doc.setAuthor("UNFCK tests");
  const bytes = await doc.save();
  return new File([bytes as BlobPart], name, { type: "application/pdf" });
}

/** A two-page “real document”: title, headings, wrapped paragraph with a hyphen break, bullets, a table, an image, footers and a two-column page. */
export async function richPdf(): Promise<File> {
  const { PDFDocument, StandardFonts, rgb } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const reg = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);
  const black = rgb(0, 0, 0);
  const p1 = doc.addPage([595, 842]);
  const t = (pg: typeof p1, s: string, x: number, y: number, size = 11, f = reg) => pg.drawText(s, { x, y, size, font: f, color: black });
  const title = "Quarterly Report";
  t(p1, title, (595 - bold.widthOfTextAtSize(title, 26)) / 2, 770, 26, bold);
  t(p1, "1. Summary", 72, 720, 16, bold);
  t(p1, "This quarter the company improved its overall finan-", 72, 695);
  t(p1, "cial performance across every region, with stronger sales,", 72, 680);
  t(p1, "lower costs and better customer retention than last year.", 72, 665);
  t(p1, "• Revenue grew by twelve percent", 90, 635);
  t(p1, "• Costs fell in every region", 90, 620);
  t(p1, "Region", 72, 585, 11, bold);
  t(p1, "Q1", 250, 585, 11, bold);
  t(p1, "Q2", 400, 585, 11, bold);
  const rows = [["North", "1,200", "1,450"], ["South", "980", "1,105"], ["East", "0042", "(120)"]];
  rows.forEach((r, k) => r.forEach((c, j) => t(p1, c, [72, 250, 400][j], 568 - k * 17)));
  const png = await pngFile(60, 40);
  const img = await doc.embedPng(await png.arrayBuffer());
  p1.drawImage(img, { x: 72, y: 380, width: 150, height: 100 });
  t(p1, "Figure caption under the chart.", 72, 360);
  t(p1, "Page 1", 280, 30, 9);
  const p2 = doc.addPage([595, 842]);
  t(p2, "2. Details", 72, 770, 16, bold);
  for (let k = 0; k < 10; k++) {
    t(p2, `Left column line ${k + 1} of the article text`, 72, 730 - k * 14);
    t(p2, `Right column line ${k + 1} keeps going here`, 320, 730 - k * 14);
  }
  t(p2, "Page 2", 280, 30, 9);
  return new File([(await doc.save()) as BlobPart], "report.pdf", { type: "application/pdf" });
}

export async function pdfWithImage(): Promise<File> {
  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();
  const png = await pngFile(20, 10);
  const img = await doc.embedPng(await png.arrayBuffer());
  const page = doc.addPage([200, 200]);
  page.drawImage(img, { x: 10, y: 10, width: 100, height: 50 });
  return new File([(await doc.save()) as BlobPart], "img.pdf", { type: "application/pdf" });
}

export function wavFile(seconds = 1, rate = 8000, channels = 1, freq = 440, name = "fixture.wav"): File {
  const n = Math.round(seconds * rate);
  const b = new ArrayBuffer(44 + n * channels * 2);
  const dv = new DataView(b);
  const w = (o: number, s: string) => [...s].forEach((c, k) => dv.setUint8(o + k, c.charCodeAt(0)));
  w(0, "RIFF");
  dv.setUint32(4, 36 + n * channels * 2, true);
  w(8, "WAVE");
  w(12, "fmt ");
  dv.setUint32(16, 16, true);
  dv.setUint16(20, 1, true);
  dv.setUint16(22, channels, true);
  dv.setUint32(24, rate, true);
  dv.setUint32(28, rate * channels * 2, true);
  dv.setUint16(32, channels * 2, true);
  dv.setUint16(34, 16, true);
  w(36, "data");
  dv.setUint32(40, n * channels * 2, true);
  for (let i = 0; i < n; i++) {
    // half amplitude tone with 0.25s of silence at start and end for silence tools
    const t = i / rate;
    const silent = t < 0.15 || t > seconds - 0.15;
    const v = silent ? 0 : Math.sin(2 * Math.PI * freq * t) * 0.5;
    for (let c = 0; c < channels; c++) dv.setInt16(44 + (i * channels + c) * 2, v * 32767, true);
  }
  return new File([b], name, { type: "audio/wav" });
}

export async function zipFile(entries: Record<string, string> = { "a.txt": "alpha", "dir/b.txt": "bravo" }, name = "fixture.zip"): Promise<File> {
  const { zipSync, strToU8 } = await import("fflate");
  const data = zipSync(Object.fromEntries(Object.entries(entries).map(([k, v]) => [k, strToU8(v)])));
  return new File([data as BlobPart], name, { type: "application/zip" });
}

export async function docxFile(): Promise<File> {
  const d = await import("docx");
  const doc = new d.Document({
    sections: [
      {
        children: [
          new d.Paragraph({ text: "Fixture Title", heading: d.HeadingLevel.HEADING_1 }),
          new d.Paragraph({ children: [new d.TextRun("Hello "), new d.TextRun({ text: "bold", bold: true }), new d.TextRun(" world. Visit https://example.com today.")] }),
          new d.Table({ rows: [new d.TableRow({ children: [new d.TableCell({ children: [new d.Paragraph("A1")] }), new d.TableCell({ children: [new d.Paragraph("B1")] })] }), new d.TableRow({ children: [new d.TableCell({ children: [new d.Paragraph("A2")] }), new d.TableCell({ children: [new d.Paragraph("B2")] })] })] }),
        ],
      },
    ],
  });
  const blob = await d.Packer.toBlob(doc);
  return new File([blob], "fixture.docx", { type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document" });
}

export async function xlsxFile(): Promise<File> {
  const XLSX = await import("xlsx");
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["name", "age"], ["Ana", 31], ["Bo", 27]]), "People");
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet([["sku", "qty"], ["X1", 5]]), "Stock");
  const out = XLSX.write(wb, { type: "array", bookType: "xlsx" });
  return new File([out], "fixture.xlsx", { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
}

export function garbageFile(name = "broken.bin", type = "") {
  const b = new Uint8Array(64);
  for (let i = 0; i < b.length; i++) b[i] = (i * 37 + 11) % 256;
  return new File([b], name, { type });
}

/* --- output helpers used by checks --- */
export async function headBytes(b: Blob, n = 16) {
  return new Uint8Array(await b.slice(0, n).arrayBuffer());
}
export async function isPng(b: Blob) {
  const h = await headBytes(b, 8);
  return h[0] === 0x89 && h[1] === 0x50 && h[2] === 0x4e && h[3] === 0x47;
}
export async function isJpg(b: Blob) {
  const h = await headBytes(b, 3);
  return h[0] === 0xff && h[1] === 0xd8 && h[2] === 0xff;
}
export async function isWebp(b: Blob) {
  const h = await headBytes(b, 12);
  return String.fromCharCode(...h.slice(0, 4)) === "RIFF" && String.fromCharCode(...h.slice(8, 12)) === "WEBP";
}
export async function isPdf(b: Blob) {
  return String.fromCharCode(...(await headBytes(b, 5))) === "%PDF-";
}
export async function isZip(b: Blob) {
  const h = await headBytes(b, 4);
  return h[0] === 0x50 && h[1] === 0x4b;
}
export async function isGif(b: Blob) {
  return String.fromCharCode(...(await headBytes(b, 4))) === "GIF8";
}
export async function imageSize(b: Blob): Promise<[number, number]> {
  const bmp = await createImageBitmap(b);
  const r: [number, number] = [bmp.width, bmp.height];
  bmp.close();
  return r;
}
export async function pdfPageCount(b: Blob) {
  const { PDFDocument } = await import("pdf-lib");
  const d = await PDFDocument.load(await b.arrayBuffer());
  return d.getPageCount();
}
export async function pixelAt(b: Blob, x: number, y: number): Promise<[number, number, number, number]> {
  const bmp = await createImageBitmap(b);
  const c = new OffscreenCanvas(bmp.width, bmp.height);
  const g = c.getContext("2d")!;
  g.drawImage(bmp, 0, 0);
  const d = g.getImageData(x, y, 1, 1).data;
  return [d[0], d[1], d[2], d[3]];
}

export async function tiffFile(w = 20, h = 10): Promise<File> {
  const UTIF = (await import("utif")).default;
  const rgba = new Uint8Array(w * h * 4);
  for (let p = 0; p < w * h; p++) {
    rgba[p * 4] = 255;
    rgba[p * 4 + 3] = 255;
  }
  return new File([UTIF.encodeImage(rgba, w, h)], "fixture.tiff", { type: "image/tiff" });
}

/** A short real video recorded from an animated canvas (+ a tone) with MediaRecorder. */
export async function videoFile(seconds = 1.2, w = 320, h = 240, withAudio = true, name = "fixture.webm"): Promise<File> {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d")!;
  const vs = c.captureStream(30);
  let ac: AudioContext | null = null;
  const tracks = [...vs.getVideoTracks()];
  if (withAudio) {
    ac = new AudioContext();
    const o = ac.createOscillator();
    const d = ac.createMediaStreamDestination();
    o.connect(d);
    o.start();
    tracks.push(...d.stream.getAudioTracks());
  }
  const mime = ["video/webm;codecs=vp8,opus", "video/webm"].find((t) => MediaRecorder.isTypeSupported(t)) ?? "";
  const rec = new MediaRecorder(new MediaStream(tracks), mime ? { mimeType: mime } : undefined);
  const chunks: Blob[] = [];
  rec.ondataavailable = (e) => e.data.size && chunks.push(e.data);
  const done = new Promise<void>((r) => (rec.onstop = () => r()));
  rec.start(100);
  const t0 = performance.now();
  await new Promise<void>((res) => {
    const tick = () => {
      const t = (performance.now() - t0) / 1000;
      x.fillStyle = `hsl(${(t * 120) % 360},70%,50%)`;
      x.fillRect(0, 0, w, h);
      x.fillStyle = "#fff";
      x.fillRect((t * 200) % w, h / 3, 40, 40);
      if (t < seconds) requestAnimationFrame(tick);
      else res();
    };
    tick();
  });
  rec.stop();
  await done;
  vs.getTracks().forEach((t) => t.stop());
  await ac?.close();
  return new File(chunks, name, { type: "video/webm" });
}

/** A real HEIC photo (heic2any's MIT-licensed demo image), served from /selftest for the browser suite. */
export async function heicFile(name = "photo.heic"): Promise<File> {
  const r = await fetch("/selftest/sample.heic");
  if (!r.ok) throw new Error("sample.heic missing");
  return new File([await r.blob()], name, { type: "image/heic" });
}
