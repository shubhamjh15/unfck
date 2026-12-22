"use client";

import { useEffect } from "react";
import { I } from "@/components/icons";
import { markUsed, useFavorites } from "@/runtime/local";

/**
 * Tool title block (DESIGN-PLAN §7, tool page): H1 at UI scale, one line of description and a
 * quiet privacy line ("PDF → DOCX · Runs in this tab"). Marks the tool as recently used.
 */
export function ToolHeader({ id, name, description, meta }: { id: string; name: string; description: string; meta: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const on = isFav(id);
  return (
    <header className="thead">
      <div className="thead__text">
        <h1 className="thead__h1">{name}</h1>
        <p className="thead__desc">{description}</p>
        <p className="thead__meta">
          <I.shield size={14} aria-hidden="true" />
          <span>
            {meta}{" "}
            <a className="thead__check" href="/privacy#check">
              How to check
            </a>
          </span>
        </p>
      </div>
      <button type="button" className="save" aria-pressed={on} onClick={() => toggle(id)} aria-label={on ? "Saved to your tools" : "Save to your tools"}>
        <I.star on={on} size={16} aria-hidden="true" />
        <span>{on ? "Saved" : "Save"}</span>
      </button>
    </header>
  );
}

/** Same toggle, compact, for studio toolbars. */
export function StarButton({ id }: { id: string }) {
  const { isFav, toggle } = useFavorites();
  useEffect(() => markUsed(id), [id]);
  const on = isFav(id);
  return (
    <button type="button" className="sbtn sbtn--icon st-star" aria-pressed={on} onClick={() => toggle(id)} data-tip={on ? "Saved" : "Save"} aria-label={on ? "Remove from your tools" : "Save to your tools"}>
      <I.star on={on} size={17} />
    </button>
  );
}
