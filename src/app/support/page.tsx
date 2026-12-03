import type { Metadata } from "next";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSOR_SLOTS } from "@/config/sponsors";

export const metadata: Metadata = { title: "Support UNFCK", description: "Keep UNFCK free: buy a coffee or sponsor a quiet, clearly labelled slot.", alternates: { canonical: "/support" } };

export default function Support() {
  const open = SPONSOR_SLOTS.filter((s) => !s).length;
  return (
    <InfoPage crumb="Support" title="Keep it free." lede="No paywalls, no ads tracking you, no accounts. That works because people who find it useful chip in.">
      <h2>Buy a coffee</h2>
      <p>If a tool saved you a subscription or an afternoon, a coffee helps cover hosting and the time spent building and testing new tools.</p>
      {supportExternal() ? (
        <p>
          <a className="btn btn--primary" href={supportHref()} target="_blank" rel="noopener">
            {SITE.supportLabel}
          </a>
        </p>
      ) : (
        <p className="info__note">The donation link is being set up. In the meantime, sharing UNFCK with someone who&apos;s paying for basic tools helps just as much.</p>
      )}
      <h2 id="sponsor">Sponsor a slot</h2>
      <p>
        The dashboard has {SPONSOR_SLOTS.length} sponsor slots{open ? ` (${open} open)` : ""}. They&apos;re small, labelled &ldquo;Sponsor&rdquo;, never placed between someone and their tool, and they&apos;re plain links: sponsors receive no data about visitors, and we don&apos;t track clicks.
      </p>
      <p>Good fits are products people genuinely use for work: design, writing, developer and productivity tools. We don&apos;t accept gambling, crypto schemes, or anything that would feel like a trap.</p>
      <p>
        <a className="btn btn--ghost" href={`mailto:${SITE.sponsorEmail}?subject=${encodeURIComponent("Sponsoring UNFCK")}`}>
          Email {SITE.sponsorEmail}
        </a>
      </p>
      <h2>Other ways to help</h2>
      <ul>
        <li>Tell a friend who&apos;s paying for a PDF or image tool.</li>
        <li>Report bugs and suggest tools on the contact page.</li>
        {SITE.repoUrl && (
          <li>
            Star or contribute on <a href={SITE.repoUrl}>GitHub</a>.
          </li>
        )}
      </ul>
    </InfoPage>
  );
}
