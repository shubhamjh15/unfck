import Link from "next/link";
import { CAT_ICON, I } from "@/components/icons";
import { ACTIVE_CATEGORIES, TOOLS, categoryCount } from "@/registry";

export function CategoryRail({ current }: { current?: string }) {
  return (
    <nav className="rail" aria-label="Categories">
      <p className="label rail__title">Browse</p>
      <ul>
        <li>
          <Link href="/tools" aria-current={current === "all" ? "page" : undefined}>
            <I.spark size={18} />
            <span>All tools</span>
            <span className="count">{TOOLS.length}</span>
          </Link>
        </li>
        {ACTIVE_CATEGORIES.map((c) => {
          const Icon = CAT_ICON[c.id];
          return (
            <li key={c.id}>
              <Link href={`/categories/${c.id}`} aria-current={current === c.id ? "page" : undefined}>
                <Icon size={18} />
                <span>{c.nav}</span>
                <span className="count">{categoryCount(c.id)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function MobileCategories({ current }: { current?: string }) {
  return (
    <nav className="mobile-cats" aria-label="Categories">
      <Link className="chip" href="/tools" aria-current={current === "all" ? "page" : undefined}>
        All
      </Link>
      {ACTIVE_CATEGORIES.map((c) => (
        <Link key={c.id} className="chip" href={`/categories/${c.id}`} aria-current={current === c.id ? "page" : undefined}>
          {c.short}
        </Link>
      ))}
    </nav>
  );
}
