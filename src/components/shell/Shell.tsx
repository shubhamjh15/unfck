"use client";

import { useEffect, useState } from "react";
import { Wordmark } from "@/components/app/Wordmark";
import { CommandPalette } from "@/components/app/CommandPalette";
import { LocalMeter } from "@/components/v2/LocalMeter";
import { TipLayer } from "@/components/v2/TipLayer";
import { SiteFooter } from "./SiteFooter";
import type { NavCat } from "./nav-data";
import Link from "next/link";

/**
 * V2 shell (DESIGN-PLAN §7): one 56px top bar and the footer. There is no sidebar: navigation is
 * the palette (⌘K), the catalogue and each tool's "Continue with" row. Studios run full-bleed,
 * so the bar and footer step aside while one is mounted (`unfck:studio`); a studio's "Tools"
 * button opens the palette (`unfck:drawer`, handled by the palette).
 */
export function Shell({ cats, total, children, crumb, studio: initialStudio = false }: { cats: NavCat[]; total: number; children: React.ReactNode; crumb?: React.ReactNode; studio?: boolean }) {
  const [studio, setStudio] = useState(initialStudio);

  useEffect(() => {
    const onStudio = (e: Event) => setStudio(!!(e as CustomEvent<boolean>).detail);
    addEventListener("unfck:studio", onStudio);
    return () => removeEventListener("unfck:studio", onStudio);
  }, []);

  const pcats = cats.map(({ id, name, count }) => ({ id, name, count }));
  return (
    <div className="sh" data-studio={studio}>
      <header className="bar">
        <div className="bar__in">
          <div className="bar__left">
            <Wordmark className="bar__mark" />
            {crumb ? <div className="bar__crumb">{crumb}</div> : null}
          </div>
          <div className="bar__search">
            <CommandPalette cats={pcats} total={total} />
          </div>
          <div className="bar__right">
            <LocalMeter />
            <Link href="/tools" className="bar__all">
              All tools
            </Link>
          </div>
        </div>
      </header>
      <div className="sh-main">
        {children}
      </div>
      <SiteFooter total={total} />
      <TipLayer />
    </div>
  );
}
