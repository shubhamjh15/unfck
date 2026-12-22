"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadCatalog } from "@/components/app/useSearch";
import { I } from "@/components/icons";
import { ToolSearch, type CatalogItem } from "@/registry/search";
import { bytes } from "@/runtime/format";
import { setHandoff } from "@/runtime/handoff";
import { sniff } from "@/runtime/sniff";

/** format chips, tinted with the accent of the shelf that handles them */
const KINDS: [string, string][] = [["PDF", "pdf"], ["JPG", "image"], ["PNG", "image"], ["HEIC", "image"], ["MP4", "video"], ["MP3", "audio"], ["DOCX", "document"], ["XLSX", "data"], ["CSV", "data"], ["JSON", "developer"], ["ZIP", "files"], ["SVG", "image"]];
const ALIAS: Record<string, string> = { jpg: "jpg jpeg image", png: "png image", webp: "webp image", gif: "gif", heic: "heic", mp4: "mp4 video", webm: "webm video", mov: "mov video", wav: "wav audio", mp3: "mp3 audio", ogg: "ogg audio", flac: "flac audio", m4a: "m4a audio", txt: "text", gz: "gzip", svg: "svg", zip: "zip", pdf: "pdf", csv: "csv", json: "json", xml: "xml", xlsx: "excel xlsx", docx: "docx word", md: "markdown" };

/** Drop / choose / paste any file: it's identified locally and the fitting tools appear. */
export function UniversalDrop() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState("");
  const [fits, setFits] = useState<CatalogItem[]>([]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);

  const handle = useCallback(async (f?: File | null) => {
    if (!f) return;
    const s = await sniff(f);
    const ext = (s?.ext === "zip" && /\.(docx|xlsx|epub|odt|ods)$/i.test(f.name) ? f.name.split(".").pop()! : s?.ext ?? f.name.split(".").pop() ?? "").toLowerCase();
    setFile(f);
    setKind(s?.label ?? (f.type || "File"));
    const eng = new ToolSearch(await loadCatalog());
    const q = ALIAS[ext] ?? ext;
    const hits = eng.search(q, 80).filter((t) => t.formats.includes(ext) || t.name.toLowerCase().startsWith(ext) || t.name.toLowerCase().includes(` ${ext}`));
    setFits((hits.length ? hits : eng.search(q, 16)).sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 16));
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const t = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(t.tagName)) return;
      const f = e.clipboardData?.files[0];
      if (f) {
        e.preventDefault();
        handle(f);
      }
    };
    addEventListener("paste", onPaste);
    return () => removeEventListener("paste", onPaste);
  }, [handle]);

  const open = (id: string) => {
    if (file) setHandoff([file]);
    router.push(`/tools/${id}`);
  };

  return (
    <div
      className="ud"
      data-over={over}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        handle(e.dataTransfer.files[0]);
      }}
    >
      {!file ? (
        <>
          <div className="ud__glyph" aria-hidden="true">
            <I.plus size={26} />
          </div>
          <div className="ud__body">
            <p className="ud__title">{over ? "Let go. We'll take it from here." : "Or drop a file. We'll find the tool."}</p>
            <p className="ud__sub">It's identified right here on your device, then you pick what to do with it. Nothing is uploaded.</p>
            <div className="ud__kinds" aria-label="Some of the formats it recognises">
              {KINDS.map(([k, c]) => (
                <span key={k} data-cat={c}>
                  {k}
                </span>
              ))}
              <span className="ud__more">and more</span>
            </div>
          </div>
          <div className="ud__actions">
            <button type="button" className="btn btn--primary" onClick={() => input.current?.click()}>
              Choose a file
            </button>
            <span className="ud__hint only-mouse">
              or paste <kbd>Ctrl</kbd> <kbd>V</kbd>
            </span>
          </div>
        </>
      ) : (
        <div className="ud__result">
          <div className="ud__file">
            <span className="ud__ext">{(file.name.split(".").pop() ?? "").slice(0, 4).toUpperCase()}</span>
            <span>
              <b>{file.name}</b>
              <small>
                {kind} · {bytes(file.size)} · identified on your device
              </small>
            </span>
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => { setFile(null); setFits([]); }}>
              <I.close size={15} /> Clear
            </button>
          </div>
          <p className="ud__pick">Pick a tool. Your file opens in it, ready to go:</p>
          <ul className="ud__fits">
            {fits.map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => open(t.id)}>
                  <b>{t.name}</b>
                  <span>{t.description}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <input ref={input} type="file" hidden aria-label="Choose a file" onChange={(e) => handle(e.target.files?.[0])} />
    </div>
  );
}
