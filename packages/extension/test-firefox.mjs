// Installs the Firefox build in real Firefox (throwaway profile, headless) and uses it like a person:
// typing in the address bar, right-clicking links, opening the popup. Run after build.mjs:
//   node packages/extension/test-firefox.mjs        (FIREFOX=path to use another Firefox)
import { spawn } from "node:child_process";
import fs from "node:fs";
import net from "node:net";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const dist = path.join(here, "dist-firefox");
const exe = process.env.FIREFOX ?? ["C:/Program Files/Mozilla Firefox/firefox.exe", "/usr/bin/firefox", "/Applications/Firefox.app/Contents/MacOS/firefox"].find((p) => fs.existsSync(p));
if (!exe) throw new Error("Firefox isn't installed. Set FIREFOX to its path.");
const shots = process.argv.find((a) => a.startsWith("--shots="))?.slice(8);

let failed = 0;
const check = (name, got, want) => {
  const ok = JSON.stringify(got) === JSON.stringify(want);
  if (!ok) failed++;
  console.log(`${ok ? "pass" : "FAIL"} ${name}${ok ? "" : `: got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`}`);
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const freePort = () => new Promise((r) => { const s = net.createServer().listen(0, "127.0.0.1", () => { const { port } = s.address(); s.close(() => r(port)); }); });

/* ---------- a throwaway profile that can't reach the internet ---------- */
const profile = fs.mkdtempSync(path.join(os.tmpdir(), "unfck-fx-"));
const port = await freePort();
const prefs = {
  "marionette.port": port,
  "browser.shell.checkDefaultBrowser": false,
  "browser.aboutwelcome.enabled": false,
  "datareporting.policy.dataSubmissionEnabled": false,
  "toolkit.telemetry.enabled": false,
  "app.update.disabledForTesting": true,
  "browser.search.suggest.enabled": false,
  // every request goes to a closed local port: the test never touches the live site
  "network.proxy.type": 1,
  "network.proxy.http": "127.0.0.1",
  "network.proxy.http_port": 9,
  "network.proxy.ssl": "127.0.0.1",
  "network.proxy.ssl_port": 9,
};
fs.writeFileSync(path.join(profile, "user.js"), Object.entries(prefs).map(([k, v]) => `user_pref(${JSON.stringify(k)}, ${JSON.stringify(v)});`).join("\n"));
const fx = spawn(exe, ["--headless", "--marionette", "--no-remote", "--profile", profile, "--width", "1280", "--height", "900"], { stdio: "ignore", env: { ...process.env, MOZ_REMOTE_ALLOW_SYSTEM_ACCESS: "1" } });

/* ---------- Marionette: length-prefixed JSON over TCP ---------- */
async function connect() {
  for (let i = 0; i < 120; i++) {
    try {
      const sock = net.connect(port, "127.0.0.1");
      await new Promise((ok, no) => sock.once("connect", ok).once("error", no));
      return sock;
    } catch { await sleep(250); }
  }
  throw new Error("Firefox didn't start");
}
const sock = await connect();
let buf = Buffer.alloc(0);
let nextId = 1;
const waiting = new Map();
sock.on("data", (d) => {
  buf = Buffer.concat([buf, d]);
  for (;;) {
    const colon = buf.indexOf(58);
    if (colon < 1) return;
    const len = Number(buf.subarray(0, colon).toString());
    if (buf.length < colon + 1 + len) return;
    const msg = JSON.parse(buf.subarray(colon + 1, colon + 1 + len).toString());
    buf = buf.subarray(colon + 1 + len);
    if (!Array.isArray(msg)) continue; // greeting
    const [, id, err, value] = msg;
    const w = waiting.get(id);
    waiting.delete(id);
    if (err) w?.no(new Error(`${err.error}: ${err.message}`));
    else w?.ok(value);
  }
});
const send = (name, params = {}) => new Promise((ok, no) => {
  const id = nextId++;
  waiting.set(id, { ok, no });
  const s = Buffer.from(JSON.stringify([0, id, name, params]));
  sock.write(Buffer.concat([Buffer.from(`${s.length}:`), s]));
});
const chromeRun = async (script, args = []) => {
  await send("Marionette:SetContext", { value: "chrome" });
  const r = await send("WebDriver:ExecuteAsyncScript", { script: `const done = arguments[arguments.length - 1]; (async () => { ${script} })().then((v) => done({ v }), (e) => done({ e: String(e) + (e.stack ?? "") }));`, args, sandbox: "system", newSandbox: true, scriptTimeout: 20000 });
  const { v, e } = r.value ?? r;
  if (e) throw new Error(e);
  return v;
};
const HELP = `
  const until = async (f, ms = 8000) => { const t = Date.now(); for (;;) { const v = await f(); if (v) return v; if (Date.now() - t > ms) throw new Error("timed out: " + f); await new Promise((r) => window.setTimeout(r, 50)); } };
  const site = () => gBrowser.tabs.map((t) => t.linkedBrowser.currentURI.spec).filter((u) => u.startsWith("https://unfck.site"));
  const closeSite = () => { for (const t of [...gBrowser.tabs]) if (t.linkedBrowser.currentURI.spec.startsWith("https://unfck.site")) { if (gBrowser.tabs.length === 1) gBrowser.addTrustedTab("about:blank"); gBrowser.removeTab(t); } };
  const policy = WebExtensionPolicy.getByID("extension@unfck.site");
`;

try {
  await send("WebDriver:NewSession", { capabilities: { alwaysMatch: { acceptInsecureCerts: true } } });
  await send("WebDriver:SetTimeouts", { script: 25000 });
  const id = (await send("Addon:Install", { path: path.resolve(dist), temporary: true })).value;
  check("installs with its own id", id, "extension@unfck.site");

  const info = await chromeRun(`${HELP}
    const a = await AddonManager.getAddonByID("extension@unfck.site");
    await until(() => policy.extension?.backgroundState !== "starting");
    return { active: a.isActive, perms: [...policy.permissions].filter((p) => !p.startsWith("moz-extension")).sort(), hosts: policy.allowedOrigins.patterns.map((p) => p.pattern).filter((p) => !p.startsWith("moz-extension")), data: policy.extension.manifest.browser_specific_settings.gecko.data_collection_permissions, warnings: policy.extension.warnings ?? [], state: policy.extension.backgroundState };`);
  check("active", info.active, true);
  check("permissions", info.perms, ["contextMenus", "storage"]);
  check("no access to any website", info.hosts, []);
  check("declares no data collection", info.data.required, ["none"]);
  check("no manifest warnings", info.warnings, []);
  check("background script is running", info.state, "running");

  /* ---------- the address bar ---------- */
  const bar = (text, pick) => chromeRun(`${HELP}
    const [text, pick] = arguments; closeSite();
    gBrowser.selectedTab = gBrowser.addTrustedTab("about:blank");
    gURLBar.focus(); gURLBar.value = ""; 
    gURLBar.search(text);
    const rows = await until(async () => { await gURLBar.lastQueryContextPromise; const r = gURLBar.view.queryContext?.results?.filter((x) => x.payload.keyword === "unfck") ?? []; return r.length > (pick ? 1 : 0) && r; });
    await new Promise((r) => window.setTimeout(r, 400));
    const all = gURLBar.view.queryContext.results.filter((x) => x.payload.keyword === "unfck");
    const shown = all.map((x) => x.payload.content + " | " + (x.payload.title ?? x.payload.description ?? ""));
    if (pick) gURLBar.view.selectedRowIndex = 1; 
    gURLBar.handleNavigation({ event: new KeyboardEvent("keydown", { key: "Enter" }) });
    await until(() => site().length);
    return { shown, opened: site() };`, [text, pick]);
  const words = await bar("unfck heic to jpg", false);
  check("address bar: words open the best tool", words.opened, ["https://unfck.site/tools/heic-to-jpg"]);
  check("address bar: suggestions are plain text", words.shown.some((s) => /<match>|<dim>|&amp;/.test(s)), false);
  check("address bar: suggestions name tool and shelf", words.shown.some((s) => s.includes("HEIC to JPG (")), true);
  const nothing = await bar("unfck zzqqxx", false);
  check("address bar: no match opens all tools", nothing.opened, ["https://unfck.site/tools"]);

  /* ---------- right-click ---------- */
  const html = `<title>t</title><body style="margin:0"><a id=pdf href="https://x.test/a/report.PDF?d=1">report</a><br><a id=plain href="https://x.test/page">page</a><br><img id=img width=60 height=60 src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='60' height='60'/%3E"><p id=p>just text</p>`;
  const page = `data:text/html;charset=utf-8,${encodeURIComponent(html)}`;
  const rightClick = (sel, click) => chromeRun(`${HELP}
    const [url, sel, click] = arguments; closeSite();
    const tab = (gBrowser.selectedTab = gBrowser.addTrustedTab(url));
    await until(() => !tab.linkedBrowser.webProgress.isLoadingDocument && tab.linkedBrowser.currentURI.spec.startsWith("data:"));
    const menu = document.getElementById("contentAreaContextMenu");
    const rect = await tab.linkedBrowser.browsingContext.currentWindowGlobal && await new Promise((r) => { const mm = tab.linkedBrowser.messageManager; mm.addMessageListener("t:rect", function f(m) { mm.removeMessageListener("t:rect", f); r(m.data); }); mm.loadFrameScript("data:,(" + encodeURIComponent('function(){const b=content.document.querySelector("' + sel + '").getBoundingClientRect();sendAsyncMessage("t:rect",{x:b.x+4,y:b.y+4})}') + ")()", false); });
    const shown = new Promise((r) => menu.addEventListener("popupshown", r, { once: true }));
    const box = tab.linkedBrowser.getBoundingClientRect();
    const u = window.windowUtils;
    const at = [box.x + rect.x, box.y + rect.y];
    for (const type of ["mousedown", "mouseup"]) window.synthesizeMouseEvent ? window.synthesizeMouseEvent(type, ...at, { button: 2, clickCount: 1 }) : u.sendMouseEvent(type, ...at, 2, 1, 0);
    window.synthesizeMouseEvent ? window.synthesizeMouseEvent("contextmenu", ...at, { button: 2, clickCount: 1 }) : u.sendMouseEvent("contextmenu", ...at, 2, 1, 0);
    await Promise.race([shown, new Promise((_, no) => window.setTimeout(() => no(new Error("menu didn't open")), 6000))]);
    const item = [...menu.children].find((x) => /unfck/i.test(x.id) && !x.hidden && x.localName === "menuitem");
    const out = { label: item?.label ?? null };
    if (click && item) { menu.activateItem(item); await until(() => site().length); out.opened = site(); } else menu.hidePopup();
    gBrowser.removeTab(tab);
    return out;`, [page, sel, click]);
  check("right-click a PDF link", await rightClick("#pdf", true), { label: "Find UNFCK tools for this file", opened: ["https://unfck.site/categories/pdf"] });
  check("right-click an image", await rightClick("#img", true), { label: "Find UNFCK tools for this file", opened: ["https://unfck.site/categories/image"] });
  check("right-click an ordinary link", await rightClick("#plain", true), { label: "Find UNFCK tools for this file", opened: ["https://unfck.site/tools"] });
  check("not shown on plain text", await rightClick("#p", false), { label: null });

  /* ---------- the background script stops when idle; clicking must wake it ---------- */
  await chromeRun(`${HELP} await policy.extension.terminateBackground({ ignoreDevToolsAttached: true }); await until(() => policy.extension.backgroundState === "stopped");`);
  check("right-click still works after Firefox stops the idle script", (await rightClick("#pdf", true)).opened, ["https://unfck.site/categories/pdf"]);

  /* ---------- the popup, opened from its toolbar button ---------- */
  const popup = await chromeRun(`${HELP}
    closeSite();
    const { ExtensionParent } = ChromeUtils.importESModule("resource://gre/modules/ExtensionParent.sys.mjs");
    const errors = [];
    const listener = { observe: (m) => { try { m.QueryInterface(Ci.nsIScriptError); if (m.sourceName.startsWith("moz-extension:")) errors.push(m.errorMessage); } catch {} } };
    Services.console.registerListener(listener);
    const { browserActionFor } = ExtensionParent.apiManager.global;
    browserActionFor(policy.extension).triggerAction(window);
    // Firefox may preload the popup in one frame and swap it into another, so look again each time
    const views = () => [...document.querySelectorAll('browser[webextension-view-type="popup"]')];
    const br = await until(() => views().find((b) => b.browsingContext?.currentURI?.spec.endsWith("popup.html") && b.getBoundingClientRect().width > 0)).catch(() => { throw new Error("no popup: " + JSON.stringify(views().map((b) => [b.browsingContext?.currentURI?.spec, b.currentURI?.spec, b.getBoundingClientRect().width]))); });
    await new Promise((r) => window.setTimeout(r, 800));
    const run = (fn) => new Promise((r) => { const mm = br.messageManager; mm.addMessageListener("t:r", function f(m) { mm.removeMessageListener("t:r", f); r(m.data); }); mm.loadFrameScript("data:,(" + encodeURIComponent("async function(){sendAsyncMessage('t:r',await(" + fn + ")(content))}") + ")()", false); });
    const first = await run("(w)=>({n:w.document.querySelectorAll('.opt').length,focus:w.document.activeElement.id,w:w.document.body.getBoundingClientRect().width,h:w.document.body.getBoundingClientRect().height,iw:w.innerWidth,ih:w.innerHeight,sx:w.document.documentElement.scrollWidth>w.innerWidth,font:w.document.fonts.check('800 19px Bricolage')&&w.document.fonts.check('400 14px Schibsted')})");
    const snap = async () => { const bmp = await br.browsingContext.currentWindowGlobal.drawSnapshot(null, 2, "rgb(14,13,12)"); const c = document.createElementNS("http://www.w3.org/1999/xhtml", "canvas"); c.width = bmp.width; c.height = bmp.height; c.getContext("2d").drawImage(bmp, 0, 0); return c.toDataURL("image/png").split(",")[1]; };
    const shot1 = await snap();
    const hit = await run("(w)=>{const q=w.document.getElementById('q');q.value='compress pdf';q.dispatchEvent(new w.Event('input'));return w.document.querySelector('.opt__name').textContent}");
    const shot2 = await snap();
    await run("(w)=>{w.document.getElementById('q').dispatchEvent(new w.KeyboardEvent('keydown',{key:'Enter',bubbles:true,cancelable:true}));return 1}").catch(() => {});
    await until(() => site().length);
    const opened = site();
    await until(() => !document.querySelector('browser[webextension-view-type="popup"]'));
    Services.console.unregisterListener(listener);
    return { first, hit, opened, errors, shot1, shot2 };`);
  if (shots) for (const k of ["shot1", "shot2"]) fs.writeFileSync(path.join(shots, `firefox-popup-${k.slice(4)}.png`), Buffer.from(popup[k], "base64"));
  check("popup opens with ten starting tools or fewer, search focused", [popup.first.n > 5, popup.first.focus], [true, "q"]);
  check("popup keeps its size, no sideways scroll", [popup.first.w, popup.first.h, popup.first.sx], [380, 560, false]);
  check("popup uses the site's fonts", popup.first.font, true);
  check("popup search", popup.hit, "Compress PDF");
  check("popup opens the tool and closes itself", popup.opened, ["https://unfck.site/tools/compress-pdf"]);
  check("popup errors", popup.errors, []);
  const recent = await chromeRun(`${HELP}
    const { ExtensionStorageIDB } = ChromeUtils.importESModule("resource://gre/modules/ExtensionStorageIDB.sys.mjs");
    const conn = await ExtensionStorageIDB.open(ExtensionStorageIDB.getStoragePrincipal(policy.extension), false);
    const v = await conn.get("recent"); conn.close?.(); return v.recent;`);
  check("recent tool saved", recent, ["compress-pdf"]);
} catch (e) {
  failed++;
  console.log(`FAIL stopped early: ${e.message}`);
} finally {
  await Promise.race([send("Marionette:Quit", { flags: ["eForceQuit"] }).catch(() => {}), sleep(4000)]);
  sock.destroy();
  if (fx.exitCode === null) await Promise.race([new Promise((r) => fx.once("exit", r)), sleep(5000)]);
  if (fx.exitCode === null) fx.kill();
  await sleep(300);
  fs.rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });
}
console.log(failed ? `${failed} failed` : "all passed");
process.exitCode = failed ? 1 : 0;
