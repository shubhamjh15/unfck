"use client";

import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import { downloadText } from "@/runtime/download";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

/** Generators: options in, fresh output out. Re-generates when options change. */
export function GenerateTool({ tool }: { tool: ToolDef }) {
  const [opts, setOpts] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const r = useRun(tool);
  const auto = tool.live !== false;

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => r.run({}, opts, { quiet: true }), 150);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [opts, auto]);

  const out = r.output;
  const ext = tool.outputExt ?? "txt";
  return (
    <div className="ws">
      {tool.options && tool.options.length > 0 && (
        <div className="ws__opts">
          <Fields idPrefix={tool.id} specs={tool.options} values={opts} onChange={(k, v) => setOpts((o) => ({ ...o, [k]: v }))} />
        </div>
      )}
      <div className="runbar" style={{ borderTop: 0, borderBottom: "1px solid var(--line)" }}>
        <button type="button" className="btn btn--primary" onClick={() => r.run({}, opts)} disabled={r.state === "processing"}>
          <I.reset size={16} /> {out ? "Generate again" : "Generate"}
        </button>
        {out?.text && (
          <>
            <CopyButton text={out.text} className="btn btn--ghost" />
            <button type="button" className="btn btn--ghost" onClick={() => downloadText(out.text!, `${tool.id}.${ext}`)}>
              <I.download size={16} /> .{ext}
            </button>
          </>
        )}
      </div>
      <div aria-live="polite">
        {r.error ? (
          <div className="msg msg--error" role="alert" style={{ borderTop: 0 }}>
            <I.warn size={16} />
            <span>{r.error}</span>
          </div>
        ) : out ? (
          <>
            {out.text && (
              <pre className="out-code" tabIndex={0} style={{ fontSize: out.text.length < 60 && !out.text.includes("\n") ? "1.35rem" : undefined, maxHeight: "60vh", overflow: "auto" }}>
                {out.text}
              </pre>
            )}
            <OutputExtras out={out} />
          </>
        ) : (
          <p className="out-placeholder">{r.state === "processing" ? "Generating…" : "Pick your options and press Generate."}</p>
        )}
      </div>
    </div>
  );
}
