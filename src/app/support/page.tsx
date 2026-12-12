import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { I } from "@/components/icons";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { TOOLS } from "@/registry";

const DESC = "Keep UNFCK free for everyone: buy a coffee, sponsor the site with a plain footer credit, or tell someone who is paying for basic tools.";
export const metadata: Metadata = pageMeta({ title: `Support UNFCK: keep ${TOOLS.length} free tools free`, description: DESC, path: "/support" });

export default function Support() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Support UNFCK", path: "/support", description: DESC }} crumb="Support" title="Keep it free." lede="No paywalls, no accounts, no trackers. That works because the people who find it useful chip in.">
      <h2>Buy me a coffee</h2>
      <p>If a tool saved you a subscription or an afternoon, a coffee covers hosting and the hours that go into building and testing new tools.</p>
      <div className="info__acts">
        {supportExternal() ? (
          <a className="btn btn--primary btn--lg" href={supportHref()} target="_blank" rel="noopener">
            {SITE.supportLabel} <I.arrowUpRight size={18} />
          </a>
        ) : (
          <p>The tip link is being set up. Sharing UNFCK with someone who pays for basic tools helps just as much.</p>
        )}
      </div>
      <h2>Sponsor UNFCK</h2>
      <p>
        Companies can sponsor the site in return for a plain, labelled credit in the footer of every page. <Link href="/sponsor">How sponsoring works</Link>.
      </p>
      <h2>Other ways to help</h2>
      <ul>
        <li>Tell a friend who is paying for a PDF or image tool.</li>
        <li>
          Report bugs and suggest tools on the <Link href="/contact">contact page</Link>.
        </li>
        {SITE.repoUrl && (
          <li>
            Star or contribute on <a href={SITE.repoUrl}>GitHub</a>.
          </li>
        )}
      </ul>
    </InfoPage>
  );
}
