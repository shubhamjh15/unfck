"use client";

import { setLastOutput, takeHandoff } from "@/runtime/handoff";
import { useCallback, useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";
import { Marks } from "@/components/v2/Marks";
import type { ToolDef } from "@/registry/types";
import { track } from "@/runtime/analytics";
import { bytes, plural } from "@/runtime/format";
import { defaultOptions, LARGE_FILE_WARN } from "@/runtime/run";
import { Fields } from "./Fields";
import { FileThumb, useFileInfo } from "./FilePreview";
import { OutputExtras } from "./Output";
import { samplesFor, sampleType } from "@/registry/file-samples";
import { useRun } from "./useRun";

function acceptLabel(accept?: string) {
  if (!accept || accept === "*/*") return "Any file";
  return accept
    .split(",")
    .map((a) => a.trim())
    .map((a) => (a === "image/*" ? "Images" : a === "audio/*" ? "Audio" : a === "video/*" ? "Video" : a.startsWith(".") ? a.slice(1).toUpperCase() : a.split("/")[1]?.toUpperCase()))
    .filter((v, k, arr) => v && arr.indexOf(v) === k)
    .join(" · ");
}

/** What the drop bed asks for: "Drop PDFs here", "Drop images here", "Drop a file here". */
function dropNoun(tool: ToolDef) {
  const a = tool.accept ?? "";
  const many = !!tool.multiple;
  if (/pdf/.test(a) && !/image|\.(docx?|xlsx?|pptx?)/.test(a)) return many ? "PDFs" : "a PDF";
  if (/^image\/\*$|^image\//.test(a) && !/pdf|video|audio/.test(a)) return many ? "images" : "an image";
  if (/^video\//.test(a) && !/audio/.test(a)) return many ? "videos" : "a video";
  if (/^audio\//.test(a) && !/video/.test(a)) return many ? "audio files" : "an audio file";
  return many ? "files" : "a file";
}

/** One selected file: real preview, size and the fact that matters (pages, pixels, duration). */
function FileRow({ f, k, ordered, count, processing, onMove, onRemove, drag, toolId }: { toolId: string; f: File; k: number; ordered: boolean; count: number; processing: boolean; onMove: (k: number, d: -1 | 1) => void; onRemove: (k: number) => void; drag: DragProps }) {
  const info = useFileInfo(f);
  return (
    <li className="fileitem" data-dragging={drag.dragging === k || undefined} data-target={drag.target === k || undefined} {...drag.bind(k)}>
      {ordered && (
        <span className="fileitem__grip" aria-hidden="true">
          <I.grip size={16} />
        </span>
      )}
      <FileThumb file={f} info={info} />
      <span className="fileitem__text">
        <span className="fileitem__name" title={f.name}>
          {ordered ? <span className="fileitem__n num">{k + 1}</span> : null}
          {f.name}
        </span>
        <span className="fileitem__meta">
          {bytes(f.size)}
          {info.detail ? ` · ${info.detail}` : ""}
          {f.size > LARGE_FILE_WARN ? " · very large: your browser may run out of memory" : ""}
        </span>
        {info.warn && toolId !== "unlock-pdf" && !(toolId === "repair-pdf" && !info.detail?.startsWith("Password")) && <span className="fileitem__warn">{info.warn}</span>}
      </span>
      <span className="fileitem__actions">
        {ordered && (
          <>
            <button type="button" className="iconbtn" disabled={k === 0 || processing} onClick={() => onMove(k, -1)} aria-label={`Move ${f.name} up`}>
              <I.up size={16} />
            </button>
            <button type="button" className="iconbtn" disabled={k === count - 1 || processing} onClick={() => onMove(k, 1)} aria-label={`Move ${f.name} down`}>
              <I.down size={16} />
            </button>
          </>
        )}
        <button type="button" className="iconbtn" disabled={processing} onClick={() => onRemove(k)} aria-label={`Remove ${f.name}`}>
          <I.close size={16} />
        </button>
      </span>
    </li>
  );
}

interface DragProps {
  dragging: number | null;
  target: number | null;
  bind: (k: number) => React.LiHTMLAttributes<HTMLLIElement>;
}

/**
 * The Bench (DESIGN-PLAN §7a, file kind). Empty: one drop bed inside registration marks.
 * With files: the queue on the left and the instrument panel on the right, ending in the one red
 * action. After a run: the result readout takes the queue's place; settings stay put for a rerun.
 */
export function FileTool({ tool }: { tool: ToolDef }) {
  const [files, setFiles] = useState<File[]>([]);
  const [over, setOver] = useState(false);
  const [opts, setOpts] = useState<Record<string, unknown>>(() => defaultOptions(tool));
  const inputRef = useRef<HTMLInputElement>(null);
  const samples = samplesFor(tool);
  const pending = useRef<AbortController | null>(null);
  const [sampleState, setSampleState] = useState<"idle" | "loading" | "error">("idle");
  useEffect(() => () => pending.current?.abort(), []);
  const r = useRun(tool);
  const multiple = !!tool.multiple;
  const ordered = multiple && /interleave|compare-pdf|merge|join|combine|sequence|collage|to-pdf|to-gif|to-video|stack|concat/.test(tool.id);
  const hasOpts = !!tool.options?.length;

  const add = useCallback(
    (list: FileList | File[]) => {
      const arr = Array.from(list);
      if (!arr.length) return;
      pending.current?.abort();
      setSampleState("idle");
      track("file_selected", { tool: tool.id, count: arr.length });
      r.reset();
      setFiles((prev) => (multiple ? [...prev, ...arr] : arr));
    },
    [multiple, r, tool.id],
  );

  // Never let a delayed sample overwrite a real file selected in the meantime.
  async function trySample() {
    pending.current?.abort();
    const controller = new AbortController();
    pending.current = controller;
    setSampleState("loading");
    try {
      const examples = await Promise.all(samples.map(async name => {
        const res = await fetch("/samples/v1/" + name, {signal:controller.signal});
        if (!res.ok || res.headers.get("content-type")?.includes("text/html")) throw new Error("Sample unavailable");
        return new File([await res.blob()], name, {type:sampleType(name)});
      }));
      if (!controller.signal.aborted) add(examples);
    } catch {
      if (!controller.signal.aborted) setSampleState("error");
    }
  }

  // a file dropped on the catalogue or home arrives here pre-loaded
  useEffect(() => {
    const h = takeHandoff(tool.id);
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

  // publish the result so "Continue with" can carry it to the next tool
  useEffect(() => {
    const outs = r.state === "done" ? r.output?.files : undefined;
    setLastOutput(outs?.length ? outs.map((o) => new File([o.blob], o.name, { type: o.blob.type })) : null);
  }, [r.state, r.output]);
  useEffect(() => () => setLastOutput(null), []);

  const total = files.reduce((s, f) => s + f.size, 0);
  const move = (k: number, d: -1 | 1) => {
    r.reset();
    setFiles((fs) => {
      const n = fs.slice();
      [n[k], n[k + d]] = [n[k + d], n[k]];
      return n;
    });
  };
  const remove = (k: number) => {
    setFiles((fs) => fs.filter((_x, j) => j !== k));
    r.reset();
  };
  const clear = () => {
    setFiles([]);
    r.reset();
  };
  const processing = r.state === "processing";
  const done = r.state === "done" && !!r.output;

  // drag a row onto another to reorder (ordered tools); arrow buttons stay for keyboards
  const dragFrom = useRef<number | null>(null);
  const [dragging, setDragging] = useState<number | null>(null);
  const [target, setTarget] = useState<number | null>(null);
  const drag: DragProps = {
    dragging,
    target,
    bind: (k) =>
      ordered && !processing
        ? {
            draggable: true,
            onDragStart: (e) => {
              dragFrom.current = k;
              setDragging(k);
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", String(k));
            },
            onDragOver: (e) => {
              if (dragFrom.current === null) return;
              e.preventDefault();
              setTarget(k);
            },
            onDrop: (e) => {
              if (dragFrom.current === null) return;
              e.preventDefault();
              const from = dragFrom.current;
              setFiles((fs) => {
                const n = fs.slice();
                const [it] = n.splice(from, 1);
                n.splice(k, 0, it);
                return n;
              });
              r.reset();
            },
            onDragEnd: () => {
              dragFrom.current = null;
              setDragging(null);
              setTarget(null);
            },
          }
        : {},
  };
  const minFiles = tool.minFiles ?? 1;
  const short = multiple && files.length < minFiles;
  const maxFiles = multiple ? tool.maxFiles : 1;
  const excess = maxFiles !== undefined && files.length > maxFiles ? files.length - maxFiles : 0;
  const label = processing ? "Working…" : done ? "Run again" : runLabel(tool, files.length);

  const fileInput = (
    <input
      ref={inputRef}
      type="file"
      className="sr-only"
      tabIndex={-1}
      aria-label={multiple ? "Choose files" : "Choose a file"}
      accept={tool.accept && tool.accept !== "*/*" ? tool.accept : undefined}
      multiple={multiple}
      onChange={(e) => {
        if (e.target.files) add(e.target.files);
        e.target.value = "";
      }}
      aria-hidden="true"
    />
  );

  const dropZone = {
    onDragOver: (e: React.DragEvent) => {
      if (dragFrom.current !== null || !e.dataTransfer.types.includes("Files")) return;
      e.preventDefault();
      setOver(true);
    },
    onDragLeave: (e: React.DragEvent) => {
      if (!(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node)) setOver(false);
    },
    onDrop: (e: React.DragEvent) => {
      if (dragFrom.current !== null || !e.dataTransfer.files.length) return;
      e.preventDefault();
      setOver(false);
      add(e.dataTransfer.files);
    },
  };

  if (!files.length)
    return (
      <div className="ws ws--file" data-stage="empty">
        <Marks className="bed" over={over} live {...dropZone}>
          <div className="bed__in">
            <p className="bed__title">{over ? (
                "Let go to add it."
              ) : (
                <>
                  <span className="only-mouse">Drop {dropNoun(tool)} here</span>
                  <span className="only-touch">Pick {dropNoun(tool)} from this device</span>
                </>
              )}</p>
            <div className="bed__acts">
              <button type="button" className="btn btn--primary btn--lg" onClick={() => inputRef.current?.click()}>
                <I.upload size={18} /> Choose {multiple ? "files" : "a file"}
              </button>
              <span className="bed__or">
                or paste with <kbd>Ctrl</kbd>
                <kbd>V</kbd>
              </span>
            </div>
            {samples.length > 0 && (
              <button type="button" className="btn btn--ghost btn--sm" onClick={trySample} disabled={sampleState === "loading"}>
                <I.spark size={15} /> {sampleState === "loading" ? "Loading sample…" : samples.length > 1 ? "Try sample files" : "Try a sample file"}
              </button>
            )}
            {sampleState === "error" && <p role="alert">Couldn’t load the sample. Check your connection or choose a local file.</p>}
            <p className="bed__formats label">
              {acceptLabel(tool.accept)}
              {tool.maxFiles === minFiles ? ` · exactly ${minFiles} files` : multiple ? " · several at once" : ""}
            </p>
          </div>
          {fileInput}
        </Marks>
      </div>
    );

  const runBtn = (
    <button type="button" className={`btn ${done ? "btn--ghost" : "btn--primary"} btn--lg btn--run`} disabled={processing || short || excess > 0} data-busy={processing || undefined} onClick={() => r.run({ files }, opts)}>
      <span>{label}</span>
      {!processing && <I.arrow size={18} className="arrow" />}
    </button>
  );

  return (
    <div className="ws ws--file" data-stage={done ? "result" : processing ? "working" : "queue"} data-opts={hasOpts || undefined}>
      <div className="bench">
        <div className="bench__main">
          {done ? (
            <Marks as="section" className="result" live aria-live="polite" aria-labelledby={`${tool.id}-res`}>
              <h2 className="sr-only" id={`${tool.id}-res`}>
                Result
              </h2>
              <OutputExtras out={r.output!} inputSize={files.length === 1 && !r.output!.table ? files[0].size : undefined} input={files.length === 1 ? files[0] : undefined} />
              {r.output!.text && !r.output!.table && (
                <pre className="out-code out-code--block" tabIndex={0}>
                  {r.output!.text}
                </pre>
              )}
              <div className="result__foot">
                <span className="result__meta">
                  Done in {(r.ms / 1000).toFixed(r.ms < 10000 ? 1 : 0)} s on this device · {plural(files.length, "file")} in, {bytes(total)}
                </span>
                <button type="button" className="btn btn--quiet btn--sm" onClick={clear}>
                  <I.reset size={15} /> Start over
                </button>
              </div>
            </Marks>
          ) : (
            <Marks as="section" className="queue" live over={over} aria-label="Selected files" {...dropZone}>
              <ul className="files">
                {files.map((f, k) => (
                  <FileRow key={`${f.name}-${f.size}-${f.lastModified}-${k}`} f={f} k={k} ordered={ordered} count={files.length} processing={processing} onMove={move} onRemove={remove} drag={drag} toolId={tool.id} />
                ))}
              </ul>
              <div className="files__bar">
                <span>
                  {plural(files.length, "file")} · {bytes(total)}
                  {short && <span className="files__need" role="status"> · add {plural(minFiles - files.length, "more file")}</span>}
                  {excess > 0 && <span className="files__need" role="alert"> · remove {plural(excess, "file")} to continue</span>}
                </span>
                <span className="files__acts">
                  <button type="button" className="btn btn--quiet btn--sm" onClick={() => inputRef.current?.click()} disabled={processing || (multiple && maxFiles !== undefined && files.length >= maxFiles)}>
                    <I.plus size={16} /> {multiple ? "Add files" : "Replace"}
                  </button>
                  <button type="button" className="btn btn--quiet btn--sm" disabled={processing} onClick={clear}>
                    Clear
                  </button>
                </span>
              </div>
              {processing && (
                <div className="work" aria-live="polite">
                  <div className="progress" data-indeterminate={r.progress.f === null || undefined} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={r.progress.f === null ? undefined : Math.round(r.progress.f * 100)} aria-label="Progress">
                    <span style={{ transform: `scaleX(${r.progress.f ?? 0})` }} />
                  </div>
                  <p className="work__label">
                    <span>
                      {r.progress.label ?? "Working"}
                      {r.progress.f === null ? "…" : ""}
                    </span>
                    {r.progress.f !== null && <span className="num">{Math.round(r.progress.f * 100)}%</span>}
                  </p>
                </div>
              )}
            </Marks>
          )}
          {fileInput}
          {r.state === "cancelled" && <div className="msg msg--note">Cancelled. Nothing was saved.</div>}
          {r.error && (
            <div className="msg msg--error" role="alert">
              <I.warn size={16} />
              <span>{r.error}</span>
              <button type="button" className="btn btn--ghost btn--sm" onClick={() => r.run({ files }, opts)}>
                Try again
              </button>
            </div>
          )}
        </div>

        <aside className="panel" aria-label={hasOpts ? "Settings" : "Run"}>
          {hasOpts && (
            <>
              <h2 className="panel__title label">Settings</h2>
              <Fields idPrefix={tool.id} specs={tool.options!} values={opts} onChange={(k, v) => { if (done) r.reset(); setOpts((o) => ({ ...o, [k]: v })); }} />
            </>
          )}
          <div className="panel__run">
            {runBtn}
            {processing ? (
              <button type="button" className="btn btn--ghost" onClick={r.cancel}>
                <I.stop size={14} /> Cancel
              </button>
            ) : (
              <p className="panel__note">
                <span className="panel__dot" aria-hidden="true" />
                Runs in this tab. Nothing is uploaded.
              </p>
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

const AGENT: [RegExp, string][] = [
  [/compressor$/i, "Compress"],
  [/converter$/i, "Convert"],
  [/resizer$/i, "Resize"],
  [/cropper$/i, "Crop"],
  [/rotator$/i, "Rotate"],
  [/merger$/i, "Merge"],
  [/splitter$/i, "Split"],
  [/remover$/i, "Remove"],
  [/extractor$/i, "Extract"],
  [/optimi[sz]er$/i, "Optimise"],
  [/trimmer$/i, "Trim"],
  [/cutter$/i, "Cut"],
  [/joiner$/i, "Join"],
  [/maker$/i, "Make"],
  [/checker$/i, "Check"],
  [/viewer$/i, "Open"],
  [/reader$/i, "Read"],
  [/inspector$/i, "Inspect"],
  [/analy[sz]er$/i, "Analyse"],
  [/counter$/i, "Count"],
  [/editor$/i, "Apply"],
];

/**
 * Primary action label: a verb, never a product name. A conversion names its target
 * ("Convert to DOCX"); "Image Compressor" becomes "Compress image" (or "Compress 3 images").
 */
function runLabel(tool: { id: string; name: string; inputFormats: string[]; outputFormats: string[]; multiple?: boolean }, n: number) {
  const out = tool.outputFormats.length === 1 ? tool.outputFormats[0] : "";
  if (tool.id === "spreadsheet-duplicate-finder") return "Find duplicates";
  if (out && out !== "info" && !tool.inputFormats.includes(out)) return `Convert to ${out.toUpperCase()}`;
  const words = tool.name.split(" ");
  const last = words[words.length - 1];
  const hit = AGENT.find(([re]) => re.test(last));
  if (hit && words.length >= 2) {
    const obj = words.slice(0, -1).join(" ");
    const noun = obj.toLowerCase() === obj ? obj : /^[A-Z0-9]{2,}$/.test(obj) ? obj : obj.toLowerCase();
    return n > 1 ? `${hit[1]} ${n} ${/s$/.test(noun) ? noun : `${noun}s`}` : `${hit[1]} ${noun}`;
  }
  return tool.name.length <= 26 ? tool.name : "Run";
}
