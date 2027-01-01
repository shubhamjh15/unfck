import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { AdChoice } from "@/components/v2/AdSlot";
import { ADS } from "@/config/ads";
import { ClearData } from "@/components/shell/ClearData";
import { InfoPage } from "@/components/shell/InfoPage";

const DESC = "UNFCK processes files inside your browser, so nothing is uploaded or stored on a server. Here's exactly what is kept on your device, and why.";
export const metadata: Metadata = pageMeta({ title: "Privacy policy: your files never leave your device", description: DESC, path: "/privacy" });

const STORED: [string, string][] = [
  ["Saved and recently used tools", "Tool identifiers and recent-use times let the search palette and tools list show your history. This list excludes your inputs."],
  ["Ruler calibration and Pomodoro settings", "Only after you save or change them."],
  ["Invoice drafts and your business details", "Only if you turn on autosave or press \u201cRemember my details\u201d."],
  ["Signatures and colour palettes", "The PDF editor can remember signatures when you turn that option on. Colour Studio saves swatches you choose to keep."],
  ...(ADS.live ? [["Your ad choice", "In Europe, whether you allowed ads, so we don\u2019t ask again. Until you close the tab, also whether you closed the corner ad."] as [string, string]] : []),
  ["Whiteboard", "Autosave starts on. Your board can still be here when you return in the same browser. Use the Autosave in this browser switch in the whiteboard to turn it off."],
];

export default function Privacy() {
  return (
    <InfoPage schema={{ type: "WebPage", name: "Privacy policy", path: "/privacy", description: DESC }} crumb="Privacy" title="Privacy" lede="UNFCK processes files in your browser. Some editors can keep drafts on this device. You can review those settings and clear saved data below.">
      <h2>Your files</h2>
      <p>The browser reads your input for local processing. UNFCK does not upload your input files for conversion. Closing the page releases its working memory. Downloads, items on the clipboard and locally saved drafts can remain after the tab closes.</p>
      <h2>Network requests</h2>
      <p>Tools download code and assets when needed. For example, video tools can fetch FFmpeg from jsDelivr and the portrait background remover can fetch model files from Hugging Face. Choosing a sample loads a file from this site. A download request exposes ordinary connection information such as the network address to the provider. The selected document or picture is processed locally.</p>
      <p>The homepage loads a score badge from VerifiedDR when you approach the listings. VerifiedDR receives ordinary connection information, including your IP address. The badge request omits the referring URL and does not include your files.</p>
      <h2 id="check">Check it yourself</h2>
      <p>You don&apos;t have to take our word for it. Two ways to see that a file stays with you:</p>
      <ol>
        <li>
          <strong>Watch the traffic.</strong> On a computer, press F12, open the Network tab, then run a tool on a file. You&apos;ll see the page and its code load. You won&apos;t see a request that carries your file.
        </li>
        <li>
          <strong>Repeat a conversion offline.</strong> Run the sample in <a href="/tools/image-compressor">Image Compressor</a> to load the components. Stay on the page, disconnect and run it again with a local test file. A new format or setting may still need an additional download.
        </li>
      </ol>
      <h2>Microphone, camera and screen</h2>
      <p>Device tests and recorders ask only after you press start, through your browser&apos;s permission prompt. Audio and video stay in the page and stop when you stop or leave. Recordings exist only in memory until you download them.</p>
      <h2>What&apos;s stored on your device</h2>
      <p>The site can keep these preferences and drafts in this browser. On a shared device, check the settings before you begin. Close other UNFCK tabs before clearing saved data so an open editor cannot save the draft again.</p>
      <dl className="info__dl">
        {STORED.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
      <ClearData />
      <h2 id="ads">Tracking and ads</h2>
      {ADS.live ? (
        <>
          <p>
            Pages carry a few labelled ads, up to five on a tool page, below the tool and never inside it. One more can open in the corner: it leaves when you start using the tool, and if you close it, it stays closed for the rest of your visit. They come from {ADS.network}. When an ad loads, {ADS.network} and its advertisers receive ordinary connection details such as your network address, browser and the site you are on. They may set cookies or similar identifiers and use them to choose and measure ads. That is covered by <a href={ADS.networkPrivacy}>{ADS.network}&rsquo;s privacy policy</a>.
          </p>
          <p>
            The ads run on a separate address (ads.unfck.site) in closed-off frames. They cannot read this page, the files you open, what you type or anything saved here. In Europe no ad loads until you allow it, and you can change that choice here at any time. Every tool works either way.
          </p>
          <AdChoice />
        </>
      ) : (
        <p>No advertising trackers, no fingerprinting, no cross-site cookies.</p>
      )}
      <p>Links to other sites take you there when you select them. The destination handles that visit under its own privacy policy.</p>
      <h2>Visitor statistics</h2>
      <p>
        Cloudflare Web Analytics provides aggregate traffic and performance information, such as page views and load times. Its browser script sends a timing report. The analytics code does not need the contents of files selected in a tool. See <a href="https://developers.cloudflare.com/web-analytics/about/">Cloudflare’s Web Analytics documentation</a> for details.
      </p>
      <h2>Browser extension</h2>
      <p>
        The UNFCK browser extension searches the tool list and opens tools on unfck.site. It has no access to the pages you visit, collects no data and makes no network requests of its own. The only thing it keeps is the list of your last five tools, in the extension&apos;s local storage on your device. The right-click item reads only the address of the link or file you clicked, to pick the matching tools, and sends it nowhere.
      </p>
    </InfoPage>
  );
}
