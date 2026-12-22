import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { ClearData } from "@/components/shell/ClearData";
import { InfoPage } from "@/components/shell/InfoPage";

const DESC = "UNFCK processes files inside your browser, so nothing is uploaded or stored on a server. Here's exactly what is kept on your device, and why.";
export const metadata: Metadata = pageMeta({ title: "Privacy policy: your files never leave your device", description: DESC, path: "/privacy" });

const STORED: [string, string][] = [
  ["Saved and recently used tools", "Tool names only, so the search palette and the tools list can show them."],
  ["Ruler calibration and Pomodoro settings", "Only after you save or change them."],
  ["Invoice drafts and your business details", "Only if you turn on autosave or press \u201cRemember my details\u201d."],
  ["Saved signatures, colour palettes, whiteboard", "Only when you choose to keep them (each has its own switch)."],
];

export default function Privacy() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Privacy policy", path: "/privacy", description: DESC }} crumb="Privacy" title="Privacy" lede="Short version: your files and everything you type stay on your device. There is no server that could receive them.">
      <h2>Your files</h2>
      <p>Files are opened by your browser and processed inside the page. Nothing you drop, paste or type is uploaded, stored or logged by UNFCK. Results are created in memory and handed to you as downloads; closing the tab discards everything.</p>
      <h2>Network requests</h2>
      <p>Tools load their own code when you first open them. Video tools also download the FFmpeg engine (about 31 MB) from the jsDelivr CDN the first time; it&apos;s a program download and none of your data is sent with it.</p>
      <h2 id="check">Check it yourself</h2>
      <p>You don&apos;t have to take our word for it. Two ways to see that a file stays with you:</p>
      <ol>
        <li>
          <strong>Watch the traffic.</strong> On a computer, press F12, open the Network tab, then run a tool on a file. You&apos;ll see the page and its code load. You won&apos;t see a request that carries your file.
        </li>
        <li>
          <strong>Go offline.</strong> Open a tool such as <a href="/tools/image-compressor">Compress Image</a> or <a href="/tools/merge-pdf">Merge PDF</a>, wait a few seconds, turn off your Wi-Fi, then use it. It still works, because the work happens in your browser.
        </li>
      </ol>
      <h2>Microphone, camera and screen</h2>
      <p>Device tests and recorders ask only after you press start, through your browser&apos;s permission prompt. Audio and video stay in the page and stop when you stop or leave. Recordings exist only in memory until you download them.</p>
      <h2>What&apos;s stored on your device</h2>
      <p>Only small preferences, in your browser&apos;s local storage, never sent anywhere:</p>
      <dl className="info__dl">
        {STORED.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <ClearData />
      <h2>Tracking and ads</h2>
      <p>No advertising trackers, no fingerprinting, no cross-site cookies. Sponsors are plain links and never receive information about you or your files.</p>
      <h2>Visitor statistics</h2>
      <p>
        To know which tools people use, we count page views with Cloudflare Web Analytics. It sets no cookies, stores no personal data and doesn&apos;t follow you across sites: we see totals like &ldquo;Merge PDF was opened 1,200 times this week&rdquo;, the country and the site that sent the visit. Each page load sends a small timing report (about 1&nbsp;KB) to Cloudflare. It never contains your files or anything you type into a tool.
      </p>
      <h2>Browser extension</h2>
      <p>
        The UNFCK browser extension searches the tool list and opens tools on unfck.site. It has no access to the pages you visit, collects no data and makes no network requests of its own. The only thing it keeps is the list of your last five tools, in the extension&apos;s local storage on your device. The right-click item reads only the address of the link or file you clicked, to pick the matching tools, and sends it nowhere.
      </p>
    </InfoPage>
  );
}
