"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ToolSearch, type CatalogItem } from "@/registry/search";
import { track } from "@/runtime/analytics";

let catalogPromise: Promise<CatalogItem[]> | null = null;

/** Fetches the static search index once per page load and shares it. */
export function loadCatalog(): Promise<CatalogItem[]> {
  if (!catalogPromise) {
    catalogPromise = fetch("/catalog.json")
      .then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.json();
      })
      .catch((e) => {
        catalogPromise = null;
        throw e;
      });
  }
  return catalogPromise;
}

export function useCatalog(initial?: CatalogItem[], eager = false) {
  const [items, setItems] = useState<CatalogItem[] | null>(initial ?? null);
  const [error, setError] = useState(false);
  const want = useCallback(() => {
    if (items) return;
    loadCatalog().then(setItems, () => setError(true));
  }, [items]);
  useEffect(() => {
    if (eager) want();
  }, [eager, want]);
  const engine = useMemo(() => (items ? new ToolSearch(items) : null), [items]);
  return { items, engine, want, error };
}

/**
 * Search state + keyboard navigation for a listbox of results.
 * Returns props for the input and for each option.
 */
export function useSearchBox(engine: ToolSearch | null, opts: { limit?: number; onPick: (item: CatalogItem) => void }) {
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const results = useMemo(() => (engine && q.trim() ? engine.search(q, opts.limit ?? 8) : []), [engine, q, opts.limit]);
  const suggestions = useMemo(() => (engine && q.trim() && !results.length ? engine.suggest(q, 5) : []), [engine, q, results.length]);
  const list = results.length ? results : suggestions;
  const tracked = useRef("");

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (q.trim().length > 1 && tracked.current !== q) {
        tracked.current = q;
        track("tool_search_used", { results: results.length });
      }
    }, 800);
    return () => clearTimeout(t);
  }, [q, results.length]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, list.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter" && list[active]) {
      e.preventDefault();
      track("tool_search_result_clicked", { position: active });
      opts.onPick(list[active]);
    }
  };
  return { q, setQ, results, suggestions, list, active, setActive, onKeyDown };
}
