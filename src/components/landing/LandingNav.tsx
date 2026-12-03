"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Wordmark } from "@/components/app/Wordmark";
import { I } from "@/components/icons";
import { supportExternal, supportHref } from "@/config/site";

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const probe = document.getElementById("top-probe");
    if (!probe) return;
    const io = new IntersectionObserver(([e]) => setScrolled(!e.isIntersecting));
    io.observe(probe);
    return () => io.disconnect();
  }, []);
  return (
    <header className="lnav" data-scrolled={scrolled}>
      <Wordmark />
      <nav className="lnav__links" aria-label="Main">
        <Link className="lnav__hide" href="/categories">
          Categories
        </Link>
        <a className="lnav__hide" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          Support
        </a>
        <Link className="btn btn--primary btn--sm" href="/tools">
          <span className="roll">
            <span>Open the toolbox</span>
            <span aria-hidden="true">Open the toolbox</span>
          </span>
          <I.arrow size={16} />
        </Link>
      </nav>
    </header>
  );
}
