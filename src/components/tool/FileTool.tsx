"use client";

import { takeHandoff } from "@/runtime/handoff";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";
import { track } from "@/runtime/analytics";
import { bytes, plural } from "@/runtime/format";
import { defaultOptions, LARGE_FILE_WARN } from "@/runtime/run";
import { Fields } from "./Fields";
import { OutputExtras } from "./Output";
import { useRun } from "./useRun";

function acceptLabel(accept?: string) {
  if (!accept || accept === "*/*") return "Any file";
  return accept
    .split(",")
    .map((a) => a.trim())
    .map((a) => (a === "image/*" ? "images" : a === "audio/*" ? "audio" : a === "video/*" ? "video" : a.startsWith(".") ? a.slice(1).toUpperCase() : a.split("/")[1]?.toUpperCase()))
    .filter((v, k, arr) => v && arr.indexOf(v) === k)
    .join(", ");
}

function Thumb({ file }: { file: File }) {
  const [url, setUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!file.type.startsWith("image/") || file.size >= 30 * 1024 * 1024) return;
    const u = URL.createObjectURL(file);
    setUrl(u);
    return () => {
      URL.revokeObjectURL(u);
      setUrl(null);
    };
  }, [file]);
  // eslint-disable-next-line @next/next/no-img-element
  return <span className="fileitem__thumb">{url ? <img src={url} alt="" /> : (file.name.split(".").pop() ?? "file").slice(0, 4)}</span>;
}

export function FileTool({ tool }: { tool: ToolDef }) {
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);
  const [opts, setOpts] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const inputRef = useRef<HTMLInputElement>(null);
  const r = useRun(tool);
  const multiple = !!tool.multiple;
  const ordered = multiple && /merge|join|combine|sequence|collage|to-pdf|to-gif|to-video|stack|concat/.test(tool.id);

  const add = useCallback(
    (list: FileList | File[]) => {
      const arr = Array.from(list);
      if (!arr.length) return;
      track("file_selected", { tool: tool.id, count: arr.length });
      r.reset();
      setFiles((prev) => (multiple ? [...prev, ...arr] : arr.slice(0, 1)));
    },
    [multiple, r, tool.id],
  );

  // a file dropped on the dashboard arrives here pre-loaded
  useEffect(() => {
    const h = takeHandoff();
    if (h?.length) add(h);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // paste files from the clipboard anywhere on the page
  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const t = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(t.tagName)) return;
      const fs = Array.from(e.clipboardData?.files ?? []);
      if (fs.length) {
        e.preventDefault();
        add(fs);
      }
    };
    window.addEventListener("paste", onPaste);
    return () => window.removeEventListener("paste", onPaste);
  }, [add]);

  const total = files.reduce((s, f) => s + f.size, 0);
  const move = (k: number, d: -1 | 1) => setFiles((fs) => {
    const n = fs.slice();
    [n[k], n[k + d]] = [n[k + d], n[k]];
    return n;
  });
  const processing = r.state === "processing";
  const minFiles = tool.minFiles ?? 1;

  return (
    <div className="ws">
      {!files.length ? (
        <div
          className="drop"
          data-over={over}
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={(e) => {
            e.preventDefault();
            setOver(false);
            add(e.dataTransfer.files);
          }}
        >
          <span className="drop__glyph">
            <I.upload size={26} />
          </span>
          <p className="drop__title">{over ? "Drop it." : multiple ? "Drop your files here" : "Drop your file here"}</p>
          <button type="button" className="btn btn--primary" onClick={() => inputRef.current?.click()}>
            Choose {multiple ? "files" : "a file"}
          </button>
          <p className="drop__hint">
            {acceptLabel(tool.accept)}
            {multiple ? " · several at once" : ""} · or paste with <kbd>Ctrl</kbd> + <kbd>V</kbd>. Stays on this device.
          </p>
          <input
            ref={inputRef}
            type="file"
            accept={tool.accept && tool.accept !== "*/*" ? tool.accept : undefined}
            multiple={multiple}
            onChange={(e) => {
              if (e.target.files) add(e.target.files);
              e.target.value = "";
            }}
            aria-label={multiple ? "Choose files" : "Choose a file"}
          />
        </div>
      ) : (
        <>
          <ul className="files" aria-label="Selected files">
            {files.map((f, k) => (
              <li key={`${f.name}-${k}-${f.size}`} className="fileitem">
                <Thumb file={f} />
                <span style={{ minWidth: 0 }}>
                  <span className="fileitem__name" title={f.name}>
                    {ordered ? `${k + 1}. ` : ""}
                    {f.name}
                  </span>
                  <span className="fileitem__meta">
                    {bytes(f.size)}
                    {f.size > LARGE_FILE_WARN ? " · very large: your browser may run out of memory" : ""}
                  </span>
                </span>
                <span className="fileitem__actions">
                  {ordered && (
                    <>
                      <button type="button" className="iconbtn" disabled={k === 0 || processing} onClick={() => move(k, -1)} aria-label={`Move ${f.name} up`}>
                        <I.up size={16} />
                      </button>
                      <button type="button" className="iconbtn" disabled={k === files.length - 1 || processing} onClick={() => move(k, 1)} aria-label={`Move ${f.name} down`}>
                        <I.down size={16} />
                      </button>
                    </>
                  )}
                  <button
                    type="button"
                    className="iconbtn"
                    disabled={processing}
                    onClick={() => {
                      setFiles((fs) => fs.filter((_x, j) => j !== k));
                      r.reset();
                    }}
                    aria-label={`Remove ${f.name}`}
                  >
                    <I.close size={16} />
                  </button>
                </span>
              </li>
            ))}
          </ul>
          <div className="files__bar">
            <span>
              {plural(files.length, "file")} · {bytes(total)}
              {multiple && files.length < minFiles ? ` · add at least ${minFiles}` : ""}
            </span>
            <span style={{ display: "flex", gap: 4 }}>
              <button type="button" className="btn btn--quiet btn--sm" onClick={() => inputRef.current?.click()} disabled={processing}>
                <I.plus size={16} /> {multiple ? "Add files" : "Replace"}
              </button>
              <button
                type="button"
                className="btn btn--quiet btn--sm"
                disabled={processing}
                onClick={() => {
                  setFiles([]);
                  r.reset();
                }}
              >
                Clear
              </button>
            </span>
            <input
              ref={inputRef}
              type="file"
              hidden
              accept={tool.accept && tool.accept !== "*/*" ? tool.accept : undefined}
              multiple={multiple}
              onChange={(e) => {
                if (e.target.files) add(e.target.files);
                e.target.value = "";
              }}
            />
          </div>
        </>
      )}

      {tool.options && tool.options.length > 0 && (
        <div className="ws__opts" style={{ borderTop: "1px solid var(--line)" }}>
          <Fields idPrefix={tool.id} specs={tool.options} values={opts} onChange={(k, v) => setOpts((o) => ({ ...o, [k]: v }))} />
        </div>
      )}

      <div className="runbar">
        <button type="button" className="btn btn--primary" disabled={processing || files.length < minFiles} onClick={() => r.run({ files }, opts)}>
          {processing ? "Working…" : r.state === "done" ? "Run again" : runLabel(tool)}
        </button>
        {processing && (
          <button type="button" className="btn btn--ghost" onClick={r.cancel}>
            <I.stop size={14} /> Cancel
          </button>
        )}
        <span className="runbar__spacer" />
        <span className="runbar__meta">{r.state === "done" ? `Done in ${(r.ms / 1000).toFixed(r.ms < 10000 ? 1 : 0)} s, on your device` : "Processed on your device"}</span>
      </div>

      {processing && (
        <div aria-live="polite">
          <div className="progress" data-indeterminate={r.progress.f === null} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={r.progress.f === null ? undefined : Math.round(r.progress.f * 100)} aria-label="Progress">
            <span style={{ width: `${Math.round((r.progress.f ?? 0) * 100)}%` }} />
          </div>
          <p className="status">
            {r.progress.label ?? "Working"}
            {r.progress.f !== null ? ` · ${Math.round(r.progress.f * 100)}%` : "…"}
          </p>
        </div>
      )}
      {r.state === "cancelled" && <div className="msg msg--note">Cancelled. Nothing was saved.</div>}
      {r.error && (
        <div className="msg msg--error" role="alert">
          <I.warn size={16} />
          <span>{r.error}</span>
        </div>
      )}
      {r.output && r.state === "done" && (
        <div className="results" aria-live="polite">
          <OutputExtras out={r.output} inputSize={files.length === 1 ? files[0].size : undefined} />
          {r.output.text && !r.output.table && (
            <pre className="out-code" style={{ borderTop: "1px solid var(--line)", maxHeight: "60vh", overflow: "auto" }} tabIndex={0}>
              {r.output.text}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

/** Primary action label: a real conversion says what it converts to; same-format jobs (compress, merge, rotate…) use the tool's own name. */
function runLabel(tool: { name: string; inputFormats: string[]; outputFormats: string[] }) {
  const out = tool.outputFormats.length === 1 ? tool.outputFormats[0] : "";
  if (out && out !== "info" && !tool.inputFormats.includes(out)) return `Convert to ${out.toUpperCase()}`;
  return tool.name.length <= 28 ? tool.name : "Run";
}
