"use client";

import { useEffect } from "react";
import { CAT_ICON, I } from "@/components/icons";
import type { CategoryId } from "@/registry/types";
import { markUsed, useFavorites } from "@/runtime/local";

/** Tool title row: name, description, favorite star (the breadcrumb carries the category). Marks the tool as recently used. */
export function ToolHeader({ id, name, description, cat, local }: { id: string; name: string; description: string; cat?: string; catName?: string; local?: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const on = isFav(id);
  const Icon = cat ? CAT_ICON[cat as CategoryId] : undefined;
  return (
    <header className="thead">
      {Icon && (
        <span className="thead__icon" aria-hidden="true">
          <Icon size={22} />
        </span>
      )}
      <div className="thead__text">
        <h1>{name}</h1>
        <p>{description}</p>
        {local && (
          <span className="thead__local">
            <span className="thead__dot" aria-hidden="true" />
            {local}
          </span>
        )}
      </div>
      <div className="thead__acts">
        <button type="button" className="star" aria-pressed={on} onClick={() => toggle(id)} aria-label={on ? "Remove from favorites" : "Add to favorites"}>
          <I.star on={on} size={16} aria-hidden="true" /> <span className="star__label">{on ? "Saved" : "Favorite"}</span>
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
