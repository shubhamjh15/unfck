import Link from "next/link";
import { I } from "@/components/icons";
import { Marks } from "@/components/v2/Marks";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSOR_SLOTS, STANDARD_SLOTS, type Sponsor } from "@/config/sponsors";
import "@/app/v2/sponsors.css";

const DM = { href: SITE.sponsorLinkedIn, target: "_blank", rel: "noopener" } as const;
const ext = (url: string) => ({ href: url, target: "_blank", rel: "sponsored noopener" });

/** One premium slot: a real sponsor, or an open slot that says exactly what it is. */
function Premium({ s, k, total }: { s: Sponsor | null; k: number; total: number }) {
  if (s)
    return (
      <a className="spx spx--on" {...ext(s.url)}>
        <span className="spx__tag label">Sponsor</span>
        <span className="spx__logo" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {s.logo ? <img src={s.logo} alt="" width={48} height={48} /> : s.name[0]}
        </span>
        <b className="spx__name">{s.name}</b>
        <span className="spx__line">{s.tagline}</span>
        <I.arrowUpRight size={18} className="spx__go" />
      </a>
    );
  return (
    <a className="spx spx--open" {...DM} aria-label={`Open sponsor slot ${k + 1}: message the founder on LinkedIn`}>
      <span className="spx__tag label">Slot {String(k + 1).padStart(2, "0")} · open</span>
      <b className="spx__name">Your name here.</b>
      <span className="spx__line">This slot keeps {total} tools free for everyone. One line, one link, no tracking.</span>
      <span className="spx__cta">
        Claim it <I.arrow size={16} />
      </span>
    </a>
  );
}

/** The tip jar: the other way the site stays free. */
function Tip({ total }: { total: number }) {
  return (
    <div className="spx spx--tip">
      <span className="spx__tag label">Tip jar</span>
      <b className="spx__name">Buy me a coffee.</b>
      <span className="spx__line">If a tool here saved you a subscription, a coffee keeps all {total} free.</span>
      <a className="btn btn--primary btn--sm spx__btn" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
        {SITE.supportLabel}
      </a>
    </div>
  );
}

/**
 * "Kept free by": the sponsor wall. Plain links, clearly labelled, never inside a tool.
 * `full` (dashboard) adds the standard slot row; `band` (home) is the premium row only.
 */
export function SponsorWall({ total, variant = "full", headingId = "kept-free" }: { total: number; variant?: "full" | "band"; headingId?: string }) {
  return (
    <section className={`spw spw--${variant}`} aria-labelledby={headingId}>
      <header className="spw__head">
        <h2 className="spw__h" id={headingId}>
          Kept free by
        </h2>
        <p className="spw__note">
          The only ads on UNFCK. Plain links: no trackers, no pop-ups, never inside a tool. <Link href="/sponsor">How sponsoring works</Link>
        </p>
      </header>
      <Marks className="spw__board" live>
        <Tip total={total} />
        {SPONSOR_SLOTS.map((s, k) => (
          <Premium key={k} s={s} k={k} total={total} />
        ))}
      </Marks>
      {variant === "full" && (
        <ul className="spw__row" aria-label="Standard sponsor slots">
          {STANDARD_SLOTS.map((s, k) => (
            <li key={k}>
              {s ? (
                <a className="sps sps--on" {...ext(s.url)}>
                  <span className="label">Sponsor</span>
                  <b>{s.name}</b>
                  <span>{s.tagline}</span>
                </a>
              ) : (
                <a className="sps" {...DM} aria-label={`Open standard slot ${k + 4}: message the founder on LinkedIn`}>
                  <span className="label">Slot {String(k + 4).padStart(2, "0")} · open</span>
                  <b>Your logo here</b>
                </a>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

/** A single quiet slot for the tool guide's side column. Rotates through the premium slots by tool. */
export function SponsorNote({ seed, total }: { seed: number; total: number }) {
  const k = seed % SPONSOR_SLOTS.length;
  const s = SPONSOR_SLOTS[k];
  // no placeholder ads (V3 §16): the rail stays empty until a real sponsor fills the slot
  if (!s) return null;
  return (
    <aside className="spn" aria-label="Sponsor">
      <span className="label">{s ? "Sponsor" : "Kept free by"}</span>
      {s ? (
        <a {...ext(s.url)} className="spn__link">
          <b>{s.name}</b>
          <span>{s.tagline}</span>
        </a>
      ) : (
        <a {...DM} className="spn__link">
          <b>Your name here.</b>
          <span>This slot keeps {total} tools free. Claim it.</span>
        </a>
      )}
      <a className="spn__tip" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
        or {SITE.supportLabel.toLowerCase()}
      </a>
    </aside>
  );
}
