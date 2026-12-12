"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { useCatalog, useSearchBox } from "@/components/app/useSearch";
import { I } from "@/components/icons";

interface Props {
  total: number;
  cats: { id: string; name: string; count: number }[];
  /** category pages: search only inside this category, no filter row */
  scope?: string;
  scopeName?: string;
  /** the full index, server-rendered (every tool is a real link in the HTML) */
  children: React.ReactNode;
  /** dashboard sections shown above the index while not searching */
  intro?: React.ReactNode;
}

/** Arrow keys move between the visible rows of a list; Enter follows the link (native). */
function rowNav(e: React.KeyboardEvent, root: HTMLElement | null) {
  if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
  const links = Array.from(root?.querySelectorAll<HTMLAnchorElement>(".crow__link") ?? []).filter((a) => a.offsetParent !== null);
  if (!links.length) return;
  e.preventDefault();
  const k = links.indexOf(document.activeElement as HTMLAnchorElement);
  const next = k < 0 ? (e.key === "ArrowDown" ? 0 : -1) : k + (e.key === "ArrowDown" ? 1 : -1);
  if (next < 0) {
    root?.querySelector<HTMLInputElement>(".cat__input")?.focus();
    return;
  }
  links[Math.min(next, links.length - 1)].focus();
}

function Inner({ total, cats, scope, scopeName, children, intro }: Props) {
  const router = useRouter();
  const params = useSearchParams();
  const { engine, want } = useCatalog();
  const box = useSearchBox(engine, { limit: 200, onPick: (it) => router.push(`/tools/${it.id}`) });
  const [filter, setFilter] = useState<string>("all");
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const q = params.get("q");
    if (q) {
      box.setQ(q);
      want();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const q = box.q.trim();
  const hits = (box.results.length ? box.results : box.suggestions).filter((t) => (scope ? t.category === scope : filter === "all" || t.category === filter));
  const shown = scope ? cats.find((c) => c.id === scope)?.count ?? total : filter === "all" ? total : cats.find((c) => c.id === filter)?.count ?? 0;

  return (
    <div className="cat" ref={root} onKeyDown={(e) => rowNav(e, root.current)}>
      <div className="cat__search" role="search">
        <label className="cat__field">
          <I.search size={22} />
          <span className="sr-only">Search tools</span>
          <input
            className="cat__input"
            value={box.q}
            onChange={(e) => box.setQ(e.target.value)}
            onFocus={want}
            onPointerEnter={want}
            onKeyDown={(e) => {
              if (e.key === "Enter" && hits[0]) router.push(`/tools/${hits[0].id}`);
            }}
            placeholder={scope ? `Search ${shown} ${scopeName ?? ""} tools…` : `Search ${total} tools: “compress pdf”, “png to webp”…`}
            autoComplete="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {q ? (
            <button type="button" className="iconbtn" onClick={() => box.setQ("")} aria-label="Clear search">
              <I.close size={16} />
            </button>
          ) : (
            <span className="cat__keys label" aria-hidden="true">
              ↑ ↓ to move · ↵ to open
            </span>
          )}
        </label>
      </div>

      {intro && !q && <div className="cat__intro">{intro}</div>}

      {!scope && (
        <div className="cat__filters" role="group" aria-label="Filter by category">
          <button type="button" className="cfil" aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
            All <span className="num">{total}</span>
          </button>
          {cats.map((c) => (
            <button key={c.id} type="button" className="cfil" aria-pressed={filter === c.id} onClick={() => setFilter(c.id)}>
              {c.name} <span className="num">{c.count}</span>
            </button>
          ))}
        </div>
      )}

      <p className="cat__status label" role="status">
        {q ? (engine ? `${hits.length} ${hits.length === 1 ? "match" : "matches"} for “${q}”` : "Loading the tool index…") : `${shown} tools`}
      </p>

      {q ? (
        <ul className="cidx">
          {hits.map((t) => (
            <li key={t.id} className="crow">
              <Link href={`/tools/${t.id}`} className="crow__link" prefetch={false}>
                <span className="crow__name">{t.name}</span>
                <span className="crow__desc">{t.description}</span>
                <span className="crow__fmt label">{t.categoryName.replace(" Tools", "")}</span>
                <I.arrow size={18} className="crow__arrow" />
              </Link>
            </li>
          ))}
          {engine && !hits.length && (
            <li className="cidx__empty">
              Nothing matches “{q}”{!scope && filter !== "all" ? " in this category" : ""}. Try fewer words{!scope && filter !== "all" ? ", or show all categories" : ""}.
            </li>
          )}
        </ul>
      ) : (
        <div className="cat__all">
          {!scope && filter !== "all" && <style>{`.cgroup:not([data-cat="${filter}"]){display:none}`}</style>}
          {children}
        </div>
      )}
    </div>
  );
}

/**
 * The catalogue (DESIGN-PLAN §3c): one big search field, categories as text toggles with counts,
 * then every tool as an index row. Filtering hides rows with CSS; search ranks with the shared index.
 */
export function Catalog(p: Props) {
  return (
    <Suspense fallback={<>{p.intro}<div className="cat__all">{p.children}</div></>}>
      <Inner {...p} />
    </Suspense>
  );
}
