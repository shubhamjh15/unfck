"use client";

import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import { Marks } from "@/components/v2/Marks";
import type { ToolDef } from "@/registry/types";
import type { ToolExample } from "@/registry/content";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

/**
 * The Readout (DESIGN-PLAN §7a, form kind): inputs on the left, the answer on the right in big
 * numerals, then the supporting figures. Live tools recalculate as you type.
 */
export function FormTool({ tool, example }: { tool: ToolDef; example?: ToolExample }) {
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
  // the text block often repeats a figure the readout already shows (e.g. an ISO date): skip it then
  const textShown = !!out?.text && !(out.stats ?? []).some((s) => s.value.trim() === out.text!.trim());
  return (
    <div className="ws ws--form">
      <div className="formtool">
        <form
          className="formtool__fields"
          aria-label="Inputs"
          onSubmit={(e) => {
            e.preventDefault();
            r.run({ values }, {});
          }}
        >
          <Fields idPrefix={tool.id} specs={tool.fields ?? []} values={values} onChange={(k, v) => setValues((o) => ({ ...o, [k]: v }))} />
          <div className="formtool__acts">
            {!live && (
              <button type="submit" className="btn btn--primary btn--lg" data-busy={r.state === "processing" || undefined}>
                Calculate <I.arrow size={18} className="arrow" />
              </button>
            )}
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => setValues(defaultOptions(tool))}>
              <I.reset size={15} /> Reset
            </button>
          </div>
        </form>
        <Marks as="section" className="formtool__out" live={!!out} aria-live="polite" aria-label="Result">
          {r.error ? (
            <div className="msg msg--error msg--inpane" role="alert">
              <I.warn size={16} />
              <span>{r.error}</span>
            </div>
          ) : out ? (
            <>
              <OutputExtras out={out} textShown={textShown} />
              {textShown && out.text && (
                <div className="formtool__text">
                  <div className="pane__head">
                    <span className="label">{tool.outputLabel ?? "Result"}</span>
                    <CopyButton text={out.text} />
                  </div>
                  <pre className="out-code" tabIndex={0}>
                    {out.text}
                  </pre>
                </div>
              )}
            </>
          ) : (
            <div className="out-empty">
              <p className="out-empty__h">{live ? "Fill in the fields and the answer appears here." : "Fill in the fields, then press Calculate."}</p>
              <p className="out-empty__p">{tool.description}</p>
              {example?.input?.values && (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => {
                    const v = { ...defaultOptions(tool), ...example.input.values };
                    setValues(v);
                    if (!live) r.run({ values: v }, {}); // live tools run on change; the others need the press
                  }}>
                  <I.spark size={15} /> Try it with an example
                </button>
              )}
            </div>
          )}
        </Marks>
      </div>
    </div>
  );
}
