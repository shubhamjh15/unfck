/**
 * The studio and interactive tools as plain functions, for the unfck-tools package (the interfaces are
 * declared in src/registry/sdk-adapters.ts). Every processor drives the studio's own document model and
 * renderer, so a file made here is the file the studio would export with the same settings.
 * Browser-only: canvas, Web Audio and pdf.js. The package runs this engine in its Chromium runtime.
 */
import { ToolError, type EngineModule, type OutFile, type ProcessingContext, type ToolInput, type ToolOutput } from "@/registry/types";
import { baseName } from "@/runtime/download";

/* ---------------- shared helpers ---------------- */

const one = (i: ToolInput, what = "an image") => {
  const f = i.files?.[0];
  if (!f) throw new ToolError(`Choose ${what} first.`);
  return f;
};

async function loadImg(f: Blob, name = "the image"): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(f);
  try {
    const im = new Image();
    im.src = url;
    await im.decode();
    return im;
  } catch {
    throw new ToolError(`“${name}” couldn't be opened as an image. Try a JPG, PNG or WebP.`);
  } finally {
    setTimeout(() => URL.revokeObjectURL(url), 0);
  }
}

function blobOf(c: HTMLCanvasElement, format: string, quality = 0.92): Promise<Blob> {
  const type = format === "jpeg" || format === "jpg" ? "image/jpeg" : format === "webp" ? "image/webp" : "image/png";
  let src = c;
  if (type === "image/jpeg") {
    // JPEG has no alpha: flatten on white, as the studios do
    src = document.createElement("canvas");
    src.width = c.width;
    src.height = c.height;
    const x = src.getContext("2d")!;
    x.fillStyle = "#ffffff";
    x.fillRect(0, 0, c.width, c.height);
    x.drawImage(c, 0, 0);
  }
  return new Promise((res, rej) => src.toBlob((b) => (b ? res(b) : rej(new ToolError("The image is too large for this browser to encode. Try a smaller scale."))), type, quality));
}

const ext = (format: string) => (format === "jpeg" ? "jpg" : format);
const num = (v: unknown, d: number) => (v === "" || v === undefined || v === null || !Number.isFinite(Number(v)) ? d : Number(v));
const slug = (s: string, d: string) => s.trim().replace(/\.[^.]+$/, "").replace(/[^\w-]+/g, "-").replace(/^-+|-+$/g, "") || d;

function parseJson<T>(text: string | undefined, what: string): T {
  const t = String(text ?? "").trim();
  if (!t) throw new ToolError(`Paste the ${what} as JSON.`);
  try {
    return JSON.parse(t) as T;
  } catch (e) {
    throw new ToolError(`The ${what} isn't valid JSON: ${(e as Error).message}`);
  }
}

/** "1-3, 5, 8-end" -> 0-based page indexes within n pages */
function pageList(spec: string, n: number, label: string): number[] {
  const out: number[] = [];
  for (const raw of spec.split(/[,\s]+/).filter(Boolean)) {
    const m = /^(\d+|end)(?:-(\d+|end))?$/i.exec(raw);
    if (!m) throw new ToolError(`${label}: “${raw}” isn't a page or range like 3 or 2-5.`);
    const v = (s: string) => (/end/i.test(s) ? n : Number(s));
    const a = v(m[1]),
      b = m[2] ? v(m[2]) : a;
    if (a < 1 || b < 1 || a > n || b > n) throw new ToolError(`${label}: page ${a > n || a < 1 ? a : b} doesn't exist (the document has ${n}).`);
    for (let k = a; a <= b ? k <= b : k >= b; k += a <= b ? 1 : -1) out.push(k - 1);
  }
  return out;
}

/* ---------------- code to image ---------------- */

const THEME_IDS = ["unfck-night", "paper", "ember", "ocean", "grape", "forest", "mono-light", "mono-dark"];

async function codeToImage(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const code = String(i.text ?? "").replace(/\s+$/, "");
  if (!code.trim()) throw new ToolError("Paste some code first.");
  const [{ prism, tokenize, detect }, { CODE_DOC0, renderCode }, { canvasFont, uiFont }] = await Promise.all([import("@/components/studio/code/prism"), import("@/components/studio/code/render"), import("@/components/studio/fonts")]);
  const P = await prism();
  const family = await canvasFont("mono");
  await canvasFont("mono5");
  const lang = o.language && o.language !== "auto" ? String(o.language) : detect(code);
  const d = {
    ...CODE_DOC0,
    code,
    lang,
    auto: false,
    theme: Math.max(0, THEME_IDS.indexOf(String(o.theme ?? "unfck-night"))),
    frame: (o.frame as "mac") ?? "mac",
    title: String(o.title ?? ""),
    bg: (o.background as "gradient") ?? "gradient",
    g1: String(o.color1 ?? CODE_DOC0.g1),
    g2: String(o.color2 ?? CODE_DOC0.g2),
    angle: num(o.angle, CODE_DOC0.angle),
    solid: String(o.solid ?? CODE_DOC0.solid),
    pad: num(o.padding, CODE_DOC0.pad),
    radius: num(o.radius, CODE_DOC0.radius),
    shadow: o.shadow !== false,
    font: num(o.fontSize, CODE_DOC0.font),
    numbers: o.lineNumbers !== false,
    start: num(o.startLine, 1),
    highlight: String(o.highlight ?? ""),
    minWidth: num(o.minWidth, CODE_DOC0.minWidth),
  };
  const lines = tokenize(P, code, lang);
  const c = document.createElement("canvas");
  renderCode(c, d, lines, family, num(o.scale, 2), uiFont());
  const blob = await blobOf(c, "png");
  return { files: [{ name: `${slug(d.title, "code")}.png`, blob }], previews: [blob], stats: [{ label: "Language", value: lang }, { label: "Size", value: `${c.width}×${c.height}` }] };
}

/* ---------------- screenshot studio ---------------- */

async function screenshotStudio(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const f = one(i, "a screenshot");
  const img = await loadImg(f, f.name);
  const R = await import("@/components/studio/screenshot/render");
  const bgType = String(o.background ?? "mesh") as (typeof R.DEFAULT_DOC)["bg"]["type"];
  const preset = Math.max(1, Math.round(num(o.preset, 1))) - 1;
  const gr = R.GRADIENTS[preset % R.GRADIENTS.length];
  const d = structuredClone(R.DEFAULT_DOC);
  d.bg = { ...d.bg, type: bgType, mesh: preset % R.MESHES.length, g1: gr[0], g2: gr[1], angle: gr[2], solid: String(o.solid ?? d.bg.solid) };
  d.frame = { ...d.frame, type: String(o.frame ?? "mac") as "mac", theme: String(o.theme ?? "dark") as "dark", url: String(o.url ?? "unfck.site"), title: String(o.title ?? ""), showTitle: !!o.title };
  d.layout = { ...d.layout, pad: num(o.padding, 10), radius: num(o.radius, 14), shadow: String(o.shadow ?? "large") as "large", size: String(o.size ?? "auto") };
  d.persp = { ...d.persp, rx: num(o.tiltX, 0), ry: num(o.tiltY, 0) };
  const format = String(o.format ?? "png");
  const c = document.createElement("canvas");
  // as the studio's export: fixed social sizes come out at exactly their pixels, times the scale
  const S = R.geometry(d, img).presetScale * num(o.scale, 2);
  const g = R.geometry(d, img);
  if (g.outW * S * g.outH * S > 268e6) throw new ToolError("That export is too large for a browser canvas. Pick a smaller scale.");
  R.renderDoc(c, d, img, S, null, { flatWhite: format === "jpeg" && bgType === "none" });
  const blob = await blobOf(c, format);
  return { files: [{ name: `${baseName(f.name)}-framed.${ext(format)}`, blob }], previews: [blob], stats: [{ label: "Size", value: `${c.width}×${c.height}` }] };
}

/* ---------------- photo editor ---------------- */

const ADJ_KEYS = ["exposure", "contrast", "highlights", "shadows", "whites", "blacks", "temperature", "tint", "saturation", "vibrance", "hue", "sharpen", "blur", "vignette", "grain", "fade"] as const;

async function photoEditor(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const f = one(i, "a photo");
  const img = await loadImg(f, f.name);
  const P = await import("@/components/studio/photo/pipeline");
  const filter = P.FILTERS.find((x) => x.name === o.filter) ?? P.FILTERS[0];
  const a = { ...P.ZERO, ...filter.a };
  for (const k of ADJ_KEYS) a[k] = Math.max(-180, Math.min(180, a[k] + num(o[k], 0)));
  let crop = { x: 0, y: 0, w: 1, h: 1 };
  const cs = String(o.crop ?? "").trim();
  if (cs) {
    const p = cs.split(/[,\s]+/).map(Number);
    if (p.length !== 4 || p.some((v) => !Number.isFinite(v) || v < 0 || v > 100) || p[2] <= 0 || p[3] <= 0 || p[0] + p[2] > 100.001 || p[1] + p[3] > 100.001)
      throw new ToolError("Crop takes four percentages: left, top, width, height, inside the image (for example 10,10,80,80).");
    crop = { x: p[0] / 100, y: p[1] / 100, w: p[2] / 100, h: p[3] / 100 };
  }
  const g = { rot: num(o.rotate, 0) as 0, flipH: o.flipH === true, flipV: o.flipV === true, straighten: num(o.straighten, 0), crop };
  const c = P.renderPhoto(img, g, a, 1);
  const inType = /png/.test(f.type) ? "png" : /webp/.test(f.type) ? "webp" : "jpeg";
  const format = !o.format || o.format === "same" ? inType : String(o.format);
  const blob = await blobOf(c, format, num(o.quality, 92) / 100);
  return { files: [{ name: `${baseName(f.name)}-edited.${ext(format)}`, blob }], previews: [blob], stats: [{ label: "Size", value: `${c.width}×${c.height}` }, { label: "Filter", value: filter.name }] };
}

/* ---------------- meme generator ---------------- */

async function memeGenerator(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const files = i.files ?? [];
  const M = await import("@/components/studio/meme/render");
  const { canvasFont } = await import("@/components/studio/fonts");
  const layout = String(o.layout ?? "classic") as "classic";
  const need = M.PANELS[layout];
  if (files.length < need) throw new ToolError(`The ${layout} layout needs ${need} image${need > 1 ? "s" : ""}; got ${files.length}.`);
  const imgs = await Promise.all(files.slice(0, need).map((f) => loadImg(f, f.name)));
  const d = M.defaults(layout, num(o.width, 1200));
  const map = new Map<string, HTMLImageElement>();
  d.panels = d.panels.map((p, k) => {
    map.set(`i${k}`, imgs[k]);
    return { ...p, img: `i${k}` };
  });
  if (layout === "classic" || layout === "caption") {
    // as the studio does: the canvas takes the first image's proportions
    const W = Math.min(1600, Math.max(600, imgs[0].width));
    d.W = W;
    d.H = Math.round((W * imgs[0].height) / imgs[0].width);
  }
  const size = num(o.size, 10) / 100;
  const style = { font: String(o.font ?? "impact") as "impact", color: String(o.color ?? "#ffffff"), stroke: String(o.stroke ?? "#000000"), caps: o.caps !== false };
  if (layout === "classic") {
    const top = String(o.top ?? ""),
      bottom = String(o.bottom ?? "");
    if (!top && !bottom) throw new ToolError("Add a top or bottom text.");
    d.texts = [top && M.T({ text: top, cy: 0.1, size, ...style }), bottom && M.T({ text: bottom, cy: 0.9, size, ...style })].filter(Boolean) as typeof d.texts;
  } else if (layout === "caption") {
    if (!String(o.caption ?? "").trim()) throw new ToolError("Add the caption text.");
    d.caption = String(o.caption);
    d.texts = [];
  } else {
    const lines = String(o.texts ?? "").split("\n").map((s) => s.trim());
    d.texts = d.texts.map((t, k) => ({ ...t, ...style, size: t.size, text: lines[k] ?? "" })).filter((t) => t.text);
  }
  const fam = { anton: await canvasFont("anton"), serif: await canvasFont("serif") };
  const c = document.createElement("canvas");
  M.render(c, d, map, 1, fam);
  const format = String(o.format ?? "png");
  const blob = await blobOf(c, format);
  return { files: [{ name: `meme.${ext(format)}`, blob }], previews: [blob], stats: [{ label: "Size", value: `${c.width}×${c.height}` }] };
}

/* ---------------- invoice generator ---------------- */

async function invoiceGenerator(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const src = parseJson<Record<string, unknown>>(i.text, "invoice");
  if (!src || typeof src !== "object" || Array.isArray(src)) throw new ToolError("The invoice JSON must be an object.");
  const M = await import("@/components/studio/invoice/model");
  const base = M.blank();
  // the studio's sample content must not leak into a real document
  const d = {
    ...base,
    locale: "en-US",
    from: { name: "", address: "", email: "", phone: "", taxId: "", logo: null },
    to: { name: "", address: "", email: "" },
    items: [],
    notes: "",
    payment: "",
    ...src,
    kind: (src.kind as typeof base.kind) ?? (o.kind as typeof base.kind) ?? "invoice",
    template: (src.template as typeof base.template) ?? (o.template as typeof base.template) ?? "clean",
    page: (src.page as typeof base.page) ?? (o.page as typeof base.page) ?? "A4",
  } as typeof base;
  d.from = { ...{ name: "", address: "", email: "", phone: "", taxId: "", logo: null }, ...(src.from as object) };
  d.to = { ...{ name: "", address: "", email: "" }, ...(src.to as object) };
  if (!Array.isArray(src.items) || !src.items.length) throw new ToolError('Add at least one line in "items": [{ "desc": "Work", "qty": 1, "price": 100 }].');
  d.items = (src.items as Record<string, unknown>[]).map((it, k) => {
    if (!it || typeof it !== "object") throw new ToolError(`items[${k}] must be an object with desc, qty and price.`);
    const qty = Number(it.qty ?? 1),
      price = Number(it.price ?? 0),
      tax = Number(it.tax ?? 0);
    if (![qty, price, tax].every(Number.isFinite)) throw new ToolError(`items[${k}]: qty, price and tax must be numbers.`);
    return { id: M.itemId(), desc: String(it.desc ?? ""), qty, price, tax };
  });
  if (!d.from.name) throw new ToolError('Add who it\'s from: "from": { "name": "...", "address": "..." }.');
  try {
    new Intl.NumberFormat(d.locale, { style: "currency", currency: d.currency });
  } catch {
    throw new ToolError(`“${d.currency}” isn't a currency code. Use one like USD, EUR, GBP or INR.`);
  }
  const { bytes, replaced } = await M.invoicePdf(d);
  const t = M.totals(d);
  const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
  return {
    files: [{ name: `${slug(d.number, d.kind)}.pdf`, blob }],
    stats: [
      { label: "Total", value: M.money(t.total, d) },
      { label: "Lines", value: String(d.items.length) },
    ],
    warnings: replaced ? [`${replaced} character${replaced > 1 ? "s" : ""} outside the PDF's standard fonts were replaced.`] : undefined,
  };
}

/* ---------------- PDF organizer ---------------- */

async function pdfOrganizer(i: ToolInput, o: Record<string, unknown>, ctx: ProcessingContext): Promise<ToolOutput> {
  const files = i.files ?? [];
  if (!files.length) throw new ToolError("Choose a PDF first.");
  const D = await import("@/components/studio/pdf/pdfdoc");
  const sources = [];
  for (const [k, f] of files.entries()) {
    ctx.progress(k / files.length, `Reading ${f.name}`);
    try {
      sources.push(await D.openSource(f, k));
    } catch (e) {
      throw new ToolError(`“${f.name}” couldn't be opened as a PDF: ${(e as Error).message}`);
    }
  }
  let pages = sources.flatMap((s) => Array.from({ length: s.pageCount }, (_, index) => ({ key: D.pageKey(), src: s.id, index, rot: 0, w: 0, h: 0 })));
  const n0 = pages.length;
  if (String(o.order ?? "").trim()) pages = pageList(String(o.order), n0, "Page order").map((k) => ({ ...pages[k], key: D.pageKey() }));
  if (String(o.rotate ?? "").trim()) {
    for (const part of String(o.rotate).split(/[,;]/).map((s) => s.trim()).filter(Boolean)) {
      const m = /^([\dend\s-]+):\s*(-?\d+)$/i.exec(part);
      if (!m || Number(m[2]) % 90) throw new ToolError(`Rotate: “${part}” should look like 3:90 or 2-4:180.`);
      for (const k of pageList(m[1], pages.length, "Rotate")) pages[k] = { ...pages[k], rot: (((pages[k].rot + Number(m[2])) % 360) + 360) % 360 };
    }
  }
  if (String(o.remove ?? "").trim()) {
    const drop = new Set(pageList(String(o.remove), pages.length, "Delete"));
    pages = pages.filter((_, k) => !drop.has(k));
  }
  if (!pages.length) throw new ToolError("That would delete every page. Keep at least one.");
  ctx.progress(0.9, "Building the PDF");
  const bytes = await D.buildPdf(pages, sources, { title: String(o.title ?? "") || undefined });
  const name = files.length > 1 ? "organized.pdf" : `${baseName(files[0].name)}-organized.pdf`;
  return { files: [{ name, blob: new Blob([bytes as BlobPart], { type: "application/pdf" }) }], stats: [{ label: "Pages in", value: String(n0) }, { label: "Pages out", value: String(pages.length) }] };
}

/* ---------------- PDF editor ---------------- */

const OBJ_TYPES = ["text", "image", "rect", "ellipse", "line", "arrow", "highlight", "whiteout", "redact", "ink", "check", "cross"];

async function pdfEditor(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const f = one(i, "a PDF");
  const raw = parseJson<unknown>(String(o.objects ?? "[]") || "[]", "objects");
  const form = parseJson<Record<string, string | boolean>>(String(o.form ?? "{}") || "{}", "form values");
  if (!Array.isArray(raw)) throw new ToolError("objects must be a JSON array.");
  if (!raw.length && !Object.keys(form).length && !o.flatten) throw new ToolError("Add at least one object, a form value or flatten.");
  const E = await import("@/components/studio/pdf/editModel");
  const D = await import("@/components/studio/pdf/pdfdoc");
  const bytes = new Uint8Array(await f.arrayBuffer());
  let src: Awaited<ReturnType<typeof D.openSource>>;
  try {
    src = await D.openSource(f, 0);
  } catch (e) {
    throw new ToolError(`“${f.name}” couldn't be opened as a PDF: ${(e as Error).message}`);
  }
  const objs = (raw as Record<string, unknown>[]).map((r, k) => {
    if (!r || typeof r !== "object") throw new ToolError(`objects[${k}] must be an object.`);
    const type = String(r.type ?? "");
    if (!OBJ_TYPES.includes(type)) throw new ToolError(`objects[${k}].type must be one of ${OBJ_TYPES.join(", ")}.`);
    const page = Number(r.page ?? 1);
    if (!Number.isInteger(page) || page < 1 || page > src.pageCount) throw new ToolError(`objects[${k}].page must be 1 to ${src.pageCount}.`);
    const obj = { id: E.oid(), color: "#111111", w: 0, h: 0, x: 0, y: 0, ...r, type, page: page - 1 } as unknown as Parameters<typeof E.savePdf>[1][number];
    if (type === "text") {
      if (!obj.text) throw new ToolError(`objects[${k}] is text but has no "text".`);
      obj.font ??= "helv";
      obj.size ??= 14;
      if (!r.w || !r.h) Object.assign(obj, E.measureText(obj as never));
    }
    return obj;
  });
  const renderPage = async (page: number, s: number) => {
    const z = D.baseSize(src, { key: "", src: src.id, index: page, rot: 0, w: 0, h: 0 });
    return D.renderPage(src, page, Math.round(z.w * s));
  };
  const out = await E.savePdf(bytes, objs, { formValues: form, flattenForm: o.flatten === true, renderPage });
  const result = out;
  return { files: [{ name: `${baseName(f.name)}-edited.pdf`, blob: new Blob([result as BlobPart], { type: "application/pdf" }) }], stats: [{ label: "Objects placed", value: String(objs.length) }, { label: "Form fields set", value: String(Object.keys(form).length) }] };
}

/* ---------------- audio editor ---------------- */

async function audioEditor(i: ToolInput, o: Record<string, unknown>, ctx: ProcessingContext): Promise<ToolOutput> {
  const f = one(i, "an audio file");
  const A = await import("@/components/studio/audio/engine");
  let c: Awaited<ReturnType<typeof A.decode>>;
  try {
    c = await A.decode(f);
  } catch {
    throw new ToolError(`“${f.name}” couldn't be decoded as audio. Try MP3, WAV, M4A, OGG or FLAC.`);
  }
  const inDur = A.dur(c);
  const s = Math.max(0, num(o.start, 0));
  const e = num(o.end, 0) > 0 ? Math.min(num(o.end, 0), inDur) : inDur;
  if (s >= e) throw new ToolError(`"Keep from" (${s} s) must be before "keep until" (${e.toFixed(2)} s; the file is ${inDur.toFixed(2)} s).`);
  c = A.slice(c, Math.round(s * c.sr), Math.round(e * c.sr));
  if (o.trimSilence === true) c = A.trimSilence(c);
  if (o.mono === true) c = A.toMono(c);
  if (o.reverse === true) c = A.reverse(c, 0, A.len(c));
  const g = num(o.gain, 0);
  if (g) c = A.gain(c, 0, A.len(c), g);
  if (o.normalize === true) c = A.normalize(c, 0, A.len(c), -1);
  const sp = num(o.speed, 1);
  if (sp !== 1) {
    ctx.progress(null, "Changing speed");
    c = await A.speed(c, sp);
  }
  const fi = num(o.fadeIn, 0),
    fo = num(o.fadeOut, 0);
  if (fi > 0) c = A.fadeIn(c, 0, Math.min(A.len(c), Math.round(fi * c.sr)));
  if (fo > 0) c = A.fadeOut(c, Math.max(0, A.len(c) - Math.round(fo * c.sr)), A.len(c));
  const fmt = String(o.format ?? "wav");
  const blob = fmt === "mp3" ? await A.encodeMp3(c, num(o.bitrate, 192), (p) => ctx.progress(p, "Encoding MP3")) : A.encodeWav(c, 16);
  return { files: [{ name: `${baseName(f.name)}-edited.${fmt}`, blob }], stats: [{ label: "Length in", value: A.fmtTime(inDur) }, { label: "Length out", value: A.fmtTime(A.dur(c)) }] };
}

/* ---------------- whiteboard ---------------- */

async function whiteboard(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const src = parseJson<{ bg?: string; els?: Record<string, unknown>[] }>(i.text, "board");
  const els = Array.isArray(src) ? src : src?.els;
  if (!Array.isArray(els) || !els.length) throw new ToolError('Add elements: { "els": [{ "k": "rect", "x": 0, "y": 0, "w": 200, "h": 120 }] }.');
  const kinds = ["path", "hl", "rect", "ellipse", "line", "arrow", "text", "note", "image"];
  const [W, { createElement }, { renderToStaticMarkup }, { uiFont }] = await Promise.all([import("@/components/studio/whiteboard/svg"), import("react"), import("react-dom/server"), import("@/components/studio/fonts")]);
  const list = els.map((e, k) => {
    if (!e || !kinds.includes(String(e.k))) throw new ToolError(`els[${k}].k must be one of ${kinds.join(", ")}.`);
    return { id: `e${k}`, x: 0, y: 0, w: 0, h: 0, stroke: "#111111", fill: null, sw: 3, ...e } as unknown as import("@/components/studio/whiteboard/svg").El;
  });
  const font = uiFont();
  const bs = list.map(W.bounds);
  const x = Math.min(...bs.map((b) => b.x)),
    y = Math.min(...bs.map((b) => b.y));
  const b = { x, y, w: Math.max(...bs.map((q) => q.x + q.w)) - x, h: Math.max(...bs.map((q) => q.y + q.h)) - y };
  const pad = num(o.padding, 40);
  const bg = String(src && !Array.isArray(src) && src.bg ? src.bg : "#f6f4ef");
  const inner = renderToStaticMarkup(createElement("g", null, ...list.map((e) => createElement(W.ElSvg, { key: e.id, e, font }))));
  const w = Math.ceil(b.w + pad * 2),
    h = Math.ceil(b.h + pad * 2);
  const xml = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="${b.x - pad} ${b.y - pad} ${b.w + pad * 2} ${b.h + pad * 2}"><rect x="${b.x - pad}" y="${b.y - pad}" width="${b.w + pad * 2}" height="${b.h + pad * 2}" fill="${W.esc(bg)}"/><style>text{font-family:${W.esc(font)},system-ui,sans-serif}</style>${inner}</svg>`;
  if (o.format === "svg") return { files: [{ name: "whiteboard.svg", blob: new Blob([xml], { type: "image/svg+xml" }) }], text: xml, lang: "xml" };
  const img = await loadImg(new Blob([xml], { type: "image/svg+xml" }), "the board");
  const S = num(o.scale, 2);
  const c = document.createElement("canvas");
  c.width = Math.round(w * S);
  c.height = Math.round(h * S);
  c.getContext("2d")!.drawImage(img, 0, 0, c.width, c.height);
  const blob = await blobOf(c, "png");
  return { files: [{ name: "whiteboard.png", blob }], previews: [blob], stats: [{ label: "Elements", value: String(list.length) }, { label: "Size", value: `${c.width}×${c.height}` }] };
}

/* ---------------- image compare ---------------- */

async function imageCompare(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const fs = i.files ?? [];
  if (fs.length < 2) throw new ToolError("Choose two images: the before and the after.");
  const { diff } = await import("@/components/tools/imgdiff");
  const bmp = async (f: File) => {
    try {
      return await createImageBitmap(f);
    } catch {
      throw new ToolError(`“${f.name}” couldn't be opened as an image.`);
    }
  };
  const [a, b] = [await bmp(fs[0]), await bmp(fs[1])];
  const r = diff(a, b, num(o.threshold, 12), num(o.amplify, 4));
  const blob = await blobOf(r.canvas, "png");
  const notes = a.width !== b.width || a.height !== b.height ? [`The images are different sizes (${a.width}×${a.height} vs ${b.width}×${b.height}); the second was scaled to the first.`] : [];
  return {
    files: [{ name: "difference.png", blob }],
    previews: [blob],
    stats: [
      { label: "Pixels changed", value: `${(r.changed * 100).toFixed(2)}%` },
      { label: "Mean difference", value: `${r.mean.toFixed(2)} / 255` },
      { label: "Compared at", value: `${a.width}×${a.height}` },
    ],
    notes,
  };
}

/* ---------------- signature maker ---------------- */

async function signatureMaker(i: ToolInput, o: Record<string, unknown>): Promise<ToolOutput> {
  const name = String(i.text ?? "").trim();
  if (!name) throw new ToolError("Type the name to sign.");
  const { typedCanvas, trim } = await import("@/components/studio/pdf/sig");
  const sig = trim(typedCanvas(name, String(o.style ?? "a"), String(o.ink ?? "#111111")));
  if (!sig) throw new ToolError("Nothing was drawn. Try another style.");
  const img = await loadImg(await (await fetch(sig.url)).blob(), "the signature");
  const s = num(o.scale, 1);
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * s);
  c.height = Math.round(img.height * s);
  const x = c.getContext("2d")!;
  if (o.background === "white") {
    x.fillStyle = "#fff";
    x.fillRect(0, 0, c.width, c.height);
  }
  x.imageSmoothingQuality = "high";
  x.drawImage(img, 0, 0, c.width, c.height);
  const blob = await blobOf(c, "png");
  return { files: [{ name: "signature.png", blob }], previews: [blob], stats: [{ label: "Size", value: `${c.width}×${c.height}` }], notes: ["Script styles use the fonts installed on the machine that renders them (Segoe Script on Windows, Snell Roundhand on macOS, a cursive fallback elsewhere)."] };
}

/* ---------------- tone generator ---------------- */

async function encode(buf: AudioBuffer, o: Record<string, unknown>, name: string, ctx: ProcessingContext): Promise<OutFile> {
  const A = await import("@/components/studio/audio/engine");
  const clip = { sr: buf.sampleRate, ch: Array.from({ length: buf.numberOfChannels }, (_, k) => buf.getChannelData(k).slice()) };
  const fmt = String(o.format ?? "wav");
  const blob = fmt === "mp3" ? await A.encodeMp3(clip, num(o.bitrate, 192), (p) => ctx.progress(p, "Encoding MP3")) : A.encodeWav(clip, 16);
  return { name: `${name}.${fmt}`, blob };
}

async function toneGenerator(_i: ToolInput, o: Record<string, unknown>, ctx: ProcessingContext): Promise<ToolOutput> {
  const sr = num(o.sampleRate, 44100);
  const secs = num(o.duration, 5);
  if (!(secs > 0) || secs > 600) throw new ToolError("Length must be between 0.1 and 600 seconds.");
  const wave = String(o.wave ?? "sine");
  const f0 = num(o.frequency, 440);
  if (!(f0 > 0) || f0 >= sr / 2) throw new ToolError(`Frequency must be between 1 Hz and ${sr / 2 - 1} Hz at this sample rate.`);
  const sweep = num(o.sweepTo, 0);
  const binaural = num(o.binaural, 0);
  const { noiseBuffer } = await import("@/components/tools/audiogen");
  const oc = new OfflineAudioContext(2, Math.round(sr * secs), sr);
  const gain = oc.createGain();
  const vol = (num(o.volume, 50) / 100) ** 2;
  // 10 ms ramps at both ends: no click at the start or the end of the file
  const ramp = Math.min(0.01, secs / 4);
  gain.gain.setValueAtTime(0, 0);
  gain.gain.linearRampToValueAtTime(vol, ramp);
  gain.gain.setValueAtTime(vol, secs - ramp);
  gain.gain.linearRampToValueAtTime(0, secs);
  const pan = oc.createStereoPanner();
  pan.pan.value = Math.max(-1, Math.min(1, num(o.pan, 0)));
  gain.connect(pan).connect(oc.destination);
  if (wave === "white" || wave === "pink" || wave === "brown") {
    const s = oc.createBufferSource();
    s.buffer = noiseBuffer(oc, wave);
    s.loop = true;
    s.connect(gain);
    s.start(0);
  } else {
    const freqs = binaural ? [f0, f0 + binaural] : [f0];
    const merger = binaural ? oc.createChannelMerger(2) : null;
    freqs.forEach((fq, k) => {
      const osc = oc.createOscillator();
      osc.type = wave as OscillatorType;
      osc.frequency.setValueAtTime(fq, 0);
      if (sweep > 0 && !binaural) osc.frequency.exponentialRampToValueAtTime(Math.min(sweep, sr / 2 - 1), secs);
      if (merger) osc.connect(merger, 0, k);
      else osc.connect(gain);
      osc.start(0);
    });
    merger?.connect(gain);
  }
  ctx.progress(null, "Rendering");
  const buf = await oc.startRendering();
  const label = wave === "white" || wave === "pink" || wave === "brown" ? `${wave}-noise` : sweep ? `sweep-${f0}-${sweep}hz` : binaural ? `binaural-${f0}-${binaural}hz` : `${wave}-${f0}hz`;
  return { files: [await encode(buf, o, label, ctx)], stats: [{ label: "Length", value: `${secs} s` }, { label: "Sample rate", value: `${sr} Hz` }] };
}

/* ---------------- metronome ---------------- */

async function metronome(_i: ToolInput, o: Record<string, unknown>, ctx: ProcessingContext): Promise<ToolOutput> {
  const bpm = num(o.bpm, 100),
    beats = Math.round(num(o.beats, 4)),
    sub = Math.round(num(o.subdivision, 1)),
    bars = Math.round(num(o.bars, 8));
  if (bpm < 20 || bpm > 300) throw new ToolError("Tempo must be 20 to 300 BPM.");
  if (beats < 1 || beats > 12 || bars < 1 || bars > 1000) throw new ToolError("Beats per bar must be 1 to 12 and bars 1 to 1000.");
  const secs = (bars * beats * 60) / bpm;
  if (secs > 1800) throw new ToolError("That click track would be over 30 minutes. Use fewer bars.");
  const { metronomeClick } = await import("@/components/tools/audiogen");
  const sr = 44100;
  const oc = new OfflineAudioContext(1, Math.ceil(sr * (secs + 0.1)), sr);
  const perStep = 60 / bpm / sub;
  const total = bars * beats * sub;
  // the same accent / beat / sub pattern the live metronome schedules
  for (let n = 0; n < total; n++) {
    const step = n % (beats * sub);
    const isBeat = step % sub === 0;
    const beatIdx = Math.floor(step / sub);
    metronomeClick(oc, oc.destination, n * perStep, isBeat ? (beatIdx === 0 && o.accent !== false ? "accent" : "beat") : "sub", String(o.sound ?? "click") as "click", num(o.volume, 70));
  }
  ctx.progress(null, "Rendering");
  const buf = await oc.startRendering();
  return { files: [await encode(buf, o, `metronome-${bpm}bpm-${beats}-${sub > 1 ? `x${sub}-` : ""}${bars}bars`, ctx)], stats: [{ label: "Length", value: `${secs.toFixed(2)} s` }, { label: "Clicks", value: String(total) }] };
}

export const processors: EngineModule = {
  "code-to-image": codeToImage,
  "screenshot-studio": screenshotStudio,
  "photo-editor": photoEditor,
  "meme-generator": memeGenerator,
  "invoice-generator": invoiceGenerator,
  "pdf-organizer": pdfOrganizer,
  "pdf-editor": pdfEditor,
  "audio-editor": audioEditor,
  "online-whiteboard": whiteboard,
  "image-compare": imageCompare,
  "signature-maker": signatureMaker,
  "tone-generator": toneGenerator,
  metronome,
};
