import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { InfoPage } from "@/components/shell/InfoPage";
import { SITE } from "@/config/site";
import { TOOLS } from "@/registry";
import nodeTools from "../../../packages/sdk/node-tools.json";
import { SDK_ADAPTERS } from "@/registry/sdk-adapters";

/* Same rule as the package's manifest (packages/sdk/scripts/manifest-entry.ts): every tool, with the
 * studios as functions, except the ones that need a person at the screen. */
const SDK = TOOLS.filter((t) => t.kind !== "custom" || SDK_ADAPTERS[t.id]);
const IN_NODE = SDK.filter((t) => (nodeTools.tools as string[]).includes(t.id)).length;
const INTERACTIVE = TOOLS.filter((t) => t.kind === "custom" && !SDK_ADAPTERS[t.id]).length;
const README = `${SITE.repoUrl}/tree/main/packages/sdk#readme`;

const DESC = `Use ${SDK.length} UNFCK tools from Node, the terminal, an AI app (MCP) or a local HTTP API with the free unfck-tools npm package. Files stay on your machine: no API key, no limits.`;
export const metadata: Metadata = pageMeta({ title: "UNFCK for developers: npm package, CLI, MCP and API", description: DESC, path: "/developers" });

export default function Developers() {
  return (
    <InfoPage schema={{ name: "UNFCK for developers", path: "/developers", description: DESC }} crumb="Developers" title="Every tool, in your code." lede={`The unfck-tools package runs ${SDK.length} of these tools from your terminal, your Node code, your AI app or a local HTTP API. On your machine, with no key and no limits.`}>
      <h2>Install</h2>
      <pre tabIndex={0}>
        <code>npm install unfck-tools</code>
      </pre>
      <p>
        Node 20.10 or newer. Tool ids are the slugs on this site: <Link href="/tools/compress-pdf">/tools/compress-pdf</Link> is <code>compress-pdf</code>.
      </p>

      <h2>From the terminal</h2>
      <pre tabIndex={0}>
        <code>{`npx unfck-tools compress-pdf report.pdf -o out/
npx unfck-tools json-formatter data.json --indent 4
cat notes.md | npx unfck-tools markdown-to-html > notes.html
npx unfck-tools list pdf          # find tools
npx unfck-tools info merge-pdf    # every option a tool takes`}</code>
      </pre>
      <p>Text results go to stdout and files go to the folder you name, so the CLI fits into scripts and pipes. Exit codes tell a rejected input apart from a usage mistake.</p>

      <h2>From Node</h2>
      <pre tabIndex={0}>
        <code>{`import { run } from "unfck-tools";

const { files } = await run("merge-pdf", {
  files: ["a.pdf", "b.pdf"],
});

const { text } = await run("json-formatter", {
  text: raw,
  options: { indent: "4" },
});`}</code>
      </pre>
      <p>Files can be paths, buffers or Blobs, and outputs come back as bytes. Options are checked before anything runs: an unknown option, or a value the tool doesn&apos;t offer, fails with a message listing the allowed values.</p>

      <h2 id="mcp">From Claude, Cursor and other AI apps</h2>
      <pre tabIndex={0}>
        <code>{`# Claude Code
claude mcp add unfck -- npx -y unfck-tools mcp

# Claude Desktop, Cursor and others: add to their MCP settings
{
  "mcpServers": {
    "unfck": {
      "command": "npx",
      "args": ["-y", "unfck-tools", "mcp"]
    }
  }
}`}</code>
      </pre>
      <p>
        A local MCP server: ask your assistant to merge three PDFs or get a photo under 50 KB, and it runs the tool on your computer. It never overwrites a file, and <code style={{ whiteSpace: "nowrap" }}>--root</code> limits it to one folder. Your AI app sees the file names and any text a tool returns.
      </p>

      <h2>From any language or workflow tool</h2>
      <pre tabIndex={0}>
        <code>{`npx unfck-tools serve        # http://127.0.0.1:8787

curl -F file=@report.pdf -o small.pdf \\
  "http://127.0.0.1:8787/v1/run/compress-pdf?download=1"`}</code>
      </pre>
      <p>A small HTTP API on your own machine, for n8n, Make, cron jobs or code in other languages. It takes multipart uploads or JSON, and it asks for a token before it will listen on a network address.</p>

      <h2>Studios too</h2>
      <p>The studios work as functions: make an invoice PDF from JSON, frame a screenshot, render code as an image, edit a photo, make a meme, organize or edit a PDF, edit audio, draw a whiteboard from JSON. Each one runs the studio&apos;s own renderer, so the file matches what the studio exports.</p>
      <pre tabIndex={0}>
        <code>{`npx unfck-tools invoice-generator invoice.json -o out/
npx unfck-tools code-to-image app.ts --theme paper
npx unfck-tools screenshot-studio shot.png --size og`}</code>
      </pre>

      <h2>Where the work happens</h2>
      <ul>
        <li>
          {IN_NODE} tools (text, data, developer, calculators, converters, archives) run inside your Node process.
        </li>
        <li>
          The other {SDK.length - IN_NODE} (images, audio, video, most PDF work, QR codes) need a browser engine. They run in a headless Chrome, Edge or Chromium on your machine, on this site&apos;s own code.
        </li>
        <li>That browser can reach only two places: jsDelivr for the video engine and Hugging Face for the background-removal model, each downloaded once and cached. Every other request is blocked, and your files never leave the machine.</li>
      </ul>

      <h2>Same results as this site</h2>
      <p>The package is built from this site&apos;s source: the same processing, the same file checks, the same error messages. Before each release, every tool runs through this site&apos;s own test cases from Node. Each tool that runs in Node is also run in the browser runtime, and the two outputs must be identical (random generators are compared by shape).</p>

      <h2>What isn&apos;t in it</h2>
      <p>
        The {INTERACTIVE} tools that need a person at the screen (device tests, recorders, timers, the tuner, typing and reaction tests) stay here.
      </p>

      <h2>Source and licence</h2>
      <p>
        MIT licensed, built from the same repository as this site. The full reference (every option, error code and endpoint) is in the <a href={README}>README on GitHub</a>. Found a bug or want a tool? <a href={`${SITE.repoUrl}/issues`}>Open an issue</a> or <Link href="/contact">get in touch</Link>.
      </p>
    </InfoPage>
  );
}
