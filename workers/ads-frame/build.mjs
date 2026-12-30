// Writes one page per ad size, holding Adsterra's tag exactly as their dashboard gives it
// (their terms forbid altering it). Run: node workers/ads-frame/build.mjs
import { mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const out = new URL("./public/", import.meta.url);
const HOST = "https://bauval.org/22";
const UNITS = [
  ["c1b6940f5fd7bdb88afbdadaf4a38c15", 728, 90],
  ["459604da5318724af94cd955b4b17326", 320, 50],
  ["31414b5b32cbf1742d5cd90dfc7da6d8", 300, 250],
];
mkdirSync(fileURLToPath(out), { recursive: true });
for (const [key, w, h] of UNITS)
  writeFileSync(
    new URL(`${w}x${h}.html`, out),
    `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="robots" content="noindex">
<meta name="color-scheme" content="light dark">
<title>Advertisement</title>
<style>html,body{margin:0;overflow:hidden;background:transparent}</style>
<script>
  // ours, not part of the ad tag: tells the page whether the ad code could load, so a blocked ad never leaves a blank box
  (function () {
    var say = function (s) { parent.postMessage("unfck-ad:" + s, "*"); };
    var bad = false;
    addEventListener("error", function (e) { if (e.target && e.target.src === "${HOST}/${key}") { bad = true; say("blocked"); } }, true);
    addEventListener("load", function () { if (!bad) say("loaded"); });
    say("ready");
  })();
</script>
</head>
<body>
<script>
  atOptions = {
    'key' : '${key}',
    'format' : 'iframe',
    'height' : ${h},
    'width' : ${w},
    'params' : {}
  };
</script>
<script data-cfasync="false" src="${HOST}/${key}"></script>
</body>
</html>
`,
  );
writeFileSync(
  new URL("_headers", out),
  `/*
  X-Robots-Tag: noindex
  X-Content-Type-Options: nosniff
  Cache-Control: public, max-age=300, no-transform
  Permissions-Policy: camera=(), microphone=(), geolocation=(), display-capture=(), payment=(), usb=()
  Content-Security-Policy: frame-ancestors https://unfck.site
`,
);
writeFileSync(new URL("robots.txt", out), "User-agent: *\nDisallow: /\n");
