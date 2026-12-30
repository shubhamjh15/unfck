import { AdSlot } from "@/components/v2/AdSlot";
import Link from "next/link";
import { TOOL_MAP } from "@/registry";
import { seoFor } from "@/registry/seo";

/**
 * The jobs people search for most (growth plan, Dec 2026: the do-first list), as direct links,
 * so a visitor from Google and Google's crawler both reach the key tools in one step from home.
 */
const POPULAR = [
  "merge-pdf", "compress-pdf", "jpg-to-pdf", "image-compressor", "image-resizer", "qr-code-generator",
  "word-counter", "pdf-to-word", "remove-background", "video-compressor", "mp4-to-mp3", "json-formatter",
  "docx-to-pdf", "split-pdf", "pdf-to-jpg", "pdf-editor", "compress-image-to-size",
  "heic-to-jpg", "png-to-jpg", "jpg-to-png", "make-background-transparent", "photo-editor", "signature-maker",
  "mov-to-mp4", "bmi-calculator", "scientific-calculator",
  "celsius-to-fahrenheit", "cm-to-inches", "kg-to-lbs", "timezone-converter", "password-generator", "typing-test",
];

/** In a list of free tools "Free" says nothing, and long search-style headings wrap: keep names short. */
const listName = (h1: string, name: string) => {
  const n = h1.replace(/^Free (Online )?/i, "");
  return n.length > 28 ? name : n;
};

export function Popular() {
  // a tool is listed once on the home page: the job sections skip anything already in the list above
  const shown = new Set(POPULAR);
  const tools = [...new Set(POPULAR)].map((id) => TOOL_MAP[id]).filter(Boolean);
  return (
    <div className="pop">
      <div className="ix__head">
        <h2 id="c0" className="ix__h">
          Quick <em>picks.</em>
        </h2>
        <p className="ix__lede">Open a tool and start with your own file or text. Everything runs in the browser.</p>
      </div>
      <div className="hm-side">
        <ul className="pop__list">
          {tools.map((t) => (
            <li key={t.id}>
              <Link href={`/tools/${t.id}`} prefetch={false}>
                <span className="pop__name">{listName(seoFor(t.id)?.h1 ?? t.name, t.name)}</span>
                <span className="pop__arrow" aria-hidden="true">
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="hm-side__ad">
          <AdSlot kind="box" more />
        </div>
      </div>
      <div className="hm-side pop__shelves">
        <div>
          {SHELVES.map((s) => (
            <div key={s.id} className="pop__more">
              <h2 className="pop__h">{s.h}</h2>
              <p className="ix__lede">{s.line}</p>
              <ul className="pop__list">
                {s.ids.filter((id) => !shown.has(id)).map((id) => TOOL_MAP[id]).filter(Boolean).map((t) => (
                  <li key={t.id}>
                    <Link href={`/tools/${t.id}`} prefetch={false}>
                      <span className="pop__name">{listName(seoFor(t.id)?.h1 ?? t.name, t.name)}</span>
                      <span className="pop__arrow" aria-hidden="true">
                        →
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="hm-side__ad">
          <AdSlot kind="box" more />
        </div>
      </div>
    </div>
  );
}

/** Two jobs with their own searches: getting files past upload limits, and everyday money sums. */
const SHELVES = [
  {
    id: "check",
    h: "Check a number, a date or a count",
    line: "Check whether 91 is prime, see where a deadline lands after a weekend, or total a column of expenses. Each example opens in an editable tool.",
    ids: ["prime-checker", "date-calculator", "sum-calculator", "count-occurrences", "median-calculator", "mb-to-gb"],
  },
  {
    id: "forms",
    h: "For exam and job forms",
    line: "Photo too big, signature the wrong size, PDF over the limit? These fix the usual upload errors on exam, job and government forms.",
    ids: ["compress-image-to-20kb", "signature-resizer", "passport-photo-maker", "images-to-pdf", "compress-pdf", "age-calculator"],
  },
  {
    id: "money",
    h: "Money calculators",
    line: "GST, loan EMIs, SIP returns, percentages and salary, each with the formula shown.",
    ids: ["gst-calculator", "emi-calculator", "sip-calculator", "percentage-calculator", "salary-calculator", "budget-template"],
  },
];
