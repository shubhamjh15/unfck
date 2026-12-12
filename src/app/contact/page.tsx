import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE } from "@/config/site";
import { I } from "@/components/icons";

const DESC = "Report a bug, suggest a new tool or ask about sponsoring UNFCK. Every message is read by a person, and every tool comes with a template.";
export const metadata: Metadata = pageMeta({ title: "Contact UNFCK: bugs, tool ideas and sponsorship", description: DESC, path: "/contact" });

const bug = `mailto:${SITE.email}?subject=${encodeURIComponent("Bug report")}&body=${encodeURIComponent("Tool:\nWhat I did:\nWhat happened:\nWhat I expected:\nBrowser and device:\n\n(Please don't attach private files.)")}`;
const idea = `mailto:${SITE.email}?subject=${encodeURIComponent("Tool suggestion")}&body=${encodeURIComponent("The tool I want:\nWhat I'd use it for:\nWhere I currently pay for it (if anywhere):")}`;

export default function Contact() {
  return (
    <InfoPage schema={{ type: "ContactPage", name: "Contact UNFCK", path: "/contact", description: DESC }} crumb="Contact" title="Contact" lede="Found a bug, want a tool that doesn't exist yet, or want to sponsor? We read everything.">
      <ul className="info__rows">
        <li>
          <a href={bug}>
            <b>Report a bug</b>
            <span>Tell us the tool, what you did and what happened. Opens your email app with a template.</span>
            <I.arrow size={18} />
          </a>
        </li>
        <li>
          <a href={idea}>
            <b>Suggest a tool</b>
            <span>Paying for something basic? Tell us and we&apos;ll try to build it, free.</span>
            <I.arrow size={18} />
          </a>
        </li>
        <li>
          <a href="/sponsor">
            <b>Sponsorship</b>
            <span>A plain footer credit on every page. How it works and how to start.</span>
            <I.arrow size={18} />
          </a>
        </li>
        {SITE.repoUrl && (
          <li>
            <a href={`${SITE.repoUrl}/issues`}>
              <b>GitHub issues</b>
              <span>The public bug tracker, if you prefer.</span>
              <I.arrow size={18} />
            </a>
          </li>
        )}
      </ul>
      <h2>What makes a bug report easy to fix</h2>
      <ul>
        <li>The tool&apos;s name or link, and the browser and device you used (for example Chrome on Windows, or Safari on iPhone).</li>
        <li>What you did, step by step, what happened, and what you expected instead.</li>
        <li>The file type and roughly how big it was. Describe it rather than attaching it: a similar public file is just as useful.</li>
        <li>Any error message the tool showed, copied word for word.</li>
      </ul>
      <h2>How tool requests are chosen</h2>
      <p>
        Requests for things people currently pay for, or that sites lock behind sign-ups, come first. A tool is only added when it can run entirely in the browser, so suggestions that would need a server to process your files are noted but not built.
      </p>
      <p>
        Or write to <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. Please never email private files: we don&apos;t need them, and tools work without them leaving your device.
      </p>
    </InfoPage>
  );
}
