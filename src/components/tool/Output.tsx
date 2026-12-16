"use client";

import DOMPurify from "dompurify";
import { Compare } from "./Compare";
import { useEffect, useMemo, useRef, useState } from "react";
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
      data-done={done || undefined}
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
        setTimeout(() => setDone(false), 1200);
      }}
      aria-label={label ? undefined : done ? "Copied" : "Copy"}
    >
      {done ? <I.check size={16} /> : <I.copy size={16} />}
      {label && <span aria-live="polite">{done ? "Copied" : label}</span>}
    </button>
  );
}

/** Object URLs for previews, revoked on change/unmount. */
function useObjectUrls(blobs: Blob[]) {
  const [urls, setUrls] = useState<string[]>([]);
  useEffect(() => {
    const made = blobs.map((b) => URL.createObjectURL(b));
    setUrls(made);
    return () => made.forEach((u) => URL.revokeObjectURL(u));
  }, [blobs]);
  return urls;
}

const reduced = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Counts a number from `from` to `to` in 600 ms (DESIGN-PLAN §8.3). Shows the final value at once under reduced motion. */
export function useCount(to: number, from = 0, ms = 600) {
  const [v, setV] = useState(to);
  const raf = useRef(0);
  useEffect(() => {
    if (reduced() || from === to) {
      setV(to);
      return;
    }
    const t0 = performance.now();
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      const e = 1 - Math.pow(1 - k, 3);
      setV(from + (to - from) * e);
      if (k < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [to, from, ms]);
  return v;
}

/** Splits "1,234.5 KB" into its number and the rest, so the number can count up and keep its format. */
function splitNumber(value: string): { pre: string; n: number; dec: number; post: string; grouped: boolean } | null {
  const m = /^([^\d-]*)(-?[\d,]*\.?\d+)(.*)$/s.exec(value.trim());
  if (!m || m[2].length > 15 || /\d/.test(m[3]) || /\d/.test(m[1])) return null;
  const raw = m[2];
  const n = Number(raw.replace(/,/g, ""));
  if (!Number.isFinite(n)) return null;
  return { pre: m[1], n, dec: raw.includes(".") ? raw.split(".")[1].length : 0, post: m[3], grouped: raw.includes(",") };
}

function CountText({ value }: { value: string }) {
  const p = useMemo(() => splitNumber(value), [value]);
  const v = useCount(p?.n ?? 0, 0);
  if (!p) return <>{value}</>;
  const shown = v.toLocaleString("en-US", { minimumFractionDigits: p.dec, maximumFractionDigits: p.dec, useGrouping: p.grouped });
  return (
    <>
      <span aria-hidden="true">
        {p.pre}
        {shown}
        {p.post}
      </span>
      <span className="sr-only">{value}</span>
    </>
  );
}

/** yes/no style verdicts get a state colour; everything else stays neutral */
const tone = (v: string) => {
  const s = v.trim();
  if (/^(yes|valid|pass|passes|match|matches)\b|✓/i.test(s)) return "good";
  if (/^(no|invalid|fail|fails|mismatch)\b|✗/i.test(s)) return "bad";
  return undefined;
};

/** Results as a readout: the headline figure large, the rest as a quiet definition list. */
export function Stats({ stats, noHero = false }: { stats: NonNullable<ToolOutput["stats"]>; noHero?: boolean }) {
  const first = String(stats[0]?.value ?? "");
  const firstLong = first.length > 24;
  const hero = !noHero && !firstLong && (/\d/.test(first) || tone(first)) ? 0 : -1;
  return (
    <div className="readout">
      {hero === 0 && (
        <div className="readout__hero" data-tone={tone(first)}>
          <span className="label">{stats[0].label}</span>
          <span className="readout__big num">
            <CountText value={first} />
          </span>
        </div>
      )}
      {stats.length > (hero === 0 ? 1 : 0) && (
        <dl className="stats">
          {stats.slice(hero === 0 ? 1 : 0).map((s, k) => {
            const long = s.value.length > 42 || /^[0-9a-f]{32,}$/i.test(s.value) || /^\$2[abxy]?\$/.test(s.value) || s.value.startsWith("$argon");
            return (
              <div key={k} className="stat" data-tone={tone(s.value)} data-long={long || undefined}>
                <dt>{s.label}</dt>
                <dd className={long ? "long" : "num"}>
                  <span>{s.value}</span>
                  {long && <CopyButton text={s.value} label="" className="iconbtn stat__copy" />}
                </dd>
              </div>
            );
          })}
        </dl>
      )}
    </div>
  );
}

export function Table({ table }: { table: NonNullable<ToolOutput["table"]> }) {
  const MAX = 1000;
  return (
    <div className="otable-wrap" tabIndex={0} role="region" aria-label="Result table">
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
                <td key={j} data-num={typeof c === "number" || undefined}>
                  {String(c)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {table.rows.length > MAX && (
        <p className="out-placeholder">
          Showing {MAX.toLocaleString()} of {table.rows.length.toLocaleString()} rows. Download or copy the output for everything.
        </p>
      )}
    </div>
  );
}

export function Diff({ diff }: { diff: NonNullable<ToolOutput["diff"]> }) {
  const add = diff.filter((d) => d.type === "add").length,
    del = diff.filter((d) => d.type === "del").length;
  return (
    <div className="diffwrap">
      <p className="diff__sum label">
        <span className="diff__add num">+{add}</span> <span className="diff__del num">−{del}</span> changes
      </p>
      <pre className="diff" aria-label="Differences: additions and deletions are marked" tabIndex={0}>
        {diff.map((d, k) => (d.type === "add" ? <ins key={k}>{d.value}</ins> : d.type === "del" ? <del key={k}>{d.value}</del> : <span key={k}>{d.value}</span>))}
      </pre>
    </div>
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
            <img src={urls[k]} alt={`Result preview ${k + 1}`} loading="lazy" decoding="async" />
          )}
        </figure>
      ))}
    </div>
  );
}

/** The single-file moment of value: before → after in big numerals, then the delta (DESIGN-PLAN §8.3). */
function SizeReadout({ before, after }: { before: number; after: number }) {
  const v = useCount(after, before);
  const delta = after / before - 1;
  const [showDelta, setShowDelta] = useState(reduced());
  useEffect(() => {
    if (reduced()) return;
    const t = setTimeout(() => setShowDelta(true), 600);
    return () => clearTimeout(t);
  }, []);
  // never claim 100%: a 99.7% saving shows as 99.7, not a rounded "100%" that reads like a broken file
  const raw = Math.abs(delta) * 100;
  const pct = raw >= 99.5 && raw < 100 ? Math.min(99.9, Math.floor(raw * 10) / 10) : Math.round(raw);
  return (
    <div className="sizeread" aria-label={`${bytes(before)} before, ${bytes(after)} after, ${delta < 0 ? `${pct}% smaller` : delta > 0 ? `${pct}% larger` : "same size"}`}>
      <div className="sizeread__col">
        <span className="label">Before</span>
        <span className="sizeread__num num sizeread__num--was">{bytes(before)}</span>
      </div>
      <I.arrow size={28} className="sizeread__arrow" />
      <div className="sizeread__col">
        <span className="label">After</span>
        <span className="sizeread__num num" aria-hidden="true">
          {bytes(Math.round(v))}
        </span>
      </div>
      {Math.abs(delta) >= 0.005 && (
        <span className="sizeread__delta num" data-dir={delta < 0 ? "down" : "up"} data-show={showDelta || undefined}>
          {delta < 0 ? "−" : "+"}
          {pct}%
        </span>
      )}
    </div>
  );
}

export function OutFiles({ files, inputSize }: { files: OutFile[]; inputSize?: number }) {
  const [zipping, setZipping] = useState(false);
  const single = files.length === 1;
  const total = files.reduce((s, f) => s + f.blob.size, 0);
  return (
    <div className="outset">
      {single && inputSize ? <SizeReadout before={inputSize} after={files[0].blob.size} /> : null}
      <div className="outset__head">
        <h2 className="outset__title">
          <I.check size={18} /> {single ? "Your file is ready" : `${files.length} files ready`}
          {!single && <span className="outset__total">{bytes(total)}</span>}
        </h2>
        {!single && (
          <button
            type="button"
            className="btn btn--primary"
            disabled={zipping}
            data-busy={zipping || undefined}
            onClick={async () => {
              setZipping(true);
              try {
                downloadBlob(await zipFiles(files), "unfck-files.zip");
              } finally {
                setZipping(false);
              }
            }}
          >
            <I.download size={16} /> {zipping ? "Zipping…" : "Download all as ZIP"}
          </button>
        )}
      </div>
      <ul className="outfiles">
        {files.map((f, k) => (
          <li key={k} className="outfile">
            <span className="outfile__text">
              <span className="outfile__name">{f.name}</span>
              <span className="outfile__meta">{bytes(f.blob.size)}</span>
            </span>
            <button type="button" className={`btn ${single ? "btn--primary" : "btn--ghost btn--sm"}`} onClick={() => downloadBlob(f.blob, f.name)}>
              <I.download size={16} /> Download{single ? "" : <span className="sr-only"> {f.name}</span>}
            </button>
          </li>
        ))}
      </ul>
    </div>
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

/** Copies tool-built HTML as rich text (so it pastes formatted into Gmail, Outlook, Docs), with plain text alongside. */
export function CopyRichButton({ html, label = "Copy", className = "btn btn--quiet btn--sm" }: { html: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className={className}
      data-done={done || undefined}
      onClick={async () => {
        const plain = new DOMParser().parseFromString(html.replace(/<\/tr>/g, "</tr>\n"), "text/html").body.textContent?.replace(/\u00a0/g, " ").replace(/\n{2,}/g, "\n").trim() ?? "";
        try {
          await navigator.clipboard.write([new ClipboardItem({ "text/html": new Blob([html], { type: "text/html" }), "text/plain": new Blob([plain], { type: "text/plain" }) })]);
        } catch {
          // older browsers: copy the rendered element through a selection, which keeps the formatting
          const div = document.createElement("div");
          div.innerHTML = html;
          div.style.cssText = "position:fixed;left:-9999px;top:0";
          document.body.appendChild(div);
          const range = document.createRange();
          range.selectNodeContents(div);
          const sel = getSelection();
          sel?.removeAllRanges();
          sel?.addRange(range);
          document.execCommand("copy");
          sel?.removeAllRanges();
          div.remove();
        }
        setDone(true);
        setTimeout(() => setDone(false), 1200);
      }}
    >
      {done ? <I.check size={16} /> : <I.copy size={16} />}
      <span aria-live="polite">{done ? "Copied" : label}</span>
    </button>
  );
}

/** Tool-built HTML with its own inline styles, isolated in a script-less sandboxed frame on a white page, like an email. */
export function RichPreview({ html, title }: { html: string; title: string }) {
  const doc = `<!doctype html><html><head><meta charset="utf-8"><style>body{margin:20px;background:#fff;color:#111}</style></head><body>${html}</body></html>`;
  return <iframe className="richprev" title={title} sandbox="" srcDoc={doc} />;
}

export function HtmlPreview({ html }: { html: string }) {
  const clean = useMemo(() => DOMPurify.sanitize(html, { USE_PROFILES: { html: true }, FORBID_TAGS: ["style", "form", "input"], FORBID_ATTR: ["style"] }), [html]);
  return <div className="htmlprev prose" dangerouslySetInnerHTML={{ __html: clean }} />;
}

/** Everything except text (text tools place text in their own pane). */
export function OutputExtras({ out, inputSize, input, skipFiles = false, quietStats = false, textShown = true, children }: { out: ToolOutput; inputSize?: number; input?: File; skipFiles?: boolean; quietStats?: boolean; textShown?: boolean; children?: React.ReactNode }) {
  const previews = useMemo(() => out.previews ?? (out.files ?? []).filter((f) => /^(image|video|audio)\//.test(f.blob.type)).slice(0, 60).map((f) => f.blob), [out]);
  // one browser-viewable image in, one image out: a before/after slider instead of a plain preview
  // one file in, one out: the size readout is the headline, so stats drop their hero figure
  const sizeShown = !skipFiles && !!inputSize && out.files?.length === 1;
  // the big before/after readout already shows these: don't repeat them as stats underneath
  const shownText = textShown ? out.text?.trim() : undefined;
  const stats = (sizeShown ? (out.stats ?? []).filter((s) => !/^(before|after|saved|original|original size|new size|output size|file size|size|compressed)$/i.test(s.label.trim())) : (out.stats ?? []))
    // a stat that only repeats the main text result adds nothing
    .filter((s) => !shownText || s.value.trim() !== shownText);
  const statsEl = stats.length > 0 && <Stats stats={stats} noHero={sizeShown || quietStats} />;
  const compare = input && out.files?.length === 1 && /^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(input.type) && /^image\/(png|jpeg|webp|gif|avif|bmp)$/.test(out.files[0].blob.type) ? out.files[0].blob : null;
  return (
    <>
      {sizeShown && <OutFiles files={out.files!} inputSize={inputSize} />}
      {!quietStats && statsEl}
      {out.diff && <Diff diff={out.diff} />}
      {out.html && <HtmlPreview html={out.html} />}
      {out.table && out.table.rows.length > 0 && <Table table={out.table} />}
      {!sizeShown && !skipFiles && out.files && out.files.length > 0 && <OutFiles files={out.files} inputSize={inputSize} />}
      {compare && input ? <Compare before={input} after={compare} /> : previews.length > 0 && <Previews blobs={previews} />}
      {children}
      {quietStats && statsEl}
      <Messages out={out} />
    </>
  );
}
