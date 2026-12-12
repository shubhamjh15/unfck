"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ToolDef, ToolInput, ToolOutput } from "@/registry/types";
import { isToolError, runTool } from "@/runtime/run";
import { loadProcessor } from "@/processors";
import { signalLocalRun } from "@/runtime/egress";

export type RunState = "idle" | "processing" | "done" | "failed" | "cancelled";

/** Owns one tool run at a time: abort, progress, timing and errors. */
export function useRun(tool: ToolDef) {
  const [state, setState] = useState<RunState>("idle");
  const [output, setOutput] = useState<ToolOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState<{ f: number | null; label?: string }>({ f: null });
  const [ms, setMs] = useState(0);
  const ctrl = useRef<AbortController | null>(null);
  const seq = useRef(0);

  // Warm this tool's engine once the page is idle, so a run doesn't wait on a
  // chunk download and still works if the connection drops after the page loads.
  useEffect(() => {
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number; cancelIdleCallback?: (id: number) => void };
    const warm = () => void loadProcessor(tool).catch(() => {});
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(warm);
      return () => w.cancelIdleCallback?.(id);
    }
    const t = setTimeout(warm, 1500);
    return () => clearTimeout(t);
  }, [tool]);

  const run = useCallback(
    async (input: ToolInput, opts: Record<string, unknown>, { quiet = false }: { quiet?: boolean } = {}) => {
      ctrl.current?.abort();
      const c = new AbortController();
      ctrl.current = c;
      const id = ++seq.current;
      if (!quiet) setState("processing");
      signalLocalRun();
      setProgress({ f: null });
      setError(null);
      const t0 = performance.now();
      try {
        const out = await runTool(tool, input, opts, { signal: c.signal, onProgress: (f, label) => id === seq.current && setProgress({ f, label }) });
        if (id !== seq.current) return;
        setOutput(out);
        setMs(performance.now() - t0);
        setState("done");
      } catch (e) {
        if (id !== seq.current) return;
        if ((e as Error)?.name === "AbortError") {
          setState("cancelled");
          return;
        }
        setOutput(null);
        setError(isToolError(e) ? (e as Error).message : `Unexpected error: ${(e as Error)?.message ?? e}`);
        setState("failed");
      }
    },
    [tool],
  );

  const cancel = useCallback(() => {
    ctrl.current?.abort();
    seq.current++;
    setState("cancelled");
  }, []);

  const reset = useCallback(() => {
    ctrl.current?.abort();
    seq.current++;
    setOutput(null);
    setError(null);
    setState("idle");
  }, []);

  useEffect(() => () => ctrl.current?.abort(), []);
  return { state, output, error, progress, ms, run, cancel, reset, setOutput };
}
