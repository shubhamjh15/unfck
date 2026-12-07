"use client";

import { useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import { downloadText } from "@/runtime/download";
import { bytes } from "@/runtime/format";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

const LIVE_LIMIT = 2 * 1024 * 1024;

function count(s: string) {
  const lines = s ? s.split(/\r\n|\r|\n/).length : 0;
  return `${s.length.toLocaleString("en-US")} chars · ${lines.toLocaleString("en-US")} lines`;
}

function InputPane({ id, label, value, onChange, placeholder, accept, onRun, example }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string; accept?: string; onRun?: () => void; example?: string }) {
  const file = useRef<HTMLInputElement>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  return (
    <div className="pane">
      <div className="pane__head">
        <label className="label" htmlFor={id}>
          {label}
        </label>
        <div className="pane__actions">
          {example && !value && (
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => onChange(example)}>
              <I.spark size={15} /> Example
            </button>
          )}
          <button
            type="button"
            className="btn btn--quiet btn--sm"
            onClick={async () => {
              try {
                onChange(value + (await navigator.clipboard.readText()));
              } catch {
                document.getElementById(id)?.focus();
              }
            }}
          >
            <I.copy size={15} /> Paste
          </button>
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => file.current?.click()}>
            <I.upload size={15} /> Open file
          </button>
          {value && (
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => onChange("")} aria-label={`Clear ${label}`}>
              <I.close size={15} /> Clear
            </button>
          )}
          <input
            ref={file}
            type="file"
            hidden
            accept={accept ?? ".txt,text/*,.json,.csv,.md,.xml,.html,.yaml,.yml,.toml,.sql,.js,.ts,.css,.log"}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              if (f.size > 50 * 1024 * 1024) {
                setFileErr(`${f.name} is ${bytes(f.size)}; text tools work best under 50 MB.`);
                return;
              }
              setFileErr(null);
              onChange(await f.text());
            }}
          />
        </div>
      </div>
      <textarea
        id={id}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
            e.preventDefault();
            onRun?.();
          }
        }}
        spellCheck={false}
        autoCapitalize="off"
        autoCorrect="off"
      />
      <div className="pane__foot">
        <span>{fileErr ?? count(value)}</span>
      </div>
    </div>
  );
}

export function TextTool({ tool }: { tool: ToolDef }) {
  const [text, setText] = useState("");
  const [text2, setText2] = useState("");
  const [opts, setOpts] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const r = useRun(tool);
  const two = tool.kind === "text2";
  const live = !!tool.live && text.length + text2.length < LIVE_LIMIT;
  const go = () => r.run({ text, text2 }, opts);

  useEffect(() => {
    if (!live) return;
    if (!text && !text2) {
      r.reset();
      return;
    }
    const t = setTimeout(() => r.run({ text, text2 }, opts, { quiet: true }), 120);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text, text2, opts, live]);

  const out = r.output;
  const ext = tool.outputExt ?? "txt";
  const outName = `${tool.id}-output.${ext}`;
  const hasExtras = !!(out && (out.stats?.length || out.table?.rows.length || out.diff || out.html || out.files?.length || out.warnings?.length || out.notes?.length));

  const outputPane = (
    <div className="pane pane--out">
      <div className="pane__head">
        <span className="label">{tool.outputLabel ?? "Result"}</span>
        {out?.text ? (
          <div className="pane__actions">
            <CopyButton text={out.text} />
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => downloadText(out.text!, outName)}>
              <I.download size={16} /> .{ext}
            </button>
            {!two && (
              <button type="button" className="btn btn--quiet btn--sm" onClick={() => setText(out.text!)} title="Use the result as the new input">
                <I.swap size={16} /> Reuse
              </button>
            )}
          </div>
        ) : null}
      </div>
      <div className="pane__body" aria-live="polite" aria-busy={r.state === "processing"}>
        {r.error ? (
          <div className="msg msg--error" role="alert" style={{ borderTop: 0 }}>
            <I.warn size={16} />
            <span>{r.error}</span>
          </div>
        ) : out ? (
          <>
            {hasExtras && <OutputExtras out={out} />}
            {out.text !== undefined && out.text !== "" && <pre className="out-code" tabIndex={0}>{out.text}</pre>}
            {out.text === "" && !hasExtras && <p className="out-placeholder">The result is empty.</p>}
          </>
        ) : (
          <p className="out-placeholder">{r.state === "processing" ? "Working…" : live ? "Results appear here as you type." : "Press Run (or Ctrl + Enter) to see the result."}</p>
        )}
      </div>
      <div className="pane__foot">
        <span>{out?.text ? count(out.text) : ""}</span>
        <span>{r.state === "done" && r.ms > 50 ? `${Math.round(r.ms)} ms` : ""}</span>
      </div>
    </div>
  );

  return (
    <div className="ws">
      {tool.options && tool.options.length > 0 && (
        <div className="ws__opts">
          <Fields idPrefix={tool.id} specs={tool.options} values={opts} onChange={(k, v) => setOpts((o) => ({ ...o, [k]: v }))} />
        </div>
      )}
      {two ? (
        <>
          <div className="panes">
            <InputPane id={`${tool.id}-in`} label={tool.inputLabel ?? "Text A"} value={text} onChange={setText} placeholder={tool.placeholder} accept={tool.textAccept} onRun={go} />
            <InputPane id={`${tool.id}-in2`} label={tool.input2Label ?? "Text B"} value={text2} onChange={setText2} placeholder={tool.placeholder2} accept={tool.textAccept} onRun={go} />
          </div>
          <div style={{ borderTop: "1px solid var(--line)" }}>
            <div className="panes panes--stack" style={{ minHeight: 200 }}>
              {outputPane}
            </div>
          </div>
        </>
      ) : (
        <div className="panes">
          <InputPane id={`${tool.id}-in`} label={tool.inputLabel ?? "Input"} value={text} onChange={setText} placeholder={tool.placeholder ?? "Paste or type here…"} accept={tool.textAccept} onRun={go} example={tool.placeholder && tool.placeholder.length > 3 ? tool.placeholder : undefined} />
          {outputPane}
        </div>
      )}
      {!live && (
        <div className="runbar">
          <button type="button" className="btn btn--primary" onClick={go} disabled={r.state === "processing" || (!text && !text2)}>
            {r.state === "processing" ? "Working…" : "Run"}
          </button>
          {r.state === "processing" && (
            <button type="button" className="btn btn--ghost" onClick={r.cancel}>
              Cancel
            </button>
          )}
          <span className="runbar__spacer" />
          <span className="runbar__meta">
            <kbd>Ctrl</kbd> + <kbd>Enter</kbd>
          </span>
        </div>
      )}
    </div>
  );
}
