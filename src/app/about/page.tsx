import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import Link from "next/link";
import { InfoPage } from "@/components/shell/InfoPage";
import { JsonLd } from "@/components/JsonLd";
import { founderPerson } from "@/config/schema";
import { SITE } from "@/config/site";
import { ACTIVE_CATEGORIES, TOOLS } from "@/registry";

const DESC = `Why UNFCK exists, how ${TOOLS.length} browser tools work without servers or uploads, and how the site stays free without ads tracking you.`;
export const metadata: Metadata = pageMeta({ title: "About UNFCK: free tools that never upload your files", description: DESC, path: "/about" });

export default function About() {
  const studios = TOOLS.filter((t) => t.layout === "studio").length;
  return (
    <InfoPage schema={{ type: "AboutPage", name: "About UNFCK", path: "/about", description: DESC }} crumb="About" title="The internet, unfcked." lede="Basic tools shouldn't need an account, a subscription or your files on someone else's server. UNFCK is the toolbox we wanted.">
      <JsonLd data={{ "@context": "https://schema.org", ...founderPerson() }} />
      <h2>What it is</h2>
      <p>
        {TOOLS.length} free tools across {ACTIVE_CATEGORIES.length} categories, including {studios} full editors (studios) for screenshots, photos, PDFs, audio, code images, memes, invoices and whiteboards. Every one runs in your browser tab.
      </p>
      <h2 id="v2">What changed in V2</h2>
      <p>Version 2 launched in December 2026. It was rebuilt from the ground up, with every tool kept and all of them retested:</p>
      <ul>
        <li>A new workspace for every kind of tool: file tools show the real before and after sizes, text tools show live counts, and calculators give the answer in large figures.</li>
        <li>An upload meter at the top of every page, which counts every byte the tab sends. It reads 0&nbsp;B.</li>
        <li>&ldquo;Continue with&rdquo;: after a result, open the next tool and your file goes with it, still on your device.</li>
        <li>Search everything with <kbd>Ctrl</kbd> <kbd>K</kbd> from any page, and a single list of all {TOOLS.length} tools.</li>
        <li>No sponsor slots in your way. Sponsors get a plain credit in the footer.</li>
      </ul>
      <h2>How it works</h2>
      <p>
        When you drop a file, your browser opens it and the tool processes it on your device with JavaScript and WebAssembly: pdf-lib and Mozilla&apos;s PDF.js for PDFs, the canvas for images, Web Audio and the LAME encoder for sound, FFmpeg compiled to WebAssembly for video. There is no upload endpoint at all, so there&apos;s nothing to leak, log or sell.
      </p>
      <p>You can check this yourself: open your browser&apos;s developer tools, go to the Network tab and run any tool. Your file never appears in a request.</p>
      <h2>How it&apos;s tested</h2>
      <p>Every tool is run against real files in a real browser before it goes live, with checks on the actual output (file signatures, page counts, durations, extracted text). Broken tools are pulled, not left up.</p>
      <h2>How it stays free</h2>
      <p>
        Static pages are cheap to host because your device does the work. What&apos;s left is covered by people who chip in and a few clearly labelled sponsors, who never see anything about you. <Link href="/support">Here&apos;s how to help.</Link>
      </p>
      <h2 id="founder">Who makes it</h2>
      <p>
        UNFCK is built and run by {SITE.founder.name}, its founder. {SITE.founder.name} writes the guides on the tool pages and checks every claim in them against the tool&apos;s own code and tests before they go live: if a guide says a tool does something, the tool does it.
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
