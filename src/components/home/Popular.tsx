import Link from "next/link";
import { TOOL_MAP } from "@/registry";
import { seoFor } from "@/registry/seo";

/**
 * The jobs people search for most (growth plan, Dec 2026: the do-first list), as direct links,
 * so a visitor from Google and Google's crawler both reach the key tools in one step from home.
 */
const POPULAR = [
  "jpg-to-pdf", "compress-pdf", "docx-to-pdf", "merge-pdf", "pdf-to-word", "images-to-pdf",
  "split-pdf", "pdf-to-jpg", "pdf-editor", "compress-image-to-size", "image-compressor", "image-resizer",
  "heic-to-jpg", "png-to-jpg", "jpg-to-png", "make-background-transparent", "photo-editor", "signature-maker",
  "mp4-to-mp3", "video-compressor", "mov-to-mp4", "qr-code-generator", "word-counter", "json-formatter",
  "percentage-calculator", "age-calculator", "bmi-calculator", "emi-calculator", "gst-calculator", "scientific-calculator",
  "celsius-to-fahrenheit", "cm-to-inches", "kg-to-lbs", "timezone-converter", "password-generator", "typing-test",
];

/** In a list of free tools "Free" says nothing, and long search-style headings wrap: keep names short. */
const listName = (h1: string, name: string) => {
  const n = h1.replace(/^Free (Online )?/i, "");
  return n.length > 28 ? name : n;
};

export function Popular() {
  const tools = POPULAR.map((id) => TOOL_MAP[id]).filter(Boolean);
  return (
    <div className="pop">
      <div className="ix__head">
        <h2 id="c0" className="ix__h">
          Most <em>used.</em>
        </h2>
        <p className="ix__lede">The jobs people come here for most. Each one opens straight into the tool, with nothing to sign up for.</p>
      </div>
      <ul className="pop__list">
        {tools.map((t) => (
          <li key={t.id}>
            <Link href={`/tools/${t.id}`}>
              <span className="pop__name">{listName(seoFor(t.id)?.h1 ?? t.name, t.name)}</span>
              <span className="pop__arrow" aria-hidden="true">
                →
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
