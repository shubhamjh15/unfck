"use client";

import Link from "next/link";
import { useState } from "react";
import { CAT_ICON, I } from "@/components/icons";

export interface CatRow {
  id: string;
  name: string;
  count: number;
  blurb: string;
  top: { id: string; name: string }[];
}

/**
 * Home chapter 3, the index (DESIGN-PLAN §3a.3): every category as a typographic row with its live
 * count. A row opens in place to show its most-used tools. Opened by click or keyboard only, so the
 * list never shifts under a moving pointer.
 */
export function CatIndex({ rows }: { rows: CatRow[] }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <ul className="cix">
      {rows.map((c) => {
        const on = open === c.id;
        const Icon = CAT_ICON[c.id];
        return (
          <li key={c.id} className="cix__row" data-open={on || undefined}>
            <button type="button" className="cix__head" aria-expanded={on} aria-controls={`cix-${c.id}`} onClick={() => setOpen(on ? null : c.id)}>
              {Icon ? <Icon size={20} className="cix__icon" /> : null}
              <span className="cix__name">{c.name}</span>
              <span className="cix__count num">{c.count}</span>
              <I.plus size={18} className="cix__toggle" />
            </button>
            <div className="cix__panel" id={`cix-${c.id}`} role="region" aria-label={`${c.name}: most used tools`} inert={!on}>
              <div className="cix__inner">
                <p className="cix__blurb">{c.blurb}</p>
                <ul className="cix__tools">
                  {c.top.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tools/${t.id}`} prefetch={false}>
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={`/categories/${c.id}`} className="cix__all">
                  All {c.count} {c.name.toLowerCase().replace(/ tools$/, "")} tools <I.arrow size={16} />
                </Link>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
