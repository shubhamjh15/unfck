import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { InfoPage } from "@/components/shell/InfoPage";

const DESC = "Plain-language terms for using UNFCK's free browser tools: what you can do, what we promise, and what we never do with your files.";
export const metadata: Metadata = pageMeta({ title: "Terms of use: simple, fair and free", description: DESC, path: "/terms" });

export default function Terms() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Terms of use", path: "/terms", description: DESC }} crumb="Terms" title="Terms of use" lede="Plain-language terms. Using the site means you agree to them.">
      <h2>Free to use</h2>
      <p>The tools are free for personal and commercial use, with no account and no usage limits. Please don&apos;t try to disrupt the site or use it to break the law.</p>
      <h2>Your files are yours</h2>
      <p>Files are processed on your device and never sent to us, so we claim no rights over them or over what you make. You&apos;re responsible for having the right to use the files you open.</p>
      <h2>No warranty</h2>
      <p>We test every tool carefully, but software can have bugs and browsers differ. The tools are provided &ldquo;as is&rdquo;, without warranty of any kind. Keep a copy of anything important before you edit it, and check important results (for example legal documents or financial calculations).</p>
      <h2>Liability</h2>
      <p>To the extent the law allows, UNFCK isn&apos;t liable for any loss arising from use of the site. Calculators give estimates for planning, not professional (financial, medical or legal) advice.</p>
      <h2>Sponsors and links</h2>
      <p>Sponsor credits are clearly labelled. We don&apos;t control other sites and aren&apos;t responsible for them.</p>
      <h2>Changes</h2>
      <p>We may update these terms; the current version is always on this page.</p>
    </InfoPage>
  );
}
