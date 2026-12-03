"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { SearchResults } from "@/components/app/SearchResults";
import { useCatalog, useSearchBox } from "@/components/app/useSearch";
import { I } from "@/components/icons";

const EXAMPLES: [string, string][] = [
  ["compress pdf", "/tools/compress-pdf"],
  ["png to webp", "/tools/png-to-webp"],
  ["format json", "/tools/json-formatter"],
  ["qr code", "/tools/qr-code-generator"],
  ["word counter", "/tools/word-counter"],
];

/** The hero's main action: type what you need, land on the tool. */
export function HeroSearch({ total }: { total: number }) {
  const router = useRouter();
  const { engine, want } = useCatalog();
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);
  const box = useSearchBox(engine, { limit: 6, onPick: (it) => router.push(`/tools/${it.id}`) });

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const showPanel = open && box.q.trim().length > 0;
  return (
    <div className="hsearch js-fade" ref={wrap}>
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          if (box.list[box.active]) router.push(`/tools/${box.list[box.active].id}`);
          else if (box.q.trim()) router.push(`/tools?q=${encodeURIComponent(box.q.trim())}`);
        }}
      >
        <label className="sfield">
          <I.search size={22} />
          <span className="sr-only">Search {total} tools</span>
          <input
            value={box.q}
            onChange={(e) => {
              box.setQ(e.target.value);
              setOpen(true);
            }}
            onFocus={() => {
              want();
              setOpen(true);
            }}
            onKeyDown={(e) => {
              if (e.key === "Escape") setOpen(false);
              else box.onKeyDown(e);
            }}
            placeholder="What do you need to unfck today?"
            role="combobox"
            aria-expanded={showPanel}
            aria-controls="hero-results"
            aria-activedescendant={showPanel && box.list.length ? `hero-results-${box.active}` : undefined}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          <button type="submit" className="btn btn--primary btn--sm" aria-label="Search">
            <I.arrow size={18} />
          </button>
        </label>
      </form>
      {showPanel && (
        <div className="hsearch__panel">
          <SearchResults id="hero-results" q={box.q} results={box.results} suggestions={box.suggestions} active={box.active} setActive={box.setActive} loading={!engine} />
          <Link className="hsearch__all" href={`/tools?q=${encodeURIComponent(box.q.trim())}`}>
            See every match in the toolbox →
          </Link>
        </div>
      )}
      <p className="hero__try">
        <span>Try</span>
        {EXAMPLES.map(([label, href]) => (
          <Link key={href} href={href}>
            {label}
          </Link>
        ))}
      </p>
    </div>
  );
}
