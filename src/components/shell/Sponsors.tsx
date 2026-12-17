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

/**
 * The first fold of the dashboard: three premium sponsor posters and the
 * tip jar. Clearly labelled, plain links, no tracking, never inside a tool.
 */
const PITCH = [
  ["Your brand, first thing on the page.", (n: number) => `Above all ${n} tools. One logo, one line, one link.`],
  ["Sit above every PDF, image and video tool.", () => "Shown on the dashboard people start from. Clearly labelled, never in the way."],
  ["One logo. One line. No tracking.", () => "A plain link: no scripts, no cookies, no pixels. Your brand next to a tool people trust."],
] as const;

/**
 * "Kept free by" at the top of the dashboard (V3, DESIGN-PLAN §16): one panel, two parts.
 * Left, the sponsor billboard: the real sponsors when there are any, otherwise the pitch and an honest
 * count of open slots. Right, the tip jar. No placeholder logo boxes. Plain links, no tracking.
 */
export function SponsorStage({ total }: { total: number }) {
  const tip = { href: supportHref(), ...(supportExternal() ? { target: "_blank", rel: "noopener" } : {}) };
  const taken = SPONSOR_SLOTS.filter(Boolean).length;
  const open = SPONSOR_SLOTS.length - taken;
  return (
    <section className="kf" aria-labelledby="kf-h">
      <div className="kf__board">
        <p className="kf__k" id="kf-h">
          Kept free by
        </p>
        {taken > 0 ? (
          <ul className="kf__sponsors">
            {SPONSOR_SLOTS.filter((s): s is NonNullable<typeof s> => !!s).map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="sponsored noopener">
                  <span className="kf__logo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    {s.logo ? <img src={s.logo} alt="" width={36} height={36} /> : s.name[0]}
                  </span>
                  <span>
                    <b>{s.name}</b>
                    <span>{s.tagline}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <>
            <h2 className="kf__h">Put your brand above {total} tools.</h2>
            <p className="kf__p">One logo and one line, seen first by people with a job to do. A plain link: no scripts, no cookies, no tracking, and never inside a tool.</p>
          </>
        )}
        <div className="kf__acts">
          {open > 0 && (
            <a className="kf__btn" {...DM}>
              Sponsor UNFCK
            </a>
          )}
          <span className="kf__slots">
            <span className="kf__pips" aria-hidden="true">
              {SPONSOR_SLOTS.map((s, k) => (
                <i key={k} data-on={!!s || undefined} />
              ))}
            </span>
            {open > 0 ? `${open} of ${SPONSOR_SLOTS.length} premium slots open` : "All premium slots taken"}
          </span>
          <a className="kf__mail" href={`mailto:${SITE.sponsorEmail}`}>
            {SITE.sponsorEmail}
          </a>
        </div>
      </div>
      <a className="kf__tip" {...tip}>
        <CoffeeCup className="kf__cup" />
        <span className="kf__tiptxt">
          <b>Saved you a subscription?</b>
          <span>A coffee keeps all {total} tools free for everyone.</span>
        </span>
        <span className="kf__bmc">{SITE.supportLabel}</span>
      </a>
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
