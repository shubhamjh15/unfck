import Link from "next/link";
import { CoffeeCup } from "@/components/brand/CoffeeCup";
import { CoffeeButton } from "@/components/brand/CoffeeButton";
import { Ink } from "@/components/brand/Ink";
import { SITE, supportExternal, supportHref } from "@/config/site";
const DM = { href: SITE.sponsorLinkedIn, target: "_blank", rel: "noopener" } as const;
import { SPONSOR_SLOTS, STANDARD_SLOTS } from "@/config/sponsors";

/**
 * The sponsor wall under the tools on the dashboard: a tip-jar coffee card and a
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

/**
 * Under the tool shelves on the dashboard: three premium sponsor posters and the
 * tip jar. Clearly labelled, plain links, no tracking, never inside a tool.
 */
const PITCH = [
  ["Your brand, beside the whole toolbox.", (n: number) => `On the page that lists all ${n} tools. One logo, one line, one link.`],
  ["Next to every PDF, image and video tool.", () => "Shown on the dashboard people start from. Clearly labelled, never in the way."],
  ["One logo. One line. No tracking.", () => "A plain link: no scripts, no cookies, no pixels. Your brand next to a tool people trust."],
] as const;

export function SponsorStage({ total }: { total: number }) {
  return (
    <section className="stage" aria-labelledby="stage-h">
      <header className="stage__head">
        <h2 id="stage-h">Kept free by</h2>
        <p>
          No paywall, no daily limit, no upload queue. These slots pay for that. <a {...DM}>Put your brand here →</a>
        </p>
      </header>
      <div className="stage__board">
        {SPONSOR_SLOTS.map((s, k) => {
          const no = String(k + 1).padStart(2, "0");
          return s ? (
            <a key={k} className="poster" href={s.url} target="_blank" rel="sponsored noopener">
              <span className="poster__top">
                <span>Sponsor</span>
                <span>{no}</span>
              </span>
              <span className="poster__logo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {s.logo ? <img src={s.logo} alt="" width={88} height={88} /> : s.name[0]}
              </span>
              <b className="poster__h">{s.name}</b>
              <span className="poster__p">{s.tagline}</span>
              <span className="poster__cta">Visit {s.name} →</span>
            </a>
          ) : (
            <a key={k} className="poster poster--open" {...DM} aria-label={`Premium sponsor slot ${no} is open: message the founder on LinkedIn`}>
              <span className="poster__top">
                <span>Premium slot</span>
                <span>{no}</span>
              </span>
              <span className="poster__logo" aria-hidden="true">
                <span>Your
                  <br />
                  logo</span>
              </span>
              <b className="poster__h">{PITCH[k % 3][0]}</b>
              <span className="poster__p">{PITCH[k % 3][1](total)}</span>
              <span className="poster__cta">Claim slot {no} →</span>
            </a>
          );
        })}
        <a className="poster poster--tip paper" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          <span className="poster__top">
            <span>Tip jar</span>
            <span>☕</span>
          </span>
          <CoffeeCup className="poster__cup" />
          <b className="poster__h">Saved you a subscription?</b>
          <span className="poster__p">A coffee keeps all {total} tools free for everyone.</span>
          <CoffeeButton as="span" className="poster__bmc" />
        </a>
      </div>
      <div className="stage__std">
        <p className="stage__label">
          Standard slots · <a {...DM}>Message me on LinkedIn</a> or <a href={`mailto:${SITE.sponsorEmail}`}>{SITE.sponsorEmail}</a>
        </p>
        <div className="wall__row" aria-label="Standard sponsor slots">
          {STANDARD_SLOTS.map((_, k) => (
            <Ticket key={k} k={k} />
          ))}
        </div>
      </div>
      <p className="stage__fine">Sponsors are plain links. They never see your files and never appear inside a tool.</p>
    </section>
  );
}

/** Standard slots: a slim row of tickets at the foot of the dashboard. */
export function SponsorTickets() {
  return (
    <section className="dsec tix" aria-labelledby="tx">
      <div className="dsec__head">
        <h2 id="tx">Also keeping it free</h2>
        <span className="dsec__note">
          Want a slot? <a {...DM}>Message me on LinkedIn</a> or email <a href={`mailto:${SITE.sponsorEmail}`}>{SITE.sponsorEmail}</a>.
        </span>
      </div>
      <div className="wall__row" aria-label="Standard sponsor slots">
        {STANDARD_SLOTS.map((_, k) => (
          <Ticket key={k} k={k} />
        ))}
      </div>
    </section>
  );
}
