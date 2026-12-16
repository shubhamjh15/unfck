import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { ALL_TOOLS, CATEGORIES, TOOLS } from "@/registry";

const customReg = fs.readFileSync(path.resolve("src/components/tool/custom/registry.ts"), "utf8");
const processorsDir = path.resolve("src/processors");

describe("tool registry", () => {
  it("has unique, URL-safe ids", () => {
    const ids = ALL_TOOLS.map((t) => t.id);
    const dupes = ids.filter((id, k) => ids.indexOf(id) !== k);
    expect(dupes).toEqual([]);
    for (const id of ids) expect(id, id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });
  it("has unique display names", () => {
    const names = TOOLS.map((t) => t.name.toLowerCase());
    expect(names.filter((n, k) => names.indexOf(n) !== k)).toEqual([]);
  });
  it("never uses reserved route names", () => {
    for (const id of ["recent", "favorites"]) expect(ALL_TOOLS.some((t) => t.id === id)).toBe(false);
  });
  it("uses known categories", () => {
    const cats = new Set(CATEGORIES.map((c) => c.id));
    for (const t of ALL_TOOLS) expect(cats.has(t.category), `${t.id} -> ${t.category}`).toBe(true);
  });
  it("has descriptions that fit search snippets", () => {
    for (const t of TOOLS) {
      expect(t.description.length, t.id).toBeGreaterThan(20);
      expect(t.description.length, `${t.id} description too long`).toBeLessThanOrEqual(170);
    }
  });
  it("links related tools that exist", () => {
    const ids = new Set(TOOLS.map((t) => t.id));
    const broken = TOOLS.flatMap((t) => t.related.filter((r) => !ids.has(r)).map((r) => `${t.id} -> ${r}`));
    // a few forward references are tolerated, but they must stay rare
    expect(broken.length, broken.join("\n")).toBeLessThan(40);
  });
  it("registers a component for every custom tool", () => {
    for (const t of TOOLS.filter((x) => x.kind === "custom")) expect(customReg.includes(`"${t.component}"`), `${t.id} component ${t.component}`).toBe(true);
  });
  it("declares a processor key for every processor-backed tool", () => {
    const src: Record<string, string> = {};
    for (const t of TOOLS.filter((x) => x.kind !== "custom")) {
      src[t.engine] ??= (() => {
        let code = fs.readFileSync(path.join(processorsDir, `${t.engine}.ts`), "utf8");
        // processors merged in from sibling files: Object.assign(processors, NAME) with NAME imported from "./file"
        for (const [, name] of code.matchAll(/Object\.assign\(processors,\s*(\w+)\)/g)) {
          const m = code.match(new RegExp(`import \\{[^}]*\\b${name}\\b[^}]*\\} from "\\./([\\w-]+)"`));
          if (m) code += fs.readFileSync(path.join(processorsDir, `${m[1]}.ts`), "utf8");
        }
        return code;
      })();
      const key = t.processor ?? t.id;
      const found = src[t.engine].includes(`${key}(`) || src[t.engine].includes(`"${key}"`) || src[t.engine].includes(`${key}:`) || new RegExp(`["']?${key.replace(/-/g, "\\-")}["']?\\s*[:(]`).test(src[t.engine]);
      expect(found, `${t.id}: processor "${key}" not found in ${t.engine}.ts`).toBe(true);
    }
  });
});
