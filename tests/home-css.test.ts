import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";

/* Stylesheets stay loaded while a visitor clicks around, so a class the home page shares with any
   other page restyles the home page on the way back (the .pop bug of 1 Jan 2027). */
const rules = (file: string) => {
  const css = readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
  return new Set([...css.matchAll(/([^{}]+)\{/g)].flatMap((m) => m[1].split(",")).flatMap((s) => /^\s*\.([\w-]+)\s*$/.exec(s)?.[1] ?? []));
};
const sheets = (dir: string): string[] =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? sheets(join(dir, e.name)) : /(?<!\.module)\.css$/.test(e.name) ? [join(dir, e.name)] : []);

it("the home page shares no class name with another page's stylesheet", () => {
  const home = rules(join("src", "app", "home.css"));
  expect(home.size).toBeGreaterThan(50);
  const clashes = sheets("src").filter((f) => !f.endsWith("home.css")).flatMap((f) => [...rules(f)].filter((c) => home.has(c)).map((c) => `.${c} in ${f}`));
  expect(clashes).toEqual([]);
});
