import Link from "next/link";
import { I } from "@/components/icons";
import { supportExternal, supportHref } from "@/config/site";
import { CommandPalette } from "./CommandPalette";
import { Wordmark } from "./Wordmark";

export function Topbar({ current }: { current?: "tools" | "support" | "about" }) {
  return (
    <header className="topbar">
      <Wordmark />
      <CommandPalette />
      <nav className="topbar__nav" aria-label="Main">
        <Link className="topbar__link topbar__link--hide-sm" href="/tools" aria-current={current === "tools" ? "page" : undefined}>
          All tools
        </Link>
        <a className="btn btn--ghost btn--sm" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          <I.coffee size={16} />
          <span className="topbar__link--hide-sm">Support</span>
        </a>
      </nav>
    </header>
  );
}
