/**
 * Runs every tool's real test cases in plain Node (no DOM, no canvas) and records which tools pass
 * completely. The SDK only advertises Node support for tools on this list. Run with SDK_PROBE=1.
 */
import { describe, it } from "vitest";
import { writeFileSync } from "node:fs";

describe.skipIf(!process.env.SDK_PROBE)("sdk node probe", () => {
  it("runs every tool's cases in Node", { timeout: 1_800_000 }, async () => {
    const { runAll } = await import("@/testing/harness");
    const { allCases } = await import("@/testing");
    const suites = await allCases();
    const res = await runAll((t) => t.isPublished && t.kind !== "custom" && t.engine !== "video");
    const out = res.map((r) => ({ id: r.id, engine: r.engine, status: r.status, positive: (suites[r.id] ?? []).filter((c) => !c.error).length, fails: r.cases.filter((c) => c.status === "fail").map((c) => `${c.name}: ${c.detail}`.slice(0, 220)) }));
    writeFileSync(process.env.SDK_PROBE_OUT ?? "sdk-node-probe.json", JSON.stringify(out, null, 1));
  });
});
