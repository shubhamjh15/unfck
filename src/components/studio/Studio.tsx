"use client";

import Link from "next/link";
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Marks } from "@/components/v2/Marks";
import { StarButton } from "@/components/shell/ToolHeader";
import type { ToolDef } from "@/registry/types";
import { takeHandoff } from "@/runtime/handoff";
import { SI, type SIName } from "./icons";
import "./studio.css";

/* ------------------------------------------------------------------ */
/* Frame                                                               */
/* ------------------------------------------------------------------ */

export interface StudioProps {
  tool: ToolDef;
  /** tool palette (rendered in the top bar) */
  rail?: React.ReactNode;
  /** right inspector */
  inspector?: React.ReactNode;
  /** canvas area */
  children: React.ReactNode;
  status?: React.ReactNode;
  /** top-bar centre (undo/redo/zoom) */
  center?: React.ReactNode;
  /** top-bar right (new/export) */
  actions?: React.ReactNode;
  /** whether the inspector is visible (e.g. hidden until a file is open) */
  ready?: boolean;
  /** wider inspector for form-heavy studios */
  wide?: boolean;
  /** how-to tips shown in the help sheet (? key) */
  tips?: string[];
}

/**
 * The help sheet (? key or the ? button): every tool in the toolbar with its icon, name and
 * shortcut, read from the toolbar itself so it can never drift, plus the studio's how-to tips.
 */
function HelpSheet({ open, onClose, tips, name }: { open: boolean; onClose: () => void; tips: string[]; name: string }) {
  const [items, setItems] = useState<{ svg: string; label: string; kbd?: string }[]>([]);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const btns = Array.from(document.querySelectorAll<HTMLElement>(".st-tools [data-tip], .st-dock [data-tip]"));
    setItems(btns.map((b) => ({ svg: b.querySelector("svg")?.outerHTML ?? "", label: b.dataset.tip ?? "", kbd: b.dataset.kbd })).filter((x, k, a) => x.label && a.findIndex((y) => y.label === x.label) === k));
    const prev = document.activeElement as HTMLElement | null;
    box.current?.focus();
    const key = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    addEventListener("keydown", key);
    return () => {
      removeEventListener("keydown", key);
      prev?.focus?.();
    };
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div className="st-help" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="st-help__panel" role="dialog" aria-modal="true" aria-label={`${name}: tools and shortcuts`} tabIndex={-1} ref={box}>
        <div className="st-help__head">
          <h2>{name}: tools and shortcuts</h2>
          <button type="button" className="sbtn sbtn--icon" onClick={onClose} aria-label="Close help">
            <SI.x size={16} />
          </button>
        </div>
        {tips.length > 0 && (
          <ol className="st-help__tips">
            {tips.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        )}
        <ul className="st-help__list">
          {items.map((it) => (
            <li key={it.label}>
              <span className="st-help__ico" dangerouslySetInnerHTML={{ __html: it.svg }} />
              <span>{it.label}</span>
              {it.kbd ? <kbd>{it.kbd}</kbd> : null}
            </li>
          ))}
          <li>
            <span className="st-help__ico" />
            <span>Undo / redo</span>
            <kbd>Ctrl Z</kbd>
          </li>
          <li>
            <span className="st-help__ico" />
            <span>Search every UNFCK tool</span>
            <kbd>Ctrl K</kbd>
          </li>
          <li>
            <span className="st-help__ico" />
            <span>This help</span>
            <kbd>?</kbd>
          </li>
        </ul>
      </div>
    </div>
  );
}

const CAT_LABEL: Record<string, string> = { image: "Images", pdf: "PDF", audio: "Audio", video: "Video", developer: "Developer", productivity: "Productivity", document: "Documents", color: "Colour", device: "Device", generators: "Generators" };

/** opens the global Ctrl+K palette (it lives in the app shell) */
/** every studio, for the switcher in the top bar */
const STUDIOS: [string, string, SIName][] = [
  ["screenshot-studio", "Screenshot Studio", "image"],
  ["photo-editor", "Photo Editor", "sliders"],
  ["pdf-editor", "PDF Editor", "sign"],
  ["pdf-organizer", "PDF Organizer", "page"],
  ["meme-generator", "Meme Generator", "sticker"],
  ["code-to-image", "Code to Image", "text"],
  ["invoice-generator", "Invoice Generator", "ruler"],
  ["audio-editor", "Audio Editor", "wand"],
  ["online-whiteboard", "Whiteboard", "pen"],
];

/** slides the app sidebar (every category and tool) in over the studio */
const openDrawer = () => dispatchEvent(new CustomEvent("unfck:drawer"));

function StudioSwitcher({ tool }: { tool: ToolDef }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const off = (e: Event) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !box.current?.contains(e.target as Node)) setOpen(false);
    };
    addEventListener("pointerdown", off);
    addEventListener("keydown", off);
    return () => {
      removeEventListener("pointerdown", off);
      removeEventListener("keydown", off);
    };
  }, [open]);
  const others = STUDIOS.some(([id]) => id === tool.id);
  return (
    <div className="st-switch" ref={box}>
      <button type="button" className="st-switch__btn" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <span className="st-top__name">{tool.name}</span>
        <SI.down size={14} />
      </button>
      {open && (
        <div className="st-switch__menu" role="menu" aria-label="Switch studio">
          <p className="st-switch__label">{others ? "Switch studio" : "Studios"}</p>
          {STUDIOS.map(([id, name, icon]) => {
            const Icon = SI[icon];
            return (
              <Link key={id} href={`/tools/${id}`} role="menuitem" aria-current={id === tool.id ? "page" : undefined} onClick={() => setOpen(false)}>
                <Icon size={16} />
                <span>{name}</span>
                {id === tool.id && <SI.check size={14} />}
              </Link>
            );
          })}
          <div className="st-switch__foot">
            <button type="button" role="menuitem" onClick={() => { setOpen(false); openDrawer(); }}>
              <span className="st-home__mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
              <span>Browse all tools</span>
            </button>
            <button type="button" role="menuitem" onClick={() => { setOpen(false); openSearch(); }}>
              <SI.search size={16} />
              <span>Search tools</span>
              <kbd>Ctrl K</kbd>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const openSearch = () => dispatchEvent(new KeyboardEvent("keydown", { key: "k", ctrlKey: true, bubbles: true }));

export function Studio({ tool, rail, inspector, children, status, center, actions, ready = true, wide = false, tips = [] }: StudioProps) {
  const [panel, setPanel] = useState(false);
  const [help, setHelp] = useState(false);
  const closeHelp = useCallback(() => setHelp(false), []);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.key === "?" && !t.isContentEditable && !["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName)) {
        e.preventDefault();
        setHelp((h) => !h);
      }
    };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, []);
  // studios run full-bleed: the app shell hides its sidebar and top bar while one is open
  useEffect(() => {
    dispatchEvent(new CustomEvent("unfck:studio", { detail: true }));
    return () => void dispatchEvent(new CustomEvent("unfck:studio", { detail: false }));
  }, []);
  const hasRail = !!rail && ready;
  return (
    <div className="st" data-ready={ready} data-panel={panel} data-wide={wide} data-rail={hasRail}>
      <header className="st-top">
        <div className="st-top__title">
          <button type="button" className="st-home st-home--tools" onClick={openDrawer} aria-label="Open the tools menu" data-tip="All tools">
            <span className="st-home__mark" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
            <span className="st-home__label">Tools</span>
          </button>
          <nav className="st-crumb" aria-label="Breadcrumb">
            <Link href={`/categories/${tool.category}`}>{CAT_LABEL[tool.category] ?? tool.category}</Link>
            <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
              <path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <StudioSwitcher tool={tool} />
          </nav>
          <StarButton id={tool.id} />
        </div>
        <div className="st-top__center">
          {hasRail && (
            <nav className="st-tools" aria-label="Tools">
              {rail}
            </nav>
          )}
        </div>
        <div className="st-top__actions">
          <button type="button" className="sbtn sbtn--icon st-top__help" onClick={() => setHelp(true)} aria-label="Tools and shortcuts" data-tip="Tools and shortcuts" data-kbd="?">
            <span aria-hidden="true" className="st-top__q">?</span>
          </button>
          <button type="button" className="sbtn sbtn--icon st-top__search" onClick={openSearch} aria-label="Search all tools" data-tip="Search tools · Ctrl K">
            <SI.search size={17} />
          </button>
          {inspector && ready && (
            <button type="button" className="sbtn sbtn--icon st-panel-toggle" onClick={() => setPanel((p) => !p)} aria-label="Toggle settings panel" aria-expanded={panel}>
              <SI.sliders />
            </button>
          )}
          <span className="st-top__div" aria-hidden="true" />
          {actions}
        </div>
      </header>
      <div className="st-body">
        <div className="st-canvas">
          {children}
          {center && <div className="st-dock">{center}</div>}
        </div>
        {inspector && ready && (
          <aside className="st-insp" aria-label="Settings">
            {inspector}
          </aside>
        )}
      </div>
      <HelpSheet open={help} onClose={closeHelp} tips={tips} name={tool.name} />
      {status && (
        <div className="st-status">
          {status}
          <span className="st-status__local">
            <i /> On this device
          </span>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Tool palette (top bar) + buttons                                    */
/* ------------------------------------------------------------------ */

export function RailButton({ icon, label, active, onClick, kbd }: { icon: SIName; label: string; active?: boolean; onClick: () => void; kbd?: string }) {
  const Icon = SI[icon];
  return (
    <button type="button" className="st-railbtn" aria-pressed={!!active} onClick={onClick} aria-label={kbd ? `${label} (${kbd})` : label} data-tip={label} data-kbd={kbd}>
      <Icon size={19} />
    </button>
  );
}
export const RailSep = () => <span className="st-railsep" aria-hidden="true" />;

export function IconBtn({ icon, label, onClick, disabled, active }: { icon: SIName; label: string; onClick: () => void; disabled?: boolean; active?: boolean }) {
  const Icon = SI[icon];
  return (
    <button type="button" className="sbtn sbtn--icon" onClick={onClick} disabled={disabled} aria-label={label} data-tip={label} aria-pressed={active}>
      <Icon size={17} />
    </button>
  );
}

export function UndoRedo({ undo, redo, canUndo, canRedo }: { undo: () => void; redo: () => void; canUndo: boolean; canRedo: boolean }) {
  useKeys({ "mod+z": undo, "mod+shift+z": redo, "mod+y": redo });
  return (
    <div className="sgroup">
      <IconBtn icon="undo" label="Undo (Ctrl+Z)" onClick={undo} disabled={!canUndo} />
      <IconBtn icon="redo" label="Redo (Ctrl+Shift+Z)" onClick={redo} disabled={!canRedo} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Keyboard                                                            */
/* ------------------------------------------------------------------ */

const typing = (e: KeyboardEvent) => {
  const t = e.target as HTMLElement | null;
  return !!t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.tagName === "SELECT" || t.isContentEditable);
};

/** Shortcut map like { "mod+z": fn, "v": fn, "delete": fn }. Ignored while typing in a field. */
export function useKeys(map: Record<string, ((e: KeyboardEvent) => void) | undefined>, enabled = true) {
  const ref = useRef(map);
  ref.current = map;
  useEffect(() => {
    if (!enabled) return;
    const on = (e: KeyboardEvent) => {
      if (typing(e)) return;
      const k = e.key.toLowerCase();
      const name = [e.ctrlKey || e.metaKey ? "mod" : "", e.shiftKey ? "shift" : "", e.altKey ? "alt" : "", k === " " ? "space" : k === "backspace" ? "delete" : k].filter(Boolean).join("+");
      const fn = ref.current[name];
      if (fn) {
        e.preventDefault();
        fn(e);
      }
    };
    addEventListener("keydown", on);
    return () => removeEventListener("keydown", on);
  }, [enabled]);
}

/* ------------------------------------------------------------------ */
/* Opening files: picker, drop, paste, Ctrl+O, dashboard handoff       */
/* ------------------------------------------------------------------ */

/** `global`: also listen for paste, Ctrl+O and dashboard hand-off (only the main picker should). */
export function useOpenFiles(accept: string, onFiles: (files: File[]) => void, multiple = false, global = true) {
  const input = useRef<HTMLInputElement | null>(null);
  const cb = useRef(onFiles);
  cb.current = onFiles;
  const ok = useCallback(
    (f: File) => {
      if (!accept) return true;
      return accept.split(",").some((a) => {
        a = a.trim().toLowerCase();
        if (a.endsWith("/*")) return f.type.startsWith(a.slice(0, -1));
        if (a.startsWith(".")) return f.name.toLowerCase().endsWith(a);
        return f.type === a;
      });
    },
    [accept],
  );
  const take = useCallback(
    (list: FileList | File[] | null | undefined) => {
      const arr = Array.from(list ?? []).filter(ok);
      if (arr.length) cb.current(multiple ? arr : arr.slice(0, 1));
    },
    [ok, multiple],
  );
  useEffect(() => {
    const h = global ? takeHandoff() : null;
    if (h) take(h);
    const el = document.createElement("input");
    el.type = "file";
    el.accept = accept;
    el.multiple = multiple;
    el.onchange = () => {
      take(el.files);
      el.value = "";
    };
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.appendChild(el);
    input.current = el;
    const onPaste = (e: ClipboardEvent) => {
      if (typing(e as unknown as KeyboardEvent)) return;
      const fs = Array.from(e.clipboardData?.files ?? []);
      if (fs.length) {
        e.preventDefault();
        take(fs);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "o") {
        e.preventDefault();
        el.click();
      }
    };
    if (global) {
      addEventListener("paste", onPaste);
      addEventListener("keydown", onKey);
    }
    return () => {
      removeEventListener("paste", onPaste);
      removeEventListener("keydown", onKey);
      el.remove();
    };
  }, [accept, multiple, take, global]);
  const open = useCallback(() => input.current?.click(), []);
  const dropProps = {
    onDragOver: (e: React.DragEvent) => e.preventDefault(),
    onDrop: (e: React.DragEvent) => {
      e.preventDefault();
      take(e.dataTransfer.files);
    },
  };
  return { open, take, dropProps };
}

export function EmptyDrop({ title, sub, formats, onOpen, onDrop, extra }: { title: string; sub: string; formats: string; onOpen: () => void; onDrop: (f: FileList) => void; extra?: React.ReactNode }) {
  const [over, setOver] = useState(false);
  return (
    <div
      className="st-empty"
      data-over={over}
      onDragOver={(e) => {
        e.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => {
        e.preventDefault();
        setOver(false);
        onDrop(e.dataTransfer.files);
      }}
    >
      <Marks className="st-empty__card" live over={over}>
        <h2>{over ? "Drop it." : title}</h2>
        <p>{sub}</p>
        <div className="st-empty__acts">
          <button type="button" className="btn btn--primary" onClick={onOpen}>
            Open a file
          </button>
          {extra}
        </div>
        <p className="st-empty__keys">
          <span>
            <kbd>Ctrl</kbd>
            <kbd>V</kbd> paste
          </span>
          <span>
            <kbd>Ctrl</kbd>
            <kbd>O</kbd> open
          </span>
          <span>or drop a file anywhere</span>
        </p>
        <p className="st-empty__formats">{formats}</p>
        <p className="st-empty__privacy">
          <span className="st-empty__dot" aria-hidden="true" /> Opened by your browser. Never uploaded.
        </p>
      </Marks>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Viewport: zoom + pan around a fixed-size document                   */
/* ------------------------------------------------------------------ */

export type Zoom = number | "fit";

export function useZoom() {
  const [zoom, setZoom] = useState<Zoom>("fit");
  return { zoom, setZoom };
}

/**
 * Centers a document of docW x docH. Ctrl/⌘ + wheel zooms, space/middle-drag pans.
 * `children(scale)` renders the document at the given display scale.
 */
export function Viewport({
  docW,
  docH,
  zoom,
  setZoom,
  children,
  checker = true,
  panTool = false,
  onScale,
}: {
  docW: number;
  docH: number;
  zoom: Zoom;
  setZoom: (z: Zoom) => void;
  children: (scale: number) => React.ReactNode;
  checker?: boolean;
  panTool?: boolean;
  onScale?: (s: number) => void;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 800, h: 600 });
  const [space, setSpace] = useState(false);
  useLayoutEffect(() => {
    const el = box.current;
    if (!el) return;
    // Ignore 1-2px jitter (fractional display scaling) so fit can't feed back into itself.
    const ro = new ResizeObserver(() =>
      setSize((s) => {
        const w = el.clientWidth, h = el.clientHeight;
        return Math.abs(s.w - w) < 3 && Math.abs(s.h - h) < 3 ? s : { w, h };
      }),
    );
    ro.observe(el);
    setSize({ w: el.clientWidth, h: el.clientHeight });
    return () => ro.disconnect();
  }, []);
  // tighter gutters on phones so the document isn't lost in a void
  const pad = size.w && size.w < 640 ? 14 : 48;
  // the floating dock sits over the bottom of the canvas: keep the fitted document clear of it
  const dock = 52;
  // floor + 1px slack: a fitted document can never be bigger than its box
  const fit = Math.max(0.02, Math.min((size.w - pad * 2 - 1) / docW, (size.h - pad * 2 - dock - 1) / docH, 4));
  const scale = zoom === "fit" ? fit : zoom;
  useEffect(() => onScale?.(scale), [scale, onScale]);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      e.preventDefault();
      const f = Math.exp(-e.deltaY * 0.0022);
      setZoom(Math.min(16, Math.max(0.05, scale * f)));
    };
    el.addEventListener("wheel", wheel, { passive: false });
    return () => el.removeEventListener("wheel", wheel);
  }, [scale, setZoom]);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code === "Space" && !typing(e)) {
        setSpace(true);
        if (e.target === document.body) e.preventDefault();
      }
    };
    const up = (e: KeyboardEvent) => e.code === "Space" && setSpace(false);
    addEventListener("keydown", down);
    addEventListener("keyup", up);
    return () => {
      removeEventListener("keydown", down);
      removeEventListener("keyup", up);
    };
  }, []);
  const drag = useRef<{ x: number; y: number; sl: number; st: number } | null>(null);
  const panning = space || panTool;
  const fitting = zoom === "fit";
  const w = fitting ? Math.floor(docW * scale) : Math.round(docW * scale);
  const h = fitting ? Math.floor(docH * scale) : Math.round(docH * scale);
  return (
    <div
      ref={box}
      className="st-vp"
      data-pan={panning}
      data-fit={fitting}
      onPointerDownCapture={(e) => {
        if (!(panning || e.button === 1)) return;
        e.preventDefault();
        e.stopPropagation();
        const el = box.current!;
        drag.current = { x: e.clientX, y: e.clientY, sl: el.scrollLeft, st: el.scrollTop };
        el.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d) return;
        const el = box.current!;
        el.scrollLeft = d.sl - (e.clientX - d.x);
        el.scrollTop = d.st - (e.clientY - d.y);
      }}
      onPointerUp={() => (drag.current = null)}
    >
      <div className="st-vp__stage" style={{ width: Math.max(w + pad * 2, size.w), height: Math.max(h + pad * 2 + dock, size.h), paddingBottom: dock }}>
        <div className={`st-vp__doc${checker ? " is-checker" : ""}`} style={{ width: w, height: h }}>
          {children(scale)}
        </div>
      </div>
    </div>
  );
}

export function ZoomControls({ zoom, setZoom, scale }: { zoom: Zoom; setZoom: (z: Zoom) => void; scale: number }) {
  const steps = [0.1, 0.25, 0.33, 0.5, 0.67, 0.75, 1, 1.5, 2, 3, 4, 6, 8];
  const zin = () => setZoom(steps.find((s) => s > scale + 0.001) ?? 8);
  const zout = () => setZoom([...steps].reverse().find((s) => s < scale - 0.001) ?? 0.1);
  useKeys({ "mod+=": zin, "mod++": zin, "mod+-": zout, "mod+0": () => setZoom("fit"), "mod+1": () => setZoom(1) });
  return (
    <div className="sgroup">
      <IconBtn icon="zoomOut" label="Zoom out (Ctrl -)" onClick={zout} />
      <button type="button" className="sbtn st-zoomval" onClick={() => setZoom(zoom === "fit" ? 1 : "fit")} title="Toggle fit / 100%">
        {Math.round(scale * 100)}%
      </button>
      <IconBtn icon="zoomIn" label="Zoom in (Ctrl +)" onClick={zin} />
      <IconBtn icon="fit" label="Fit (Ctrl 0)" onClick={() => setZoom("fit")} active={zoom === "fit"} />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Inspector controls                                                  */
/* ------------------------------------------------------------------ */

export function Section({ title, children, open: initial = true, right }: { title: string; children: React.ReactNode; open?: boolean; right?: React.ReactNode }) {
  const [open, setOpen] = useState(initial);
  return (
    <section className="ssec" data-open={open}>
      <header className="ssec__head">
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>
          <SI.chev size={14} />
          {title}
        </button>
        {right}
      </header>
      {open && <div className="ssec__body">{children}</div>}
    </section>
  );
}

export function Field({ label, children, value }: { label: string; children: React.ReactNode; value?: React.ReactNode }) {
  return (
    <div className="stfield">
      <div className="stfield__label">
        <span>{label}</span>
        {value !== undefined && <output>{value}</output>}
      </div>
      {children}
    </div>
  );
}

export function Slider({ label, value, min, max, step = 1, unit = "", onChange, format }: { label: string; value: number; min: number; max: number; step?: number; unit?: string; onChange: (v: number) => void; format?: (v: number) => string }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <Field label={label} value={format ? format(value) : `${+value.toFixed(2)}${unit}`}>
      <input
        type="range"
        className="sslider"
        min={min}
        max={max}
        step={step}
        value={value}
        style={{ "--p": `${pct}%` } as React.CSSProperties}
        onChange={(e) => onChange(+e.target.value)}
        onDoubleClick={() => onChange(min <= 0 && max >= 0 ? 0 : min)}
        aria-label={label}
      />
    </Field>
  );
}

export function Seg<T extends string>({ label, name, value, options, onChange, cols }: { label?: string; name?: string; value: T; options: { value: T; label: React.ReactNode; title?: string }[]; onChange: (v: T) => void; cols?: number }) {
  const body = (
    <div
      className="sseg"
      role="radiogroup"
      aria-label={label ?? name}
      data-wrap={cols && options.length > cols ? "" : undefined}
      style={cols && options.length > cols ? ({ "--cols": cols } as React.CSSProperties) : { gridTemplateColumns: `repeat(${cols ?? options.length}, 1fr)` }}
    >
      {options.map((o) => (
        <button key={o.value} type="button" role="radio" aria-checked={o.value === value} title={o.title} onClick={() => onChange(o.value)}>
          {o.label}
        </button>
      ))}
    </div>
  );
  return label ? <Field label={label}>{body}</Field> : body;
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="stoggle">
      <span>{label}</span>
      <input type="checkbox" role="switch" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <i aria-hidden="true" />
    </label>
  );
}

export function ColorField({ label, value, onChange, swatches }: { label: string; value: string; onChange: (v: string) => void; swatches?: string[] }) {
  return (
    <Field label={label}>
      <div className="scolor">
        <label className="scolor__chip" style={{ background: value }}>
          <input type="color" value={/^#[0-9a-f]{6}$/i.test(value) ? value : "#000000"} onChange={(e) => onChange(e.target.value)} aria-label={label} />
        </label>
        <input
          className="sinput scolor__hex"
          spellCheck={false}
          onChange={(e) => {
            const v = e.target.value.trim();
            if (/^#[0-9a-f]{6}$/i.test(v) || /^#[0-9a-f]{3}$/i.test(v)) onChange(v.length === 4 ? "#" + [...v.slice(1)].map((c) => c + c).join("") : v);
          }}
          onBlur={(e) => (e.target.value = value)}
          defaultValue={value}
          key={value}
          aria-label={`${label} hex`}
        />
        {swatches && (
          <div className="scolor__sw">
            {swatches.map((c) => (
              <button key={c} type="button" style={{ background: c }} aria-label={c} aria-pressed={c.toLowerCase() === value.toLowerCase()} onClick={() => onChange(c)} />
            ))}
          </div>
        )}
      </div>
    </Field>
  );
}

export function NumberField({ label, value, onChange, min, max, step = 1, unit }: { label: string; value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; unit?: string }) {
  return (
    <label className="snum">
      <span>{label}</span>
      <input
        type="number"
        className="sinput"
        value={Number.isFinite(value) ? value : ""}
        min={min}
        max={max}
        step={step}
        onChange={(e) => {
          const v = +e.target.value;
          if (e.target.value !== "" && Number.isFinite(v)) onChange(min !== undefined && v < min ? min : max !== undefined && v > max ? max : v);
        }}
      />
      {unit && <em>{unit}</em>}
    </label>
  );
}

export function SelectField<T extends string>({ label, value, options, onChange }: { label: string; value: T; options: { value: T; label: string }[]; onChange: (v: T) => void }) {
  return (
    <Field label={label}>
      <select className="sinput sselect" aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Field>
  );
}

export function TextField({ label, value, onChange, placeholder, area, autoFocus }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string; area?: boolean; autoFocus?: boolean }) {
  return (
    <Field label={label}>
      {area ? (
        <textarea className="sinput sarea" aria-label={label} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} rows={3} autoFocus={autoFocus} />
      ) : (
        <input className="sinput" aria-label={label} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} autoFocus={autoFocus} />
      )}
    </Field>
  );
}

/* ------------------------------------------------------------------ */
/* Export                                                              */
/* ------------------------------------------------------------------ */

export type ExportFormat = "png" | "jpeg" | "webp" | "pdf" | "svg";
const MIME: Record<ExportFormat, string> = { png: "image/png", jpeg: "image/jpeg", webp: "image/webp", pdf: "application/pdf", svg: "image/svg+xml" };

export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function canvasBlob(c: HTMLCanvasElement, fmt: ExportFormat = "png", q = 0.92): Promise<Blob> {
  return new Promise((res, rej) => c.toBlob((b) => (b ? res(b) : rej(new Error("Your browser could not encode this image. Try PNG or a smaller scale."))), MIME[fmt], q));
}

export interface ExportOpts {
  format: ExportFormat;
  scale: number;
  quality: number;
}

/** Export button + popover: format, scale, quality, download or copy. */
export function ExportMenu({
  formats = ["png", "jpeg", "webp"],
  scales = [1, 2, 3],
  defaultScale = 1,
  name,
  run,
  dims,
  label = "Export",
  disabled,
}: {
  formats?: ExportFormat[];
  scales?: number[];
  defaultScale?: number;
  name: string;
  run: (o: ExportOpts) => Promise<Blob>;
  dims?: (scale: number) => string;
  label?: string;
  disabled?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [o, setO] = useState<ExportOpts>({ format: formats[0], scale: defaultScale, quality: 0.92 });
  const [busy, setBusy] = useState<"" | "dl" | "copy">("");
  const [msg, setMsg] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("pointerdown", close);
    addEventListener("keydown", esc);
    return () => {
      removeEventListener("pointerdown", close);
      removeEventListener("keydown", esc);
    };
  }, [open]);
  useKeys({ "mod+s": () => !disabled && go("dl"), "mod+shift+c": () => !disabled && go("copy") });
  const ext = o.format === "jpeg" ? "jpg" : o.format;
  async function go(kind: "dl" | "copy") {
    setBusy(kind);
    setMsg("");
    try {
      const fmt: ExportOpts = kind === "copy" && o.format !== "png" && formats.includes("png") ? { ...o, format: "png" } : o;
      const blob = await run(fmt);
      if (kind === "dl") {
        saveBlob(blob, `${name}.${fmt.format === "jpeg" ? "jpg" : fmt.format}`);
        setMsg("Saved.");
      } else {
        await navigator.clipboard.write([new ClipboardItem({ [blob.type]: blob })]);
        setMsg("Copied to clipboard.");
      }
    } catch (e) {
      setMsg(e instanceof Error ? e.message : "Export failed.");
    } finally {
      setBusy("");
    }
  }
  const raster = o.format === "png" || o.format === "jpeg" || o.format === "webp";
  return (
    <div className="sexport" ref={ref}>
      <button type="button" className="sbtn sbtn--primary" onClick={() => setOpen(!open)} disabled={disabled} aria-expanded={open}>
        <SI.download size={16} /> {label}
      </button>
      {open && (
        <div className="sexport__pop" role="dialog" aria-label="Export settings">
          {formats.length > 1 && <Seg label="Format" value={o.format} options={formats.map((f) => ({ value: f, label: f === "jpeg" ? "JPG" : f.toUpperCase() }))} onChange={(format) => setO({ ...o, format })} />}
          {raster && scales.length > 1 && <Seg label="Scale" value={String(o.scale)} options={scales.map((s) => ({ value: String(s), label: `${s}×` }))} onChange={(v) => setO({ ...o, scale: +v })} />}
          {(o.format === "jpeg" || o.format === "webp") && <Slider label="Quality" value={Math.round(o.quality * 100)} min={40} max={100} unit="%" onChange={(v) => setO({ ...o, quality: v / 100 })} />}
          {dims && <p className="sexport__dims">{dims(o.scale)}</p>}
          <div className="sexport__acts">
            <button type="button" className="sbtn sbtn--primary" onClick={() => go("dl")} disabled={!!busy}>
              <SI.download size={16} /> {busy === "dl" ? "Saving…" : `Download .${ext}`}
            </button>
            {raster && typeof ClipboardItem !== "undefined" && (
              <button type="button" className="sbtn" onClick={() => go("copy")} disabled={!!busy}>
                <SI.copy size={16} /> {busy === "copy" ? "Copying…" : "Copy"}
              </button>
            )}
          </div>
          <p className="sexport__keys">
            <kbd>Ctrl</kbd> <kbd>S</kbd> download · <kbd>Ctrl</kbd> <kbd>Shift</kbd> <kbd>C</kbd> copy
          </p>
          {msg && (
            <p className="sexport__msg" role="status">
              {msg}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

/** Small toast for transient feedback. */
export function useToast() {
  const [t, setT] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const show = useCallback((m: string, ms = 2600) => {
    setT(m);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setT(""), ms);
  }, []);
  const node = useMemo(
    () =>
      t ? (
        <div className="st-toast" role="status">
          {t}
        </div>
      ) : null,
    [t],
  );
  return useMemo(() => ({ show, node }), [show, node]);
}

/** Load a File into an HTMLImageElement (decoded, ready to draw). */
export async function loadImage(file: Blob): Promise<HTMLImageElement> {
  const url = URL.createObjectURL(file);
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  try {
    await img.decode();
  } catch {
    URL.revokeObjectURL(url);
    throw new Error("This file couldn't be opened as an image. Try PNG, JPG, WebP, GIF, AVIF or SVG.");
  }
  return img;
}
