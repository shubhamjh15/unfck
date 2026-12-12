"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { loadCatalog, useCatalog, useSearchBox } from "@/components/app/useSearch";
import { I } from "@/components/icons";
import { ToolSearch, type CatalogItem } from "@/registry/search";
import { bytes } from "@/runtime/format";
import { setHandoff } from "@/runtime/handoff";
import { sniff } from "@/runtime/sniff";

const ALIAS: Record<string, string> = { jpg: "jpg jpeg image", png: "png image", webp: "webp image", gif: "gif", heic: "heic", mp4: "mp4 video", webm: "webm video", mov: "mov video", wav: "wav audio", mp3: "mp3 audio", ogg: "ogg audio", flac: "flac audio", m4a: "m4a audio", txt: "text", gz: "gzip", svg: "svg", zip: "zip", pdf: "pdf", csv: "csv", json: "json", xml: "xml", xlsx: "excel xlsx", docx: "docx word", md: "markdown" };

/**
 * The hero's command field (DESIGN-PLAN §3a.1, §7 Home 1): type what you need and the tools appear
 * as you type; or drop, paste or choose a file, which is identified on this device, and the tools
 * that take it appear. Picking one opens it with the file already loaded.
 */
export function Command({ total, shortcuts }: { total: number; shortcuts: { id: string; name: string }[] }) {
  const router = useRouter();
  const { engine, want } = useCatalog();
  const box = useSearchBox(engine, { limit: 6, onPick: (it) => go(it.id) });
  const [file, setFile] = useState<{ f: File; kind: string; fits: CatalogItem[] } | null>(null);
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const field = useRef<HTMLInputElement>(null);

  const go = (id: string) => {
    if (file) setHandoff([file.f]);
    router.push(`/tools/${id}`);
  };

  const take = useCallback(async (f?: File | null) => {
    if (!f) return;
    const s = await sniff(f);
    const ext = (s?.ext === "zip" && /\.(docx|xlsx|epub|odt|ods)$/i.test(f.name) ? f.name.split(".").pop()! : (s?.ext ?? f.name.split(".").pop() ?? "")).toLowerCase();
    const eng = new ToolSearch(await loadCatalog());
    const q = ALIAS[ext] ?? ext;
    const hits = eng.search(q, 80).filter((t) => t.formats.includes(ext) || t.name.toLowerCase().startsWith(ext) || t.name.toLowerCase().includes(` ${ext}`));
    const fits = (hits.length ? hits : eng.search(q, 12)).sort((a, b) => Number(b.featured) - Number(a.featured)).slice(0, 8);
    setFile({ f, kind: s?.label ?? (f.type || "File"), fits });
  }, []);

  useEffect(() => {
    const onPaste = (e: ClipboardEvent) => {
      const t = e.target as HTMLElement;
      if (["INPUT", "TEXTAREA"].includes(t.tagName)) return;
      const f = e.clipboardData?.files[0];
      if (f) {
        e.preventDefault();
        take(f);
      }
    };
    addEventListener("paste", onPaste);
    return () => removeEventListener("paste", onPaste);
  }, [take]);

  const q = box.q.trim();
  return (
    <div
      className="cmd"
      data-over={over || undefined}
      onDragOver={(e) => {
        if (!e.dataTransfer.types.includes("Files")) return;
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={(e) => !(e.currentTarget as HTMLElement).contains(e.relatedTarget as Node) && setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        take(e.dataTransfer.files[0]);
      }}
    >
      {!file ? (
        <>
          <div className="cmd__field">
            <I.search size={22} />
            <input
              ref={field}
              value={box.q}
              onChange={(e) => box.setQ(e.target.value)}
              onKeyDown={box.onKeyDown}
              onFocus={want}
              onPointerEnter={want}
              placeholder={over ? "Let go to identify the file…" : "Compress a PDF, convert HEIC, format JSON…"}
              aria-label={`Search ${total} tools`}
              role="combobox"
              aria-expanded={box.list.length > 0}
              aria-controls="cmd-list"
              aria-activedescendant={box.list.length ? `cmd-list-${box.active}` : undefined}
              autoComplete="off"
              spellCheck={false}
            />
            <button type="button" className="cmd__file" onClick={() => input.current?.click()}>
              <I.upload size={16} />
              <span>Use a file</span>
            </button>
          </div>
          {q ? (
            <div className="cmd__results">
              {!engine ? (
                <p className="cmd__empty" role="status">
                  Loading the tool index…
                </p>
              ) : box.list.length ? (
                <ul className="cmd__list" id="cmd-list" role="listbox" aria-label="Matching tools">
                  {box.list.map((t, k) => (
                    <li key={t.id} id={`cmd-list-${k}`} role="option" aria-selected={k === box.active}>
                      <Link href={`/tools/${t.id}`} tabIndex={-1} onMouseMove={() => box.setActive(k)}>
                        <span className="cmd__name">{t.name}</span>
                        <span className="cmd__desc">{t.description}</span>
                        <span className="cmd__cat label">{t.categoryName.replace(" Tools", "")}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="cmd__empty" role="status">
                  Nothing called “{q}” yet. Try fewer words, or <Link href="/tools">browse all {total} tools</Link>.
                </p>
              )}
              {!box.results.length && box.suggestions.length > 0 && <p className="cmd__note">Closest matches above.</p>}
            </div>
          ) : (
            <ul className="cmd__shortcuts" aria-label="Most used">
              {shortcuts.map((s) => (
                <li key={s.id}>
                  <Link href={`/tools/${s.id}`}>{s.name}</Link>
                </li>
              ))}
            </ul>
          )}
        </>
      ) : (
        <div className="cmd__picked" aria-live="polite">
          <div className="cmd__fileinfo">
            <span className="cmd__ext">{(file.f.name.split(".").pop() ?? "").slice(0, 4).toUpperCase()}</span>
            <span className="cmd__fname">
              <b>{file.f.name}</b>
              <small>
                {file.kind} · {bytes(file.f.size)} · identified on this device, not uploaded
              </small>
            </span>
            <button type="button" className="btn btn--quiet btn--sm" onClick={() => setFile(null)}>
              <I.close size={15} /> Clear
            </button>
          </div>
          <p className="cmd__pick">Pick what to do. Your file opens in the tool, ready to go:</p>
          <ul className="cmd__fits">
            {file.fits.map((t) => (
              <li key={t.id}>
                <button type="button" onClick={() => go(t.id)}>
                  <span className="cmd__name">{t.name}</span>
                  <span className="cmd__desc">{t.description}</span>
                  <I.arrow size={18} className="cmd__arrow" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
      <input ref={input} type="file" className="sr-only" tabIndex={-1} aria-hidden="true" onChange={(e) => take(e.target.files?.[0])} />
    </div>
  );
}
