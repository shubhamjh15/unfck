"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { I } from "@/components/icons";
import { SearchResults } from "./SearchResults";
import { useCatalog, useSearchBox } from "./useSearch";

/**
 * Global tool search. Opens with "/" or Ctrl/⌘+K from anywhere, and from the
 * top-bar trigger. Focus is trapped inside while open and restored on close.
 */
export function CommandPalette({ placeholder = "What do you need to unfck today?" }: { placeholder?: string }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { engine, want, items } = useCatalog();
  const box = useSearchBox(engine, {
    limit: 9,
    onPick: (it) => {
      setOpen(false);
      router.push(`/tools/${it.id}`);
    },
  });
  const input = useRef<HTMLInputElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const [isMac, setIsMac] = useState(false);

  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if ((e.key === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement;
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (!open) return;
    want();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setTimeout(() => input.current?.focus(), 0);
    return () => {
      document.body.style.overflow = prev;
      returnFocus.current?.focus?.();
    };
  }, [open, want]);

  const close = () => {
    setOpen(false);
    box.setQ("");
  };

  return (
    <>
      <button
        type="button"
        className="cmdk-trigger"
        onClick={(e) => {
          returnFocus.current = e.currentTarget;
          setOpen(true);
        }}
        onMouseEnter={want}
        onFocus={want}
        aria-haspopup="dialog"
      >
        <I.search size={17} />
        <span>Search {items ? items.length : "all"} tools…</span>
        <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>
        <kbd>K</kbd>
      </button>
      {open && (
        <div
          className="cmdk"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) close();
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") close();
            if (e.key === "Tab") {
              // keep focus inside the dialog
              const f = panel.current?.querySelectorAll<HTMLElement>("input,button,a[href]");
              if (!f?.length) return;
              const first = f[0], last = f[f.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }
          }}
        >
          <div className="cmdk__panel" role="dialog" aria-modal="true" aria-label="Search tools" ref={panel}>
            <div className="sfield">
              <I.search size={20} />
              <input
                ref={input}
                value={box.q}
                onChange={(e) => box.setQ(e.target.value)}
                onKeyDown={box.onKeyDown}
                placeholder={placeholder}
                aria-label="Search tools"
                role="combobox"
                aria-expanded={box.list.length > 0}
                aria-controls="cmdk-list"
                aria-activedescendant={box.list.length ? `cmdk-list-${box.active}` : undefined}
                autoComplete="off"
                spellCheck={false}
              />
              <button type="button" className="btn btn--quiet btn--sm" onClick={close} aria-label="Close search">
                Esc
              </button>
            </div>
            <div style={{ overflowY: "auto", minHeight: 0 }}>
              {!box.q.trim() ? (
                <p className="sempty">Type what you want to do: “compress pdf”, “png to webp”, “format json”, “remove duplicate lines”…</p>
              ) : (
                <SearchResults id="cmdk-list" q={box.q} results={box.results} suggestions={box.suggestions} active={box.active} setActive={box.setActive} onPick={close} loading={!engine} />
              )}
            </div>
            <div className="sfoot" aria-hidden="true">
              <span>
                <kbd>↑</kbd>
                <kbd>↓</kbd> move
              </span>
              <span>
                <kbd>↵</kbd> open
              </span>
              <span>
                <kbd>Esc</kbd> close
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
