"use client";

import { useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";
import { Marks } from "@/components/v2/Marks";
import type { ToolDef } from "@/registry/types";
import { CaseBar } from "./CaseBar";
import type { WorkedCase } from "@/registry/worked-cases";
import type { ToolExample } from "@/registry/content";
import { defaultOptions, freshDefaults } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

/**
 * The Readout (DESIGN-PLAN §7a, form kind): inputs on the left, the answer on the right in big
 * numerals, then the supporting figures. Live tools recalculate as you type.
 */
export function FormTool({ tool, example, cases }: { tool: ToolDef; example?: ToolExample; cases?: WorkedCase[] }) {
  const [values, setValues] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const r = useRun(tool);
  const live = tool.live !== false;
  // blank required fields are not a mistake until someone has typed or pressed the button
  const [touched, setTouched] = useState(false);
  const outRef = useRef<HTMLDivElement>(null);
  const set = (v: Record<string, unknown>) => {
    setTouched(true);
    setValues(v);
  };

  // Use local calendar dates, including across midnight and after a suspended tab
  // wakes. Once the user starts editing, only recalculate the result. Reset is
  // the explicit way to return the fields to the moving defaults.
  useEffect(() => {
    const moving = (tool.fields ?? []).filter(s => s.now);
    if (!moving.length) return;
    let day = "";
    let timer: ReturnType<typeof setTimeout>;
    const refresh = () => {
      const now = new Date();
      const today = now.toDateString();
      const rolledOver = day !== "" && today !== day;
      if (today !== day && (!touched || rolledOver)) {
        const fresh = freshDefaults(tool, now);
        setValues(v => {
          if (touched) return { ...v };
          const changes = moving.filter(s => v[s.id] !== fresh[s.id]);
          return changes.length || rolledOver
            ? { ...v, ...Object.fromEntries(changes.map(s => [s.id, fresh[s.id]])) }
            : v;
        });
      }
      day = today;
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      clearTimeout(timer);
      timer = setTimeout(refresh, midnight.getTime() - now.getTime() + 50);
    };
    refresh();
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [tool, touched]);

  useEffect(() => {
    if (!live) return;
    const t = setTimeout(() => r.run({ values }, {}, { quiet: true }), 80);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [values, live]);

  const out = r.output;
  // the text block often repeats a figure the readout already shows (e.g. an ISO date): skip it then
  const textShown = !!out?.text && !(out.stats ?? []).some((s) => s.value.trim() === out.text!.trim());
  const answer = out?.stats?.[0];
  const peek = live && (tool.fields?.length ?? 0) > 1;
  return (
    <div className="ws ws--form">
      {cases && <CaseBar items={cases} current={values}
        build={item => ({ ...freshDefaults(tool), ...item.values })}
        apply={v => { r.reset(); set(v); if (!live) r.run({ values: v }, {}); }} />}
      <div className="formtool">
        <form
          className="formtool__fields"
          aria-label="Inputs"
          onSubmit={(e) => {
            e.preventDefault();
            setTouched(true);
            r.run({ values }, {});
          }}
        >
          {peek && (
            // phones: the answer stays in view above the fields while you type (the full result sits below them)
            <button type="button" className="peek" onClick={() => outRef.current?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" })}>
              <span className="peek__l">{answer?.label ?? (out ? "Result" : "Your answer")}</span>
              <span className="peek__v num" data-long={(answer?.value.length ?? 0) > 18 || undefined}>{answer?.value ?? (out ? "View" : "\u2013")}</span>
              <I.arrow size={16} className="peek__go" />
              <span className="sr-only">Go to the full result</span>
            </button>
          )}
          <Fields idPrefix={tool.id} specs={tool.fields ?? []} values={values} onChange={(k, v) => set({ ...values, [k]: v })} />
          <div className="formtool__acts">
            {!live && (
              <button type="submit" className="btn btn--primary btn--lg" data-busy={r.state === "processing" || undefined}>
                Calculate <I.arrow size={18} className="arrow" />
              </button>
            )}
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => {
                setValues(freshDefaults(tool));
                setTouched(false);
              }}>
              <I.reset size={15} /> Reset
            </button>
          </div>
        </form>
        <div className="formtool__outwrap" ref={outRef}>
          <Marks as="section" className="formtool__out" live={!!out} aria-live="polite" aria-label="Result">
          {r.error && (touched || !live) ? (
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
              {!cases && example?.input?.values && (
                <button type="button" className="btn btn--ghost btn--sm" onClick={() => {
                    const v = { ...freshDefaults(tool), ...example.input.values };
                    set(v);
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
    </div>
  );
}
