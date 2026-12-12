"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { CAT_ICON, I } from "@/components/icons";
import { useRecent } from "@/runtime/local";
import { SearchResults } from "./SearchResults";
import { useCatalog, useSearchBox } from "./useSearch";

export interface PaletteCat {
  id: string;
  name: string;
  count: number;
}

/** Open the palette from anywhere (studios, the home hero, the mobile bar). */
export const openPalette = (q = "") => dispatchEvent(new CustomEvent("unfck:palette", { detail: q }));

/**
 * The palette is the site's navigation (DESIGN-PLAN §7: no sidebar). Ctrl/⌘K or "/" opens it.
 * Empty, it is a map: recent tools plus every category with its count. Typed into, it is a
 * ranked tool search. Built on Radix Dialog for focus trapping, Escape and focus return.
 */
export function CommandPalette({ cats, total, variant = "bar" }: { cats: PaletteCat[]; total: number; variant?: "bar" | "icon" }) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const { engine, want, items } = useCatalog();
  const box = useSearchBox(engine, {
    limit: 9,
    onPick: (it) => {
      setOpen(false);
      router.push(`/tools/${it.id}`);
    },
  });
  const recent = useRecent();
  const [isMac, setIsMac] = useState(false);
  useEffect(() => setIsMac(/Mac|iPhone|iPad/.test(navigator.platform)), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      const typing = t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName);
      if ((e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) || (e.key === "/" && !typing)) {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = (e: Event) => {
      const q = (e as CustomEvent<string>).detail;
      if (typeof q === "string") box.setQ(q);
      setOpen(true);
    };
    addEventListener("keydown", onKey);
    addEventListener("unfck:palette", onOpen);
    addEventListener("unfck:drawer", onOpen);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("unfck:palette", onOpen);
      removeEventListener("unfck:drawer", onOpen);
    };
    // box.setQ is a stable state setter
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (open) want();
  }, [open, want]);

  const byId = useMemo(() => new Map((items ?? []).map((t) => [t.id, t])), [items]);
  const recentTools = recent.map((r) => byId.get(r.id)).filter((t): t is NonNullable<typeof t> => !!t).slice(0, 5);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) box.setQ("");
      }}
    >
      <Dialog.Trigger className={`pal-trigger pal-trigger--${variant}`} onPointerEnter={want} onFocus={want} aria-label={`Search ${total} tools`}>
        <I.search size={16} />
        <span className="pal-trigger__text">
          Search <span className="num">{total}</span> tools
        </span>
        <kbd className="pal-trigger__kbd">{isMac ? "⌘K" : "Ctrl K"}</kbd>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="pal-scrim" />
        <Dialog.Content className="pal" aria-describedby={undefined}>
          <Dialog.Title className="sr-only">Search tools</Dialog.Title>
          <div className="pal__field">
            <I.search size={20} />
            <input
              value={box.q}
              onChange={(e) => box.setQ(e.target.value)}
              onKeyDown={box.onKeyDown}
              placeholder="What do you need to do?"
              aria-label="Search tools"
              role="combobox"
              aria-expanded={box.list.length > 0}
              aria-controls="cmdk-list"
              aria-activedescendant={box.list.length ? `cmdk-list-${box.active}` : undefined}
              autoComplete="off"
              spellCheck={false}
            />
            <Dialog.Close className="pal__esc" aria-label="Close search">
              Esc
            </Dialog.Close>
          </div>
          <div className="pal__body">
            {box.q.trim() ? (
              <SearchResults id="cmdk-list" q={box.q} results={box.results} suggestions={box.suggestions} active={box.active} setActive={box.setActive} onPick={() => setOpen(false)} loading={!engine} />
            ) : (
              <div className="pal__map">
                {recentTools.length > 0 && (
                  <section className="pal__group" aria-labelledby="cmdk-recent">
                    <h2 className="label" id="cmdk-recent">
                      Recent
                    </h2>
                    <ul className="pal__recent">
                      {recentTools.map((t) => (
                        <li key={t.id}>
                          <Link href={`/tools/${t.id}`} onClick={() => setOpen(false)}>
                            <span>{t.name}</span>
                            <span className="pal__meta">{t.categoryName.replace(" Tools", "")}</span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </section>
                )}
                <section className="pal__group" aria-labelledby="cmdk-cats">
                  <h2 className="label" id="cmdk-cats">
                    Browse <span className="num">{cats.length}</span> categories
                  </h2>
                  <ul className="pal__cats">
                    {cats.map((c) => {
                      const Icon = CAT_ICON[c.id];
                      return (
                        <li key={c.id}>
                          <Link href={`/categories/${c.id}`} onClick={() => setOpen(false)}>
                            {Icon ? <Icon size={16} /> : null}
                            <span>{c.name}</span>
                            <span className="num pal__meta">{c.count}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                  <Link href="/tools" className="ulink pal__all" onClick={() => setOpen(false)}>
                    See all {total} tools in one list
                  </Link>
                </section>
              </div>
            )}
          </div>
          <div className="pal__foot" aria-hidden="true">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> move
            </span>
            <span>
              <kbd>↵</kbd> open
            </span>
            <span>
              <kbd>Esc</kbd> close
            </span>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
