import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { I } from "@/components/icons";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { TOOLS } from "@/registry";

const DESC = "Help improve UNFCK by reporting a result we can reproduce, suggesting a missing feature, sharing a useful tool or sponsoring the site.";
export const metadata: Metadata = pageMeta({ title: `Support UNFCK: keep ${TOOLS.length} free tools free`, description: DESC, path: "/support" });

export default function Support() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Support UNFCK", path: "/support", description: DESC }} crumb="Support" title="Support UNFCK" lede="Share a tool that solved a problem, report a mistake or contribute to the cost of running the site.">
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
        Companies can support the site through labelled placements on the dashboard, home page and beside tool guides. <Link href="/sponsor">How sponsoring works</Link>.
      </p>
      <h2>Report a result we can reproduce</h2>
      <p>Tell us which tool you opened, which settings you used, what you expected and what happened instead. Include your browser and device if the problem appears only on one screen.</p>
      <p>Try a sample file first. For example, if <Link href="/tools/pdf-to-excel">PDF to Excel</Link> loses a leading zero, mention the sample order and cell A2. That lets us investigate without seeing a real statement or invoice.</p>
      <p>For a calculation, include a small invented example. In <Link href="/tools/count-occurrences">Count Occurrences</Link>, the words “cat” and “category” give different totals depending on the whole-word setting. Including that setting makes the difference easy to check.</p>
      <p>Keep passwords, signatures, financial records and personal documents out of bug reports. Use made-up data or a cropped screenshot with private details removed.</p>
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
