import Link from "next/link";

/** A slow river of real tool names: breadth you can feel. Pauses on hover; still under reduced motion. */
export function Marquee({ tools }: { tools: { id: string; name: string }[] }) {
  const half = Math.ceil(tools.length / 2);
  const rows = [tools.slice(0, half), tools.slice(half)];
  return (
    <div className="mq" aria-label="Some of the tools">
      {rows.map((row, r) => (
        <div key={r} className="mq__row" data-dir={r ? "rev" : undefined}>
          <ul className="mq__track">
            {[...row, ...row].map((t, k) => (
              <li key={k} aria-hidden={k >= row.length || undefined}>
                <Link href={`/tools/${t.id}`} prefetch={false} tabIndex={k >= row.length ? -1 : undefined}>
                  {t.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
