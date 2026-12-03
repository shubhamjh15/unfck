import type { Metadata } from "next";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE } from "@/config/site";

export const metadata: Metadata = { title: "Contact", description: "Report a bug, suggest a tool or ask about sponsorship.", alternates: { canonical: "/contact" } };

const bug = `mailto:${SITE.email}?subject=${encodeURIComponent("Bug report")}&body=${encodeURIComponent("Tool:\nWhat I did:\nWhat happened:\nWhat I expected:\nBrowser and device:\n\n(Please don't attach private files.)")}`;
const idea = `mailto:${SITE.email}?subject=${encodeURIComponent("Tool suggestion")}&body=${encodeURIComponent("The tool I want:\nWhat I'd use it for:\nWhere I currently pay for it (if anywhere):")}`;

export default function Contact() {
  return (
    <InfoPage crumb="Contact" title="Contact" lede="Found a bug, want a tool that doesn't exist yet, or want to sponsor? We read everything.">
      <div className="info__cards">
        <a className="info__card" href={bug}>
          <b>Report a bug</b>
          <span>Tell us the tool, what you did and what happened. Opens your email app with a template.</span>
        </a>
        <a className="info__card" href={idea}>
          <b>Suggest a tool</b>
          <span>Paying for something basic? Tell us and we&apos;ll try to build it free.</span>
        </a>
        <a className="info__card" href={`mailto:${SITE.sponsorEmail}`}>
          <b>Sponsorship</b>
          <span>Reach people getting real work done, with one quiet, clearly labelled slot.</span>
        </a>
        {SITE.repoUrl && (
          <a className="info__card" href={`${SITE.repoUrl}/issues`}>
            <b>GitHub issues</b>
            <span>Public bug tracker, if you prefer.</span>
          </a>
        )}
      </div>
      <p>
        Or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Please never email private files: we don&apos;t need them, and tools work without them leaving your device.
      </p>
    </InfoPage>
  );
}
