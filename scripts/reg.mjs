/**
 * Register a studio/custom tool.
 * usage: node scripts/reg.mjs <spec.json> <import path> [css file to append to studio.css]
 * The spec is the studio({...}) object (JSON). Idempotent on `id`.
 */
import fs from "node:fs";

const [specPath, importPath, cssPath] = process.argv.slice(2);
const spec = JSON.parse(fs.readFileSync(specPath, "utf8"));
const reg = "src/registry/tools/studio.ts";
let s = fs.readFileSync(reg, "utf8");
if (s.includes(`id: "${spec.id}"`) || s.includes(`"id": "${spec.id}"`)) {
  console.log("already registered:", spec.id);
} else {
  const fn = spec.__fn ?? "studio";
  delete spec.__fn;
  const body = JSON.stringify(spec, null, 2).replace(/\n/g, "\n  ");
  s = s.replace(/\n\];\s*$/, `\n  ${fn}(${body}),\n];\n`);
  fs.writeFileSync(reg, s);
  console.log("registered", spec.id);
}
const cr = "src/components/tool/custom/registry.ts";
const line = `registerCustom("${spec.component}", () => import("${importPath}"));\n`;
if (!fs.readFileSync(cr, "utf8").includes(`"${spec.component}"`)) fs.appendFileSync(cr, line);
if (cssPath) {
  const css = fs.readFileSync(cssPath, "utf8");
  const target = "src/components/studio/studio.css";
  const marker = css.split("\n")[0];
  if (!fs.readFileSync(target, "utf8").includes(marker)) fs.appendFileSync(target, "\n" + css);
}
