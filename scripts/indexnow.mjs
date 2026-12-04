/** Submit every sitemap URL to IndexNow (Bing, Yandex, Seznam, Naver...). Run after a deploy. */
import fs from "node:fs";
const key = fs.readdirSync("public").find((f) => /^[0-9a-f]{32}\.txt$/.test(f)).slice(0, -4);
const xml = await (await fetch("https://unfck.site/sitemap.xml")).text();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const r = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "content-type": "application/json; charset=utf-8" }, body: JSON.stringify({ host: "unfck.site", key, keyLocation: `https://unfck.site/${key}.txt`, urlList: urls }) });
console.log(`IndexNow: ${urls.length} URLs -> ${r.status} ${r.statusText}`);
