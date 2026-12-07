"use client";

import DOMPurify from "dompurify";
import { Compare } from "./Compare";
import { useEffect, useMemo, useState } from "react";
import { I } from "@/components/icons";
import type { OutFile, ToolOutput } from "@/registry/types";
import { downloadBlob, zipFiles } from "@/runtime/download";
import { bytes } from "@/runtime/format";

export function CopyButton({ text, label = "Copy", className = "btn btn--quiet btn--sm" }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          ta.remove();
        }
        setDone(true);
        setTimeout(() => setDone(false), 1400);
      }}
      aria-live="polite"
    >
      {done ? <I.check size={16} /> : <I.copy size={16} />}
      {label && <span>{done ? "Copied" : label}</span>}
    </button>
  );
}

/** Object URLs for previews, revoked on change/unmount (PRD §6.5). */
function useObjectUrls(blobs: Blob[]) {
  // created inside the effect so React's dev double-mount can't leave revoked URLs behind
  const [urls, setUrls] = useState<string[]>([]);
  useEffect(() => {
    const made = blobs.map((b) => URL.createObjectURL(b));
    setUrls(made);
    return () => made.forEach((u) => URL.revokeObjectURL(u));
  }, [blobs]);
  return urls;
}

/** yes/no style verdicts get a colour; everything else stays neutral */
const tone = (v: string) => {
  const s = v.trim();
  if (/^(yes|valid|pass|passes|match|matches)\b|✓/i.test(s)) return "good";
  if (/^(no|invalid|fail|fails|mismatch)\b|✗/i.test(s)) return "bad";
  return undefined;
};

export function Stats({ stats }: { stats: NonNullable<ToolOutput["stats"]> }) {
  // a hero only when the headline result is actually a number
  const hero = (stats.length <= 3 && /\d/.test(String(stats[0]?.value ?? ""))) || tone(String(stats[0]?.value ?? "")) ? 0 : -1;
  return (
    <dl className="stats">
      {stats.map((s, k) => {
        const long = s.value.length > 42 || /^[0-9a-f]{32,}$/i.test(s.value) || s.value.includes("$2") || s.value.startsWith("$argon");
        return (
          <div key={k} className={`stat ${k === hero && !long ? "stat--hero" : ""}`} data-tone={tone(s.value)}>
            <dt>
              {long && <CopyButton text={s.value} label="" className="iconbtn stat__copy" />}
              {s.label}
            </dt>
            <dd className={long ? "long" : ""}>{s.value}</dd>
          </div>
        );
      })}
    </dl>
  );
}

export function Table({ table }: { table: NonNullable<ToolOutput["table"]> }) {
  const MAX = 1000;
  return (
    <div className="otable-wrap">
      <table className="otable">
        {table.columns.length > 0 && (
          <thead>
            <tr>
              {table.columns.map((c, k) => (
                <th key={k} scope="col">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {table.rows.slice(0, MAX).map((r, k) => (
            <tr key={k}>
              {r.map((c, j) => (
                <td key={j}>{String(c)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.rows.length > MAX && <p className="out-placeholder">Showing {MAX.toLocaleString()} of {table.rows.length.toLocaleString()} rows. Download or copy the output for everything.</p>}
    </div>
  );
}

export function Diff({ diff }: { diff: NonNullable<ToolOutput["diff"]> }) {
  return (
    <pre className="diff" aria-label="Differences: additions and deletions are marked">
      {diff.map((d, k) => (d.type === "add" ? <ins key={k}>{d.value}</ins> : d.type === "del" ? <del key={k}>{d.value}</del> : <span key={k}>{d.value}</span>))}
    </pre>
  );
}

function Previews({ blobs }: { blobs: Blob[] }) {
  const urls = useObjectUrls(blobs);
  if (!blobs.length || urls.length !== blobs.length) return null;
  return (
    <div className={`previews ${blobs.length === 1 ? "previews--single" : ""}`}>
      {blobs.slice(0, 60).map((b, k) => (
        <figure key={k}>
          {b.type.startsWith("video/") ? (
            <video src={urls[k]} controls playsInline />
          ) : b.type.startsWith("audio/") ? (
            <audio src={urls[k]} controls />
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={urls[k]} alt={`Preview ${k + 1}`} loading="lazy" decoding="async" />
          )}
        </figure>
      ))}
    </div>
  );
}

export function OutFiles({ files, inputSize }: { files: OutFile[]; inputSize?: number }) {
  const [zipping, setZipping] = useState(false);
  return (
    <>
      <div className="results__head">
        <h2>
          <I.check size={18} /> {files.length === 1 ? "Your file is ready" : `${files.length} files ready`}
        </h2>
        {files.length > 1 && (
          <button
            type="button"
            className="btn btn--primary btn--sm"
            disabled={zipping}
            onClick={async () => {
              setZipping(true);
              try {
                downloadBlob(await zipFiles(files), "unfck-files.zip");
              } finally {
                setZipping(false);
              }
            }}
          >
            <I.download size={16} /> {zipping ? "Zipping…" : "Download all (.zip)"}
          </button>
        )}
      </div>
      <ul className="outfiles">
        {files.map((f, k) => {
          const delta = inputSize && files.length === 1 ? f.blob.size / inputSize - 1 : null;
          return (
            <li key={k} className="outfile">
              <span style={{ minWidth: 0 }}>
                <span className="outfile__name">{f.name}</span>
                <span className="outfile__meta">
                  {bytes(f.blob.size)}
                  {delta !== null && Math.abs(delta) >= 0.005 && (
                    <>
                      {" · "}
                      <span className={delta < 0 ? "smaller" : "bigger"}>
                        {delta < 0 ? `${Math.round(-delta * 100)}% smaller` : `${Math.round(delta * 100)}% larger`}
                      </span>
                    </>
                  )}
                </span>
              </span>
              <button type="button" className={`btn ${files.length === 1 ? "btn--primary" : "btn--ghost"} btn--sm`} onClick={() => downloadBlob(f.blob, f.name)}>
                <I.download size={16} /> Download
              </button>
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function Messages({ out }: { out: ToolOutput }) {
  return (
    <>
      {out.warnings?.map((w, k) => (
        <div key={`w${k}`} className="msg msg--warn" role="note">
          <I.warn size={16} />
          <span>{w}</span>
        </div>
      ))}
      {out.notes?.map((n, k) => (
        <div key={`n${k}`} className="msg msg--note">
          <span>{n}</span>
        </div>
      ))}
    </>
  );
}

export function HtmlPreview({ html }: { html: string }) {
  const clean = useMemo(() => DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, FORBID_TAGS: ["style", "form", "input"], FORBID_ATTR: ["style"] }), [html]);
  return <div className="htmlprev prose" dangerouslySetInnerHTML={{ __html: clean }} />;
}

/** Everything except text (text tools place text in their own pane). */
export function OutputExtras({ out, inputSize, input, skipFiles = false }: { out: ToolOutput; inputSize?: number; input?: File; skipFiles?: boolean }) {
  const previews = useMemo(() => out.previews ?? (out.files ?? []).filter((f) => /^(image|video|audio)\//.test(f.blob.type)).slice(0, 60).map((f) => f.blob), [out]);
  // one browser-viewable image in, one image out: show a before/after slider instead of a plain preview
  const compare = input && out.files?.length === 1 && /^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(input.type) && /^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(out.files[0].blob.type) ? out.files[0].blob : null;
  return (
    <>
      {out.stats && out.stats.length > 0 && <Stats stats={out.stats} />}
      {out.diff && <Diff diff={out.diff} />}
      {out.html && <HtmlPreview html={out.html} />}
      {out.table && out.table.rows.length > 0 && <Table table={out.table} />}
      {!skipFiles && out.files && out.files.length > 0 && <OutFiles files={out.files} inputSize={inputSize} />}
      {compare && input ? <Compare before={input} after={compare} /> : previews.length > 0 && <Previews blobs={previews} />}
      <Messages out={out} />
    </>
  );
}
