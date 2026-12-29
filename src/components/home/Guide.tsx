import Link from "next/link";

/**
 * "What people use UNFCK for": a plain, readable guide between the studios and the FAQ.
 * It exists for people (and search engines) who want to know what the site is for before
 * they pick a tool. Every claim here is checked against the tool pages and PRIVACY.md.
 */
const TASKS: { h: string; p: string; tools: [string, string][] }[] = [
  {
    h: "Get a file under a size limit",
    p: "Start with the file type and size limit on your form. For a photo, choose a target in kilobytes and check the final pixel dimensions too. For a PDF, compare the result with the original. If a compressed copy has been rendered as images, test whether you can still select text before you submit it.",
    tools: [
      ["compress-image-to-20kb", "Compress image to 20 KB"],
      ["compress-image-to-size", "Compress image to any size"],
      ["signature-resizer", "Signature resizer"],
      ["compress-pdf", "Compress PDF"],
    ],
  },
  {
    h: "Fix a PDF without installing anything",
    p: "Most PDF jobs are small: join two files, pull out three pages, turn a photo into a PDF, or save a page as an image. Each one opens in a tab and saves a new file on your device. Your original is never changed.",
    tools: [
      ["merge-pdf", "Merge PDF"],
      ["split-pdf", "Split PDF"],
      ["jpg-to-pdf", "JPG to PDF"],
      ["pdf-to-jpg", "PDF to JPG"],
      ["pdf-editor", "PDF editor"],
    ],
  },
  {
    h: "Convert photos that will not open",
    p: "An iPhone photo that a website rejects, a WebP image your editor cannot read, a PNG that is far too heavy for an email. Convert it to the format the other end expects, and choose the quality yourself.",
    tools: [
      ["heic-to-jpg", "HEIC to JPG"],
      ["webp-to-jpg", "WebP to JPG"],
      ["png-to-jpg", "PNG to JPG"],
      ["image-compressor", "Image compressor"],
    ],
  },
  {
    h: "Clean up text and data",
    p: "Count words against a limit, change the case of a pasted heading, turn a spreadsheet export into JSON, or make a one-line API response readable. These tools take what you paste and give it back straight away.",
    tools: [
      ["word-counter", "Word counter"],
      ["case-converter", "Case converter"],
      ["csv-to-json", "CSV to JSON"],
      ["json-formatter", "JSON formatter"],
    ],
  },
  {
    h: "Check and debug code",
    p: "Decode a JWT to see what is inside it, test a regular expression against real input, or encode and decode Base64 and URLs. Tokens and snippets stay in your tab, which matters when they come from a real system.",
    tools: [
      ["jwt-decoder", "JWT decoder"],
      ["regex-tester", "Regex tester"],
      ["base64-encoder", "Base64 encoder"],
      ["url-encoder", "URL encoder"],
      ["sha256-hash-generator", "SHA-256 hash"],
    ],
  },
  {
    h: "Do the sums",
    p: "Work out a loan EMI, see what a monthly SIP grows to, add or remove GST from a price, or find a percentage without opening a spreadsheet. The calculators show their inputs, so you can check the result yourself.",
    tools: [
      ["emi-calculator", "EMI calculator"],
      ["sip-calculator", "SIP calculator"],
      ["gst-calculator", "GST calculator"],
      ["percentage-calculator", "Percentage calculator"],
      ["age-calculator", "Age calculator"],
    ],
  },
  {
    h: "Work with audio and video",
    p: "Shrink a video to fit a message limit, pull the audio out of an MP4, make a short GIF, cut an MP3 or convert between audio formats. The video engine downloads once, then your browser keeps it.",
    tools: [
      ["video-compressor", "Video compressor"],
      ["mp4-to-mp3", "MP4 to MP3"],
      ["video-to-gif", "Video to GIF"],
      ["mp3-cutter", "MP3 cutter"],
      ["audio-converter", "Audio converter"],
    ],
  },
  {
    h: "Make something",
    p: "Generate a QR code, a strong password, an invoice as a real PDF, or a clean image of your code for a post or a slide. Nothing here adds a watermark.",
    tools: [
      ["qr-code-generator", "QR code generator"],
      ["password-generator", "Password generator"],
      ["invoice-generator", "Invoice generator"],
      ["code-to-image", "Code to image"],
    ],
  },
];

export function Guide({ total, shelves }: { total: number; shelves: number }) {
  return (
    <div className="gd">
      <header className="gd__head">
        <h2 id="cg" className="ix__h">
          What people use <em>UNFCK for</em>
        </h2>
        <p className="gd__lede">
          UNFCK is {total} free tools across {shelves} shelves. Most visits are one small job: shrink a file, fix a PDF, convert a format, check a number. Here are the jobs people come for most, and the tool that does each one.
        </p>
      </header>

      <div className="gd__tasks">
        {TASKS.map((t) => (
          <article key={t.h} className="gd__task">
            <h3>{t.h}</h3>
            <p>{t.p}</p>
            <ul>
              {t.tools.map(([id, name]) => (
                <li key={id}>
                  <Link prefetch={false} href={`/tools/${id}`}>{name}</Link>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="gd__how">
        <h2 className="gd__h2">How it works, and what it cannot do</h2>
        <div className="gd__cols">
          <section>
            <h3>The work happens in your tab</h3>
            <p>
              When you open a tool, your browser downloads the tool&rsquo;s code and runs it on your own device. Your file is read by that code in memory and the result is saved straight back to your computer. There is no upload step, because there is no server waiting to receive a file.
            </p>
          </section>
          <section>
            <h3>You can check it in thirty seconds</h3>
            <p>
              Open your browser&rsquo;s developer tools, go to the Network tab, then run any tool. You will see the tool&rsquo;s own code load and no request carrying your file. The <Link href="/privacy">privacy page</Link> lists everything the site stores on your device and why.
            </p>
          </section>
          <section>
            <h3>Where the limits are</h3>
            <p>
              Because your device does the work, very large videos and big PDFs take longer, especially on a phone. The video engine is about 31&nbsp;MB and downloads once, from a public CDN, the first time you use a video tool. Every tool page has a section on what that tool cannot do.
            </p>
          </section>
        </div>
      </div>

      <div className="gd__how">
        <h2 className="gd__h2">Find the right way to do a job</h2>
        <p className="gd__dev">
          Start with the <Link href="/how-to">step-by-step guides</Link> for instructions by device. To choose between file tools, <Link href="/compare">compare supported formats, limits and where the work runs</Link>. You can also try the same print order in <Link prefetch={false} href="/tools/pdf-to-word">Word</Link> and <Link prefetch={false} href="/tools/pdf-to-excel">Excel</Link> to see which parts you can edit.
        </p>
      </div>
      <div className="gd__how">
        <h2 className="gd__h2">Use the tools from code</h2>
        <p className="gd__dev">
          The same tools are on npm as <Link href="/developers">unfck-tools</Link>: {"762"} of them as functions, a command-line tool and a small local server. It is MIT licensed and runs on your own machine, with no API key and no usage limit. The <Link href="/developers">developer page</Link> has the install steps and an example.
        </p>
      </div>
    </div>
  );
}
