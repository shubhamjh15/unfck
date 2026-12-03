"use client";

import Link from "next/link";
import { CAT_ICON } from "@/components/icons";
import type { CatalogItem } from "@/registry/search";
import { track } from "@/runtime/analytics";

interface Props {
  id: string;
  q: string;
  results: CatalogItem[];
  suggestions: CatalogItem[];
  active: number;
  setActive: (n: number) => void;
  onPick?: () => void;
  loading?: boolean;
}

/** Listbox of search hits, shared by the command palette and the landing hero. */
export function SearchResults({ id, q, results, suggestions, active, setActive, onPick, loading }: Props) {
  if (!q.trim()) return null;
  const list = results.length ? results : suggestions;
  return (
    <>
      {loading ? (
        <p className="sempty" role="status">
          Loading the tool index…
        </p>
      ) : !results.length ? (
        <p className="sempty" role="status">
          No tool called <strong>“{q}”</strong> yet.{suggestions.length ? " These might help:" : " Try fewer words, or browse the categories."}
        </p>
      ) : (
        <p className="sr-only" role="status">
          {results.length} tools found
        </p>
      )}
      {list.length > 0 && (
        <ul className="sresults" role="listbox" id={id} aria-label="Tools">
          {list.map((r, k) => {
            const Icon = CAT_ICON[r.category];
            return (
              <li key={r.id} role="option" id={`${id}-${k}`} aria-selected={k === active}>
                <Link
                  className="sresult"
                  href={`/tools/${r.id}`}
                  tabIndex={-1}
                  onMouseMove={() => setActive(k)}
                  onClick={() => {
                    track("tool_search_result_clicked", { position: k });
                    onPick?.();
                  }}
                >
                  <span className="sresult__icon">{Icon ? <Icon size={18} /> : null}</span>
                  <span>
                    <span className="sresult__name">{r.name}</span>
                    <span className="sresult__desc">{r.description}</span>
                  </span>
                  <span className="sresult__cat">{r.categoryName.replace(" Tools", "")}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
