import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { I } from "@/components/icons";
import { InfoPage } from "@/components/shell/InfoPage";
import { ADS } from "@/config/ads";
import { SITE } from "@/config/site";
import { SPONSORS } from "@/config/sponsors";
import { TOOLS } from "@/registry";

const DESC = `Sponsor UNFCK: clearly labelled slots on the dashboard, the home page and all ${TOOLS.length} free tool pages. ${ADS.live ? "Plain links, no pop-ups, no visitor data." : "No tracking, no pop-ups, no visitor data."}`;
export const metadata: Metadata = pageMeta({ title: "Sponsor UNFCK: a quiet credit on every page", description: DESC, path: "/sponsor" });

export default function Sponsor() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Sponsor UNFCK", path: "/sponsor", description: DESC }} crumb="Sponsor" title="Sponsor UNFCK." lede={`Clearly labelled slots on the dashboard, the home page and beside all ${TOOLS.length} tool guides, seen by people in the middle of real work.`}>
      {SPONSORS.length > 0 && (
        <>
          <h2>Current sponsors</h2>
          <ul className="info__rows">
            {SPONSORS.map((s) => (
              <li key={s.url}>
                <a href={s.url} rel="sponsored noopener" target="_blank">
                  <b>{s.name}</b>
                  <span>{s.tagline}</span>
                  <I.arrowUpRight size={18} />
                </a>
              </li>
            ))}
          </ul>
        </>
      )}
      <h2>What you get</h2>
      <ul>
        <li>
          <strong>Premium (3 slots):</strong> your name, logo and one line on the dashboard, on the home page and beside the guide on every tool page, plus a footer credit on every page.
        </li>
        <li>
          <strong>Standard (6 slots):</strong> your name and one line in the row under the premium slots on the dashboard, plus a listing on this page.
        </li>
        <li>Nothing that gets between someone and their tool: no pop-ups, no banners inside a workspace, no autoplay.</li>
      </ul>
      <h2>What you don&rsquo;t get</h2>
      <p>Any data about visitors. Sponsor links are plain links with no tracking parameters added by UNFCK, and the only statistics we keep are cookieless page-view totals from Cloudflare Web Analytics, which are never shared. Visitors&rsquo; files never leave their devices, including on pages that carry your credit.</p>
      <h2>Who fits</h2>
      <p>Products people use for work: design, writing, developer and productivity tools, hosting, and services for small businesses. Gambling, crypto schemes and anything that would feel like a trap are turned down.</p>
      <h2>How to start</h2>
      <p>Sponsorships are agreed personally. Message {SITE.founder.name} on LinkedIn or by email with your company, the line you would like shown, and how long you would like to run.</p>
      <div className="info__acts">
        <a className="btn btn--primary btn--lg" href={SITE.sponsorLinkedIn} target="_blank" rel="noopener">
          Message on LinkedIn <I.arrowUpRight size={18} />
        </a>
        <a className="btn btn--ghost btn--lg" href={`mailto:${SITE.sponsorEmail}?subject=${encodeURIComponent("Sponsoring UNFCK")}`}>
          Email {SITE.sponsorEmail}
        </a>
      </div>
    </InfoPage>
  );
}
