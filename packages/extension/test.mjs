// Installs the built extension in real Chromium and checks what only works when installed:
// the service worker, the right-click handler, the address-bar handlers, storage and the popup.
// Run after build.mjs: node packages/extension/test.mjs
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

const dist = path.join(path.dirname(fileURLToPath(import.meta.url)), "dist");
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "unfck-ext-"));
let failed = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"} ${name}${ok ? "" : `: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};

const ctx = await chromium.launchPersistentContext(profile, {
  channel: "chromium",
  headless: true,
  args: [`--disable-extensions-except=${dist}`, `--load-extension=${dist}`],
});
try {
  // never touch the live site from the test
  await ctx.route("https://unfck.site/**", (r) => r.fulfill({ contentType: "text/html", body: "<title>stub</title>" }));
  const sw = ctx.serviceWorkers()[0] ?? (await ctx.waitForEvent("serviceworker", { timeout: 15000 }));
  const id = new URL(sw.url()).host;
  const manifest = await sw.evaluate(() => chrome.runtime.getManifest());
  check("permissions", manifest.permissions, ["storage", "contextMenus"]);
  check("no host permissions", manifest.host_permissions ?? [], []);

  await sw.evaluate(() => {
    globalThis.opened = [];
    chrome.tabs.create = async (o) => void globalThis.opened.push(o.url);
    chrome.tabs.update = async (o) => void globalThis.opened.push(o.url);
  });
  const fire = (event, args) =>
    sw.evaluate(async ([e, a]) => {
      globalThis.opened = [];
      const [ns, name] = e.split(".");
      chrome[ns][name].dispatch(...a);
      await new Promise((r) => setTimeout(r, 100));
      return globalThis.opened;
    }, [event, args]);

  const menu = (info) => fire("contextMenus.onClicked", [{ menuItemId: "unfck-file-tools", ...info }]);
  check("right-click a PDF link", await menu({ linkUrl: "https://x.test/a/report.PDF?d=1" }), ["https://unfck.site/categories/pdf"]);
  check("right-click an image without an extension", await menu({ mediaType: "image", srcUrl: "https://x.test/img" }), ["https://unfck.site/categories/image"]);
  check("right-click an ordinary link", await menu({ linkUrl: "https://x.test/page" }), ["https://unfck.site/tools"]);
  check("menu item exists", await sw.evaluate(() => new Promise((r) => chrome.contextMenus.update("unfck-file-tools", {}, () => r(!chrome.runtime.lastError)))), true);

  check("address bar: words", await fire("omnibox.onInputEntered", ["heic to jpg", "newForegroundTab"]), ["https://unfck.site/tools/heic-to-jpg"]);
  check("address bar: picked suggestion", await fire("omnibox.onInputEntered", ["https://unfck.site/tools/merge-pdf", "currentTab"]), ["https://unfck.site/tools/merge-pdf"]);
  check("address bar: no match", await fire("omnibox.onInputEntered", ["zzqqxx", "newForegroundTab"]), ["https://unfck.site/tools"]);

  const popup = await ctx.newPage();
  const errors = [];
  popup.on("pageerror", (e) => errors.push(String(e)));
  popup.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  await popup.goto(`chrome-extension://${id}/popup.html`);
  await popup.locator(".opt").first().waitFor();
  await popup.fill("#q", "compress pdf");
  check("popup search", await popup.locator(".opt__name").first().textContent(), "Compress PDF");
  await popup.evaluate(() => (window.close = () => {}));
  const tab = ctx.waitForEvent("page");
  await popup.press("#q", "Enter");
  const opened = await tab;
  await opened.waitForURL("https://unfck.site/**");
  check("popup opens the tool", opened.url(), "https://unfck.site/tools/compress-pdf");
  check("recent tool saved", await sw.evaluate(async () => (await chrome.storage.local.get("recent")).recent), ["compress-pdf"]);
  check("popup errors", errors, []);
} finally {
  await ctx.close();
  fs.rmSync(profile, { recursive: true, force: true });
}
console.log(failed ? `${failed} failed` : "all passed");
process.exitCode = failed ? 1 : 0;
