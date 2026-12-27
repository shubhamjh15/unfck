import Link from "next/link";
import type { ReactNode } from "react";
import { splitLinks } from "@/registry/linker";

/**
 * Returns a function that links the first mention of each sibling tool on a page.
 * Call it eagerly, in visual order, so "first mention" means first on screen.
 */
export function makeLinkify(selfId: string) {
  const seen = new Set<string>();
  const inline = (text: string): ReactNode => {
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
  // Preserve literal asterisks in code and render editorial emphasis without
  // interpreting user text as HTML. One shared seen set keeps links unique.
  return (text: string): ReactNode => {
    if (!text.includes("**")) return inline(text);
    return text.split(/(\x60[^\x60]+\x60|\*\*[^*\n]+?\*\*)/g).map((part, i) => {
      if (i % 2 && part.startsWith("**")) return <strong key={i}>{inline(part.slice(2, -2))}</strong>;
      return inline(part);
    });
  };
}
export type Linkify = ReturnType<typeof makeLinkify>;
