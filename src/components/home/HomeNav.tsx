"use client";

import Link from "next/link";
import { LogoMark } from "@/components/brand/LogoMark";
import { useEffect, useState } from "react";
import { Ink } from "@/components/brand/Ink";
import { supportExternal, supportHref } from "@/config/site";

/** Floating pill nav; gains a solid ground once you scroll. */
export function HomeNav() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 24);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className="hn" data-solid={solid}>
      <Link href="/" className="hn__logo" aria-label="UNFCK home">
        <LogoMark size={26} className="hn__mark" />
        <span className="hn__word">
          UN<span>F</span>CK
        </span>
      </Link>
      <nav aria-label="Main">
        <Link href="/categories">Categories</Link>
        <Link href="/about">How it works</Link>
        <a href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          Support
        </a>
      </nav>
      <Ink href="/tools" size="sm" className="hn__cta">
        Open toolbox
      </Ink>
    </header>
  );
}
