import Link from "next/link";
import { I } from "@/components/icons";
import { COMPETITORS, FACTS_CHECKED_LABEL, UNFCK_FACTS, type Competitor, type Fact } from "@/registry/compare";
import { TOOL_MAP } from "@/registry";
import "@/app/v2/compare-pages.css";

const ROWS: [keyof typeof UNFCK_FACTS, string][] = [
  ["free", "Free use"],
  ["paid", "Paid plans"],
  ["account", "Account"],
  ["uploads", "Where files go"],
  ["desktop", "Install"],
];

function Cell({ f }: { f: Fact }) {
  return (
    <td>
      {f.text}
      {f.src ? (
        <a className="vs__src" href={f.src} target="_blank" rel="nofollow noopener">
          source
        </a>
      ) : null}
    </td>
  );
}

/** The FAQ for a pair, answered from the facts file only (shown on the page and in FAQPage schema). */
export function versusFaq(c: Competitor) {
  return [
    { q: `Is UNFCK a free ${c.name} alternative?`, a: `Yes. ${UNFCK_FACTS.free} ${UNFCK_FACTS.account}` },
    { q: `Is ${c.name} free?`, a: `${c.free.text} ${c.paid.text}` },
    { q: `Does ${c.name} upload my files?`, a: `${c.uploads.text} With UNFCK, files are processed in your browser and never uploaded.` },
    { q: `Do I need an account for ${c.name}?`, a: c.account.text },
    { q: `When is ${c.name} the better choice?`, a: c.chooseThem },
  ];
}

export function Versus({ c }: { c: Competitor }) {
  const faq = versusFaq(c);
  const others = COMPETITORS.filter((x) => x.slug !== c.slug);
  return (
    <article className="vs">
      <header className="vs__head">
        <p className="label vs__kick">Compare · Checked {FACTS_CHECKED_LABEL}</p>
        <h1 className="vs__h1">UNFCK vs {c.name}</h1>
        <p className="vs__lede">
          <strong>Short answer:</strong> choose UNFCK if you want it free with no limits, no account and no uploads: your files are processed in your browser. {c.name} is the better pick for {c.bestFor.charAt(0).toLowerCase() + c.bestFor.slice(1)}
        </p>
      </header>

      <div className="vs__tablewrap" tabIndex={0} role="region" aria-label={`UNFCK and ${c.name} side by side`}>
        <table className="vs__table">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Compared on</span>
              </th>
              <th scope="col" className="vs__us">
                UNFCK
              </th>
              <th scope="col">{c.name}</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([k, label]) => (
              <tr key={k}>
                <th scope="row">{label}</th>
                <td className="vs__us">{UNFCK_FACTS[k]}</td>
                <Cell f={c[k]} />
              </tr>
            ))}
            <tr>
              <th scope="row">Best for</th>
              <td className="vs__us">Getting a PDF, image, video or text job done in seconds, privately, without signing up.</td>
              <td>{c.bestFor}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <section className="vs__sec" aria-labelledby="edge">
        <h2 id="edge">Where UNFCK is stronger than {c.name}</h2>
        <ul className="vs__cards">
          {c.unfckEdge.map((e) => (
            <li key={e}>{e}</li>
          ))}
        </ul>
      </section>

      <section className="vs__sec" aria-labelledby="them">
        <h2 id="them">When {c.name} is the better pick</h2>
        <p>{c.chooseThem}</p>
        <p>
          <Link prefetch={false} href={`/alternatives/${c.slug}`} className="ulink">
            See every {c.name} alternative
          </Link>
        </p>
      </section>

      <section className="vs__sec" aria-labelledby="tools">
        <h2 id="tools">Do it with UNFCK, free</h2>
        <ul className="vs__tools">
          {c.tools
            .map((id) => TOOL_MAP[id])
            .filter(Boolean)
            .map((t) => (
              <li key={t.id}>
                <Link prefetch={false} href={`/tools/${t.id}`}>
                  <b>{t.name}</b>
                  <span>{t.description}</span>
                  <I.arrow size={18} />
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <section className="vs__sec" aria-labelledby="faq">
        <h2 id="faq">Questions</h2>
        <dl className="vs__faq">
          {faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="vs__sec" aria-labelledby="more">
        <h2 id="more">More comparisons</h2>
        <ul className="vs__pills">
          {others.map((o) => (
            <li key={o.slug}>
              <Link href={`/compare/unfck-vs-${o.slug}`}>UNFCK vs {o.name}</Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="vs__note">
        What this page says about {c.name} comes from its own website, checked in {FACTS_CHECKED_LABEL}. Plans change, so check{" "}
        <a href={c.url} target="_blank" rel="nofollow noopener">
          {c.url.replace(/^https?:\/\/(www\.)?/, "")}
        </a>{" "}
        before you decide. Spotted something out of date? <Link href="/contact">Tell us</Link>.
      </p>
    </article>
  );
}
