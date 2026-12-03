"use client";

import { useEffect, useRef, useState } from "react";
import { runAll, type ToolResult } from "@/testing/harness";

declare global {
  interface Window {
    __UNFCK_RESULTS__?: ToolResult[];
    __UNFCK_DONE__?: boolean;
  }
}

/**
 * Tool health harness. Playwright opens /selftest?only=a,b&engine=x and reads
 * window.__UNFCK_RESULTS__ when window.__UNFCK_DONE__ is true.
 */
export default function SelfTest() {
  const [rows, setRows] = useState<ToolResult[]>([]);
  const [progress, setProgress] = useState("Starting…");
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    const q = new URLSearchParams(location.search);
    const only = q.get("only")?.split(",").filter(Boolean);
    const engines = q.get("engine")?.split(",").filter(Boolean);
    const skip = q.get("skip")?.split(",").filter(Boolean);
    runAll(
      (t) => (!only || only.includes(t.id)) && (!engines || engines.includes(t.engine)) && (!skip || !skip.includes(t.engine)),
      (r, k, n) => {
        setRows((x) => [...x, r]);
        setProgress(`${k} / ${n}`);
        console.log(`[selftest] ${k}/${n} ${r.status} ${r.id}${r.status === "fail" ? " :: " + r.cases.filter((c) => c.status === "fail").map((c) => c.name + ": " + c.detail).join(" | ") : ""}`);
      },
    ).then((all) => {
      window.__UNFCK_RESULTS__ = all;
      window.__UNFCK_DONE__ = true;
      setProgress(`Done: ${all.filter((r) => r.status === "pass").length} pass, ${all.filter((r) => r.status === "fail").length} fail, ${all.filter((r) => r.status === "missing-tests").length} missing tests`);
    });
  }, []);

  return (
    <main id="main" className="wrap" style={{ paddingBlock: 48 }}>
      <h1 style={{ fontSize: 32 }}>Tool self-test</h1>
      <p style={{ color: "var(--bone-2)", margin: "8px 0 24px" }} aria-live="polite">{progress}</p>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
        <tbody>
          {rows.map((r) => (
            <tr key={r.id} style={{ borderTop: "1px solid var(--line)" }}>
              <td style={{ padding: "6px 8px", color: r.status === "pass" ? "var(--ok)" : "var(--danger)" }}>{r.status}</td>
              <td style={{ padding: "6px 8px" }}>{r.id}</td>
              <td style={{ padding: "6px 8px", color: "var(--bone-2)" }}>
                {r.cases.filter((c) => c.status === "fail").map((c) => `${c.name}: ${c.detail}`).join(" | ")}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
