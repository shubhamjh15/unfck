import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { CoffeeCup } from "@/components/brand/CoffeeCup";
import { Ink } from "@/components/brand/Ink";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSOR_SLOTS, STANDARD_SLOTS } from "@/config/sponsors";
import { TOOLS } from "@/registry";

const DESC = "Keep UNFCK free for everyone: buy a coffee, or sponsor one quiet, clearly labelled slot that never tracks visitors.";
export const metadata: Metadata = pageMeta({ title: `Support UNFCK: keep ${TOOLS.length} free tools free`, description: DESC, path: "/support" });

export default function Support() {
  const open = SPONSOR_SLOTS.filter((s) => !s).length;
  return (
    <InfoPage schema={{ type: "WebPage", name: "Support UNFCK", path: "/support", description: DESC }} crumb="Support" title="Keep it free." lede="No paywalls, no ads tracking you, no accounts. That works because people who find it useful chip in.">
      <div className="tip tip--page paper">
        <CoffeeCup className="tip__cup" />
        <div className="tip__body">
          <span className="tip__kicker">Tip jar</span>
          <h2 className="tip__h">Buy me a coffee.</h2>
          <p className="tip__p">If a tool saved you a subscription or an afternoon, a coffee covers hosting and the time spent building and testing new tools.</p>
          {supportExternal() ? (
            <Ink href={supportHref()} external variant="dark">
              {SITE.supportLabel} →
            </Ink>
          ) : (
            <p className="tip__p">The donation link is being set up. Sharing UNFCK with someone who&apos;s paying for basic tools helps just as much.</p>
          )}
        </div>
      </div>
      <h2 id="sponsor">Sponsor a slot</h2>
      <p>
        The dashboard has {SPONSOR_SLOTS.length} premium poster slots in the first screen{open ? ` (${open} open)` : ""} and {STANDARD_SLOTS.length} standard ticket slots below them. They&apos;re small, labelled &ldquo;Sponsor&rdquo;, never placed between someone and their tool, and they&apos;re plain links: sponsors receive no data about visitors, and we don&apos;t track clicks.
      </p>
      <p>Good fits are products people genuinely use for work: design, writing, developer and productivity tools. We don&apos;t accept gambling, crypto schemes, or anything that would feel like a trap.</p>
      <p>
        <strong>Sponsorships are handled personally.</strong> The fastest way is to message me on LinkedIn; email works too. Tell me who you are, what you'd like the slot to say, and which tier (premium poster or standard ticket) you want.
      </p>
      <p style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        <Ink href={SITE.sponsorLinkedIn} external>
          DM me on LinkedIn
        </Ink>
        <Ink href={`mailto:${SITE.sponsorEmail}?subject=${encodeURIComponent("Sponsoring UNFCK")}`} variant="ghost">
          Email {SITE.sponsorEmail}
        </Ink>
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
