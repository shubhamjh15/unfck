import { family, opt } from "../define";
import type { OptionSpec, ToolDef } from "../types";

/** Tools added from the Dec 2026 growth plan (Tier 2 and Tier 4 searches). Facts behind each are noted in the processors. */
const calc = family("calculators", "calc", "form", { live: true });
const prod = family("productivity", "calc", "form", { live: true });
const gen = family("generators", "generate", "generate", { live: true });
const n = (id: string, label: string, def?: number, extra: Partial<OptionSpec> = {}): OptionSpec => opt.num(id, label, def as number, { required: true, ...extra });
const o = (id: string, label: string, def?: number, extra: Partial<OptionSpec> = {}): OptionSpec => opt.num(id, label, def as number, extra);
const count = opt.range("count", "How many", 12, 1, 50);

const nameGen = (kind: string, id: string, name: string, desc: string, keywords: string[], aliases: string[], about: string) =>
  gen(id, name, desc, { processor: "name-generator", params: { kind }, options: [count], keywords, aliases, about, related: ["band-name-generator", "podcast-name-generator", "clan-name-generator", "fantasy-name-generator", "random-name-generator"].filter((x) => x !== id) });

export const plan2026Tools: ToolDef[] = [
  calc("etsy-fee-calculator", "Etsy Fee Calculator", "Work out Etsy's listing, transaction and payment fees on a sale, and what you keep.", {
    fields: [n("price", "Item price ($)", 25, { min: 0 }), o("shipping", "Shipping you charge ($)", 5, { min: 0 }), n("quantity", "Quantity", 1, { min: 1 }), o("cost", "Your cost per item ($)", 8, { min: 0 }), o("shipCost", "Your shipping cost ($)", 4, { min: 0 }), o("offsiteAds", "Offsite Ads fee % (if the sale came from one)", 0, { min: 0 })],
    keywords: ["etsy fees", "etsy fee calculator", "etsy profit calculator", "etsy transaction fee"], aliases: ["etsy calculator", "etsy seller fees"],
    about: "Uses Etsy's US fees: $0.20 to list each item, a 6.5% transaction fee on the item price plus shipping and gift wrap, and payment processing of 3% + $0.25 per order. Add your own costs to see the real profit.",
    limitations: ["US Etsy Payments rates. Sellers in other countries pay different payment processing rates; sales tax isn't included."],
    related: ["amazon-fba-calculator", "profit-margin-calculator", "markup-calculator"],
  }),
  calc("amazon-fba-calculator", "Amazon FBA Calculator", "Profit, margin and ROI per unit after Amazon's referral and FBA fees.", {
    fields: [n("price", "Selling price ($)", 29.99, { min: 0 }), n("referral", "Referral fee %", 15, { min: 0 }), n("minimum", "Minimum referral fee per item ($)", 0.30, { min: 0 }), o("fbaFee", "FBA fulfilment fee ($)", 5.5, { min: 0 }), o("cost", "Product cost ($)", 7, { min: 0 }), o("inbound", "Shipping to Amazon per unit ($)", 0.8, { min: 0 }), o("storage", "Storage per unit ($)", 0.3, { min: 0 })],
    keywords: ["amazon fba calculator", "fba profit calculator", "amazon seller fees", "amazon referral fee"], aliases: ["fba calculator", "amazon profit calculator"],
    about: "Amazon charges a referral fee (a percentage that depends on the category, at least $0.30 per item on most categories) plus, with FBA, a fulfilment fee that depends on the item's size and weight. Enter your category's referral rate and the FBA fee from Amazon's revenue calculator; this works out profit, margin, ROI and your break-even price.",
    limitations: ["This model uses a single percentage and a per-item minimum. Enter the current values for your category. Tiered fees, discounts and taxes can change the actual payout."],
    related: ["etsy-fee-calculator", "profit-margin-calculator", "break-even-calculator"],
  }),
  calc("twitch-bits-calculator", "Twitch Bits to USD Calculator", "How much a streamer earns from Bits: one cent per Bit in chat.", {
    fields: [n("bits", "Bits", 1000, { min: 0 }), opt.select("where", "Where they were used", [["chat", "Cheered in chat"], ["extensions", "In an Extension"]])],
    keywords: ["twitch bits to usd", "bits to dollars", "how much is 1000 bits", "twitch bits calculator"], aliases: ["bits to usd", "twitch bits value"],
    about: "Twitch Partners and Affiliates receive $0.01 for every Bit cheered in their chat. Bits used in Extensions pay the streamer 80% of a cent, with 20% going to the Extension's developer.",
    related: ["percentage-calculator", "salary-calculator"],
  }),
  calc("roof-pitch-calculator", "Roof Pitch Calculator", "Roof pitch from rise and run (or an angle): pitch over 12, degrees, slope and rafter length.", {
    fields: [opt.select("mode", "I know", [["rise", "Rise and run"], ["angle", "The angle"]]), o("rise", "Rise", 6, { min: 0, showIf: { id: "mode", is: "rise" } }), o("run", "Run", 12, { min: 0, showIf: { id: "mode", is: "rise" } }), o("angle", "Angle (degrees)", 26.57, { min: 0, showIf: { id: "mode", is: "angle" } }), o("span", "Run of one roof side, for rafter length (optional)", 0, { min: 0 })],
    keywords: ["roof pitch calculator", "roof slope", "pitch to degrees", "6/12 pitch", "rafter length"], aliases: ["roof angle calculator", "rafter calculator"],
    about: "Roof pitch is written as rise over a 12-unit run, so a 6/12 roof rises 6 inches for every 12 inches across (26.57°). Enter rise and run in any one unit, or the angle, and get pitch, degrees, slope percentage and the rafter multiplier.",
    related: ["angle-converter", "pythagorean-calculator", "area-converter"],
  }),
  prod("budget-template", "Budget Template (Excel)", "A monthly budget spreadsheet from your income, with the 50/30/20 split, ready for Excel or Google Sheets.", {
    processor: "budget-template", live: false,
    fields: [n("income", "Monthly take-home income", 4000, { min: 0 }), opt.select("split", "Split", [["50-30-20", "50/30/20 (needs/wants/savings)"], ["60-20-20", "60/20/20"], ["70-20-10", "70/20/10"], ["40-30-30", "40/30/30 (saving hard)"]])],
    outputFormats: ["xlsx", "csv"],
    keywords: ["budget template", "monthly budget template", "budget spreadsheet", "50 30 20 budget", "excel budget template"], aliases: ["budget planner", "free budget template excel", "household budget template"],
    about: "Enter your monthly take-home pay and download an Excel workbook with planned amounts for each category, an Actual column to fill in, and differences and totals that update as you type. Opens in Excel, Google Sheets, Numbers and LibreOffice.",
    related: ["salary-calculator", "savings-goal-calculator", "loan-calculator"],
  }),
  gen("business-plan-template", "Business Plan Template", "A business plan outline in Word, following the sections the US Small Business Administration recommends.", {
    processor: "business-plan-template", live: false,
    options: [opt.text("business", "Business name", "", { placeholder: "Riverside Bakery" }), opt.select("format", "Format", [["traditional", "Traditional (for lenders and investors)"], ["lean", "Lean (one page)"]])],
    outputFormats: ["docx", "md"], outputExt: "md",
    keywords: ["business plan template", "business plan template word", "free business plan template", "lean business plan"], aliases: ["business plan outline", "business plan format", "sba business plan template"],
    about: "Choose the traditional format, the detailed one lenders and investors expect, or the lean one-page format. You get a Word document with every section and what to write in it, based on the US Small Business Administration's guidance.",
    related: ["invoice-generator", "budget-template", "markdown-to-docx"],
  }),
  gen("email-signature-generator", "Email Signature Generator", "A clean HTML email signature for Gmail, Outlook and Apple Mail, made in your browser.", {
    processor: "email-signature",
    options: [opt.text("name", "Name", "Alex Morgan"), opt.text("title", "Job title", "Product Designer"), opt.text("company", "Company", "Northwind"), opt.text("phone", "Phone", "+1 555 010 2030"), opt.text("email", "Email", "alex@example.com"), opt.text("website", "Website", "example.com"), opt.color("color", "Accent colour", "#d92a1c")],
    outputFormats: ["html"], outputExt: "html",
    keywords: ["email signature generator", "email signature", "gmail signature", "outlook signature", "html email signature"], aliases: ["free email signature", "signature for email", "professional email signature"],
    about: "Fill in your details and copy the signature into Gmail, Outlook or Apple Mail. It's built from simple tables and inline styles, which is what email apps render reliably, with clickable phone, email and website links.",
    related: ["signature-maker", "vcard-qr-code-generator", "html-formatter"],
  }),
  nameGen("band", "band-name-generator", "Band Name Generator", "Random band names to spark ideas, from 'The Velvet Wolves' to 'Neon Harbor'.", ["band name generator", "band names", "cool band names", "rock band name ideas"], ["band name ideas", "music group name generator"], "Puts together band names from hand-picked word lists in a mix of patterns, like 'The Hollow Sparrows' or 'Amber Machine'. Press Generate again for a fresh batch."),
  nameGen("podcast", "podcast-name-generator", "Podcast Name Generator", "Podcast name ideas for any topic, like 'Money Unpacked' or 'The Curious Lab'.", ["podcast name generator", "podcast names", "podcast name ideas"], ["podcast title generator", "name my podcast"], "Mixes topics, formats and hooks into podcast names, such as 'Tech After Dark' or 'Behind the Script'. Pick the ones that fit, then check they aren't already taken."),
  nameGen("clan", "clan-name-generator", "Clan Name Generator", "Clan, guild and team names for games, like 'Iron Legion' or 'Order of the Raven'.", ["clan name generator", "clan names", "guild name generator", "gaming team names"], ["guild names", "team name generator for games"], "Generates clan and guild names for games such as Clash of Clans, Call of Duty or MMOs, from patterns like 'Shadow Syndicate' and 'House Blackthorn'."),
  nameGen("fantasy", "fantasy-name-generator", "Fantasy Name Generator (D&D)", "Character names for D&D, novels and games, like 'Kaelindor the Wise'.", ["fantasy name generator", "d&d name generator", "dnd character names", "fantasy character names"], ["dnd name generator", "rpg name generator", "elf name generator"], "Builds fantasy names from syllables, sometimes with an epithet or homeland ('Thalwen of the Vale'), for D&D characters, NPCs, novels and games."),
  family("image", "image", "file", { accept: ".psd,image/vnd.adobe.photoshop", multiple: true, capabilities: ["canvas"], inputFormats: ["psd"] })("psd-to-png", "PSD to PNG", "Convert Photoshop PSD files to PNG or JPG without Photoshop, in your browser.", {
    processor: "psd-to-png",
    options: [opt.select("format", "Save as", [["png", "PNG"], ["jpg", "JPG"]])],
    outputFormats: ["png", "jpg"],
    keywords: ["psd to png", "psd to jpg", "open psd without photoshop", "psd viewer"], aliases: ["convert psd to png", "psd converter"],
    about: "Reads the flattened preview Photoshop saves inside every PSD (with Maximize PSD Compatibility on, which is the default) and saves it as a PNG or JPG. Uses the open-source ag-psd reader in your browser; the file isn't uploaded.",
    limitations: ["Exports the flattened image only, not separate layers.", "PSDs saved with Maximize Compatibility turned off have no flattened image to read."],
    related: ["png-to-jpg", "image-converter", "image-compressor"],
  }),
  family("audio", "media", "file", { accept: "audio/*,.mp3,.wav,.m4a,.ogg,.flac", capabilities: ["webaudio"], inputFormats: ["mp3", "wav", "m4a", "ogg", "flac"] })("mp3-to-midi", "MP3 to MIDI (Melody)", "Turn a sung, hummed or solo-instrument melody into a MIDI file.", {
    processor: "audio-to-midi",
    outputFormats: ["mid"],
    keywords: ["mp3 to midi", "audio to midi", "wav to midi", "hum to midi", "melody to midi"], aliases: ["convert mp3 to midi", "voice to midi"],
    about: "Tracks the pitch of a single melody with the YIN algorithm, cuts it into notes and writes a standard MIDI file you can open in any music app. Best with one voice or instrument at a time: singing, humming, whistling, a flute or a guitar line.",
    limitations: ["One melody only: chords, drums and full songs don't transcribe correctly.", "Notes keep their real timing at 120 bpm; quantise in your music app if you need them on a grid."],
    related: ["audio-converter", "online-tuner", "mp3-cutter"],
  }),
  family("files", "archive", "file", { accept: "*/*", multiple: true, processingMode: "main-thread", inputFormats: ["any"] })("file-compressor", "File Compressor", "Make any file smaller: photos and PDFs are compressed, everything else is zipped.", {
    processor: "file-compressor",
    options: [opt.check("bundle", "Put several files in one ZIP", true)],
    outputFormats: ["zip"],
    keywords: ["file compressor", "compress file", "reduce file size", "file size reducer", "compress files online"], aliases: ["file size compressor", "compress any file", "make file smaller"],
    about: "One place for any file. JPG, PNG and WebP photos are recompressed, PDFs are repacked without touching their text, and everything else is zipped at maximum compression. You always get the smallest version, never a bigger one.",
    limitations: ["Formats that are already compressed (MP4, MP3, ZIP, most JPGs) rarely shrink much; use the Video Compressor or Compress PDF's stronger modes for those."],
    related: ["zip-files", "image-compressor", "compress-pdf", "video-compressor"],
  }),
];
