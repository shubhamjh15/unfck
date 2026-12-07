"use client";

import { useEffect } from "react";
import { I } from "@/components/icons";
import { markUsed, useFavorites } from "@/runtime/local";

/** Tool title row: name, description, favorite star (the breadcrumb carries the category). Marks the tool as recently used. */
export function ToolHeader({ id, name, description }: { id: string; name: string; description: string; cat?: string; catName?: string; local?: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const on = isFav(id);
  return (
    <header className="thead">
      <div className="thead__text">
        <h1>{name}</h1>
        <p>{description}</p>
      </div>
      <div className="thead__acts">
        <button type="button" className="star" aria-pressed={on} onClick={() => toggle(id)}>
          <I.star on={on} size={16} aria-hidden="true" /> {on ? "Saved" : "Favorite"}
        </button>
      </div>
    </header>
  );
}

/** Same star, compact, for studio top bars. */
export function StarButton({ id }: { id: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const on = isFav(id);
  return (
    <button type="button" className="sbtn sbtn--icon st-star" aria-pressed={on} onClick={() => toggle(id)} data-tip={on ? "Saved" : "Favorite"} aria-label={on ? "Remove from favorites" : "Add to favorites"}>
      <I.star on={on} size={17} />
    </button>
  );
}
