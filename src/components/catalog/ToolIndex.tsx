import Link from "next/link";
import { I } from "@/components/icons";
import type { ToolDef } from "@/registry/types";

/** The tabular format column: what goes in and comes out, or what kind of tool it is. */
export function fmtLabel(t: ToolDef) {
  if (t.layout === "studio") return "Studio";
  if (t.kind === "file") {
    const outs = t.outputFormats.filter((x) => x !== "info");
    const f = (a: string[]) => (a.length > 2 ? `${a.slice(0, 2).join(", ")} +${a.length - 2}` : a.join(", ")).toUpperCase();
    if (!t.outputFormats.length) return f(t.inputFormats);
    if (!outs.length) return `${f(t.inputFormats)} → Info`;
    return `${f(t.inputFormats)} → ${f(outs)}`;
  }
  if (t.kind === "form") return "Calculator";
  if (t.kind === "generate") return "Generator";
  if (t.kind === "custom") return "Live tool";
  return t.kind === "text2" ? "Text × 2" : "Text";
}

export function ToolRows({ tools }: { tools: ToolDef[] }) {
  return (
    <ul className="cidx">
      {tools.map((t) => (
        <li key={t.id} className="crow">
          <Link href={`/tools/${t.id}`} className="crow__link" prefetch={false}>
            <span className="crow__name">{t.name}</span>
            <span className="crow__desc">{t.description}</span>
            <span className="crow__fmt label">{fmtLabel(t)}</span>
            <I.arrow size={18} className="crow__arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** Every tool, grouped under its category heading. Server-rendered. */
export function ToolIndex({ groups }: { groups: { id: string; name: string; tools: ToolDef[] }[] }) {
  return (
    <>
      {groups.map((g) => (
        <section key={g.id} className="cgroup" data-cat={g.id} aria-labelledby={`cg-${g.id}`}>
          <h2 className="cgroup__h" id={`cg-${g.id}`}>
            <Link prefetch={false} href={`/categories/${g.id}`}>{g.name}</Link>
            <span className="num">{g.tools.length}</span>
          </h2>
          <ToolRows tools={g.tools} />
        </section>
      ))}
    </>
  );
}
