import Link from "next/link";
import { I } from "@/components/icons";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSOR_SLOTS } from "@/config/sponsors";

/** Sponsor grid + coffee card for the dashboard home. Clearly labelled; links only. */
export function Sponsors() {
  return (
    <section className="dsec" aria-labelledby="sp">
      <div className="dsec__head">
        <h2 id="sp">Kept free by</h2>
        <Link href="/support#sponsor" className="dsec__more">
          Sponsor UNFCK →
        </Link>
      </div>
      <div className="spgrid">
        <a className="spcoffee" href={supportHref()} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
          <span className="spcoffee__icon">
            <I.coffee size={22} />
          </span>
          <b>{SITE.supportLabel}</b>
          <span>No ads tracking you, no paywalls. If this saved you a subscription, a coffee keeps it running.</span>
        </a>
        {SPONSOR_SLOTS.map((s, k) =>
          s ? (
            <a key={k} className="spslot" href={s.url} target="_blank" rel="sponsored noopener">
              <span className="spslot__logo">{s.logo ? <img src={s.logo} alt="" width={36} height={36} /> : s.name[0]}</span>
              <b>
                {s.name} <I.arrowUpRight size={14} />
              </b>
              <span>{s.tagline}</span>
              <em>Sponsor</em>
            </a>
          ) : (
            <Link key={k} className="spslot spslot--open" href="/support#sponsor">
              <span className="spslot__logo">
                <I.plus size={18} />
              </span>
              <b>Your brand here</b>
              <span>One quiet slot, seen by people getting work done.</span>
              <em>Open slot</em>
            </Link>
          ),
        )}
      </div>
    </section>
  );
}
