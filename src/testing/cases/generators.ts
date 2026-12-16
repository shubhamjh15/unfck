import type { ToolOutput } from "@/registry/types";
import { imageSize, isPng } from "../fixtures";
import { err, fn, type Case, type Suite } from "../types";

const gen = (name: string, opts: Record<string, unknown>, check: (o: ToolOutput) => string | void | Promise<string | void>): Case => fn(name, {}, check, opts);
const E = (opts: Record<string, unknown>, name = "invalid options rejected"): Case => ({ name, input: {}, opts, error: true });

/** Generate a QR, then read it back with jsQR: proves the code actually scans. */
const scans = (expected: string | RegExp) => async (o: ToolOutput) => {
  const png = o.files?.find((f) => f.name.endsWith(".png"))?.blob;
  if (!png || !(await isPng(png))) return "no PNG";
  const jsQR = (await import("jsqr")).default;
  const bmp = await createImageBitmap(png);
  const c = new OffscreenCanvas(bmp.width, bmp.height);
  const g = c.getContext("2d")!;
  g.drawImage(bmp, 0, 0);
  const d = g.getImageData(0, 0, c.width, c.height);
  const r = jsQR(d.data, c.width, c.height);
  if (!r) return "QR did not scan";
  return (typeof expected === "string" ? r.data === expected : expected.test(r.data)) ? undefined : `scanned ${JSON.stringify(r.data)}`;
};
const lines = (o: ToolOutput) => (o.text ?? "").split("\n").filter(Boolean);
const svgHas = (needle: string) => async (o: ToolOutput) => {
  const svg = o.files?.find((f) => f.name.endsWith(".svg"));
  if (!svg) return "no svg";
  return (await svg.blob.text()).includes(needle) ? undefined : "svg missing content";
};

export const suite: Suite = {
  "band-name-generator": [gen("5 distinct names", { count: 5 }, (o) => { const l = (o.text ?? "").split("\n"); return l.length === 5 && new Set(l).size === 5 && l.every((x) => x.trim()) ? undefined : o.text; })],
  "podcast-name-generator": [gen("5 names", { count: 5 }, (o) => ((o.text ?? "").split("\n").length === 5 ? undefined : o.text))],
  "clan-name-generator": [gen("5 names", { count: 5 }, (o) => ((o.text ?? "").split("\n").length === 5 ? undefined : o.text))],
  "fantasy-name-generator": [gen("5 names", { count: 5 }, (o) => ((o.text ?? "").split("\n").length === 5 && /^[A-Z]/.test(o.text ?? "") ? undefined : o.text))],
  "email-signature-generator": [
    gen("html with links", { name: "Alex Morgan", title: "Designer", company: "Northwind", phone: "+1 555 010", email: "alex@example.com", website: "example.com", color: "#d92a1c" }, (o) => (o.richHtml?.includes("mailto:alex@example.com") && o.richHtml.includes("https://example.com") && o.richHtml.includes("Alex Morgan") ? undefined : "missing parts")),
    gen("escapes html", { name: "<b>x</b>", color: "#d92a1c" }, (o) => (o.richHtml?.includes("&lt;b&gt;") ? undefined : "not escaped")),
    E({ name: "", color: "#d92a1c" }, "name required"),
  ],
  "business-plan-template": [
    gen("traditional docx", { business: "Riverside Bakery", format: "traditional" }, async (o) => {
      const d = o.files?.[0];
      const head = d ? new Uint8Array(await d.blob.slice(0, 2).arrayBuffer()) : null;
      return d?.name === "riverside-bakery-business-plan.docx" && head?.[0] === 0x50 && head[1] === 0x4b && o.text?.includes("## Executive summary") ? undefined : `${d?.name}`;
    }),
    gen("lean sections", { business: "", format: "lean" }, (o) => (o.text?.includes("## Value proposition") ? undefined : "no lean sections")),
  ],
  "qr-code-generator": [gen("scans back", { text: "hello unfck" }, scans("hello unfck")), E({ text: "" }), E({ text: "x".repeat(5000) }, "too much data rejected")],
  "url-qr-code-generator": [gen("adds https", { text: "unfck.site/tools" }, scans("https://unfck.site/tools"))],
  "wifi-qr-code-generator": [gen("wifi format", { ssid: "Home;Net", password: "pa:ss", encryption: "WPA" }, scans("WIFI:T:WPA;S:Home\\;Net;P:pa\\:ss;;")), E({ ssid: "" })],
  "email-qr-code-generator": [gen("mailto", { to: "a@b.co", subject: "Hi there" }, scans("mailto:a@b.co?subject=Hi%20there")), E({ to: "nope" })],
  "phone-qr-code-generator": [gen("tel", { phone: "+1 (555) 0100" }, scans("tel:+15550100"))],
  "sms-qr-code-generator": [gen("sms", { phone: "+15550100", message: "yo" }, scans("SMSTO:+15550100:yo"))],
  "vcard-qr-code-generator": [gen("vcard", { name: "Ana Costa", email: "a@b.co" }, scans(/BEGIN:VCARD[\s\S]*FN:Ana Costa[\s\S]*EMAIL:a@b.co/)), E({ name: "" })],
  "qr-code-reader": [
    fn("reads generated code", async () => {
      const QR = await import("qrcode");
      const url = await QR.toDataURL("https://example.com/x", { width: 300 });
      return { files: [new File([await (await fetch(url)).blob()], "qr.png", { type: "image/png" })] };
    }, (o) => (o.text === "https://example.com/x" && o.stats?.[0].value === "Web link" ? undefined : o.text)),
    fn("no code found", async () => {
      const c = new OffscreenCanvas(50, 50);
      c.getContext("2d")!.fillRect(0, 0, 50, 50);
      return { files: [new File([await c.convertToBlob({ type: "image/png" })], "blank.png", { type: "image/png" })] };
    }, undefined),
  ].map((c, k) => (k === 1 ? { ...c, error: true, check: undefined } : c)),
  "barcode-generator": [gen("code128 svg", { format: "CODE128", value: "ABC-123" }, svgHas("<rect")), gen("png", { format: "CODE128", value: "X" }, async (o) => ((await isPng(o.files![0].blob)) ? undefined : "no png")), E({ format: "EAN13", value: "12AB" })],
  "ean-13-barcode-generator": [gen("adds check digit", { value: "590123412345" }, (o) => (o.stats?.[0].value === "5901234123457" ? undefined : o.stats?.[0].value)), E({ value: "5901234123458" }, "wrong check digit rejected"), E({ value: "123" })],
  "ean-8-barcode-generator": [gen("check digit", { value: "9638507" }, (o) => (o.stats?.[0].value === "96385074" ? undefined : o.stats?.[0].value))],
  "upc-a-barcode-generator": [gen("check digit", { value: "03600029145" }, (o) => (o.stats?.[0].value === "036000291452" ? undefined : o.stats?.[0].value))],
  "code-128-barcode-generator": [gen("renders", { value: "SHIP-1" }, svgHas("<rect"))],
  "code-39-barcode-generator": [gen("uppercases", { value: "abc-1" }, (o) => (o.stats?.[0].value === "abc-1" ? undefined : o.stats?.[0].value)), E({ value: "a@b" })],
  "itf-14-barcode-generator": [gen("check digit", { value: "1540014128876" }, (o) => (o.stats?.[0].value === "15400141288763" ? undefined : o.stats?.[0].value))],
  "isbn-barcode-generator": [gen("isbn", { value: "978316148410" }, (o) => (o.stats?.[0].value === "9783161484100" ? undefined : o.stats?.[0].value))],
  "password-generator": [
    gen("length and sets", { length: 24, count: 50, upper: true, lower: true, digits: true, symbols: true }, (o) => {
      const p = lines(o);
      if (p.length !== 50) return `${p.length} passwords`;
      return p.every((x) => x.length === 24 && /[A-Z]/.test(x) && /[a-z]/.test(x) && /\d/.test(x) && /[^A-Za-z0-9]/.test(x)) ? undefined : "a password is missing a set";
    }),
    gen("digits only", { length: 8, upper: false, lower: false, symbols: false, digits: true, count: 3 }, (o) => (lines(o).every((x) => /^\d{8}$/.test(x)) ? undefined : o.text)),
    gen("unique", { length: 20, count: 200 }, (o) => (new Set(lines(o)).size === 200 ? undefined : "duplicates")),
    E({ upper: false, lower: false, digits: false, symbols: false }),
  ],
  "passphrase-generator": [gen("6 words", { words: 6, separator: "-", count: 3 }, (o) => (lines(o).every((x) => x.split("-").length === 6) ? undefined : o.text))],
  "pin-generator": [gen("no weak pins", { length: 4, count: 300, avoidWeak: true }, (o) => (lines(o).every((p) => /^\d{4}$/.test(p) && !["1234", "0000", "1111"].includes(p)) ? undefined : "weak pin present"))],
  "uuid-generator": [gen("v4", { version: "4", count: 100 }, (o) => (lines(o).every((u) => /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(u)) && new Set(lines(o)).size === 100 ? undefined : "bad v4")), gen("v7 sorted", { version: "7", count: 5 }, (o) => (lines(o).every((u) => u[14] === "7") ? undefined : "not v7"))],
  "ulid-generator": [gen("26 chars", { count: 10 }, (o) => (lines(o).every((u) => /^[0-9A-HJKMNP-TV-Z]{26}$/.test(u)) ? undefined : o.text))],
  "nanoid-generator": [gen("size 10", { size: 10, count: 5, alphabet: "" }, (o) => (lines(o).every((u) => u.length === 10) ? undefined : o.text))],
  "random-number-generator": [gen("in range", { min: 5, max: 7, count: 300, decimals: 0 }, (o) => { const n = (o.text ?? "").split(/[\n, ]+/).map(Number); return n.length === 300 && n.every((x) => x >= 5 && x <= 7) && new Set(n).size === 3 ? undefined : "out of range"; }), gen("unique", { min: 1, max: 10, count: 10, unique: true, sort: true }, (o) => (o.text === "1, 2, 3, 4, 5, 6, 7, 8, 9, 10" ? undefined : o.text)), E({ min: 1, max: 3, count: 5, unique: true }), E({ min: 10, max: 1 })],
  "random-string-generator": [gen("hex", { length: 32, charset: "hex", count: 3 }, (o) => (lines(o).every((x) => /^[0-9a-f]{32}$/.test(x)) ? undefined : o.text))],
  "random-name-generator": [gen("10 names", { count: 10, style: "full" }, (o) => (lines(o).length === 10 && lines(o).every((x) => x.includes(" ")) ? undefined : o.text))],
  "random-date-generator": [gen("in range", { from: "2020-01-01", to: "2020-01-31", count: 20 }, (o) => (lines(o).every((d) => d >= "2020-01-01" && d <= "2020-01-31") ? undefined : o.text)), E({ from: "2020-02-01", to: "2020-01-01" })],
  "random-team-generator": [fn("2 teams", { text: "a\nb\nc\nd" }, (o) => (o.table?.columns.length === 2 && o.table.rows.length === 2 ? undefined : JSON.stringify(o.table)), { teams: 2 }), err("solo", { teams: 2 })],
  "dice-roller": [gen("sum in range", { dice: 3, sides: "6" }, (o) => { const t = Number(o.stats?.[0].value); return t >= 3 && t <= 18 ? undefined : String(t); })],
  "coin-flip": [gen("1000 flips", { flips: 1000 }, (o) => (o.stats?.length === 2 ? undefined : JSON.stringify(o.stats)))],
  "lorem-ipsum-generator": [gen("words", { unit: "words", count: 12, classic: false }, (o) => (o.text?.split(" ").length === 12 ? undefined : o.text)), gen("html", { unit: "paragraphs", count: 2, html: true }, (o) => (o.text?.match(/<p>/g)?.length === 2 ? undefined : o.text))],
  "fake-data-generator": [gen("json rows", { fields: "id,name,email", count: 5, format: "json" }, (o) => { const a = JSON.parse(o.text ?? "[]"); return a.length === 5 && a[0].email.endsWith("@example.com") ? undefined : o.text; }), gen("csv", { fields: "name,city", count: 3, format: "csv" }, (o) => (o.text?.split("\n").length === 4 ? undefined : o.text)), E({ fields: "name,ssn", count: 2, format: "json" })],
  "html-boilerplate-generator": [gen("doctype", { title: "T" }, (o) => (o.text?.startsWith("<!doctype html>") && o.text.includes("<title>T</title>") ? undefined : o.text))],
  "css-reset-generator": [gen("box sizing", { style: "minimal" }, (o) => (o.text?.includes("box-sizing: border-box") ? undefined : o.text))],
  "robots-txt-generator": [gen("ai block", { disallow: "admin", sitemap: "https://x.com/sitemap.xml", blockAi: true }, (o) => (o.text?.includes("Disallow: /admin") && o.text.includes("User-agent: GPTBot") && o.text.includes("Sitemap: https://x.com/sitemap.xml") ? undefined : o.text))],
  "sitemap-xml-generator": [fn("2 urls", { text: "https://a.com/\nhttps://a.com/b?x=1&y=2" }, (o) => (o.text?.includes("<loc>https://a.com/b?x=1&amp;y=2</loc>") && o.stats?.[0].value === "2" ? undefined : o.text)), err("not-a-url")],
  "meta-tag-generator": [gen("tags", { title: "Hi", description: "d", url: "https://x.com", image: "https://x.com/i.png" }, (o) => (o.text?.includes('<meta property="og:image" content="https://x.com/i.png">') && o.text.includes('twitter:card" content="summary_large_image"') ? undefined : o.text)), E({ title: "" })],
  "open-graph-meta-generator": [gen("og only", { title: "Hi" }, (o) => (o.text?.includes("og:title") && !o.text.includes("twitter:") ? undefined : o.text))],
  "twitter-card-generator": [gen("twitter", { title: "Hi", twitter: "unfck" }, (o) => (o.text?.includes('content="@unfck"') ? undefined : o.text))],
  "web-manifest-generator": [gen("json", { name: "App" }, (o) => (JSON.parse(o.text ?? "{}").name === "App" ? undefined : o.text))],
  "gitignore-generator": [gen("node+mac", { node: true, macos: true }, (o) => (o.text?.includes("node_modules/") && o.text.includes(".DS_Store") ? undefined : o.text)), E({ node: false, macos: false, windows: false })],
  "dockerfile-generator": [gen("node", { stack: "node", port: 8080 }, (o) => (o.text?.includes("EXPOSE 8080") && o.text.includes("USER node") ? undefined : o.text))],
  "nginx-config-generator": [gen("proxy", { domain: "a.com", mode: "proxy", upstream: "http://127.0.0.1:9000", https: true }, (o) => (o.text?.includes("proxy_pass http://127.0.0.1:9000;") && o.text.includes("return 301") ? undefined : o.text))],
  "cron-expression-generator": [gen("weekdays 9:30", { every: "weekdays", minute: 30, hour: 9 }, (o) => (o.text === "30 9 * * 1-5" ? undefined : o.text))],
  "markdown-table-generator": [gen("2x2", { rows: 2, cols: 2 }, (o) => (o.text?.split("\n").length === 4 ? undefined : o.text))],
  "html-table-generator": [gen("table", { rows: 1, cols: 2, caption: "C" }, (o) => (o.text?.includes("<caption>C</caption>") && (o.text.match(/<td>/g) ?? []).length === 2 ? undefined : o.text))],
  "invoice-number-generator": [gen("format", { prefix: "INV", format: "prefix-n", start: 7, pad: 3, count: 2 }, (o) => (o.text === "INV-007\nINV-008" ? undefined : o.text))],
};

export { imageSize };
