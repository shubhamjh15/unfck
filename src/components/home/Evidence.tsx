import { Reveal } from "@/components/brand/Reveal";
import { ProofTag } from "./ProofTag";

/**
 * Chapter 2: "Your device does the work." A real capture of the PDF Editor,
 * taped to the page and marked up in red pen, next to a live proof tag.
 * Annotation coordinates are in the capture's own pixels (1280 x 786).
 */
export function Evidence() {
  return (
    <div className="ev">
      <header className="ev__head">
        <h2 id="c2" className="ev__h">
          Your device <em>does the&nbsp;work.</em>
        </h2>
        <p className="ev__lede">Every tool runs inside your browser tab. Your files are never uploaded, stored or seen, because there&apos;s no server to send them to.</p>
      </header>

      <div className="ev__desk">
        <Reveal as="figure" className="ev__shot">
          <span className="tape" style={{ left: "6%", top: -14, transform: "rotate(-6deg)" }} aria-hidden="true" />
          <span className="tape" style={{ right: "8%", top: -12, transform: "rotate(4deg)" }} aria-hidden="true" />
          <div className="ev__frame">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/showcase/pdf-editor.webp" width={1280} height={786} alt="UNFCK's PDF Editor with a contract open: a highlight, a text field, a checkbox, a drawn signature and the status line 'Processed on this device'." loading="lazy" decoding="async" />
            <svg className="ev__pen" viewBox="0 0 1280 786" aria-hidden="true">
              {/* Save PDF */}
              <path className="pen d1" d="M1150 22c6-22 70-28 118-14 22 8 14 34-26 40-48 6-96-2-92-22 2-10 18-14 30-16" />
              <path className="pen d2" d="M1120 120c-40 40-90 52-150 52" />
              <path className="pen d2" d="M1112 100l10 24-26 4" />
              <text className="pen-t d2" x="760" y="200">
                saves to YOUR disk.
              </text>
              {/* signature */}
              <path className="pen d3" d="M500 520c30-26 120-30 150-4 18 18-4 50-70 54-60 4-100-12-86-40" />
              <text className="pen-t d3" x="300" y="640">
                your signature.
              </text>
              <text className="pen-t d3" x="300" y="690">
                never leaves.
              </text>
              {/* processed on device */}
              <path className="pen d4" d="M1086 760c10-20 160-26 186-6 14 12-6 28-90 30-70 2-110-6-96-24" />
              <path className="pen d4" d="M1040 700c10 30 26 48 44 58" />
              <text className="pen-t d4" x="820" y="690">
                no server. none.
              </text>
            </svg>
          </div>
          <figcaption className="ev__cap">The real PDF Editor. Sign, fill, redact and save. There is no upload step.</figcaption>
        </Reveal>

        <div className="ev__side">
          <ProofTag />
          <p className="ev__wifi marker">
            Open your network tab.
            <br />
            Watch nothing get uploaded.
          </p>
        </div>
      </div>
    </div>
  );
}
