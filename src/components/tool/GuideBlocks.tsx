import type { Block } from "@/registry/guides";

/** Renders one hand-written guide section body. Server component, no JS. */
export function GuideBlocks({ body }: { body: Block[] }) {
  return (
    <>
      {body.map((b, k) => {
        if (typeof b === "string") return <p key={k}>{b}</p>;
        if ("list" in b) {
          const L = b.ordered ? "ol" : "ul";
          return (
            <L key={k} className={b.ordered ? "steps" : "bullets"}>
              {b.list.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </L>
          );
        }
        if ("code" in b)
          return (
            <pre key={k} className="ex__pre">
              {b.code}
            </pre>
          );
        return (
          <div key={k} className="ex__table guide__table">
            <table>
              {b.table.caption && <caption>{b.table.caption}</caption>}
              <thead>
                <tr>
                  {b.table.columns.map((c) => (
                    <th key={c} scope="col">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.table.rows.map((r, i) => (
                  <tr key={i}>
                    {r.map((c, j) => (
                      <td key={j}>{c}</td>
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
