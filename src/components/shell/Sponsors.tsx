import Link from "next/link";
import { CoffeeCup } from "@/components/brand/CoffeeCup";
import { Ink } from "@/components/brand/Ink";
import { SITE, supportExternal, supportHref } from "@/config/site";
const DM = { href: SITE.sponsorLinkedIn, target: "_blank", rel: "noopener" } as const;
import { SPONSOR_SLOTS, STANDARD_SLOTS } from "@/config/sponsors";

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
    <a className="flyer flyer--open paper" {...DM} aria-label="Sponsor UNFCK: message the founder on LinkedIn" style={{ ["--tilt" as string]: `${tilt}deg` }}>
      <span className="tape flyer__tape" aria-hidden="true" />
      <span className="flyer__kicker">Sponsor wanted</span>
      <b className="flyer__h">This spot keeps {total} tools free.</b>
      <span className="flyer__mark marker">DM me to claim it →</span>
      <span className="flyer__tabs" aria-hidden="true">
        {Array.from({ length: TABS }, (_, i) => (
          <i key={i} data-gone={i === (k * 2 + 1) % TABS}>
            unfck.site/support
          </i>
        ))}
      </span>
    </a>
  );
}

/** Standard slot: a perforated admission ticket. */
function Ticket({ k }: { k: number }) {
  const s = STANDARD_SLOTS[k];
  const no = String(k + 4).padStart(2, "0");
  const inner = (
    <>
      <span className="tkt__stub" aria-hidden="true">
        <b>{no}</b>
        <i>SLOT</i>
      </span>
      <span className="tkt__body">
        {s ? (
          <>
            <b className="tkt__name">{s.name}</b>
            <span className="tkt__line">{s.tagline}</span>
          </>
        ) : (
          <>
            <b className="tkt__name">Your logo here</b>
            <span className="tkt__line">One line, one link. DM me on LinkedIn to claim it.</span>
          </>
        )}
        <span className="tkt__tag">{s ? "Sponsor" : "Standard · open"}</span>
      </span>
    </>
  );
  return s ? (
    <a className="tkt" href={s.url} target="_blank" rel="sponsored noopener">
      {inner}
    </a>
  ) : (
    <a className="tkt tkt--open" {...DM} aria-label="Sponsor UNFCK: message the founder on LinkedIn">
      {inner}
    </a>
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
      <p className="wall__cta">
        Want a slot? <a {...DM}>Message me on LinkedIn</a> or email <a href={`mailto:${SITE.sponsorEmail}`}>{SITE.sponsorEmail}</a>. I reply personally, usually within a day.
      </p>
      <div className="wall__row" aria-label="Standard sponsor slots">
        {STANDARD_SLOTS.map((_, k) => (
          <Ticket key={k} k={k} />
        ))}
      </div>
    </section>
  );
}
