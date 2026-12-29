import Link from "next/link";

/**
 * Chapter 3: "Studios, not toys." An editorial spread of real captures of the
 * flagship studios, at deliberately unequal sizes. Every caption states only
 * what the tool actually does.
 */
const STUDIOS = [
  { id: "screenshot-studio", img: "screenshot", name: "Screenshot Studio", line: "Backgrounds, device frames, 3D tilt, arrows, blur and numbered steps. Paste a screenshot, export at 4×.", span: "w7" },
  { id: "meme-generator", img: "meme", name: "Meme Generator", line: "Classic, caption and stacked layouts. As many text boxes as you like, drag to place.", span: "w5" },
  { id: "audio-editor", img: "audio", name: "Audio Editor", line: "Cut, copy, paste, fades, normalize and speed on a real waveform. Exports WAV or MP3.", span: "w5" },
  { id: "pdf-organizer", img: "pdf-organizer", name: "PDF Organizer", line: "Merge, reorder, rotate, split and insert pages across many PDFs and images at once.", span: "w7" },
  { id: "invoice-generator", img: "invoice", name: "Invoice Generator", line: "Line items, per-line tax, discounts, any currency. Drafts save in your browser; exports a real PDF.", span: "w6" },
  { id: "code-to-image", img: "code", name: "Code to Image", line: "Auto-detected syntax highlighting, eight themes, window frames and highlighted lines.", span: "w6" },
];

export function Studios() {
  return (
    <div className="sd">
      <header className="sd__head">
        <h2 id="c3" className="sd__h">
          Studios, <em>not toys.</em>
        </h2>
        <p className="sd__lede">
          The things people usually pay for, built as full editors with undo, shortcuts and real export settings. These are screenshots of the actual tools, not mockups.
        </p>
      </header>
      <ul className="sd__grid">
        {STUDIOS.map((s, i) => (
          <li key={s.id} className={`sd__item sd__item--${s.span}`}>
            <Link prefetch={false} href={`/tools/${s.id}`} className="sd__link">
              <span className="sd__img">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/showcase/${s.img}.webp`} width={1280} height={786} alt={`${s.name}, running in the browser`} loading="lazy" decoding="async" />
              </span>
              <span className="sd__cap">
                <span className="sd__name">
                  {s.name}
                  <svg className="sd__under" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
                    <path pathLength={1} d={i % 2 ? "M2 8c40-6 90-7 196-3" : "M2 6c60 4 120-4 196 1"} />
                  </svg>
                </span>
                <span className="sd__line">{s.line}</span>
                <span className="sd__open" aria-hidden="true">
                  Open it →
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      <p className="sd__note marker" aria-hidden="true">
        all of these are free. all of them.
      </p>
    </div>
  );
}
