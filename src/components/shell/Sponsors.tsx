import Link from "next/link";
import { CoffeeCup } from "@/components/brand/CoffeeCup";
import { Ink } from "@/components/brand/Ink";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSOR_SLOTS } from "@/config/sponsors";

/**
 * The sponsor wall at the top of the dashboard: a tip-jar coffee card and a
 * row of street flyers. Open slots are "sponsor wanted" posters with tear-off
 * tabs; real sponsors get the same poster with their name. Links only: no
 * tracking, no scripts, never between a user and their tool.
 */
const TABS = 6;

function Flyer({ k, total }: { k: number; total: number }) {
  const s = SPONSOR_SLOTS[k];
  const tilt = [-1.6, 1.2, -0.6][k % 3];
  if (s)
    return (
      <a className="flyer paper" href={s.url} target="_blank" rel="sponsored noopener" style={{ ["--tilt" as string]: `${tilt}deg` }}>
        <span className="tape flyer__tape" aria-hidden="true" />
        <span className="flyer__kicker">Kept free by</span>
        <span className="flyer__logo">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {s.logo ? <img src={s.logo} alt="" width={56} height={56} /> : s.name[0]}
        </span>
        <b className="flyer__name">{s.name}</b>
        <span className="flyer__line">{s.tagline}</span>
        <span className="stamp flyer__stamp">Sponsor</span>
      </a>
    );
  return (
    <Link className="flyer flyer--open paper" href="/support#sponsor" style={{ ["--tilt" as string]: `${tilt}deg` }}>
      <span className="tape flyer__tape" aria-hidden="true" />
      <span className="flyer__kicker">Sponsor wanted</span>
      <b className="flyer__h">This spot keeps {total} tools free.</b>
      <span className="flyer__mark marker">your brand here</span>
      <span className="flyer__tabs" aria-hidden="true">
        {Array.from({ length: TABS }, (_, i) => (
          <i key={i} data-gone={i === (k * 2 + 1) % TABS}>
            unfck.site/support
          </i>
        ))}
      </span>
    </Link>
  );
}

export function Sponsors({ total }: { total: number }) {
  return (
    <section className="wall" aria-labelledby="sp">
      <header className="wall__head">
        <h2 id="sp">Kept free by</h2>
        <p>The only ads you&apos;ll see here. Plain links: no trackers, no pop-ups, never inside a tool.</p>
      </header>
      <div className="wall__board">
        <div className="tip paper">
          <CoffeeCup className="tip__cup" />
          <div className="tip__body">
            <span className="tip__kicker">Tip jar</span>
            <b className="tip__h">Buy me a coffee.</b>
            <p className="tip__p">If a tool here saved you a subscription, a coffee keeps all {total} of them free for everyone.</p>
            <Ink href={supportHref()} external={supportExternal()} variant="dark" size="sm">
              {SITE.supportLabel} →
            </Ink>
          </div>
        </div>
        {SPONSOR_SLOTS.map((_, k) => (
          <Flyer key={k} k={k} total={total} />
        ))}
      </div>
    </section>
  );
}
