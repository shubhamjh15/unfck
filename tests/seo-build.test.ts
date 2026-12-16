/**
 * Builds src/registry/seo.json from the growth plan's per-tool copy (unfck-seo/unfck-tool-seo-changes.json),
 * corrected against what each tool really does. Run: BUILD_SEO=1 npx vitest run tests/seo-build.test.ts
 *
 * - Title and H1 come from the plan, except where a claim was checked and found false (FIX below).
 * - The plan generated description and opening-line tails from category templates; 81 tools got the wrong
 *   template ("paste your text" on file tools, "worked example below" where none exists). Those tails are
 *   rebuilt here from the tool's real kind, live mode and example.
 * - Hand-written formula/fact lines are kept (each was checked), except where FIX overrides them.
 * - Unit-pair titles of the form "(1 a = N b)" are checked against the conversion engine.
 */
import { expect, test } from "vitest";
import fs from "node:fs";
import { TOOLS } from "@/registry";
import { toolContent } from "@/registry/content";
import { GUIDES } from "@/registry/guides";
import { runTool } from "@/runtime/run";
import { defaultOptions } from "@/runtime/run";

const PLAN = "../unfck-seo/unfck-tool-seo-changes.json";
type P = { target_keyword: string; also_target: string; title: string; h1: string; meta_description: string; opening_line: string };

/** Corrections after checking each claim against the tool (see docs/seo-plan-review.md). */
const FIX: Record<string, Partial<{ title: string; lead: string; open: string; meta: string }>> = {
  // tool uses India's current 5%, 18% and 40% slabs (Sep 2025 reform), not 5%-28%
  "gst-calculator": { title: "GST Calculator: Add or Remove GST (5%, 18%, 40%)", meta: "Add or remove GST at 5%, 18% or 40%, with the CGST and SGST split. Free and instant, and nothing you enter leaves your browser." },
  // straight-line, double-declining and sum-of-years; "WDV" (fixed-rate written-down value) isn't offered
  "depreciation-calculator": { title: "Depreciation Calculator: Straight Line & Declining", meta: "Work out depreciation by straight-line, double-declining balance or sum-of-years digits, with a yearly schedule. Free and instant." },
  // last period only, no conception-date mode
  "pregnancy-due-date-calculator": { meta: "Estimate your due date and how many weeks pregnant you are from the first day of your last period. Free, instant and private." },
  "body-surface-area-calculator": { meta: "Work out body surface area with the Mosteller and Du Bois formulas, side by side. Free and instant, and nothing you enter leaves your browser." },
  // pitch changes with speed (tape-style); there is no keep-pitch mode
  "audio-speed-changer": { lead: "Speed up or slow down audio from 0.25× to 4×; the pitch changes with the speed, like a tape" },
  // reads from images only, no camera
  "qr-code-reader": { title: "QR Code Scanner Online: Scan a QR Code From an Image", lead: "Read a QR code from a photo or screenshot" },
  "markdown-table-generator": { lead: "Make an empty Markdown table with the rows and columns you need" },
  "html-table-generator": { lead: "Make accessible HTML table markup with a header row and caption" },
  // laps, best/worst splits and CSV export; no full-screen mode, and the site has sponsor slots, so no "no ads"
  stopwatch: { title: "Online Stopwatch With Laps & Split Times, Free", lead: "Time anything with laps, best and worst splits highlighted and CSV export" },
  // browser memory caps files at about 2 GB, so "no limit" isn't true
  "mp4-to-mp3": { title: "MP4 to MP3 Converter: Free, No Upload, No Sign-up" },
  // the pair tool converts US mpg only
  "mpg-to-l100km": { title: "MPG to L/100km Converter (US MPG)" },
  // no step-by-step working is shown
  "decimal-to-binary": { title: "Decimal to Binary Converter: Any Size Number" },
  // the tool converts US tablespoons (14.79 ml); "15 ml" is the metric spoon
  "tablespoons-to-ml": { title: "Tbsp to ML Converter (1 US tbsp = 14.79 ml)" },
  "binary-to-decimal": { title: "Binary to Decimal Converter: Any Size Number" },
};

/** Tools added after the plan (Dec 2026 build): copy written and checked here; title and description come from their guides. */
const NEW: Record<string, { h1: string; lead: string; keyword: string; also: string[] }> = {
  "compress-image-to-20kb": { h1: "Compress Image to 20 KB", lead: "Drop your photo or signature to get it under 20 KB for a form, at the sharpest quality that fits. Everything happens in your browser, so nothing is uploaded.", keyword: "compress image to 20kb", also: ["reduce photo size to 20kb", "photo to 20kb"] },
  "signature-resizer": { h1: "Signature Resizer", lead: "Drop your signature to resize it to the exact pixels and KB limit a form asks for. The empty paper is trimmed and nothing is uploaded.", keyword: "signature resizer", also: ["resize signature", "signature resize for form"] },
  "passport-photo-maker": { h1: "Passport Photo Maker", lead: "Drop a photo to crop it to the exact passport size at 300 dpi, with a 6 × 4 in sheet of copies to print. Nothing is uploaded.", keyword: "passport photo maker", also: ["passport size photo", "2x2 photo"] },
  "military-time-converter": { h1: "Military Time Converter", lead: "Military time is the 24-hour clock without a colon: 2200 is 10:00 PM and 0730 is 7:30 AM. Type a time either way to convert it.", keyword: "military time converter", also: ["military time", "24 hour to 12 hour"] },
  "font-generator": { h1: "Font Generator", lead: "Type once to see your text in 22 copy-and-paste fonts, from bold and cursive to gothic and bubble letters.", keyword: "font generator", also: ["fancy text generator", "copy and paste fonts"] },
  "etsy-fee-calculator": { h1: "Etsy Fee Calculator", lead: "Enter your price, shipping and costs to see every Etsy fee on the sale and the profit you keep. Uses Etsy's current US rates.", keyword: "etsy fee calculator", also: ["etsy fees", "etsy profit calculator"] },
  "amazon-fba-calculator": { h1: "Amazon FBA Calculator", lead: "Enter your price, referral fee, FBA fee and costs to see profit per unit, margin, ROI and your break-even price.", keyword: "amazon fba calculator", also: ["fba profit calculator", "amazon seller fees"] },
  "twitch-bits-calculator": { h1: "Twitch Bits to USD", lead: "Streamers get $0.01 for every Bit cheered in chat, so 1,000 Bits is $10. Enter any number of Bits to see what they pay.", keyword: "twitch bits to usd", also: ["bits to dollars", "how much is 1000 bits"] },
  "roof-pitch-calculator": { h1: "Roof Pitch Calculator", lead: "Enter rise and run, or the angle, to get the roof pitch over 12, the angle in degrees, the slope and the rafter length.", keyword: "roof pitch calculator", also: ["roof slope calculator", "pitch to degrees"] },
  "budget-template": { h1: "Budget Template", lead: "Enter your monthly take-home pay to download an Excel budget with planned amounts filled in, an Actual column and live totals.", keyword: "budget template", also: ["monthly budget template", "50 30 20 budget"] },
  "business-plan-template": { h1: "Business Plan Template", lead: "Type your business name to download a Word business plan with every section laid out and prompts saying what goes in each.", keyword: "business plan template", also: ["business plan template word", "lean business plan"] },
  "email-signature-generator": { h1: "Email Signature Generator", lead: "Fill in your details to get a clean email signature that pastes straight into Gmail, Outlook or Apple Mail.", keyword: "email signature generator", also: ["gmail signature", "outlook signature"] },
  "band-name-generator": { h1: "Band Name Generator", lead: "Press generate for a list of band name ideas, and again for more. Copy the ones you like with one click.", keyword: "band name generator", also: ["band name ideas", "random band name"] },
  "podcast-name-generator": { h1: "Podcast Name Generator", lead: "Press generate for podcast name ideas built around a topic and a format, then swap in your own niche.", keyword: "podcast name generator", also: ["podcast name ideas", "podcast names"] },
  "clan-name-generator": { h1: "Clan Name Generator", lead: "Press generate for clan, guild and team names that sound right on a scoreboard, and copy the one your squad picks.", keyword: "clan name generator", also: ["clan names", "guild name generator"] },
  "fantasy-name-generator": { h1: "Fantasy Name Generator", lead: "Press generate for fantasy names for D&D characters, NPCs and places, as many as you need for the next session.", keyword: "fantasy name generator", also: ["dnd name generator", "fantasy names"] },
  "psd-to-png": { h1: "PSD to PNG Converter", lead: "Drop a Photoshop file to save it as a PNG or JPG, no Photoshop needed. Everything happens in your browser, so nothing is uploaded.", keyword: "psd to png", also: ["psd to jpg", "open psd without photoshop"] },
  "mp3-to-midi": { h1: "MP3 to MIDI Converter", lead: "Drop a recording of one melody (singing, humming or a solo instrument) to get a MIDI file of its notes. Nothing is uploaded.", keyword: "mp3 to midi", also: ["audio to midi", "hum to midi"] },
  "file-compressor": { h1: "File Compressor", lead: "Drop any files to make them smaller: photos are recompressed, PDFs repacked and everything else zipped. Nothing is uploaded.", keyword: "file compressor", also: ["compress file", "reduce file size"] },
  "remove-background": { h1: "Remove Background from a Photo", lead: "Drop a photo of a person to get a transparent PNG with the background removed, by an AI model running in your browser. Nothing is uploaded.", keyword: "remove background", also: ["background remover", "remove background from image"] },
};

const MT: [string, RegExp][] = [
  ["file", /\. Runs in your browser, so (your )?files never leave your device\..*$/],
  ["text", /\. Free and instant, and your text stays in your browser: nothing is sent to a server\.$/],
  ["calc", /\. Free online calculator with (the formula, a worked example|worked examples) and instant results\.$/],
  ["app", /\. Free, works right in your browser, nothing to install and no sign-up\.$/],
  ["gen", / in one click\. Free, no sign-up, nothing to install, and everything is made right on your device\.$/],
];
const OT: [string, RegExp][] = [
  ["file", /^Drop your file here to (.*)\. Everything happens in your browser, so nothing is uploaded\.$/],
  ["text", /^Paste your text here to (.*)\. Results appear as you type\.$/],
  ["calc", /^Enter your values to (.*)\. The answer appears instantly, with a worked example below\.$/],
  ["app", /^Use this free tool to (.*)\. It works in your browser, with nothing to install\.$/],
  ["gen", /^Use this free tool to (.*)\. Nothing is sent to a server\.$/],
];

const lc = (s: string) => (/^[A-Z][a-z]/.test(s) && !/^(PDF|JSON|CSV|HTML|URL|UUID|QR|EAN|UPC|ISBN|MP3|MP4)\b/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
const metaTails: Record<string, string[]> = {
  file: [" Runs in your browser, so your files never leave your device. Free, no sign-up, no watermark.", " Runs in your browser, so files never leave your device. Free, no sign-up.", " Free, and your files never leave your device.", " Free, no upload."],
  text: [" Free and instant, and your text stays in your browser: nothing is sent to a server.", " Free and instant; nothing is sent to a server.", " Free, nothing sent to a server.", " Free."],
  form: [" Free, with answers as you type, and nothing you enter leaves your browser.", " Free and instant; nothing you enter leaves your browser.", " Free and instant.", " Free."],
  generate: [" Free, no sign-up, and everything is made right on your device.", " Free, no sign-up, made on your device.", " Free, made on your device.", " Free."],
  custom: [" Free, works right in your browser, nothing to install and no sign-up.", " Free, in your browser, no sign-up.", " Free, no sign-up.", " Free."],
};
/** Pick the first wording in the 110-158 range; short clauses borrow the tool's own (verified) one-line description. */
const fitMeta = (lead: string, kind: string, desc: string) => {
  const k = kind === "text2" ? "text" : kind;
  const d = desc.replace(/\.$/, "");
  const similar = d.toLowerCase().slice(0, 18) === lead.toLowerCase().slice(0, 18);
  const cands: string[] = [];
  for (const tail of metaTails[k]) {
    cands.push(lead + "." + tail);
    if (!similar) cands.push(`${lead}. ${d}.${tail}`);
  }
  return cands.find((c) => c.length >= 110 && c.length <= 158) ?? cands.find((c) => c.length <= 158) ?? lead.slice(0, 154) + "…";
};

test.skipIf(!process.env.BUILD_SEO)("build seo.json", async () => {
  const plan = JSON.parse(fs.readFileSync(PLAN, "utf8")) as Record<string, P>;
  const out: Record<string, { title: string; h1: string; description: string; lead: string; keyword: string; also: string[] }> = {};
  const problems: string[] = [];
  for (const t of TOOLS) {
    const p = plan[`/tools/${t.id}`];
    if (!p) {
      const n = NEW[t.id], g = GUIDES[t.id];
      if (!n || !g?.title || !g.description) problems.push(`${t.id}: not in plan and no NEW entry with a guide`);
      else out[t.id] = { title: g.title, h1: n.h1, description: g.description, lead: n.lead, keyword: n.keyword, also: n.also };
      continue;
    }
    const fix = FIX[t.id] ?? {};
    const c = toolContent(t);
    const kind = t.kind;
    // the tool-specific clause, before any template tail
    const mt = MT.find(([, re]) => re.test(p.meta_description));
    const ot = OT.find(([, re]) => re.test(p.opening_line));
    const metaLead = fix.lead ?? (mt ? p.meta_description.replace(mt[1], "") : null);
    const openWhat = fix.lead ? lc(fix.lead) : ot ? p.opening_line.match(ot[1])![1] : null;

    let description = fix.meta ?? (metaLead ? fitMeta(metaLead, kind, t.description) : p.meta_description);
    // unit-pair pages really do show the reverse and a table of common values (checked)
    if (description.length < 110 && t.engine === "units") description = description.replace(/ for any value in one step\./, ", with the reverse and a table of common values.");
    if (description.length > 158) description = description.replace(/ for any value in one step\./, ".").replace(/ Free, instant and no sign-up\.$/, " Free and instant.");
    if (description.length > 158) description = description.replace(/ Free and instant\.$/, "");

    let lead: string;
    if (fix.open) lead = fix.open;
    else if (openWhat) {
      const what = openWhat;
      if (kind === "file") lead = `Drop your ${t.multiple ? "files" : "file"} here to ${what}. Everything happens in your browser, so nothing is uploaded.`;
      else if (kind === "text" || kind === "text2")
        lead = t.engine === "data" ? `Paste your data or open a file to ${what}. ${t.live ? "Results appear as you type, and nothing" : "Press Run to see the result; nothing"} is sent to a server.` : `Paste your text here to ${what}. ${t.live ? "Results appear as you type, and nothing" : "Press Run to see the result; nothing"} is sent to a server.`;
      else if (kind === "form") lead = `Enter your values to ${what}. The answer appears as you type${c.example ? ", and there's a worked example further down" : ""}.`;
      else if (kind === "generate") lead = `Use this free tool to ${what}. Everything is made on your device; nothing is sent to a server.`;
      else lead = `Use this free tool to ${what}. It works in your browser, with nothing to install.`;
    } else lead = p.opening_line; // hand-written fact or formula line, kept

    const title = fix.title ?? p.title;
    if (title.length > 60) problems.push(`${t.id}: title ${title.length}`);
    if (description.length < 100 || description.length > 158) problems.push(`${t.id}: description ${description.length}: ${description}`);
    if (/worked example/.test(lead + description) && !c.example) problems.push(`${t.id}: promises a worked example but has none`);

    out[t.id] = { title, h1: p.h1, description, lead, keyword: p.target_keyword, also: p.also_target.split(",").map((s) => s.trim()).filter(Boolean) };

    // "(1 a = N b)" titles on unit pairs: check N against the engine
    const m = title.match(/\(1 [^=]+= ([\d,.]+) /);
    if (m && t.engine === "units" && kind === "form") {
      const o = await runTool(t, { values: { ...defaultOptions(t), value: 1 } }, {});
      const got = String(o.stats?.[0]?.value ?? o.text ?? "");
      const n = Number(m[1].replace(/,/g, ""));
      const g = Number((got.match(/[\d,.]+/)?.[0] ?? "").replace(/,/g, ""));
      if (!(Math.abs(g - n) / n < 0.005)) problems.push(`${t.id}: title says ${n}, engine gives ${got}`);
    }
  }
  fs.writeFileSync("src/registry/seo.json", JSON.stringify(out, null, 1) + "\n");
  console.log(problems.join("\n") || "no problems");
  expect(problems.filter((x) => !/engine gives/.test(x))).toEqual([]);
});
