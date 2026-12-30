import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import Link from "next/link";
import { ADS } from "@/config/ads";
import { InfoPage } from "@/components/shell/InfoPage";
import { JsonLd } from "@/components/JsonLd";
import { founderPerson } from "@/config/schema";
import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS } from "@/registry";

const DESC = `Why UNFCK exists, how ${TOOLS.length} browser tools work without servers or uploads, and how the site stays free${ADS.live ? "" : " without ads tracking you"}.`;
export const metadata: Metadata = pageMeta({ title: "About UNFCK: free tools that never upload your files", description: DESC, path: "/about" });

export default function About() {
  const studios = TOOLS.filter((t) => t.layout === "studio").length;
  return (
    <InfoPage schema={{ type: "AboutPage", name: "About UNFCK", path: "/about", description: DESC }} crumb="About" title="About UNFCK" lede="Basic tools shouldn't need an account, a subscription or your files on someone else's server. UNFCK is the toolbox we wanted.">
      <JsonLd data={{ "@context": "https://schema.org", ...founderPerson() }} />
      <h2>What it is</h2>
      <p>
        {TOOLS.length} free tools across {ACTIVE_CATEGORIES.length} categories, including {studios} full editors (studios) for screenshots, photos, PDFs, audio, code images, memes, invoices and whiteboards. Every one runs in your browser tab.
      </p>
      <h2 id="v2">What changed in V2</h2>
      <p>Version 2 launched in December 2026. It was rebuilt from the ground up, with every tool kept and all of them retested:</p>
      <ul>
        <li>A new workspace for every kind of tool: file tools show the real before and after sizes, text tools show live counts, and calculators give the answer in large figures.</li>
        <li>&ldquo;Continue with&rdquo;: after a result, open the next tool and your file goes with it, still on your device.</li>
        <li>Search everything with <kbd>Ctrl</kbd> <kbd>K</kbd> from any page, and a single list of all {TOOLS.length} tools.</li>
        <li>Labelled sponsor placements help fund the tools. <Link href="/sponsor">See where they appear</Link>.</li>
      </ul>
      <h2>How it works</h2>
      <p>
        Your browser runs the code that reads and changes the file. We use PDF.js and pdf-lib for PDFs, the browser canvas for images, Web Audio for sound and FFmpeg compiled to WebAssembly for video. The browser downloads the code it needs. Some tools also download a model or an example file.
      </p>
      <p>See <Link href="/privacy">how to check network activity</Link> and which tools can keep drafts on this device. A download stays on your device after you close the tab.</p>
      <h2>Try a job from start to finish</h2>
      <p>Open <Link href="/tools/pdf-to-excel">PDF to Excel</Link> and select Try a sample file. The example is a four-page print order with a table, an illustration and a refund. With the default settings you should get one worksheet containing four items. The first code is 0012. The last amount is −5. Adding the four amounts gives 85.</p>
      <p>Open the same example in <Link href="/tools/pdf-page-size-checker">PDF Page Size Checker</Link> to see two different paper sizes. This time all four pages matter. The difference is a useful check on whether the tool answered the question you meant to ask.</p>
      <h2>How we test results</h2>
      <p>Browser tests check results such as file formats, page counts, durations and extracted text. Worked examples also let you repeat a test. In the <Link href="/tools/date-calculator">Date Calculator</Link>, compare adding one month to January 31 with adding 30 days. In the <Link href="/tools/sum-calculator">Sum Calculator</Link>, check how a comma changes the number of entries.</p>
      <h2>How it stays free</h2>
      <p>
        Processing on your device keeps hosting costs down. Voluntary contributions, labelled sponsorship placements{ADS.live ? <> and <Link href="/privacy#ads">labelled ads</Link> below the tools</> : null} help fund the site. <Link href="/support">Here are ways to help.</Link>
      </p>
      <h2 id="founder">Who makes it</h2>
      <p>
        {SITE.founder.name} founded and runs UNFCK. The guides are published by UNFCK and include AI-assisted writing, examples checked against the tools and links to original references where a method or rate matters.
      </p>
      <p>
        Spotted a mistake, or want a tool that isn&apos;t here? <Link href="/contact">Get in touch</Link>, or find {SITE.founder.name} on{" "}
        <a href={SITE.founder.profiles[0]} rel="me">
          LinkedIn
        </a>{" "}
        and{" "}
        <a href={SITE.founder.profiles[1]} rel="me">
          GitHub
        </a>
        .
      </p>
      {SITE.repoUrl && (
        <>
          <h2>Source</h2>
          <p>
            The code is public: <a href={SITE.repoUrl}>{SITE.repoUrl.replace("https://", "")}</a>
          </p>
        </>
      )}
    </InfoPage>
  );
}
