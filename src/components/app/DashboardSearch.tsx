"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { I } from "@/components/icons";
import type { CatalogItem } from "@/registry/search";
import { ToolCard } from "./ToolCard";
import { useCatalog, useSearchBox } from "./useSearch";

interface Props {
  children: React.ReactNode;
  /** limit results to one category (category pages) */
  category?: string;
  placeholder?: string;
  categories: { id: string; short: string }[];
  /** content above the search box (headline, sponsor stage) */
  lead?: React.ReactNode;
  /** content beside the search box (drop zone) */
  below?: React.ReactNode;
}

function Inner({ children, category, placeholder, categories, lead, below }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  // the 49 KB search index loads on first focus or a ?q= deep link, not on every listing view
  const { engine, items, want } = useCatalog();
  const [cat, setCat] = useState<string>(category ?? "all");
  const [sort, setSort] = useState<"relevance" | "az">("relevance");
  const box = useSearchBox(engine, { limit: 200, onPick: (it) => router.push(`/tools/${it.id}`) });
  const input = useRef<HTMLInputElement>(null);

  // ?q= deep links (also used by the landing search's "see all results")
  useEffect(() => {
    const q = params.get("q");
    if (q) {
      box.setQ(q);
      want();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = useMemo(() => {
    let r: CatalogItem[] = box.results.length ? box.results : box.suggestions;
    if (cat !== "all") r = r.filter((x) => x.category === cat);
    if (sort === "az") r = r.slice().sort((a, b) => a.name.localeCompare(b.name));
    return r;
  }, [box.results, box.suggestions, cat, sort]);

  const present = useMemo(() => new Set((box.results.length ? box.results : box.suggestions).map((x) => x.category)), [box.results, box.suggestions]);
  const searching = box.q.trim().length > 0;

  const searchBox = (
    <div className="bigsearch" role="search">
      <label className="sfield">
        <I.search size={20} />
        <span className="sr-only">Search tools</span>
        <input
          ref={input}
          value={box.q}
          onChange={(e) => box.setQ(e.target.value)}
          onKeyDown={box.onKeyDown}
          onFocus={want}
          placeholder={placeholder ?? `Search ${items?.length ?? ""} tools: “compress pdf”, “png to webp”…`}
          autoComplete="off"
          spellCheck={false}
          enterKeyHint="search"
        />
        {searching ? (
          <button type="button" className="btn btn--quiet btn--sm" onClick={() => box.setQ("")} aria-label="Clear search">
            <I.close size={16} />
          </button>
        ) : (
          <kbd className="only-mouse" aria-hidden="true">/</kbd>
        )}
      </label>
    </div>
  );

  return (
    <>
      {lead}
      {below ? (
        <div className="finder">
          {searchBox}
          {!searching && below}
        </div>
      ) : (
        searchBox
      )}
      {searching ? (
        <section aria-live="polite">
          <div className="resbar">
            <span>
              {!engine ? "Loading…" : box.results.length ? `${filtered.length} ${filtered.length === 1 ? "tool" : "tools"} for “${box.q}”` : `Nothing matches “${box.q}” exactly. Closest tools:`}
            </span>
            <div className="chips" role="group" aria-label="Filter and sort">
              {!category && (
                <>
                  <button type="button" className="chip" aria-pressed={cat === "all"} onClick={() => setCat("all")}>
                    All
                  </button>
                  {categories.filter((c) => present.has(c.id)).map((c) => (
                    <button type="button" key={c.id} className="chip" aria-pressed={cat === c.id} onClick={() => setCat(c.id)}>
                      {c.short}
                    </button>
                  ))}
                </>
              )}
              <button type="button" className="chip" aria-pressed={sort === "az"} onClick={() => setSort(sort === "az" ? "relevance" : "az")}>
                A–Z
              </button>
            </div>
          </div>
          {filtered.length ? (
            <div className="grid">
              {filtered.map((t, k) => (
                <div key={t.id} aria-current={k === box.active ? "true" : undefined}>
                  <ToolCard t={t} showCategory={!category} />
                </div>
              ))}
            </div>
          ) : engine ? (
            <p className="sempty">No tool for that yet. Try different words, or browse a category.</p>
          ) : null}
        </section>
      ) : (
        children
      )}
    </>
  );
}

/** static HTML (before hydration): same layout, inert search box */
function Fallback({ children, placeholder, lead, below }: Props) {
  const searchBox = (
    <div className="bigsearch" role="search">
      <label className="sfield">
        <I.search size={20} />
        <span className="sr-only">Search tools</span>
        <input placeholder={placeholder} autoComplete="off" spellCheck={false} enterKeyHint="search" readOnly />
        <kbd className="only-mouse" aria-hidden="true">/</kbd>
      </label>
    </div>
  );
  return (
    <>
      {lead}
      {below ? (
        <div className="finder">
          {searchBox}
          {below}
        </div>
      ) : (
        searchBox
      )}
      {children}
    </>
  );
}

export function DashboardSearch(props: Props) {
  return (
    <Suspense fallback={<Fallback {...props} />}>
      <Inner {...props} />
    </Suspense>
  );
}
