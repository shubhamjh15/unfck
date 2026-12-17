"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CommandPalette } from "@/components/app/CommandPalette";
import { CAT_ICON, I } from "@/components/icons";
import { LogoMark } from "@/components/brand/LogoMark";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { useFavorites, useRecent } from "@/runtime/local";
import { TipLayer } from "@/components/v2/TipLayer";
import type { NavCat } from "./nav-data";

/**
 * App shell: collapsible sidebar (Home · Recent · Favorites · categories that
 * expand into their top tools) + top bar with keyboard hints and search.
 */
export function Shell({ cats, total, children, crumb, studio: initialStudio = false }: { cats: NavCat[]; total: number; children: React.ReactNode; crumb?: React.ReactNode; studio?: boolean }) {
  const path = usePathname() ?? "";
  const [collapsed, setCollapsed] = useState(false);
  const [studio, setStudio] = useState(initialStudio);
  const [mobileOpen, setMobileOpen] = useState(false);
  const activeCat = cats.find((c) => path === `/categories/${c.id}` || c.top.some((t) => path === `/tools/${t.id}`))?.id;
  const [open, setOpen] = useState<string | null>(activeCat ?? null);
  const { favs } = useFavorites();
  const recent = useRecent();

  useEffect(() => {
    setCollapsed(localStorage.getItem("unfck:sidebar") === "1");
    // studios run full-bleed: sidebar and top bar step aside (not persisted)
    const onStudio = (e: Event) => setStudio(!!(e as CustomEvent<boolean>).detail);
    // a studio's "Tools" button slides the sidebar in as a drawer
    const onDrawer = () => setMobileOpen(true);
    addEventListener("unfck:studio", onStudio);
    addEventListener("unfck:drawer", onDrawer);
    return () => {
      removeEventListener("unfck:studio", onStudio);
      removeEventListener("unfck:drawer", onDrawer);
    };
  }, []);
  useEffect(() => setMobileOpen(false), [path]);
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [mobileOpen]);
  const toggleCollapse = () => {
    setCollapsed((c) => {
      localStorage.setItem("unfck:sidebar", c ? "0" : "1");
      return !c;
    });
  };

  return (
    <div className="sh" data-collapsed={collapsed && !studio} data-studio={studio} data-mobile-open={mobileOpen}>
      <aside className="sh-side" aria-label="Sidebar">
        <div className="sh-side__head">
          <Link href="/" className="sh-logo" aria-label="UNFCK home">
            <LogoMark size={26} className="sh-logo__mark" />
            <span className="sh-logo__word">
              UN<span>F</span>CK
            </span>
          </Link>
          <button type="button" className="sh-iconbtn sh-collapse" onClick={toggleCollapse} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} title={collapsed ? "Expand" : "Collapse"}>
            <I.menu size={18} />
          </button>
        </div>
        <nav className="sh-nav" aria-label="Main">
          <Link href="/tools" className="sh-item" aria-current={path === "/tools" ? "page" : undefined}>
            <I.spark size={19} />
            <span>Home</span>
          </Link>
          <Link href="/tools/recent" className="sh-item" aria-current={path === "/tools/recent" ? "page" : undefined}>
            <I.reset size={19} />
            <span>Recent</span>
            {recent.length > 0 && <b className="sh-count">{recent.length}</b>}
          </Link>
          <Link href="/tools/favorites" className="sh-item" aria-current={path === "/tools/favorites" ? "page" : undefined}>
            <I.check size={19} />
            <span>Favorites</span>
            {favs.length > 0 && <b className="sh-count">{favs.length}</b>}
          </Link>
          <p className="sh-label">Tools · {total}</p>
          <ul className="sh-cats">
            {cats.map((c) => {
              const Icon = CAT_ICON[c.id];
              const isOpen = open === c.id && !collapsed;
              return (
                <li key={c.id} data-open={isOpen}>
                  <div className="sh-cat">
                    <Link href={`/categories/${c.id}`} className="sh-item" aria-current={path === `/categories/${c.id}` ? "page" : undefined} title={c.name}>
                      <span className="sh-tile" data-cat={c.id}>
                        <Icon size={16} />
                      </span>
                      <span>{c.name}</span>
                      <b className="sh-count">{c.count}</b>
                    </Link>
                    <button type="button" className="sh-chev" aria-expanded={isOpen} aria-label={`${isOpen ? "Collapse" : "Expand"} ${c.name}`} onClick={() => setOpen(isOpen ? null : c.id)}>
                      <I.down size={14} />
                    </button>
                  </div>
                  {isOpen && (
                    <ul className="sh-sub">
                      {c.top.map((t) => (
                        <li key={t.id}>
                          <Link href={`/tools/${t.id}`} aria-current={path === `/tools/${t.id}` ? "page" : undefined}>
                            {t.name}
                          </Link>
                        </li>
                      ))}
                      <li>
                        <Link href={`/categories/${c.id}`} className="sh-all">
                          All {c.count} →
                        </Link>
                      </li>
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="sh-side__foot">
          <a className="sh-coffee" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
            <I.coffee size={18} />
            <span>{SITE.supportLabel}</span>
          </a>
          <Link href="/how-to" className="sh-item sh-item--sm" aria-current={path.startsWith("/how-to") ? "page" : undefined}>
            <I.check size={17} />
            <span>How-to guides</span>
          </Link>
          <Link href="/compare" className="sh-item sh-item--sm" aria-current={path.startsWith("/compare") || path.startsWith("/alternatives") ? "page" : undefined}>
            <I.swap size={17} />
            <span>Compare</span>
          </Link>
          <Link href="/developers" className="sh-item sh-item--sm" aria-current={path.startsWith("/developers") ? "page" : undefined}>
            <CAT_ICON.developer size={17} />
            <span>Developers</span>
          </Link>
          <Link href="/contact" className="sh-item sh-item--sm">
            <I.arrowUpRight size={17} />
            <span>Contact</span>
          </Link>
          <Link href="/privacy" className="sh-item sh-item--sm">
            <I.shield size={17} />
            <span>Privacy</span>
          </Link>
        </div>
      </aside>
      <button type="button" className="sh-scrim" aria-label="Close menu" onClick={() => setMobileOpen(false)} tabIndex={mobileOpen ? 0 : -1} />
      <div className="sh-main">
        <header className="sh-top">
          <button type="button" className="sh-iconbtn sh-burger" onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <I.menu size={20} />
          </button>
          <div className="sh-top__crumb">{crumb}</div>
          <CommandPalette cats={cats.map(({ id, name, count }) => ({ id, name, count }))} total={total} />
          <a className="sh-cta" aria-label={SITE.supportLabel} href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
            <I.coffee size={17} />
            <span>{SITE.supportLabel}</span>
          </a>
        </header>
        <div className="sh-content">{children}</div>
      </div>
      <TipLayer />
    </div>
  );
}
