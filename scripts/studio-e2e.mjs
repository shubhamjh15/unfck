/**
 * End-to-end checks for studio-class tools in real Chromium.
 * usage: node scripts/studio-e2e.mjs [--url=http://localhost:3210] [--only=screenshot-studio] [--shots] [--dpr=2] [--out=dir]
 */
import { chromium } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const arg = (k, d) => process.argv.find((a) => a.startsWith(`--${k}=`))?.split("=")[1] ?? d;
const BASE = arg("url", "http://localhost:3210");
const ONLY = arg("only", "");
const SHOTS = process.argv.includes("--shots");
const DPR = Number(arg("dpr", "1"));
const outDir = path.resolve(arg("out", "shots/e2e"));
fs.mkdirSync(outDir, { recursive: true });

const sig = (buf) => {
  const b = [...buf.subarray(0, 12)];
  if (b[0] === 0x89 && b[1] === 0x50) return "png";
  if (b[0] === 0xff && b[1] === 0xd8) return "jpg";
  if (b[0] === 0x52 && b[8] === 0x57 && b[10] === 0x42) return "webp";
  if (b[0] === 0x52 && b[8] === 0x57 && b[10] === 0x56) return "wav";
  if ((b[0] === 0x49 && b[1] === 0x44 && b[2] === 0x33) || (b[0] === 0xff && (b[1] & 0xe0) === 0xe0)) return "mp3";
  if (b[0] === 0x25 && b[1] === 0x50) return "pdf";
  if (b[0] === 0x50 && b[1] === 0x4b) return "zip";
  if (b[0] === 0x47 && b[1] === 0x49) return "gif";
  if (b[0] === 0x1a && b[1] === 0x45) return "webm";
  if (String.fromCharCode(...b.slice(0, 5)).includes("<svg") || String.fromCharCode(...b.slice(0, 5)) === "<?xml") return "svg";
  return "unknown";
};

/** helpers given to each scenario */
function kit(page, results, id) {
  const check = (name, ok, detail = "") => {
    results.push({ id, name, ok: !!ok, detail });
    console.log(`${ok ? "  ✓" : "  ✗"} ${name}${detail ? ` (${detail})` : ""}`);
  };
  return {
    page,
    check,
    async shot(name) {
      if (SHOTS) await page.screenshot({ path: path.join(outDir, `${id}-${name}.png`) });
    },
    async exportFile({ format, click = true } = {}) {
      if (click) await page.locator(".sexport > button").first().click();
      if (format) await page.getByRole("radio", { name: format, exact: true }).click();
      const [dl] = await Promise.all([page.waitForEvent("download", { timeout: 60000 }), page.locator(".sexport__pop").getByRole("button", { name: /^Download/ }).click()]);
      const p = await dl.path();
      const buf = fs.readFileSync(p);
      await page.keyboard.press("Escape");
      return { name: dl.suggestedFilename(), size: buf.length, sig: sig(buf), buf };
    },
    async canvasNonBlank(sel = ".st-vp__doc canvas") {
      return page.evaluate((s) => {
        const c = document.querySelector(s);
        if (!c || !c.width) return false;
        const x = c.getContext("2d");
        const d = x.getImageData(0, 0, c.width, c.height).data;
        let set = new Set();
        for (let i = 0; i < d.length; i += 4 * 97) set.add(d[i] + "," + d[i + 1] + "," + d[i + 2] + "," + d[i + 3]);
        return set.size > 5;
      }, sel);
    },
    async pixel(x, y, sel = ".st-vp__doc canvas") {
      return page.evaluate(
        ([s, x, y]) => {
          const c = document.querySelector(s);
          return [...c.getContext("2d").getImageData(Math.round(x * c.width), Math.round(y * c.height), 1, 1).data];
        },
        [sel, x, y],
      );
    },
    async dragOn(sel, fx1, fy1, fx2, fy2, opts = {}) {
      const box = await page.locator(sel).first().boundingBox();
      await page.mouse.move(box.x + box.width * fx1, box.y + box.height * fy1);
      await page.mouse.down();
      const steps = opts.steps ?? 8;
      for (let i = 1; i <= steps; i++) await page.mouse.move(box.x + box.width * (fx1 + ((fx2 - fx1) * i) / steps), box.y + box.height * (fy1 + ((fy2 - fy1) * i) / steps));
      await page.mouse.up();
    },
    async clickOn(sel, fx, fy) {
      const box = await page.locator(sel).first().boundingBox();
      await page.mouse.click(box.x + box.width * fx, box.y + box.height * fy);
    },
    fixture: (name) => path.resolve("scripts/fixtures", name),
  };
}

const scenarios = {};
const files = fs.readdirSync(path.resolve("scripts/e2e")).filter((f) => f.endsWith(".mjs"));
for (const f of files) Object.assign(scenarios, (await import(new URL(`./e2e/${f}`, import.meta.url))).default);

const b = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream", "--autoplay-policy=no-user-gesture-required", "--auto-accept-this-tab-capture", "--auto-select-desktop-capture-source=Entire screen", "--enable-usermedia-screen-capturing"] });
const results = [];
for (const [id, fn] of Object.entries(scenarios)) {
  if (ONLY && !ONLY.split(",").includes(id)) continue;
  console.log(`\n▶ ${id}`);
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: DPR, acceptDownloads: true, permissions: ["clipboard-read", "clipboard-write", "microphone", "camera"] });
  const page = await ctx.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(String(e)));
  page.on("console", (m) => m.type() === "error" && !/favicon|404/.test(m.text()) && errs.push(m.text().slice(0, 200)));
  const k = kit(page, results, id);
  try {
    await page.goto(`${BASE}/tools/${id}`, { waitUntil: "networkidle" });
    await fn(k);
  } catch (e) {
    k.check("scenario completed", false, String(e).slice(0, 300));
    await page.screenshot({ path: path.join(outDir, `${id}-FAIL.png`) }).catch(() => {});
  }
  k.check("no console errors", errs.length === 0, errs.join(" | ").slice(0, 300));
  await ctx.close();
}
await b.close();
const failed = results.filter((r) => !r.ok);
fs.writeFileSync("STUDIO_E2E.json", JSON.stringify({ at: new Date().toISOString(), total: results.length, failed: failed.length, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} checks passed`);
process.exit(failed.length ? 1 : 0);
