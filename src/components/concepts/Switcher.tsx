import Link from "next/link";

const NAMES = ["Shredder", "Blueprint", "Objects", "Drop"];

/** Floating pill to flip between landing concepts while choosing one. */
export function Switcher({ current }: { current: number }) {
  return (
    <nav className="cx-switch" aria-label="Landing concepts">
      <span>Concept</span>
      {NAMES.map((n, k) => (
        <Link key={n} href={`/concepts/${k + 1}`} aria-current={current === k + 1 ? "page" : undefined} title={n}>
          {k + 1} · {n}
        </Link>
      ))}
    </nav>
  );
}
