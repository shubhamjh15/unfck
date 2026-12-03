"use client";

import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

/** Calculators and converters: fields on the left, live results on the right. */
export function FormTool({ tool }: { tool: ToolDef }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const r = useRun(tool);
  const live = tool.live !== false;

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => r.run({ values }, {}, { quiet: true }), 80);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, live]);

  const out = r.output;
  return (
    <div className="ws">
      <div className="formtool">
        <form
          className="formtool__fields"
          onSubmit={(e) => {
            e.preventDefault();
            r.run({ values }, {});
          }}
        >
          <Fields idPrefix={tool.id} specs={tool.fields ?? []} values={values} onChange={(k, v) => setValues((o) => ({ ...o, [k]: v }))} />
          <div style={{ display: "flex", gap: 8, marginTop: 4 }}>
            {!live && (
              <button type="submit" className="btn btn--primary">
                Calculate
              </button>
            )}
            <button type="button" className="btn btn--ghost btn--sm" onClick={() => setValues(defaultOptions(tool))}>
              <I.reset size={15} /> Reset
            </button>
          </div>
        </form>
        <div className="formtool__out" aria-live="polite">
          {r.error ? (
            <div className="msg msg--error" role="alert" style={{ borderTop: 0 }}>
              <I.warn size={16} />
              <span>{r.error}</span>
            </div>
          ) : out ? (
            <>
              <OutputExtras out={out} />
              {out.text && (
                <>
                  <div className="pane__head" style={{ borderTop: out.stats?.length ? "1px solid var(--line)" : 0 }}>
                    <span className="label">Result</span>
                    <CopyButton text={out.text} />
                  </div>
                  <pre className="out-code" tabIndex={0}>
                    {out.text}
                  </pre>
                </>
              )}
            </>
          ) : (
            <p className="out-placeholder">{live ? "Fill in the fields to see the result." : "Press Calculate."}</p>
          )}
        </div>
      </div>
    </div>
  );
}
