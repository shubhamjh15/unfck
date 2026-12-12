import type { Block } from "@/registry/guides";
import type { Linkify } from "./linkify";

/**
 * Renders one hand-written guide section body. Server-rendered, no JS.
 * Call it as a function (not <GuideBlocks/>) so links are assigned in page order.
 */
export function GuideBlocks({ body, lk = (s) => s }: { body: Block[]; lk?: Linkify | ((s: string) => string) }) {
  return (
    <>
      {body.map((b, k) => {
        if (typeof b === "string") return <p key={k}>{lk(b)}</p>;
        if ("list" in b) {
          const L = b.ordered ? "ol" : "ul";
          return (
            <L key={k} className={b.ordered ? "steps" : "bullets"}>
              {b.list.map((x) => (
                <li key={x}>{lk(x)}</li>
              ))}
            </L>
          );
        }
        if ("code" in b)
          return (
            <pre key={k} className="ex__pre" tabIndex={0}>
              {b.code}
            </pre>
          );
        return (
          <div key={k} className="ex__table guide__table" tabIndex={0} role="region" aria-label={b.table.caption ?? `Table: ${b.table.columns.filter(Boolean).join(", ")}`}>
            <table>
              {b.table.caption && <caption>{b.table.caption}</caption>}
              <thead>
                <tr>
                  {b.table.columns.map((c) => (
                    <th key={c} scope="col">
                      {c || <span className="sr-only">Compared on</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>{typeof c === "string" ? lk(c) : c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </>
  );
}
