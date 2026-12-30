/**
 * Full test run for the built package: types, API, CLI, HTTP API, then every tool end to end.
 *   npm test            (after npm run build)
 */
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PKG = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const tsc = path.resolve(PKG, "../../node_modules/typescript/bin/tsc");
const steps = [
  ["types", [tsc, "-p", "test/types/tsconfig.json"]],
  ["api", ["--test", "--test-timeout=120000", "test/api.test.mjs"]],
  ["cli", ["--test", "--test-timeout=120000", "test/cli.test.mjs"]],
  ["serve", ["--test", "--test-timeout=120000", "test/serve.test.mjs"]],
  ["mcp", ["--test", "--test-timeout=120000", "test/mcp.test.mjs"]],
  ["e2e (every tool)", ["test/e2e.mjs"]],
];
let failed = 0;
for (const [name, args] of steps) {
  const t0 = Date.now();
  process.stdout.write(`\n=== ${name}\n`);
  const r = spawnSync(process.execPath, args, { cwd: PKG, stdio: "inherit" });
  const ok = r.status === 0;
  if (!ok) failed++;
  process.stdout.write(`=== ${name}: ${ok ? "pass" : "FAIL"} (${((Date.now() - t0) / 1000).toFixed(0)} s)\n`);
}
process.exit(failed ? 1 : 0);
