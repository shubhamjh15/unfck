"use client";

import { useEffect, useState } from "react";
import { I } from "@/components/icons";
import { Marks } from "@/components/v2/Marks";
import type { ToolDef } from "@/registry/types";
import { downloadText } from "@/runtime/download";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, CopyRichButton, OutputExtras, RichPreview } from "./Output";
import { useRun } from "./useRun";

/**
 * The Press (DESIGN-PLAN §7a, generate kind): controls on the left, the fresh output on the right
 * inside registration marks, and the export actions under it. Regenerates when options change.
 */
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
  const hasOpts = !!tool.options?.length;
  const shortText = !!out?.text && out.text.length < 60 && !out.text.includes("\n");
  // several short results (passwords, UUIDs, PINs): one row each, each with its own copy button
  const lines = out?.text && !shortText ? out.text.split("\n") : [];
  const asList = lines.length > 1 && lines.length <= 200 && lines.every((l) => l.length > 0 && l.length <= 160);
  return (
    <div className="ws ws--gen" data-opts={hasOpts || undefined}>
      <div className="press">
        {hasOpts && (
          <aside className="panel" aria-label="Settings">
            <h2 className="panel__title label">Settings</h2>
            <Fields idPrefix={tool.id} specs={tool.options!} values={opts} onChange={(k, v) => setOpts((o) => ({ ...o, [k]: v }))} />
          </aside>
        )}
        <div className="press__main">
          <Marks as="section" className="press__out" live={!!out} aria-live="polite" aria-label="Result">
            {r.error ? (
              <div className="msg msg--error msg--inpane" role="alert">
                <I.warn size={16} />
                <span>{r.error}</span>
              </div>
            ) : out ? (
              <>
                {out.richHtml ? (
                  <>
                    <RichPreview html={out.richHtml} title="Preview" />
                    {out.text && (
                      <details className="richcode">
                        <summary>HTML code</summary>
                        <pre className="out-code" tabIndex={0}>
                          {out.text}
                        </pre>
                      </details>
                    )}
                  </>
                ) : asList ? (
                  <ol className="genlist">
                    {lines.map((l, k) => (
                      <li key={k}>
                        <code className={out.words ? "genlist__v genlist__v--text" : "genlist__v"}>{l}</code>
                        <CopyButton text={l} label="" className="iconbtn genlist__copy" />
                      </li>
                    ))}
                  </ol>
                ) : (
                  out.text && (
                    <pre className={`out-code${shortText ? " out-code--hero" : ""}`} tabIndex={0}>
                      {out.text}
                    </pre>
                  )
                )}
                <OutputExtras out={out} quietStats={!!out.text || !!out.files?.length} />
              </>
            ) : (
              <p className="out-placeholder">{r.state === "processing" ? "Generating…" : "Pick your options and press Generate."}</p>
            )}
          </Marks>
          <div className="press__bar">
{!out?.richHtml && (
                          <button type="button" className={out ? "btn btn--ghost" : "btn btn--primary"} onClick={() => r.run({}, opts)} disabled={r.state === "processing"} data-busy={r.state === "processing" || undefined}>
              <I.reset size={16} /> {out ? "Generate again" : "Generate"}
            </button>
            )}
            {out?.richHtml && <CopyRichButton html={out.richHtml} label={out.richLabel ?? "Copy formatted"} className="btn btn--primary" />}
            {out?.text && (
              <>
                <CopyButton text={out.text} className="btn btn--ghost" label={asList ? "Copy all" : out.richHtml ? "Copy HTML" : undefined} />
                <button type="button" className="btn btn--ghost" onClick={() => downloadText(out.text!, `${tool.id}.${ext}`)}>
                  <I.download size={16} /> Save as .{ext}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
