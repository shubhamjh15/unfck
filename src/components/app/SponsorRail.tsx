import Link from "next/link";
import { I } from "@/components/icons";
import { SPONSOR_SLOTS } from "@/config/sponsors";
import { SITE, supportExternal, supportHref } from "@/config/site";

/**
 * Sponsors + support. Clearly labelled, never between a user and their tool.
 * Empty slots invite sponsors instead of showing fake brands.
 */
export function SponsorRail({ compact = false }: { compact?: boolean }) {
  const slots = compact ? SPONSOR_SLOTS.slice(0, 1) : SPONSOR_SLOTS;
  return (
    <aside className="side" aria-label="Sponsors and support">
      <div className="coffee">
        <h3>Kept free by people, not paywalls.</h3>
        <p>No ads tracking you, no accounts, no limits. If UNFCK saved you a subscription, a coffee keeps the lights on.</p>
        <a className="btn btn--sm" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          <I.coffee size={16} /> {SITE.supportLabel}
        </a>
      </div>
      <div className="side__label">
        <span className="label">Sponsors</span>
        <Link href="/support#sponsor">What's this?</Link>
      </div>
      <div className="slots">
        {slots.map((s, k) =>
          s ? (
            <a key={k} className="slot" href={s.url} target="_blank" rel="sponsored noopener">
              <span className="slot__logo">{s.logo ? <img src={s.logo} alt="" width={40} height={40} /> : s.name[0]}</span>
              <span>
                <span className="slot__name">
                  {s.name} <I.arrowUpRight size={14} />
                </span>
                <span className="slot__tag">{s.tagline}</span>
              </span>
            </a>
          ) : (
            <Link key={k} className="slot slot--open" href="/support#sponsor">
              <span className="slot__logo">
                <I.plus size={16} />
              </span>
              <span>
                <span className="slot__name">Your brand here</span>
                <span className="slot__tag">Reach people who get things done. One quiet slot.</span>
              </span>
            </Link>
          ),
        )}
      </div>
      {!compact && <p className="side__note">Sponsors never see your files or what you do here. They're links, nothing more.</p>}
    </aside>
  );
}
