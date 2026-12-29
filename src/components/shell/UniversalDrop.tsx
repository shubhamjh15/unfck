"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadCatalog } from "@/components/app/useSearch";
import { I } from "@/components/icons";
import type { CatalogItem } from "@/registry/search";
import { bytes } from "@/runtime/format";
import { fileChoices, fileKind, setHandoff } from "@/runtime/handoff";
import { sniff } from "@/runtime/sniff";

/** format chips, tinted with the accent of the shelf that handles them */
const KINDS: [string, string][] = [["PDF", "pdf"], ["JPG", "image"], ["PNG", "image"], ["HEIC", "image"], ["MP4", "video"], ["MP3", "audio"], ["DOCX", "document"], ["XLSX", "data"], ["CSV", "data"], ["JSON", "developer"], ["ZIP", "files"], ["SVG", "image"]];
/** Drop / choose / paste any file: it's identified locally and the fitting tools appear. */
export function UniversalDrop() {
  const router = useRouter();
  const [file, setFile] = useState<File | null>(null);
  const [kind, setKind] = useState("");
  const [fits, setFits] = useState<CatalogItem[]>([]);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const choice = useRef(0);
  const [choosing, setChoosing] = useState(false);

  const handle = useCallback(async (f?: File | null) => {
    if (!f) return;
    const token = ++choice.current;
    setFile(f);
    setKind(f.type || "File");
    setChoosing(true);
    setFits([]);
    try {
      const [s, items] = await Promise.all([sniff(f), loadCatalog()]);
      if (choice.current !== token) return;
      setKind(fileKind(f, s).label);
      setFits(fileChoices(items, f, s));
    } catch {
      if (choice.current === token) setFits([]);
    } finally {
      if (choice.current === token) setChoosing(false);
    }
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
    if (file) setHandoff([file], id);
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
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => { choice.current++; setFile(null); setFits([]); }}>
              <I.close size={15} /> Clear
            </button>
          </div>
          <p className="ud__pick">{choosing ? "Finding tools…" : fits.length ? "Choose a tool to open this file." : "No matching tools loaded. Try another file or use search."}</p>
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
      <input ref={input} type="file" hidden aria-label="Choose a file" onChange={(e) => { handle(e.target.files?.[0]); e.target.value = ""; }} />
    </div>
  );
}
