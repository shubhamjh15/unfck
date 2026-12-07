import Link from "next/link";
import type { ReactNode } from "react";
import { splitLinks } from "@/registry/linker";

/**
 * Returns a function that links the first mention of each sibling tool on a page.
 * Call it eagerly, in visual order, so "first mention" means first on screen.
 */
export function makeLinkify(selfId: string) {
  const seen = new Set<string>();
  return (text: string): ReactNode => {
    const parts = splitLinks(text, selfId, seen);
    if (parts.length === 1 && typeof parts[0] === "string") return text;
    return parts.map((p, k) =>
      typeof p === "string" ? (
        p
      ) : "code" in p ? (
        <code key={k} className="ic">
          {p.code}
        </code>
      ) : (
        <Link key={k} className="ulink" href={`/tools/${p.id}`}>
          {p.text}
        </Link>
      ),
    );
  };
}
export type Linkify = ReturnType<typeof makeLinkify>;
