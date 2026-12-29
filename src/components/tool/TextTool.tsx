"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { words, graphemes } from "@/processors/text-metrics";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import { CaseBar } from "./CaseBar";
import type { WorkedCase } from "@/registry/worked-cases";
import type { ToolExample } from "@/registry/content";
import { downloadText } from "@/runtime/download";
import { MAX_TEXT_BYTES, TEXT_ACCEPT, takeHandoff } from "@/runtime/handoff";
import { bytes } from "@/runtime/format";
import { defaultOptions } from "@/runtime/run";
import { Fields } from "./Fields";
import { CopyButton, OutputExtras } from "./Output";
import { useRun } from "./useRun";

const LIVE_LIMIT = 2 * 1024 * 1024;

const enc = typeof TextEncoder !== "undefined" ? new TextEncoder() : null;
/** Pane status bar (DESIGN-PLAN §7a, text kind): characters, words, lines, bytes. */
function Status({ s, extra }: { s: string; extra?: React.ReactNode }) {
  // Use the same segmentation as the counter tools. For a large paste,
  // keep the input responsive and leave full counts to the tool output.
  const { lines, wordCount, characters, size } = useMemo(() => ({
    lines: s ? s.split(/\r\n|\r|\n/).length : 0,
    wordCount: s.length <= 16000 ? words(s).length : null,
    characters: s.length <= 16000 ? graphemes(s).length : null,
    size: s.length <= 2_000_000 && enc ? bytes(enc.encode(s).length) : null,
  }), [s]);
  const n = (x: number) => x.toLocaleString("en-US");
  return (
    <div className="pane__foot">
      {characters !== null && (
        <span>
          <b>{n(characters)}</b> {characters === 1 ? "char" : "chars"}
        </span>
      )}
      {wordCount !== null && (
        <span>
          <b>{n(wordCount)}</b> {wordCount === 1 ? "word" : "words"}
        </span>
      )}
      <span>
        <b>{n(lines)}</b> {lines === 1 ? "line" : "lines"}
      </span>
      {size !== null && <span>{size}</span>}
      {extra ? <span className="pane__foot-end">{extra}</span> : null}
    </div>
  );
}

function InputPane({ id, label, value, onChange, placeholder, accept, onRun, onExample }: { id: string; label: string; value: string; onChange: (v: string) => void; placeholder?: string; accept?: string; onRun?: () => void; onExample?: () => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [fileErr, setFileErr] = useState<string | null>(null);
  return (
    <div className="pane">
      <div className="pane__head">
        <label className="label" htmlFor={id}>
          {label}
        </label>
        <div className="pane__actions">
          {onExample && !value && (
            <button type="button" className="btn btn--quiet btn--sm" onClick={onExample}>
              <I.spark size={15} /> Try an example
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
            aria-label="Open a text file"
            accept={accept ?? TEXT_ACCEPT}
            onChange={async (e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (!f) return;
              if (f.size > MAX_TEXT_BYTES) {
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
      {fileErr ? (
        <div className="pane__foot pane__foot--err" role="alert">
          {fileErr}
        </div>
      ) : (
        <Status s={value} />
      )}
    </div>
  );
}

/** Engines whose input is code or data: keep the monospace editor. Prose tools get the reading face. */
const CODE_ENGINES = new Set(["dev", "encode", "hash", "data", "web"]);

export function TextTool({ tool, example, cases }: { tool: ToolDef; example?: ToolExample; cases?: WorkedCase[] }) {
  const [text, setText] = useState("");
  const [text2, setText2] = useState("");
  const [readError, setReadError] = useState(false);
  useEffect(() => {
    const file = takeHandoff(tool.id)?.[0];
    if (!file) return;
    if (file.size > MAX_TEXT_BYTES) { setReadError(true); return; }
    // Don't overwrite edits made while a large local file was being read.
    file.text().then(s => setText(current => current || s), () => setReadError(true));
  }, [tool.id]);
  const [opts, setOpts] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const r = useRun(tool);
  const two = tool.kind === "text2";
  const live = !!tool.live && text.length + text2.length < LIVE_LIMIT;
  const go = () => r.run({ text, text2 }, opts);
  const hasOpts = !!tool.options?.length;
  const ex = !cases && (example?.input?.text || example?.input?.text2) ? example : undefined;
  const loadExample = ex
    ? () => {
        setText(ex.input.text ?? "");
        setText2(ex.input.text2 ?? "");
        const o = { ...defaultOptions(tool), ...ex.opts };
        setOpts(o);
        if (!tool.live) r.run({ text: ex.input.text ?? "", text2: ex.input.text2 ?? "" }, o); // an example shows its result, not just its input
      }
    : undefined;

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
  // colour tools: show the colour itself, not just its notation
  const swatch = tool.engine === "color" && typeof CSS !== "undefined" ? [out?.text?.split("\n")[0], ...(out?.stats ?? []).map((s) => s.value)].map((v) => v?.trim()).find((v) => !!v && v.length < 60 && CSS.supports("color", v)) : undefined;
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
          <div className="msg msg--error msg--inpane" role="alert">
            <I.warn size={16} />
            <span>{r.error}</span>
          </div>
        ) : out ? (
          <>
            {swatch && (
              <div className="out-swatch">
                <i style={{ background: swatch }} aria-hidden="true" />
                <span>Preview of {swatch}</span>
              </div>
            )}
            {tool.rowCopy && out.table?.rows.length ? (
              <>
                <ol className="genlist genlist--rows">
                  {out.table.rows.map((r, k) => (
                    <li key={k}>
                      <span className="genlist__label">{String(r[0])}</span>
                      <span className="genlist__v genlist__v--text">{String(r[1])}</span>
                      <CopyButton text={String(r[1])} label="" className="iconbtn genlist__copy" />
                    </li>
                  ))}
                </ol>
                <OutputExtras out={{ ...out, table: undefined, text: undefined }} quietStats />
              </>
            ) : hasExtras ? (
              <OutputExtras out={out} quietStats={!!out.text || (!!out.table?.rows.length && tool.id !== "paragraph-counter" && tool.id !== "sentence-counter")}>
                {out.text !== undefined && out.text !== "" && !out.diff && <pre className="out-code" tabIndex={0}>{out.text}</pre>}
              </OutputExtras>
            ) : (
              out.text !== undefined && out.text !== "" && <pre className="out-code" tabIndex={0}>{out.text}</pre>
            )}
            {out.text === "" && !hasExtras && <p className="out-placeholder">The result is empty.</p>}
          </>
        ) : r.state === "processing" ? (
          <p className="out-placeholder">Working…</p>
        ) : (
          <div className="out-empty">
            <p className="out-empty__h">{live ? "Results appear here as you type." : "Press Run, or Ctrl + Enter, to see the result."}</p>
            <p className="out-empty__p">{tool.description}</p>
            {loadExample && !text && !text2 && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={loadExample}>
                <I.spark size={15} /> Try it with an example
              </button>
            )}
          </div>
        )}
      </div>
      {out?.text ? <Status s={out.text} extra={r.state === "done" && r.ms > 50 ? `${Math.round(r.ms)} ms` : undefined} /> : null}
    </div>
  );

  return (
    <div className="ws ws--text" data-live={live || undefined} data-code={CODE_ENGINES.has(tool.engine) || undefined}>
      {cases && <CaseBar items={cases} current={{ text, opts }}
        same={(a, b) => a.text === b.text && a.opts === b.opts}
        build={item => ({ text: item.text ?? "", opts: { ...defaultOptions(tool), ...item.opts } })}
        apply={v => {
          r.reset();
          setText(v.text);
          setOpts(v.opts);
          if (!tool.live && v.text) r.run({ text: v.text }, v.opts);
        }} />}
      {readError && <p className="msg msg--error" role="alert">The selected file could not be read. Open a text file under 50 MB or paste the text.</p>}
      {(hasOpts || !live) && (
        <div className="instr" role="group" aria-label="Options">
          {hasOpts && <Fields idPrefix={tool.id} specs={tool.options!} values={opts} onChange={(k, v) => setOpts((o) => ({ ...o, [k]: v }))} layout="row" />}
          {!live && (
            <div className="instr__run">
              {r.state === "processing" && (
                <button type="button" className="btn btn--ghost" onClick={r.cancel}>
                  Cancel
                </button>
              )}
              <button type="button" className="btn btn--primary" onClick={go} disabled={r.state === "processing" || (!text && !text2)} data-busy={r.state === "processing" || undefined}>
                {r.state === "processing" ? "Working…" : "Run"}
                <kbd className="btn__kbd">Ctrl ↵</kbd>
              </button>
            </div>
          )}
        </div>
      )}
      {two ? (
        <>
          <div className="panes">
            <InputPane id={`${tool.id}-in`} label={tool.inputLabel ?? "Text A"} value={text} onChange={setText} placeholder={tool.placeholder} accept={tool.textAccept} onRun={go} onExample={text2 ? undefined : loadExample} />
            <InputPane id={`${tool.id}-in2`} label={tool.input2Label ?? "Text B"} value={text2} onChange={setText2} placeholder={tool.placeholder2} accept={tool.textAccept} onRun={go} />
          </div>
          <div className="panes panes--stack">{outputPane}</div>
        </>
      ) : (
        <div className="panes">
          <InputPane id={`${tool.id}-in`} label={tool.inputLabel ?? "Input"} value={text} onChange={setText} placeholder={tool.placeholder ?? "Paste or type here…"} accept={tool.textAccept} onRun={go} onExample={text2 ? undefined : loadExample} />
          {outputPane}
        </div>
      )}
    </div>
  );
}
