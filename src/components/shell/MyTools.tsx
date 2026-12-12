"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { loadCatalog } from "@/components/app/useSearch";
import type { CatalogItem } from "@/registry/search";
import { ago, useFavorites, useRecent } from "@/runtime/local";

/** Recently used + favorites, read from this browser only. */
export function MyTools({ mode = "both", hideEmpty = false }: { mode?: "both" | "recent" | "favorites"; hideEmpty?: boolean }) {
  const recent = useRecent();
  const { favs, toggle } = useFavorites();
  const [map, setMap] = useState<Record<string, CatalogItem>>({});
  const hasAny = recent.length > 0 || favs.length > 0;
  useEffect(() => {
    // only fetch the search index when there is history to resolve
    if (hasAny) loadCatalog().then((items) => setMap(Object.fromEntries(items.map((i) => [i.id, i]))));
  }, [hasAny]);
  const rec = recent.filter((r) => map[r.id]);
  const fav = favs.filter((f) => map[f]);
  if (hideEmpty && !rec.length && !fav.length) return null;
  return (
    <div className={`my my--${mode}`}>
      {mode !== "favorites" && !(hideEmpty && !rec.length) && (
        <section className="dsec" aria-labelledby="my-recent">
          <div className="dsec__head">
            <h2 id="my-recent">Recently used</h2>
          </div>
          {rec.length ? (
            <ul className="chiprow">
              {rec.slice(0, mode === "recent" ? 24 : 8).map((r) => (
                <li key={r.id}>
                  <Link href={`/tools/${r.id}`}>
                    <b>{map[r.id].name}</b>
                    <span>{ago(r.t)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="empty">Tools you use show up here. They&apos;re remembered only in this browser.</p>
          )}
        </section>
      )}
      {mode !== "recent" && !(hideEmpty && !fav.length) && (
        <section className="dsec" aria-labelledby="my-fav">
          <div className="dsec__head">
            <h2 id="my-fav">Your tools</h2>
          </div>
          {fav.length ? (
            <ul className="qgrid">
              {fav.map((id) => (
                <li key={id} className="qcard">
                  <Link href={`/tools/${id}`}>
                    <b>{map[id].name}</b>
                    <span>{map[id].categoryName}</span>
                  </Link>
                  <button type="button" className="qcard__unstar" onClick={() => toggle(id)} aria-label={`Remove ${map[id].name} from favorites`}>
                    ★
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="empty empty--box">
              <b>Pin your favorites</b>
              <span>Tap the ☆ on any tool to keep it here. Favorites stay in this browser.</span>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
