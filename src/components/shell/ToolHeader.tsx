"use client";

import Link from "next/link";
import { useEffect } from "react";
import { CAT_ICON, I } from "@/components/icons";
import { markUsed, useFavorites } from "@/runtime/local";

/** Tool title row: category, name, favorite star. Marks the tool as recently used. */
export function ToolHeader({ id, name, description, cat, catName, local }: { id: string; name: string; description: string; cat: string; catName: string; local: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const Icon = CAT_ICON[cat];
  const on = isFav(id);
  return (
    <header className="thead">
      <div className="thead__text">
        <Link href={`/categories/${cat}`} className="thead__cat">
          <Icon size={14} /> {catName}
        </Link>
        <h1>{name}</h1>
        <p>{description}</p>
      </div>
      <div className="thead__acts">
        <button type="button" className="star" aria-pressed={on} onClick={() => toggle(id)}>
          <i aria-hidden="true">{on ? "★" : "☆"}</i> {on ? "Saved" : "Favorite"}
        </button>
        <span className="sh-local" title={local}>
          <I.shield size={14} /> Local
        </span>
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
    <button type="button" className="sbtn sbtn--icon" aria-pressed={on} onClick={() => toggle(id)} title={on ? "Remove from favorites" : "Add to favorites"} aria-label={on ? "Remove from favorites" : "Add to favorites"}>
      <span style={{ color: on ? "var(--acid)" : undefined, fontSize: 16 }}>{on ? "★" : "☆"}</span>
    </button>
  );
}
