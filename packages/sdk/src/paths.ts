import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/** The package's dist folder, found from wherever the bundler put this module (entry or chunk). */
export const DIST: string = (() => {
  let d = dirname(fileURLToPath(import.meta.url));
  for (let i = 0; i < 4; i++) {
    if (existsSync(join(d, "manifest.json"))) return d;
    d = dirname(d);
  }
  throw new Error("unfck: dist/manifest.json is missing from this install. Reinstall the package.");
})();
