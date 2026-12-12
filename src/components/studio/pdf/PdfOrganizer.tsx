"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import type { ToolDef } from "@/registry/types";
import { useHistory } from "../history";
import { SI } from "../icons";
import { EmptyDrop, ExportMenu, saveBlob, Section, Seg, SelectField, Slider, Studio, UndoRedo, useKeys, useOpenFiles, useToast } from "../Studio";
import { baseSize, buildPdf, openSource, PAGE_SIZES, pageKey, pdfBlob, renderPage, thumbCache, type PageRef, type Source } from "./pdfdoc";

const ACCEPT = "application/pdf,.pdf,image/png,image/jpeg,image/webp,image/gif,image/avif";

function Thumb({ page, src, cache, width, version }: { page: PageRef; src?: Source; cache: ReturnType<typeof thumbCache>; width: number; version: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [url, setUrl] = useState<string | undefined>(() => (src ? cache.get(`${src.id}:${page.index}:${width}`) : undefined));
  useEffect(() => {
    if (!src) return;
    const k = `${src.id}:${page.index}:${width}`;
    const hit = cache.get(k);
    if (hit) return setUrl(hit);
    const el = ref.current;
    if (!el) return;
    let alive = true;
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          io.disconnect();
          cache.request(src, page.index, width).then((u) => alive && setUrl(u)).catch(() => {});
        }
      },
      { rootMargin: "400px" },
    );
    io.observe(el);
    return () => {
      alive = false;
      io.disconnect();
    };
  }, [src, page.index, width, cache, version]);
  const size = baseSize(src, page);
  const sideways = page.rot % 180 !== 0;
  const ar = sideways ? size.h / size.w : size.w / size.h;
  return (
    <div ref={ref} className="pg-thumb" style={{ aspectRatio: String(ar) }}>
      <div className="pg-thumb__in" style={{ transform: `translate(-50%, -50%) rotate(${page.rot}deg)`, width: sideways ? `${(1 / ar) * 100}%` : "100%", height: sideways ? `${ar * 100}%` : "100%" }}>
        {src ? url ? <img src={url} alt="" draggable={false} /> : <span className="pg-thumb__load" /> : <span className="pg-thumb__blank">Blank</span>}
      </div>
    </div>
  );
}

export default function PdfOrganizer({ tool }: { tool: ToolDef }) {
  const h = useHistory<PageRef[]>([]);
  const pages = h.state;
  const [sources, setSources] = useState<Source[]>([]);
  const [sel, setSel] = useState<Set<string>>(new Set());
  const [anchor, setAnchor] = useState<string | null>(null);
  const [size, setSize] = useState(180);
  const [busy, setBusy] = useState("");
  const [blankSize, setBlankSize] = useState("match");
  const [splitN, setSplitN] = useState(1);
  const [imgFmt, setImgFmt] = useState<"png" | "jpeg">("jpeg");
  const [imgDpi, setImgDpi] = useState(150);
  const [drag, setDrag] = useState<{ keys: string[]; x: number; y: number; over: number } | null>(null);
  const cache = useMemo(() => thumbCache(), []);
  const [version] = useState(0);
  const toast = useToast();
  const gridRef = useRef<HTMLDivElement>(null);
  const srcMap = useMemo(() => new Map(sources.map((s) => [s.id, s])), [sources]);
  useEffect(() => () => cache.clear(), [cache]);

  const addFiles = useCallback(
    async (files: File[]) => {
      setBusy(`Opening ${files.length} file${files.length > 1 ? "s" : ""}…`);
      const added: Source[] = [];
      for (const [i, f] of files.entries()) {
        try {
          added.push(await openSource(f, sources.length + i));
        } catch (e) {
          toast.show(e instanceof Error ? e.message : `Couldn't open ${f.name}.`);
        }
      }
      setBusy("");
      if (!added.length) return;
      setSources((s) => [...s, ...added]);
      const newPages = added.flatMap((s) => Array.from({ length: s.pageCount }, (_, i): PageRef => ({ key: pageKey(), src: s.id, index: i, rot: 0, w: 0, h: 0 })));
      if (!pages.length) h.reset(newPages);
      else h.set((p) => [...p, ...newPages]);
      toast.show(`Added ${newPages.length} page${newPages.length > 1 ? "s" : ""}.`);
    },
    [sources.length, pages.length, h, toast],
  );
  const { open, take, dropProps } = useOpenFiles(ACCEPT, addFiles, true);

  const selected = pages.filter((p) => sel.has(p.key));
  const targets = selected.length ? selected : [];
  const name = (sources[0]?.name ?? "document").replace(/\.[^.]+$/, "");

  const click = (e: React.MouseEvent, p: PageRef) => {
    if (e.shiftKey && anchor) {
      const a = pages.findIndex((x) => x.key === anchor);
      const b = pages.findIndex((x) => x.key === p.key);
      const [lo, hi] = a < b ? [a, b] : [b, a];
      const next = new Set(e.ctrlKey || e.metaKey ? sel : []);
      pages.slice(lo, hi + 1).forEach((x) => next.add(x.key));
      setSel(next);
      return;
    }
    if (e.ctrlKey || e.metaKey) {
      const next = new Set(sel);
      if (next.has(p.key)) next.delete(p.key);
      else next.add(p.key);
      setSel(next);
    } else setSel(new Set([p.key]));
    setAnchor(p.key);
  };

  const rotate = (keys: Set<string>, d: number) => h.set((ps) => ps.map((p) => (keys.has(p.key) ? { ...p, rot: (((p.rot + d) % 360) + 360) % 360 } : p)));
  const remove = (keys: Set<string>) => {
    h.set((ps) => ps.filter((p) => !keys.has(p.key)));
    setSel(new Set());
  };
  const duplicate = (keys: Set<string>) =>
    h.set((ps) => ps.flatMap((p) => (keys.has(p.key) ? [p, { ...p, key: pageKey() }] : [p])));
  const insertBlank = () => {
    const last = selected.length ? pages.findIndex((p) => p.key === selected[selected.length - 1].key) : pages.length - 1;
    const ref = pages[Math.max(0, last)];
    const [w, hh] = blankSize === "match" && ref ? (() => {
      const z = baseSize(srcMap.get(ref.src), ref);
      return ref.rot % 180 ? [z.h, z.w] : [z.w, z.h];
    })() : PAGE_SIZES[blankSize === "match" ? "A4" : blankSize];
    const blank: PageRef = { key: pageKey(), src: "", index: 0, rot: 0, w, h: hh };
    h.set((ps) => [...ps.slice(0, last + 1), blank, ...ps.slice(last + 1)]);
    setSel(new Set([blank.key]));
  };
  const moveTo = (keys: string[], at: number) =>
    h.set((ps) => {
      const moving = ps.filter((p) => keys.includes(p.key));
      const before = ps.slice(0, at).filter((p) => !keys.includes(p.key)).length;
      const rest = ps.filter((p) => !keys.includes(p.key));
      return [...rest.slice(0, before), ...moving, ...rest.slice(before)];
    });

  const selectBy = (f: (i: number) => boolean) => setSel(new Set(pages.filter((_, i) => f(i)).map((p) => p.key)));

  useKeys({
    "mod+a": () => setSel(new Set(pages.map((p) => p.key))),
    escape: () => setSel(new Set()),
    delete: () => sel.size && remove(sel),
    r: () => sel.size && rotate(sel, 90),
    "shift+r": () => sel.size && rotate(sel, -90),
    "mod+d": () => sel.size && duplicate(sel),
  });

  const saveSubset = async (list: PageRef[], fname: string) => {
    setBusy("Building PDF…");
    try {
      saveBlob(pdfBlob(await buildPdf(list, sources)), fname);
    } catch (e) {
      toast.show(e instanceof Error ? e.message : "Couldn't build the PDF.");
    } finally {
      setBusy("");
    }
  };
  const splitEvery = async () => {
    if (!pages.length) return;
    setBusy("Splitting…");
    try {
      const { zipSync } = await import("fflate");
      const files: Record<string, Uint8Array> = {};
      const n = Math.max(1, splitN);
      for (let i = 0; i < pages.length; i += n) {
        const part = pages.slice(i, i + n);
        files[`${name}-${n === 1 ? `page-${i + 1}` : `pages-${i + 1}-${i + part.length}`}.pdf`] = await buildPdf(part, sources);
        setBusy(`Splitting… ${Math.min(pages.length, i + n)}/${pages.length}`);
      }
      saveBlob(new Blob([zipSync(files, { level: 0 }) as BlobPart], { type: "application/zip" }), `${name}-split.zip`);
    } catch (e) {
      toast.show(e instanceof Error ? e.message : "Split failed.");
    } finally {
      setBusy("");
    }
  };
  const exportImages = async () => {
    const list = selected.length ? selected : pages;
    if (!list.length) return;
    setBusy("Rendering pages…");
    try {
      const { zipSync } = await import("fflate");
      const files: Record<string, Uint8Array> = {};
      for (const [i, p] of list.entries()) {
        const s = srcMap.get(p.src);
        const z = baseSize(s, p);
        const width = Math.round((z.w / 72) * imgDpi);
        let c: HTMLCanvasElement;
        if (s) c = await renderPage(s, p.index, width);
        else {
          c = document.createElement("canvas");
          c.width = width;
          c.height = Math.round((z.h / 72) * imgDpi);
          const x = c.getContext("2d")!;
          x.fillStyle = "#fff";
          x.fillRect(0, 0, c.width, c.height);
        }
        if (p.rot) {
          const r = document.createElement("canvas");
          const side = p.rot % 180 !== 0;
          r.width = side ? c.height : c.width;
          r.height = side ? c.width : c.height;
          const x = r.getContext("2d")!;
          x.translate(r.width / 2, r.height / 2);
          x.rotate((p.rot * Math.PI) / 180);
          x.drawImage(c, -c.width / 2, -c.height / 2);
          c = r;
        }
        const b = await new Promise<Blob>((res, rej) => c.toBlob((x) => (x ? res(x) : rej(new Error("encode failed"))), `image/${imgFmt}`, 0.9));
        files[`${name}-page-${String(i + 1).padStart(3, "0")}.${imgFmt === "jpeg" ? "jpg" : "png"}`] = new Uint8Array(await b.arrayBuffer());
        setBusy(`Rendering pages… ${i + 1}/${list.length}`);
      }
      saveBlob(new Blob([zipSync(files, { level: 0 }) as BlobPart], { type: "application/zip" }), `${name}-images.zip`);
    } catch (e) {
      toast.show(e instanceof Error ? e.message : "Export failed.");
    } finally {
      setBusy("");
    }
  };

  // pointer drag-reorder
  const pd = useRef<{ key: string; x: number; y: number; started: boolean } | null>(null);
  const indexAt = (x: number, y: number) => {
    const cards = [...(gridRef.current?.querySelectorAll<HTMLElement>("[data-pg]") ?? [])];
    let best = pages.length;
    let bd = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const cy = r.top + r.height / 2;
      if (Math.abs(y - cy) > r.height) return;
      const left = Math.hypot(x - r.left, y - cy);
      const right = Math.hypot(x - r.right, y - cy);
      if (left < bd) {
        bd = left;
        best = i;
      }
      if (right < bd) {
        bd = right;
        best = i + 1;
      }
    });
    return best;
  };
  const onCardDown = (e: React.PointerEvent, p: PageRef) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest("button")) return;
    pd.current = { key: p.key, x: e.clientX, y: e.clientY, started: false };
  };
  useEffect(() => {
    const move = (e: PointerEvent) => {
      const s = pd.current;
      if (!s) return;
      if (!s.started && Math.hypot(e.clientX - s.x, e.clientY - s.y) < 6) return;
      s.started = true;
      const keys = sel.has(s.key) ? pages.filter((p) => sel.has(p.key)).map((p) => p.key) : [s.key];
      setDrag({ keys, x: e.clientX, y: e.clientY, over: indexAt(e.clientX, e.clientY) });
      // autoscroll
      const g = gridRef.current?.parentElement;
      if (g) {
        const r = g.getBoundingClientRect();
        if (e.clientY < r.top + 50) g.scrollTop -= 14;
        else if (e.clientY > r.bottom - 50) g.scrollTop += 14;
      }
    };
    const up = () => {
      const s = pd.current;
      pd.current = null;
      setDrag((d) => {
        if (s?.started && d) moveTo(d.keys, d.over);
        return null;
      });
    };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pages, sel]);

  const all = new Set(pages.map((p) => p.key));
  const inspector = (
    <>
      <Section title={`Files · ${sources.length}`}>
        <ul className="slist">
          {sources.map((s) => (
            <li key={s.id}>
              <button type="button" className="slist__pick" onClick={() => setSel(new Set(pages.filter((p) => p.src === s.id).map((p) => p.key)))} title="Select this file's pages">
                <i className="pg-dot" style={{ background: s.color }} aria-hidden="true" />
                <span>{s.name}</span>
                <em className="pg-count">{pages.filter((p) => p.src === s.id).length}p</em>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" className="sbtn" onClick={open}>
          <SI.plus size={15} /> Add PDFs or images
        </button>
      </Section>
      <Section title={sel.size ? `Selection · ${sel.size}` : "Selection"}>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => selectBy(() => true)}>
            All
          </button>
          <button type="button" className="sbtn" onClick={() => selectBy((i) => i % 2 === 0)}>
            Odd
          </button>
          <button type="button" className="sbtn" onClick={() => selectBy((i) => i % 2 === 1)}>
            Even
          </button>
          <button type="button" className="sbtn" onClick={() => setSel(new Set(pages.filter((p) => !sel.has(p.key)).map((p) => p.key)))}>
            Invert
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" disabled={!sel.size} onClick={() => rotate(sel, -90)} aria-label="Rotate selection left">
            <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
              <SI.rotate size={15} />
            </span>
          </button>
          <button type="button" className="sbtn" disabled={!sel.size} onClick={() => rotate(sel, 90)} aria-label="Rotate selection right">
            <SI.rotate size={15} />
          </button>
          <button type="button" className="sbtn" disabled={!sel.size} onClick={() => duplicate(sel)} aria-label="Duplicate selection">
            <SI.copy size={15} />
          </button>
          <button type="button" className="sbtn sbtn--danger" disabled={!sel.size} onClick={() => remove(sel)} aria-label="Delete selection">
            <SI.trash size={15} />
          </button>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" disabled={!sel.size} onClick={() => moveTo([...sel], 0)}>
            Move to start
          </button>
          <button type="button" className="sbtn" disabled={!sel.size} onClick={() => moveTo([...sel], pages.length)}>
            Move to end
          </button>
        </div>
        <button type="button" className="sbtn" disabled={!sel.size || !!busy} onClick={() => saveSubset(targets, `${name}-extract.pdf`)}>
          <SI.download size={15} /> Extract selected as PDF
        </button>
        <p className="shint">Click, Shift-click for a range, Ctrl-click to add. Drag to reorder. R rotates, Del removes, Ctrl+D duplicates.</p>
      </Section>
      <Section title="Pages">
        <div className="srow">
          <SelectField label="Blank page size" value={blankSize} options={[{ value: "match", label: "Match neighbour" }, ...Object.keys(PAGE_SIZES).map((k) => ({ value: k, label: k }))]} onChange={setBlankSize} />
          <div className="stfield" style={{ justifyContent: "flex-end" }}>
            <button type="button" className="sbtn" onClick={insertBlank} disabled={!pages.length}>
              <SI.page size={15} /> Insert blank
            </button>
          </div>
        </div>
        <div className="sbtnrow">
          <button type="button" className="sbtn" onClick={() => h.set((ps) => [...ps].reverse())} disabled={pages.length < 2}>
            Reverse order
          </button>
          <button type="button" className="sbtn" onClick={() => rotate(all, 90)} disabled={!pages.length}>
            Rotate all
          </button>
        </div>
      </Section>
      <Section title="Split">
        <Slider label="Pages per file" value={splitN} min={1} max={Math.max(1, Math.min(50, pages.length))} onChange={setSplitN} />
        <button type="button" className="sbtn" disabled={!pages.length || !!busy} onClick={splitEvery}>
          <SI.download size={15} /> Split into {Math.ceil(pages.length / Math.max(1, splitN))} PDFs (.zip)
        </button>
      </Section>
      <Section title="Pages as images" open={false}>
        <Seg name="Image format" value={imgFmt} options={[{ value: "jpeg", label: "JPG" }, { value: "png", label: "PNG" }]} onChange={setImgFmt} />
        <Slider label="Resolution" value={imgDpi} min={72} max={300} step={6} unit=" dpi" onChange={setImgDpi} />
        <button type="button" className="sbtn" disabled={!pages.length || !!busy} onClick={exportImages}>
          <SI.image size={15} /> Export {selected.length || pages.length} page{(selected.length || pages.length) === 1 ? "" : "s"} (.zip)
        </button>
      </Section>
      <Section title="View">
        <Slider label="Thumbnail size" value={size} min={110} max={340} step={10} unit="px" onChange={setSize} />
      </Section>
    </>
  );

  const thumbW = size >= 220 ? 360 : 240;
  return (
    <div className="st-wrap" {...dropProps}>
      <Studio
        tips={["Drop PDFs or images to add them as pages. Every page appears as a thumbnail.", "Drag thumbnails to reorder. Click to select, Shift-click for a range, Ctrl-click to pick several.", "Hover a page to rotate, duplicate or delete it; the bar at the bottom does the same for the whole selection.", "Split the result into several files, or export pages as images, from the panel on the right.", "Save PDF writes a new file to your device. Nothing is uploaded."]}
        tool={tool}
        ready={pages.length > 0 || sources.length > 0}
        inspector={inspector}
        status={
          sources.length > 0 && (
            <>
              <span>
                Pages <b>{pages.length}</b>
              </span>
              <span>
                Files <b>{sources.length}</b>
              </span>
              <span>
                Selected <b>{sel.size}</b>
              </span>
              {busy && <b style={{ color: "var(--acid)" }}>{busy}</b>}
            </>
          )
        }
        center={sources.length > 0 && <UndoRedo undo={h.undo} redo={h.redo} canUndo={h.canUndo} canRedo={h.canRedo} />}
        actions={
          <>
            {sources.length > 0 && (
              <button type="button" className="sbtn" onClick={open} title="Add PDFs or images (Ctrl+O)">
                <SI.plus size={16} /> <span className="hide-sm">Add files</span>
              </button>
            )}
            <ExportMenu label="Save PDF" formats={["pdf"]} scales={[1]} name={sources.length > 1 ? `${name}-merged` : `${name}-organized`} disabled={!pages.length} run={async () => pdfBlob(await buildPdf(pages, sources, { title: name }))} dims={() => `${pages.length} page${pages.length === 1 ? "" : "s"}`} />
          </>
        }
      >
        {!sources.length ? (
          <EmptyDrop
            title="Organize PDF pages"
            sub="Merge files, reorder by dragging, rotate, delete, duplicate, insert blanks, split and extract. Images become pages too."
            formats="PDF · JPG · PNG · WebP"
            onOpen={open}
            onDrop={(f) => take(f)}
          />
        ) : (
          <div className="pg-scroll" onPointerDown={(e) => e.target === e.currentTarget && setSel(new Set())}>
            <div ref={gridRef} className="pg-grid" style={{ gridTemplateColumns: `repeat(auto-fit, ${size + 20}px)`, justifyContent: "center" }} onPointerDown={(e) => e.target === e.currentTarget && setSel(new Set())}>
              {pages.map((p, i) => {
                const s = srcMap.get(p.src);
                const dragging = drag?.keys.includes(p.key);
                return (
                  <div
                    key={p.key}
                    data-pg
                    className="pg-card"
                    aria-selected={sel.has(p.key)}
                    data-dragging={dragging}
                    data-drop-before={drag?.over === i}
                    data-drop-after={drag?.over === pages.length && i === pages.length - 1}
                    onPointerDown={(e) => onCardDown(e, p)}
                    onClick={(e) => click(e, p)}
                    onDoubleClick={() => rotate(new Set([p.key]), 90)}
                    role="option"
                    tabIndex={0}
                    aria-label={`Page ${i + 1}${s ? ` from ${s.name}, page ${p.index + 1}` : ", blank"}`}
                  >
                    <Thumb page={p} src={s} cache={cache} width={thumbW} version={version} />
                    <div className="pg-card__meta">
                      <b>{i + 1}</b>
                      {s && <i className="pg-dot" style={{ background: s.color }} title={s.name} />}
                      <span>{s ? (s.kind === "image" ? "Image" : `Page ${p.index + 1}`) : "Blank"}</span>
                      {p.rot ? <em>{p.rot}°</em> : null}
                    </div>
                    <div className="pg-card__acts">
                      <button type="button" aria-label="Rotate page left" onClick={(e) => { e.stopPropagation(); rotate(new Set([p.key]), -90); }}>
                        <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
                          <SI.rotate size={14} />
                        </span>
                      </button>
                      <button type="button" aria-label="Rotate page right" onClick={(e) => { e.stopPropagation(); rotate(new Set([p.key]), 90); }}>
                        <SI.rotate size={14} />
                      </button>
                      <button type="button" aria-label="Duplicate page" onClick={(e) => { e.stopPropagation(); duplicate(new Set([p.key])); }}>
                        <SI.copy size={14} />
                      </button>
                      <button type="button" aria-label="Delete page" onClick={(e) => { e.stopPropagation(); remove(new Set([p.key])); }}>
                        <SI.trash size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
            {!pages.length && <p className="pg-empty">All pages removed. Undo (Ctrl+Z) or add files.</p>}
            {drag && (
              <div className="pg-ghost" style={{ left: drag.x + 12, top: drag.y + 12 }}>
                {drag.keys.length} page{drag.keys.length > 1 ? "s" : ""}
              </div>
            )}
          </div>
        )}
        {toast.node}
      </Studio>
    </div>
  );
}
