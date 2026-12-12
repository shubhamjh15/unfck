"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadCatalog } from "@/components/app/useSearch";
import type { CatalogItem } from "@/registry/search";
import { ago, useFavorites, useRecent } from "@/runtime/local";

/** Saved and recent tools, read from this browser only. Renders nothing for a first visit. */
export function YourTools({ mode = "strip" }: { mode?: "strip" | "recent" | "saved" }) {
  const recent = useRecent();
  const { favs, toggle } = useFavorites();
  const [map, setMap] = useState<Record<string, CatalogItem>>({});
  const any = recent.length > 0 || favs.length > 0;
  useEffect(() => {
    if (any) loadCatalog().then((items) => setMap(Object.fromEntries(items.map((i) => [i.id, i]))));
  }, [any]);
  const rec = recent.filter((r) => map[r.id]);
  const fav = favs.filter((f) => map[f]);

  if (mode === "strip") {
    if (!rec.length && !fav.length) return null;
    const ids = [...fav, ...rec.map((r) => r.id)].filter((x, k, a) => a.indexOf(x) === k).slice(0, 8);
    return (
      <section className="yours" aria-labelledby="yours-h">
        <h2 className="label" id="yours-h">
          Your tools
        </h2>
        <ul className="yours__list">
          {ids.map((id) => (
            <li key={id}>
              <Link href={`/tools/${id}`}>
                {map[id].name}
                {favs.includes(id) ? <span className="yours__saved label">Saved</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    );
  }

  const list = mode === "recent" ? rec.map((r) => ({ id: r.id, meta: ago(r.t) })) : fav.map((id) => ({ id, meta: map[id].categoryName }));
  if (!list.length)
    return (
      <p className="yours__empty">
        {mode === "recent" ? "Tools you open show up here. They are remembered only in this browser." : "Press Save on any tool to keep it here. Saved tools stay in this browser."}{" "}
        <Link href="/tools" className="ulink">
          Browse all tools
        </Link>
      </p>
    );
  return (
    <ul className="cidx">
      {list.map(({ id, meta }) => (
        <li key={id} className="crow">
          <Link href={`/tools/${id}`} className="crow__link">
            <span className="crow__name">{map[id].name}</span>
            <span className="crow__desc">{map[id].description}</span>
            <span className="crow__fmt label">{meta}</span>
          </Link>
          {mode === "saved" && (
            <button type="button" className="btn btn--quiet btn--sm crow__rm" onClick={() => toggle(id)}>
              Remove<span className="sr-only"> {map[id].name}</span>
            </button>
          )}
        </li>
      ))}
    </ul>
  );
}
