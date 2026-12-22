import { movingDefault } from "@/runtime/moving";
import { ToolError, type EngineModule, type OutFile, type ToolInput, type ToolOutput } from "@/registry/types";
import { GENERATE_2026 } from "./generate2026";
import { WORDS, FIRST_NAMES, LAST_NAMES, CITIES, STREETS, COMPANIES, LOREM } from "./wordlists";

/* ============================================================
   Generators. Security-sensitive output uses crypto.getRandomValues
   with rejection sampling (no modulo bias, never Math.random).
   ============================================================ */

export function randInt(n: number): number {
  if (n <= 0) return 0;
  if (n === 1) return 0;
  const lim = Math.floor(0x100000000 / n) * n;
  const b = new Uint32Array(1);
  do crypto.getRandomValues(b);
  while (b[0] >= lim);
  return b[0] % n;
}
export const pick = <T,>(a: readonly T[]): T => a[randInt(a.length)];
function shuffle<T>(a: T[]): T[] {
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const count = (o: Record<string, any>, key = "count", def = 1, max = 10000) => {
  const n = Math.floor(Number(o[key] ?? def));
  if (!Number.isFinite(n) || n < 1) throw new ToolError("How many must be at least 1.");
  if (n > max) throw new ToolError(`Generate at most ${max.toLocaleString("en-US")} at a time.`);
  return n;
};

/* ---------- QR ---------- */
async function qr(text: string, o: Record<string, any>): Promise<ToolOutput> {
  if (!text) throw new ToolError("Enter the content for the QR code.");
  // CommonJS package: take module.exports (bundlers differ on copying its keys onto the namespace)
  const qrMod = await import("qrcode");
  const QR = ((qrMod as unknown as { default?: typeof qrMod }).default ?? qrMod) as typeof qrMod;
  const opts = { errorCorrectionLevel: (o.ec ?? "M") as "L" | "M" | "Q" | "H", margin: Number(o.margin ?? 2), color: { dark: String(o.fg ?? "#000000"), light: String(o.bg ?? "#ffffff") } };
  let svg: string, png: string;
  try {
    svg = await QR.toString(text, { ...opts, type: "svg" });
    png = await QR.toDataURL(text, { ...opts, width: Math.max(64, Math.min(4096, Number(o.size ?? 1024))) });
  } catch (e) {
    throw new ToolError(/too big|too long|data/i.test(String(e)) ? "That's too much data for one QR code. Shorten it or lower the error correction." : `Couldn't build this QR code: ${(e as Error).message}`);
  }
  const pngBlob = await (await fetch(png)).blob();
  const svgBlob = new Blob([svg], { type: "image/svg+xml" });
  const fg = String(o.fg ?? "#000000"), bg = String(o.bg ?? "#ffffff");
  const lum = (h: string) => {
    const c = h.replace("#", "").match(/../g)!.map((x) => parseInt(x, 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  };
  const contrast = (Math.max(lum(fg), lum(bg)) + 0.05) / (Math.min(lum(fg), lum(bg)) + 0.05);
  return {
    files: [{ name: "qr-code.png", blob: pngBlob }, { name: "qr-code.svg", blob: svgBlob }],
    previews: [pngBlob],
    stats: [{ label: "Characters encoded", value: String(text.length) }, { label: "Error correction", value: { L: "Low (7%)", M: "Medium (15%)", Q: "Quartile (25%)", H: "High (30%)" }[opts.errorCorrectionLevel] }],
    warnings: [...(contrast < 4 ? ["Low contrast between colours: some phone cameras may struggle to scan this."] : []), ...(lum(fg) > lum(bg) ? ["Light-on-dark QR codes don't scan in every app. Dark on light is safest."] : [])],
  };
}
const esc = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");

/* ---------- barcode ---------- */
function eanCheck(digits: string) {
  const d = digits.split("").map(Number);
  const sum = d.reduce((s, x, k) => s + x * ((d.length - k) % 2 === 1 ? 3 : 1), 0);
  return String((10 - (sum % 10)) % 10);
}
async function barcode(value: string, format: string, o: Record<string, any>): Promise<ToolOutput> {
  if (!value) throw new ToolError("Enter the value to encode.");
  let v = value.trim();
  const digitsOnly = /^\d+$/.test(v);
  if (["EAN13", "EAN8", "UPC", "ITF14"].includes(format) && !digitsOnly) throw new ToolError(`${format} barcodes can only contain digits.`);
  const need: Record<string, number> = { EAN13: 12, EAN8: 7, UPC: 11, ITF14: 13 };
  if (need[format]) {
    if (v.length === need[format]) v += eanCheck(v);
    else if (v.length === need[format] + 1) {
      if (eanCheck(v.slice(0, -1)) !== v.slice(-1)) throw new ToolError(`The last digit should be ${eanCheck(v.slice(0, -1))} (the check digit). Enter ${need[format]} digits and it's calculated for you.`);
    } else throw new ToolError(`${format} needs ${need[format]} digits (plus an optional check digit).`);
  }
  if (format === "ITF" && v.length % 2) throw new ToolError("ITF (Interleaved 2 of 5) needs an even number of digits.");
  if (format === "CODE39" && !/^[0-9A-Z \-.$/+%]+$/.test(v.toUpperCase())) throw new ToolError("Code 39 supports A\u2013Z, 0\u20139 and - . $ / + % and space.");
  const JsBarcode = (await import("jsbarcode")).default;
  const svgEl = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  try {
    JsBarcode(svgEl, format === "CODE39" ? v.toUpperCase() : v, { format, width: Number(o.width ?? 2), height: Number(o.height ?? 100), displayValue: o.showText !== false, lineColor: String(o.color ?? "#000000"), background: "#ffffff", margin: 12, font: "monospace" });
  } catch (e) {
    throw new ToolError(`Invalid value for ${format}: ${String(e).replace(/^.*?: /, "")}`);
  }
  svgEl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  const svg = new XMLSerializer().serializeToString(svgEl);
  const svgBlob = new Blob([svg], { type: "image/svg+xml" });
  // rasterise for PNG download
  const img = new Image();
  const url = URL.createObjectURL(svgBlob);
  await new Promise((res, rej) => {
    img.onload = res;
    img.onerror = rej;
    img.src = url;
  });
  const c = document.createElement("canvas");
  c.width = img.width * 2;
  c.height = img.height * 2;
  const g = c.getContext("2d")!;
  g.scale(2, 2);
  g.drawImage(img, 0, 0);
  URL.revokeObjectURL(url);
  const png: Blob = await new Promise((r) => c.toBlob((b) => r(b!), "image/png"));
  return { files: [{ name: `barcode-${v}.png`, blob: png }, { name: `barcode-${v}.svg`, blob: svgBlob }], previews: [png], stats: [{ label: "Encoded value", value: v }, { label: "Format", value: format }] };
}

/* ---------- ids ---------- */
const hex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
export function uuid4() {
  return crypto.randomUUID ? crypto.randomUUID() : (() => {
    const b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 0x0f) | 0x40;
    b[8] = (b[8] & 0x3f) | 0x80;
    const h = hex(b);
    return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
  })();
}
export function uuid7(ms = Date.now()) {
  const b = crypto.getRandomValues(new Uint8Array(16));
  const t = BigInt(ms);
  for (let k = 0; k < 6; k++) b[k] = Number((t >> BigInt(8 * (5 - k))) & 0xffn);
  b[6] = (b[6] & 0x0f) | 0x70;
  b[8] = (b[8] & 0x3f) | 0x80;
  const h = hex(b);
  return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
}
const CROCK = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";
export function ulid(ms = Date.now()) {
  let t = "";
  let x = ms;
  for (let k = 0; k < 10; k++) {
    t = CROCK[x % 32] + t;
    x = Math.floor(x / 32);
  }
  let r = "";
  for (let k = 0; k < 16; k++) r += CROCK[randInt(32)];
  return t + r;
}
function randomString(len: number, alphabet: string) {
  if (!alphabet.length) throw new ToolError("Pick at least one character set.");
  let s = "";
  for (let k = 0; k < len; k++) s += alphabet[randInt(alphabet.length)];
  return s;
}

/* ---------- config templates ---------- */
const GITIGNORE: Record<string, string> = {
  node: "# Node\nnode_modules/\nnpm-debug.log*\nyarn-debug.log*\nyarn-error.log*\npnpm-debug.log*\n.pnpm-store/\ndist/\nbuild/\ncoverage/\n.env\n.env.*.local\n.npm\n.eslintcache\n*.tsbuildinfo\n.next/\nout/\n.nuxt/\n.vercel\n.turbo\n",
  python: "# Python\n__pycache__/\n*.py[cod]\n*$py.class\n*.egg-info/\n.eggs/\nbuild/\ndist/\n.venv/\nvenv/\nenv/\n.env\n.pytest_cache/\n.mypy_cache/\n.ruff_cache/\n.coverage\nhtmlcov/\n.ipynb_checkpoints/\n.tox/\n",
  java: "# Java\n*.class\n*.jar\n*.war\n*.ear\n*.log\ntarget/\nbuild/\n.gradle/\nout/\nhs_err_pid*\n",
  go: "# Go\n/bin/\n*.exe\n*.exe~\n*.dll\n*.so\n*.dylib\n*.test\n*.out\nvendor/\ngo.work\n",
  rust: "# Rust\n/target/\n**/*.rs.bk\n*.pdb\n",
  dotnet: "# .NET\nbin/\nobj/\n*.user\n*.suo\n.vs/\n*.nupkg\nTestResults/\n",
  php: "# PHP\n/vendor/\ncomposer.phar\n.phpunit.result.cache\n.env\n",
  ruby: "# Ruby\n*.gem\n.bundle/\nvendor/bundle\nlog/\ntmp/\ncoverage/\n.env\n",
  swift: "# Swift / Xcode\nbuild/\nDerivedData/\n*.xcuserstate\nxcuserdata/\n.build/\nPods/\n*.ipa\n*.dSYM.zip\n",
  android: "# Android\n*.apk\n*.aab\n.gradle/\nlocal.properties\n/build\ncaptures/\n.externalNativeBuild\n.cxx\n*.jks\n",
  unity: "# Unity\n/[Ll]ibrary/\n/[Tt]emp/\n/[Oo]bj/\n/[Bb]uild/\n/[Bb]uilds/\n/[Ll]ogs/\n/[Uu]ser[Ss]ettings/\n*.csproj\n*.sln\n",
  macos: "# macOS\n.DS_Store\n.AppleDouble\n.LSOverride\n._*\n.Spotlight-V100\n.Trashes\n",
  windows: "# Windows\nThumbs.db\nehthumbs.db\nDesktop.ini\n$RECYCLE.BIN/\n*.lnk\n",
  linux: "# Linux\n*~\n.directory\n.Trash-*\n.nfs*\n",
  vscode: "# VS Code\n.vscode/*\n!.vscode/settings.json\n!.vscode/tasks.json\n!.vscode/launch.json\n!.vscode/extensions.json\n*.code-workspace\n",
  jetbrains: "# JetBrains\n.idea/\n*.iml\n*.iws\nout/\n",
  terraform: "# Terraform\n.terraform/\n*.tfstate\n*.tfstate.*\ncrash.log\n*.tfvars\n.terraform.lock.hcl\n",
};
const DOCKERFILE: Record<string, (o: Record<string, any>) => string> = {
  node: (o) => `# syntax=docker/dockerfile:1\nFROM node:${o.version || "22"}-alpine AS deps\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --omit=dev\n\nFROM node:${o.version || "22"}-alpine\nWORKDIR /app\nENV NODE_ENV=production\nCOPY --from=deps /app/node_modules ./node_modules\nCOPY . .\nUSER node\nEXPOSE ${o.port || 3000}\nCMD ["node", "${o.entry || "server.js"}"]\n`,
  python: (o) => `# syntax=docker/dockerfile:1\nFROM python:${o.version || "3.13"}-slim\nENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nRUN useradd -m app && chown -R app /app\nUSER app\nEXPOSE ${o.port || 8000}\nCMD ["python", "${o.entry || "app.py"}"]\n`,
  go: (o) => `# syntax=docker/dockerfile:1\nFROM golang:${o.version || "1.23"}-alpine AS build\nWORKDIR /src\nCOPY go.mod go.sum ./\nRUN go mod download\nCOPY . .\nRUN CGO_ENABLED=0 go build -o /out/app ${o.entry || "."}\n\nFROM gcr.io/distroless/static\nCOPY --from=build /out/app /app\nEXPOSE ${o.port || 8080}\nUSER nonroot\nENTRYPOINT ["/app"]\n`,
  static: (o) => `# syntax=docker/dockerfile:1\nFROM nginx:alpine\nCOPY ${o.entry || "dist"}/ /usr/share/nginx/html/\nEXPOSE ${o.port || 80}\n`,
};

/* ---------- processors ---------- */
const T = (i: ToolInput) => i.text ?? "";

export const processors: EngineModule = {
  qr: async (_i, o, ctx) => {
    const kind = String(ctx.params.kind ?? "text");
    let text = String(o.text ?? "").trim();
    if (kind === "url") {
      if (text && !/^[a-z][a-z0-9+.-]*:/i.test(text)) text = `https://${text}`;
      try {
        if (text) new URL(text);
      } catch {
        throw new ToolError("That isn't a valid web address.");
      }
    }
    if (kind === "wifi") {
      const ssid = String(o.ssid ?? "");
      if (!ssid) throw new ToolError("Enter the network name (SSID).");
      const enc = String(o.encryption ?? "WPA");
      text = `WIFI:T:${enc === "nopass" ? "nopass" : enc};S:${esc(ssid)};${enc === "nopass" ? "" : `P:${esc(String(o.password ?? ""))};`}${o.hidden ? "H:true;" : ""};`;
    }
    if (kind === "email") {
      const to = String(o.to ?? "").trim();
      if (!/^[^@\s]+@[^@\s]+$/.test(to)) throw new ToolError("Enter a valid email address.");
      const q = new URLSearchParams();
      if (o.subject) q.set("subject", String(o.subject));
      if (o.body) q.set("body", String(o.body));
      text = `mailto:${to}${q.toString() ? "?" + q.toString().replace(/\+/g, "%20") : ""}`;
    }
    if (kind === "phone") {
      const n = String(o.phone ?? "").replace(/[^\d+]/g, "");
      if (n.replace(/\D/g, "").length < 4) throw new ToolError("Enter a phone number.");
      text = `tel:${n}`;
    }
    if (kind === "sms") {
      const n = String(o.phone ?? "").replace(/[^\d+]/g, "");
      if (n.replace(/\D/g, "").length < 4) throw new ToolError("Enter a phone number.");
      text = `SMSTO:${n}:${String(o.message ?? "")}`;
    }
    if (kind === "vcard") {
      const name = String(o.name ?? "").trim();
      if (!name) throw new ToolError("Enter at least a name.");
      const [first, ...rest] = name.split(" ");
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `N:${esc(rest.join(" "))};${esc(first)};;;`, `FN:${esc(name)}`];
      if (o.org) lines.push(`ORG:${esc(String(o.org))}`);
      if (o.title) lines.push(`TITLE:${esc(String(o.title))}`);
      if (o.phone) lines.push(`TEL;TYPE=CELL:${String(o.phone)}`);
      if (o.email) lines.push(`EMAIL:${String(o.email)}`);
      if (o.website) lines.push(`URL:${String(o.website)}`);
      if (o.address) lines.push(`ADR:;;${esc(String(o.address))};;;;`);
      lines.push("END:VCARD");
      text = lines.join("\n");
    }
    const out = await qr(text, o);
    out.notes = [kind === "wifi" ? "Phones join the network after scanning; the password is stored only in the QR image." : `Encoded: ${text.length > 120 ? text.slice(0, 117) + "\u2026" : text}`];
    return out;
  },
  "qr-decode": async (i) => {
    const f = i.files?.[0];
    if (!f) throw new ToolError("Choose an image that contains a QR code.");
    const { decode, makeCanvas, ctx2d } = await import("./image");
    const jsQR = (await import("jsqr")).default;
    const d = await decode(f, f.name);
    // try a few scales: big photos decode better downscaled
    for (const target of [1000, 1600, 600, Math.max(d.w, d.h)]) {
      const s = Math.min(1, target / Math.max(d.w, d.h));
      const c = makeCanvas(Math.round(d.w * s), Math.round(d.h * s));
      const g = ctx2d(c);
      g.drawImage(d.img as CanvasImageSource, 0, 0, c.width, c.height);
      const data = g.getImageData(0, 0, c.width, c.height);
      const r = jsQR(data.data, c.width, c.height, { inversionAttempts: "attemptBoth" });
      if (r) {
        const t = r.data;
        const kind = /^https?:\/\//i.test(t) ? "Web link" : t.startsWith("WIFI:") ? "Wi-Fi network" : t.startsWith("BEGIN:VCARD") ? "Contact card" : t.startsWith("mailto:") ? "Email" : t.startsWith("tel:") ? "Phone number" : /^smsto:/i.test(t) ? "SMS" : "Text";
        return { text: t, stats: [{ label: "Type", value: kind }, { label: "Characters", value: String(t.length) }], warnings: kind === "Web link" ? ["Check the link before opening it: QR codes are a common way to hide phishing URLs."] : [] };
      }
    }
    throw new ToolError("No QR code found. Make sure it's in focus, well lit and not cut off at the edges.");
  },
  barcode: async (_i, o, ctx) => barcode(String(o.value ?? ""), String(ctx.params.format ?? o.format ?? "CODE128"), o),
  password: (_i, o) => {
    const len = Math.max(4, Math.min(256, Math.floor(Number(o.length ?? 20))));
    const n = count(o, "count", 1, 500);
    const sets: string[] = [];
    const amb = /[Il1O0o]/g;
    const clean = (s: string) => (o.noAmbiguous ? s.replace(amb, "") : s);
    if (o.lower !== false) sets.push(clean("abcdefghijklmnopqrstuvwxyz"));
    if (o.upper !== false) sets.push(clean("ABCDEFGHIJKLMNOPQRSTUVWXYZ"));
    if (o.digits !== false) sets.push(clean("0123456789"));
    if (o.symbols !== false) sets.push(String(o.symbolSet || "!@#$%^&*()-_=+[]{};:,.<>?/"));
    if (!sets.length) throw new ToolError("Tick at least one character type.");
    if (len < sets.length) throw new ToolError(`Length must be at least ${sets.length} to include every chosen type.`);
    const all = sets.join("");
    const out: string[] = [];
    for (let k = 0; k < n; k++) {
      // one from each chosen set, rest from all, then shuffle
      const chars = sets.map((s) => s[randInt(s.length)]);
      while (chars.length < len) chars.push(all[randInt(all.length)]);
      out.push(shuffle(chars).join(""));
    }
    const bits = Math.round(len * Math.log2(new Set(all).size));
    return { text: out.join("\n"), stats: [{ label: "Strength", value: `${bits} bits of entropy` }, { label: "Characters available", value: String(new Set(all).size) }], notes: ["Made with your browser's cryptographic random generator. Nothing is stored or sent."] };
  },
  passphrase: (_i, o) => {
    const words = Math.max(3, Math.min(20, Math.floor(Number(o.words ?? 5))));
    const n = count(o, "count", 1, 100);
    const sep = String(o.separator ?? "-");
    const out: string[] = [];
    for (let k = 0; k < n; k++) {
      let w = Array.from({ length: words }, () => pick(WORDS));
      if (o.capitalize) w = w.map((x) => x[0].toUpperCase() + x.slice(1));
      let p = w.join(sep);
      if (o.number) p += sep + randInt(100);
      out.push(p);
    }
    const bits = Math.round(words * Math.log2(WORDS.length) + (o.number ? Math.log2(100) : 0));
    return { text: out.join("\n"), stats: [{ label: "Strength", value: `${bits} bits of entropy` }, { label: "Word list", value: `${WORDS.length.toLocaleString("en-US")} words` }], notes: [`Easy to type and remember. Each word adds ${Math.log2(WORDS.length).toFixed(1)} bits; use 7 or more words for a master password or anything important.`] };
  },
  pin: (_i, o) => {
    const len = Math.max(3, Math.min(32, Math.floor(Number(o.length ?? 4))));
    const n = count(o, "count", 5, 1000);
    const weak = new Set(["1234", "0000", "1111", "1212", "7777", "1004", "2000", "4444", "2222", "6969", "9999", "3333", "5555", "6666", "1122", "1313", "8888", "4321", "2001", "1010"]);
    const out: string[] = [];
    while (out.length < n) {
      const p = Array.from({ length: len }, () => randInt(10)).join("");
      if (o.avoidWeak !== false && (weak.has(p) || /^(\d)\1+$/.test(p) || "0123456789".includes(p) || "9876543210".includes(p))) continue;
      out.push(p);
    }
    return { text: out.join("\n"), notes: o.avoidWeak !== false ? ["Skips the most common PINs (1234, 0000, repeats and straight runs)."] : [] };
  },
  uuid: (_i, o) => {
    const n = count(o, "count", 5, 10000);
    const v = String(o.version ?? "4");
    let ids = Array.from({ length: n }, () => (v === "7" ? uuid7() : uuid4()));
    if (o.upper) ids = ids.map((x) => x.toUpperCase());
    if (o.noDashes) ids = ids.map((x) => x.replace(/-/g, ""));
    if (o.braces) ids = ids.map((x) => `{${x}}`);
    return { text: ids.join("\n"), notes: [v === "7" ? "Version 7 UUIDs start with a timestamp, so they sort by creation time: good for database keys." : "Version 4 UUIDs are 122 bits of cryptographic randomness."] };
  },
  ulid: (_i, o) => ({ text: Array.from({ length: count(o, "count", 5) }, () => ulid()).join("\n"), notes: ["ULIDs are 26 characters, sort by time and are case-insensitive."] }),
  nanoid: (_i, o) => {
    const size = Math.max(2, Math.min(255, Math.floor(Number(o.size ?? 21))));
    const alpha = String(o.alphabet || "useandom-26T198340PX75pxJACKVERYMINDBUSHWOLF_GQZbfghjklqvwyzrict");
    const ids = Array.from({ length: count(o, "count", 5) }, () => randomString(size, alpha));
    const bits = size * Math.log2(new Set(alpha).size);
    return { text: ids.join("\n"), stats: [{ label: "Entropy", value: `${Math.round(bits)} bits` }] };
  },
  "random-number": (_i, o) => {
    const min = Number(o.min ?? 1), max = Number(o.max ?? 100);
    if (!Number.isFinite(min) || !Number.isFinite(max) || max < min) throw new ToolError("\u201cMax\u201d must be greater than or equal to \u201cMin\u201d.");
    const n = count(o, "count", 1, 10000);
    const dec = Math.max(0, Math.min(10, Number(o.decimals ?? 0)));
    if (o.unique && !dec && n > max - min + 1) throw new ToolError(`There are only ${max - min + 1} different whole numbers in that range.`);
    const out: number[] = [];
    const seen = new Set<number>();
    while (out.length < n) {
      let x: number;
      if (dec) {
        const b = new Uint32Array(2);
        crypto.getRandomValues(b);
        x = Number((min + ((b[0] * 2 ** 21 + (b[1] >>> 11)) / 2 ** 53) * (max - min)).toFixed(dec));
      } else {
        const lo = Math.ceil(min), hi = Math.floor(max);
        if (hi < lo) throw new ToolError("There are no whole numbers in that range.");
        x = lo + randInt(hi - lo + 1);
      }
      if (o.unique) {
        if (seen.has(x)) continue;
        seen.add(x);
      }
      out.push(x);
    }
    if (o.sort) out.sort((a, b) => a - b);
    return { text: out.join(n > 20 ? "\n" : ", "), stats: n === 1 ? [{ label: "Your number", value: String(out[0]) }] : undefined };
  },
  "random-string": (_i, o) => {
    const len = Math.max(1, Math.min(4096, Math.floor(Number(o.length ?? 16))));
    const sets: Record<string, string> = { alnum: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789", hex: "0123456789abcdef", alpha: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz", numeric: "0123456789", base64url: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_", custom: String(o.custom ?? "") };
    const alpha = sets[String(o.charset ?? "alnum")];
    return { text: Array.from({ length: count(o, "count", 5, 1000) }, () => randomString(len, alpha)).join("\n") };
  },
  "random-name": (_i, o) => {
    const n = count(o, "count", 10, 1000);
    const style = String(o.style ?? "full");
    return { text: Array.from({ length: n }, () => (style === "first" ? pick(FIRST_NAMES) : style === "last" ? pick(LAST_NAMES) : `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`)).join("\n"), notes: ["Names are combined at random from common first and last names. Any match with a real person is a coincidence."] };
  },
  "random-date": (_i, o) => {
    const a = new Date(String(o.from || "2000-01-01") + "T00:00:00Z").getTime(), b = new Date(String(o.to || "2030-12-31") + "T23:59:59Z").getTime();
    if (!Number.isFinite(a) || !Number.isFinite(b) || b < a) throw new ToolError("Pick a valid range: \u201cTo\u201d must be after \u201cFrom\u201d.");
    const days = Math.floor((b - a) / 86400000);
    const out = Array.from({ length: count(o, "count", 5, 1000) }, () => {
      const d = new Date(a + randInt(days + 1) * 86400000 + (o.withTime ? randInt(86400) * 1000 : 0));
      return o.withTime ? d.toISOString().replace("T", " ").slice(0, 19) : d.toISOString().slice(0, 10);
    });
    if (o.sort) out.sort();
    return { text: out.join("\n") };
  },
  "random-team": (i, o) => {
    const names = T(i).split(/\n|,/).map((s) => s.trim()).filter(Boolean);
    if (names.length < 2) throw new ToolError("Enter at least two names, one per line.");
    const k = Math.max(2, Math.floor(Number(o.teams ?? 2)));
    if (k > names.length) throw new ToolError(`You can't make ${k} teams from ${names.length} people.`);
    const s = shuffle(names.slice());
    const teams: string[][] = Array.from({ length: k }, () => []);
    s.forEach((n, j) => teams[j % k].push(n));
    return { text: teams.map((t, j) => `Team ${j + 1} (${t.length})\n${t.map((x) => `  ${x}`).join("\n")}`).join("\n\n"), table: { columns: teams.map((_t, j) => `Team ${j + 1}`), rows: Array.from({ length: Math.max(...teams.map((t) => t.length)) }, (_x, r) => teams.map((t) => t[r] ?? "")) } };
  },
  dice: (_i, o) => {
    const n = Math.max(1, Math.min(100, Math.floor(Number(o.dice ?? 2))));
    const sides = Math.max(2, Math.min(1000, Math.floor(Number(o.sides ?? 6))));
    const rolls = Array.from({ length: n }, () => 1 + randInt(sides));
    const face = ["\u2680", "\u2681", "\u2682", "\u2683", "\u2684", "\u2685"];
    return { stats: [{ label: "Total", value: String(rolls.reduce((a, b) => a + b, 0)) }, { label: `Rolls (d${sides})`, value: rolls.map((r) => (sides === 6 && n <= 10 ? `${face[r - 1]} ${r}` : String(r))).join("  ") }] };
  },
  coin: (_i, o) => {
    const n = Math.max(1, Math.min(1000, Math.floor(Number(o.flips ?? 1))));
    const r = Array.from({ length: n }, () => (randInt(2) ? "Heads" : "Tails"));
    const h = r.filter((x) => x === "Heads").length;
    return { stats: n === 1 ? [{ label: "Result", value: r[0] }] : [{ label: "Heads", value: `${h} (${((h / n) * 100).toFixed(1)}%)` }, { label: "Tails", value: `${n - h} (${(((n - h) / n) * 100).toFixed(1)}%)` }], text: n > 1 ? r.join(", ") : undefined };
  },
  lorem: (_i, o) => {
    const unit = String(o.unit ?? "paragraphs");
    const n = count(o, "count", 3, 1000);
    const sentence = () => {
      const len = 6 + randInt(10);
      const w = Array.from({ length: len }, () => pick(LOREM));
      return w.join(" ").replace(/^./, (c) => c.toUpperCase()) + ".";
    };
    const para = () => Array.from({ length: 4 + randInt(4) }, sentence).join(" ");
    let out: string;
    if (unit === "words") out = Array.from({ length: n }, () => pick(LOREM)).join(" ");
    else if (unit === "sentences") out = Array.from({ length: n }, sentence).join(" ");
    else out = Array.from({ length: n }, para).join("\n\n");
    if (o.classic !== false && unit !== "words") out = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. " + out;
    if (o.html) out = out.split("\n\n").map((p) => `<p>${p}</p>`).join("\n");
    return { text: out, stats: [{ label: "Words", value: String(out.split(/\s+/).filter(Boolean).length) }] };
  },
  "fake-data": (_i, o) => {
    const n = count(o, "count", 10, 5000);
    const fields = String(o.fields ?? "name,email,phone,city,company,date").split(",").map((s) => s.trim()).filter(Boolean);
    const gen: Record<string, () => string | number | boolean> = {
      id: () => randInt(1_000_000),
      uuid: () => uuid4(),
      name: () => `${pick(FIRST_NAMES)} ${pick(LAST_NAMES)}`,
      first_name: () => pick(FIRST_NAMES),
      last_name: () => pick(LAST_NAMES),
      email: () => `${pick(FIRST_NAMES).toLowerCase()}.${pick(LAST_NAMES).toLowerCase()}${randInt(100)}@example.com`,
      phone: () => `+1-555-${String(randInt(1000)).padStart(3, "0")}-${String(randInt(10000)).padStart(4, "0")}`,
      city: () => pick(CITIES),
      address: () => `${1 + randInt(9999)} ${pick(STREETS)}`,
      company: () => pick(COMPANIES),
      date: () => new Date(Date.UTC(2015 + randInt(11), randInt(12), 1 + randInt(28))).toISOString().slice(0, 10),
      age: () => 18 + randInt(70),
      price: () => Number((1 + randInt(99900) / 100).toFixed(2)),
      boolean: () => randInt(2) === 1,
      url: () => `https://example.com/${pick(LOREM)}-${randInt(1000)}`,
      ip: () => `192.0.2.${randInt(256)}`,
      color: () => "#" + Array.from(crypto.getRandomValues(new Uint8Array(3)), (x) => x.toString(16).padStart(2, "0")).join(""),
    };
    const bad = fields.filter((f) => !gen[f]);
    if (bad.length) throw new ToolError(`Unknown field${bad.length > 1 ? "s" : ""}: ${bad.join(", ")}. Available: ${Object.keys(gen).join(", ")}.`);
    const rows = Array.from({ length: n }, () => Object.fromEntries(fields.map((f) => [f, gen[f]()])));
    const fmt = String(o.format ?? "json");
    let text: string;
    if (fmt === "csv") text = [fields.join(","), ...rows.map((r) => fields.map((f) => (/[",\n]/.test(String(r[f])) ? `"${String(r[f]).replace(/"/g, '""')}"` : String(r[f]))).join(","))].join("\n");
    else if (fmt === "sql") text = rows.map((r) => `INSERT INTO people (${fields.join(", ")}) VALUES (${fields.map((f) => (typeof r[f] === "number" || typeof r[f] === "boolean" ? String(r[f]) : `'${String(r[f]).replace(/'/g, "''")}'`)).join(", ")});`).join("\n");
    else text = JSON.stringify(rows, null, 2);
    return { text, lang: fmt === "csv" ? undefined : fmt, notes: ["All data is fictional. Emails use example.com, phone numbers use the reserved 555 range and IPs the documentation range, so nothing points at a real person."] };
  },
  "html-boilerplate": (_i, o) => {
    const title = String(o.title || "My page");
    const lang = String(o.lang || "en");
    const desc = String(o.description || "");
    return {
      text: `<!doctype html>\n<html lang="${lang}">\n<head>\n  <meta charset="utf-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>${title}</title>\n${desc ? `  <meta name="description" content="${desc.replace(/"/g, "&quot;")}">\n` : ""}  <link rel="icon" href="/favicon.ico">\n${o.css !== false ? '  <link rel="stylesheet" href="/styles.css">\n' : ""}${o.og ? `  <meta property="og:title" content="${title}">\n  <meta property="og:type" content="website">\n` : ""}</head>\n<body>\n  <main>\n    <h1>${title}</h1>\n  </main>\n${o.js ? '  <script src="/main.js" defer></script>\n' : ""}</body>\n</html>\n`,
      lang: "html",
    };
  },
  "css-reset": (_i, o) => ({
    text:
      o.style === "minimal"
        ? `*, *::before, *::after { box-sizing: border-box; }\n* { margin: 0; }\nbody { line-height: 1.5; -webkit-font-smoothing: antialiased; }\nimg, picture, video, canvas, svg { display: block; max-width: 100%; }\ninput, button, textarea, select { font: inherit; }\np, h1, h2, h3, h4, h5, h6 { overflow-wrap: break-word; }\n`
        : `/* Modern CSS reset */\n*, *::before, *::after { box-sizing: border-box; }\n* { margin: 0; padding: 0; }\nhtml { -webkit-text-size-adjust: 100%; text-size-adjust: 100%; }\nhtml:focus-within { scroll-behavior: smooth; }\nbody { min-height: 100dvh; line-height: 1.5; text-rendering: optimizeSpeed; -webkit-font-smoothing: antialiased; }\nh1, h2, h3, h4 { line-height: 1.15; text-wrap: balance; }\np { text-wrap: pretty; }\nul[role="list"], ol[role="list"] { list-style: none; }\na:not([class]) { text-decoration-skip-ink: auto; color: currentColor; }\nimg, picture, video, canvas, svg { display: block; max-width: 100%; height: auto; }\ninput, button, textarea, select { font: inherit; color: inherit; }\ntextarea:not([rows]) { min-height: 10em; }\n:target { scroll-margin-block: 5ex; }\n@media (prefers-reduced-motion: reduce) {\n  html:focus-within { scroll-behavior: auto; }\n  *, *::before, *::after { animation-duration: 0.01ms !important; animation-iteration-count: 1 !important; transition-duration: 0.01ms !important; }\n}\n`,
    lang: "css",
  }),
  robots: (_i, o) => {
    const lines: string[] = [];
    const disallow = String(o.disallow ?? "").split(/\n|,/).map((s) => s.trim()).filter(Boolean);
    lines.push("User-agent: *");
    if (o.blockAll) lines.push("Disallow: /");
    else if (disallow.length) disallow.forEach((d) => lines.push(`Disallow: ${d.startsWith("/") ? d : "/" + d}`));
    else lines.push("Allow: /");
    if (o.blockAi) for (const b of ["GPTBot", "ClaudeBot", "CCBot", "Google-Extended", "PerplexityBot", "Bytespider", "Applebot-Extended", "meta-externalagent"]) lines.push("", `User-agent: ${b}`, "Disallow: /");
    const sm = String(o.sitemap ?? "").trim();
    if (sm) lines.push("", `Sitemap: ${sm}`);
    return { text: lines.join("\n") + "\n", notes: ["robots.txt is a request, not a lock: well-behaved crawlers follow it, others may not. Never rely on it to hide private pages."] };
  },
  sitemap: (i, o) => {
    const urls = T(i).split(/\s+/).map((s) => s.trim()).filter(Boolean);
    if (!urls.length) throw new ToolError("Paste one URL per line.");
    const bad = urls.find((u) => !/^https?:\/\/[^\s]+$/i.test(u));
    if (bad) throw new ToolError(`\u201c${bad}\u201d isn't a full URL (it needs https://).`);
    if (urls.length > 50000) throw new ToolError("A sitemap holds at most 50,000 URLs. Split into several files.");
    const today = String(movingDefault("today"));
    const escX = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/'/g, "&apos;").replace(/"/g, "&quot;");
    const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].map((u) => `  <url>\n    <loc>${escX(u)}</loc>\n${o.lastmod !== false ? `    <lastmod>${today}</lastmod>\n` : ""}${o.changefreq && o.changefreq !== "none" ? `    <changefreq>${o.changefreq}</changefreq>\n` : ""}  </url>`).join("\n")}\n</urlset>\n`;
    return { text: xml, lang: "xml", stats: [{ label: "URLs", value: String(new Set(urls).size) }] };
  },
  "meta-tags": (_i, o, ctx) => {
    const kind = String(ctx.params.kind ?? "all");
    const t = String(o.title ?? "").trim(), d = String(o.description ?? "").trim(), url = String(o.url ?? "").trim(), img = String(o.image ?? "").trim();
    if (!t) throw new ToolError("Enter a page title.");
    const q = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const lines: string[] = [];
    if (kind === "all" || kind === "basic") {
      lines.push(`<title>${q(t)}</title>`, `<meta name="description" content="${q(d)}">`);
      if (url) lines.push(`<link rel="canonical" href="${q(url)}">`);
      if (o.noindex) lines.push(`<meta name="robots" content="noindex, nofollow">`);
      lines.push(`<meta name="viewport" content="width=device-width, initial-scale=1">`);
    }
    if (kind === "all" || kind === "og") {
      lines.push(`<meta property="og:type" content="${q(String(o.type || "website"))}">`, `<meta property="og:title" content="${q(t)}">`, `<meta property="og:description" content="${q(d)}">`);
      if (url) lines.push(`<meta property="og:url" content="${q(url)}">`);
      if (img) lines.push(`<meta property="og:image" content="${q(img)}">`, `<meta property="og:image:width" content="1200">`, `<meta property="og:image:height" content="630">`);
      if (o.siteName) lines.push(`<meta property="og:site_name" content="${q(String(o.siteName))}">`);
    }
    if (kind === "all" || kind === "twitter") {
      lines.push(`<meta name="twitter:card" content="${img ? "summary_large_image" : "summary"}">`, `<meta name="twitter:title" content="${q(t)}">`, `<meta name="twitter:description" content="${q(d)}">`);
      if (img) lines.push(`<meta name="twitter:image" content="${q(img)}">`);
      if (o.twitter) lines.push(`<meta name="twitter:site" content="${q(String(o.twitter).startsWith("@") ? String(o.twitter) : "@" + o.twitter)}">`);
    }
    const warnings: string[] = [];
    if (t.length > 60) warnings.push(`Title is ${t.length} characters; Google usually shows about 50\u201360.`);
    if (d.length > 160) warnings.push(`Description is ${d.length} characters; search results usually cut off around 155\u2013160.`);
    if (d && d.length < 50) warnings.push("Description is short; 120\u2013160 characters gives searchers more reason to click.");
    return { text: lines.join("\n"), lang: "html", stats: [{ label: "Title length", value: `${t.length} chars` }, { label: "Description length", value: `${d.length} chars` }], warnings };
  },
  manifest: (_i, o) => {
    const name = String(o.name || "My App");
    const m = { name, short_name: String(o.shortName || name).slice(0, 12), description: String(o.description || ""), start_url: String(o.startUrl || "/"), scope: "/", display: String(o.display || "standalone"), background_color: String(o.background || "#ffffff"), theme_color: String(o.theme || "#000000"), icons: [{ src: "/icon-192.png", sizes: "192x192", type: "image/png" }, { src: "/icon-512.png", sizes: "512x512", type: "image/png" }, { src: "/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" }] };
    return { text: JSON.stringify(m, null, 2), lang: "json", notes: ['Save as site.webmanifest and link it: <link rel="manifest" href="/site.webmanifest">. Create the icons with the Favicon Generator.'] };
  },
  gitignore: (_i, o) => {
    const picked = Object.keys(GITIGNORE).filter((k) => o[k]);
    if (!picked.length) throw new ToolError("Tick at least one language, framework or OS.");
    return { text: picked.map((k) => GITIGNORE[k]).join("\n"), notes: ["Templates follow the conventions of github/gitignore. Review before committing."] };
  },
  dockerfile: (_i, o) => ({ text: DOCKERFILE[String(o.stack ?? "node")](o), lang: "dockerfile", notes: ["Multi-stage where it helps, runs as a non-root user, and keeps the image small."] }),
  nginx: (_i, o) => {
    const domain = String(o.domain || "example.com");
    const mode = String(o.mode ?? "static");
    const root = String(o.root || "/var/www/html");
    const upstream = String(o.upstream || "http://127.0.0.1:3000");
    const https = o.https !== false;
    const body = mode === "proxy"
      ? `    location / {\n        proxy_pass ${upstream};\n        proxy_http_version 1.1;\n        proxy_set_header Host $host;\n        proxy_set_header X-Real-IP $remote_addr;\n        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;\n        proxy_set_header X-Forwarded-Proto $scheme;\n        proxy_set_header Upgrade $http_upgrade;\n        proxy_set_header Connection "upgrade";\n    }`
      : `    root ${root};\n    index index.html;\n\n    location / {\n        try_files $uri $uri/ ${mode === "spa" ? "/index.html" : "=404"};\n    }\n\n    location ~* \\.(?:css|js|woff2|png|jpg|jpeg|webp|avif|svg|ico)$ {\n        expires 1y;\n        add_header Cache-Control "public, immutable";\n    }`;
    const gzip = `    gzip on;\n    gzip_types text/plain text/css application/json application/javascript image/svg+xml;\n`;
    const conf = https
      ? `server {\n    listen 80;\n    server_name ${domain} www.${domain};\n    return 301 https://${domain}$request_uri;\n}\n\nserver {\n    listen 443 ssl;\n    http2 on;\n    server_name ${domain};\n\n    ssl_certificate /etc/letsencrypt/live/${domain}/fullchain.pem;\n    ssl_certificate_key /etc/letsencrypt/live/${domain}/privkey.pem;\n\n    add_header Strict-Transport-Security "max-age=31536000" always;\n    add_header X-Content-Type-Options nosniff;\n    add_header Referrer-Policy strict-origin-when-cross-origin;\n\n${gzip}\n${body}\n}\n`
      : `server {\n    listen 80;\n    server_name ${domain};\n\n${gzip}\n${body}\n}\n`;
    return { text: conf, lang: "nginx", notes: https ? ["Certificate paths assume Let's Encrypt (certbot). Test with: nginx -t"] : ["Test with: nginx -t, then reload nginx."] };
  },
  "cron-generator": (_i, o) => {
    const mode = String(o.every ?? "day");
    const m = Math.max(0, Math.min(59, Number(o.minute ?? 0))), h = Math.max(0, Math.min(23, Number(o.hour ?? 9)));
    const dow = String(o.weekday ?? "1"), dom = Math.max(1, Math.min(31, Number(o.day ?? 1))), n = Math.max(1, Number(o.n ?? 15));
    const expr: Record<string, string> = { minute: "* * * * *", "n-minutes": `*/${n} * * * *`, hour: `${m} * * * *`, "n-hours": `${m} */${n} * * *`, day: `${m} ${h} * * *`, weekdays: `${m} ${h} * * 1-5`, week: `${m} ${h} * * ${dow}`, month: `${m} ${h} ${dom} * *`, year: `${m} ${h} ${dom} 1 *` };
    const e = expr[mode] ?? expr.day;
    return { text: e, stats: [{ label: "Expression", value: e }], notes: ["Times are in the server's time zone. Paste the expression into the Cron Expression Explainer to see the next run times."] };
  },
  "markdown-table": (_i, o) => {
    const rows = Math.max(1, Math.min(100, Number(o.rows ?? 3))), cols = Math.max(1, Math.min(26, Number(o.cols ?? 3)));
    const head = Array.from({ length: cols }, (_x, k) => `Column ${k + 1}`);
    const al = String(o.align ?? "left");
    const sep = head.map((h) => (al === "center" ? ":" + "-".repeat(h.length - 2) + ":" : al === "right" ? "-".repeat(h.length - 1) + ":" : "-".repeat(h.length)));
    const body = Array.from({ length: rows }, () => head.map((h) => " ".repeat(h.length)));
    const line = (r: string[]) => `| ${r.join(" | ")} |`;
    return { text: [line(head), line(sep), ...body.map(line)].join("\n"), lang: "markdown", notes: ["To turn existing data into a table, use CSV to Markdown Table."] };
  },
  "html-table": (_i, o) => {
    const rows = Math.max(1, Math.min(100, Number(o.rows ?? 3))), cols = Math.max(1, Math.min(26, Number(o.cols ?? 3)));
    const cap = String(o.caption ?? "").trim();
    return { text: `<table>\n${cap ? `  <caption>${cap}</caption>\n` : ""}  <thead>\n    <tr>${Array.from({ length: cols }, (_x, k) => `<th scope="col">Column ${k + 1}</th>`).join("")}</tr>\n  </thead>\n  <tbody>\n${Array.from({ length: rows }, () => `    <tr>${Array.from({ length: cols }, () => "<td></td>").join("")}</tr>`).join("\n")}\n  </tbody>\n</table>`, lang: "html" };
  },
  "invoice-number": (_i, o) => {
    const prefix = String(o.prefix ?? "INV");
    const start = Math.max(0, Math.floor(Number(o.start ?? 1)));
    const pad = Math.max(1, Math.min(12, Number(o.pad ?? 4)));
    const n = count(o, "count", 10, 10000);
    const y = new Date().getFullYear();
    const fmt = String(o.format ?? "prefix-year-n");
    const out = Array.from({ length: n }, (_x, k) => {
      const num = String(start + k).padStart(pad, "0");
      return fmt === "prefix-n" ? `${prefix}-${num}` : fmt === "year-n" ? `${y}-${num}` : `${prefix}-${y}-${num}`;
    });
    return { text: out.join("\n"), notes: ["Sequential numbers make it easy for tax authorities and accountants to spot gaps. Never reuse a number."] };
  },
};

export type { OutFile };

// generators added from the Dec 2026 growth plan
Object.assign(processors, GENERATE_2026);
