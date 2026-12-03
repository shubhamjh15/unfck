// Rewrites non-ASCII characters in non-JSX TypeScript sources as backslash-u escapes.
// Raw U+2028/U+2029/NUL inside regex literals break the bundled output, so engine,
// test and runtime sources are kept pure ASCII. Usage: node scripts/escape-unicode.mjs <dir>...
import fs from "node:fs";
import path from "node:path";

const BS = String.fromCharCode(92);
const hex4 = (n) => n.toString(16).padStart(4, "0");
const roots = process.argv.slice(2);
const files = [];
const walk = (d) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".ts") && !e.name.endsWith(".d.ts")) files.push(p);
  }
};
roots.forEach(walk);
let changed = 0;
for (const f of files) {
  const s = fs.readFileSync(f, "utf8");
  let out = "";
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    const printable = (c >= 0x20 && c < 0x7f) || c === 9 || c === 10 || c === 13;
    out += printable ? s[i] : BS + "u" + hex4(c);
  }
  if (out !== s) {
    fs.writeFileSync(f, out);
    changed++;
    console.log("escaped", f);
  }
}
console.log(changed, "files changed");
