/**
 * Comparison facts: the one source for /compare and /alternatives pages, their structured data and
 * llms.txt (Orlume B6). Rule: every statement about another product is taken from that product's
 * own website on the checked date, with the URL it came from. Where their site does not state
 * something, we say so and link their page; we never fill the gap with a guess.
 */
export const FACTS_CHECKED = "2026-12-12";
export const FACTS_CHECKED_LABEL = "December 2026";

export interface Fact {
  /** what their own site says, paraphrased closely or quoted */
  text: string;
  /** the official page it came from */
  src?: string;
}

export interface Competitor {
  slug: string;
  name: string;
  url: string;
  kind: "pdf" | "image" | "convert";
  /** one line: what it is */
  summary: string;
  free: Fact;
  paid: Fact;
  account: Fact;
  uploads: Fact;
  desktop: Fact;
  /** what it is best for, said fairly */
  bestFor: string;
  /** where UNFCK is the better pick (3 points, each true of UNFCK today) */
  unfckEdge: string[];
  /** honest: when the other tool is the better choice */
  chooseThem: string;
  /** UNFCK tools that do this service's main jobs */
  tools: string[];
}

const NOT_STATED = (url: string): Fact => ({ text: "Not stated on their site; see their page", src: url });

export const COMPETITORS: Competitor[] = [
  {
    slug: "smallpdf",
    name: "Smallpdf",
    url: "https://smallpdf.com",
    kind: "pdf",
    summary: "An online PDF suite with free tools and a Pro subscription.",
    free: { text: "Up to 2 conversions per day for free users, with limited access to basic features of 21 tools.", src: "https://smallpdf.com/support" },
    paid: { text: "Pro plan, billed per user (annual or monthly), with a 7-day free trial.", src: "https://smallpdf.com/" },
    account: { text: "Free features are available to non-registered users as well as free accounts.", src: "https://smallpdf.com/support" },
    uploads: { text: "Files are processed on Smallpdf's servers and removed automatically after one hour for most tools.", src: "https://smallpdf.com/support" },
    desktop: { text: "Desktop and mobile apps are included with Pro.", src: "https://smallpdf.com/support" },
    bestFor: "Teams who want a polished PDF suite with OCR, e-signatures and cloud file storage, and are happy to pay for it.",
    unfckEdge: [
      "No daily cap: compress, merge, split or convert as many PDFs as you like, for free.",
      "Your files are never uploaded: UNFCK processes them inside your browser, so there is no server copy to delete.",
      "No sign-up and no trial to cancel: every tool is free with nothing locked behind a plan.",
    ],
    chooseThem: "Pick Smallpdf if you need OCR on scanned PDFs, signature workflows with tracking, or documents stored in the cloud and shared with a team. UNFCK has no OCR and keeps nothing online.",
    tools: ["compress-pdf", "merge-pdf", "split-pdf", "pdf-to-word", "pdf-to-jpg", "jpg-to-pdf", "docx-to-pdf", "pdf-editor"],
  },
  {
    slug: "ilovepdf",
    name: "iLovePDF",
    url: "https://www.ilovepdf.com",
    kind: "pdf",
    summary: "An online PDF toolkit with a free tier and a Premium subscription.",
    free: { text: "Free plan with limited document processing and per-tool file and batch limits (for example Compress PDF: 200 MB on Free).", src: "https://www.ilovepdf.com/pricing" },
    paid: { text: "Premium plan, billed per user monthly or yearly.", src: "https://www.ilovepdf.com/pricing" },
    account: { text: "Free tools start without a plan (\"Start for free\"); Premium needs an account.", src: "https://www.ilovepdf.com/pricing" },
    uploads: { text: "Files travel encrypted to iLovePDF's servers and are deleted automatically within 2 hours.", src: "https://www.ilovepdf.com/help/security" },
    desktop: { text: "Desktop app for Windows and macOS, which processes files locally, is a Premium feature.", src: "https://www.ilovepdf.com/pricing" },
    bestFor: "People who want a broad online PDF toolkit with OCR, workflows and an ad-free Premium plan.",
    unfckEdge: [
      "No batch caps: tools that take several files (merge, images to PDF, batch compress) accept as many as your device can handle.",
      "Local processing without paying: iLovePDF's offline desktop app is Premium, while every UNFCK tool runs on your device for free.",
      "No account, no ads in the tool, and nothing to delete afterwards.",
    ],
    chooseThem: "Pick iLovePDF if you need OCR (PDF to Word with OCR, OCR PDF) or saved workflows across a team. UNFCK has neither.",
    tools: ["compress-pdf", "merge-pdf", "split-pdf", "pdf-to-word", "pdf-to-jpg", "jpg-to-pdf", "protect-pdf", "unlock-pdf"],
  },
  {
    slug: "pdf24",
    name: "PDF24 Tools",
    url: "https://tools.pdf24.org",
    kind: "pdf",
    summary: "Free online PDF tools and a free Windows desktop app, funded by advertising.",
    free: { text: "All tools are free of charge and without restrictions; no artificial limits.", src: "https://tools.pdf24.org/en/" },
    paid: { text: "No paid plan: the online tools and PDF24 Creator are free, financed by advertising on the website.", src: "https://tools.pdf24.org/en/faq" },
    account: { text: "No login described for the PDF tools.", src: "https://tools.pdf24.org/en/" },
    uploads: { text: "Online tools upload files to PDF24's servers in the EU; they are deleted after one hour.", src: "https://tools.pdf24.org/en/faq" },
    desktop: { text: "PDF24 Creator, free, for Windows only; files stay on your PC.", src: "https://tools.pdf24.org/en/creator" },
    bestFor: "People on Windows who want a free installed PDF app, or who are happy to upload files to EU servers.",
    unfckEdge: [
      "Local processing on any device, including Mac, Linux, iPhone and Android: PDF24's offline app is Windows-only.",
      "The online tools never upload your file, so there is no server copy, even for an hour.",
      "Beyond PDFs: hundreds of free tools for images, video, audio, text, code and data in the same place.",
    ],
    chooseThem: "Pick PDF24 Creator if you are on Windows and want an installed app with a virtual PDF printer. UNFCK runs in the browser and installs nothing.",
    tools: ["compress-pdf", "merge-pdf", "split-pdf", "pdf-to-word", "pdf-to-jpg", "jpg-to-pdf", "rotate-pdf", "pdf-organizer"],
  },
  {
    slug: "sejda",
    name: "Sejda",
    url: "https://www.sejda.com",
    kind: "pdf",
    summary: "Online and desktop PDF tools with free daily limits and paid passes.",
    free: { text: "Free web use with page and hourly limits and tool-specific limits; the free desktop app allows 3 tasks per day, documents up to 50 MB and 200 pages.", src: "https://www.sejda.com/pricing" },
    paid: { text: "Web Week Pass from $5 per user for 7 days (one-time); Desktop+Web Annual $63 per user per year.", src: "https://www.sejda.com/pricing" },
    account: { text: "No sign-up required for free web use.", src: "https://www.sejda.com/pricing" },
    uploads: { text: "Sejda Web uploads documents and processes them on its servers; files are permanently deleted after processing.", src: "https://www.sejda.com/privacy" },
    desktop: { text: "Sejda Desktop for Mac, Windows and Linux processes files locally, free with daily limits.", src: "https://www.sejda.com/desktop" },
    bestFor: "Detailed PDF editing (including editing existing text) with a short paid pass when you need more than the free limits.",
    unfckEdge: [
      "No hourly, daily or page limits on the free tools.",
      "Local processing in the browser with nothing to install and no 3-tasks-a-day cap.",
      "No pass to buy: every tool is free all the time.",
    ],
    chooseThem: "Pick Sejda if you need to edit the existing text inside a PDF or run OCR. UNFCK's PDF Editor adds text, signatures, shapes, whiteout and redaction, but does not rewrite existing text.",
    tools: ["pdf-editor", "compress-pdf", "merge-pdf", "split-pdf", "pdf-to-word", "pdf-organizer", "rotate-pdf", "protect-pdf"],
  },
  {
    slug: "adobe-acrobat-online",
    name: "Adobe Acrobat online",
    url: "https://www.adobe.com/acrobat/online.html",
    kind: "pdf",
    summary: "Adobe's free online PDF tools, a front door to paid Acrobat plans.",
    free: { text: "25+ tools to try for free with limited use; unlimited use, batch processing and advanced settings need a paid Acrobat plan.", src: "https://www.adobe.com/acrobat/online/compress-pdf.html" },
    paid: { text: "Acrobat Standard is the cheapest individual plan; prices vary by country.", src: "https://www.adobe.com/acrobat/pricing.html" },
    account: { text: "Sign in (or create a free account) to use the online tools.", src: "https://www.adobe.com/acrobat/online/compress-pdf.html" },
    uploads: { text: "Files are handled by Adobe's servers and deleted unless you sign in to save them.", src: "https://www.adobe.com/acrobat/online/compress-pdf.html" },
    desktop: { text: "Acrobat desktop apps come with the paid plans.", src: "https://www.adobe.com/acrobat/pricing.html" },
    bestFor: "Professionals who need full Acrobat: editing existing text, forms, OCR, e-signatures and compliance features.",
    unfckEdge: [
      "No sign-in: open a tool and use it.",
      "No usage cap or batch paywall on compress, merge, split and convert.",
      "Files stay on your device instead of going to a server.",
    ],
    chooseThem: "Pick Acrobat if you need professional PDF editing, accessible-PDF checks, advanced forms or OCR. Those are beyond UNFCK's free tools.",
    tools: ["compress-pdf", "merge-pdf", "split-pdf", "pdf-to-word", "pdf-to-excel", "pdf-editor", "protect-pdf", "rotate-pdf"],
  },
  {
    slug: "tinypng",
    name: "TinyPNG",
    url: "https://tinypng.com",
    kind: "image",
    summary: "An online image compressor (Tinify) with a free web tier and paid Web Pro.",
    free: { text: "Web Free compresses up to 20 images per session, max 5 MB each, without an account.", src: "https://tinypng.com/web" },
    paid: { text: "Web Pro is $39 per year (about $3.25 a month billed annually): unlimited compressions, up to 75 MB per image, ad free.", src: "https://tinypng.com/pricing/web" },
    account: { text: "No account needed for Web Free.", src: "https://tinypng.com/web" },
    uploads: { text: "Images are uploaded and kept encrypted, with download links expiring after 8 hours and deletion within 48 hours.", src: "https://tinypng.com/web" },
    desktop: NOT_STATED("https://tinypng.com/"),
    bestFor: "Fast, well-tuned PNG and JPEG compression in the browser, and an API for developers.",
    unfckEdge: [
      "No 20-image or 5 MB cap: compress as many images, as large as your device can handle.",
      "Your photos are never uploaded, so there is nothing kept for 48 hours.",
      "A before/after slider and exact sizes for every file, plus resizing and format conversion (WebP, AVIF, JPG, PNG) in the same place.",
    ],
    chooseThem: "Pick TinyPNG if you want its compression API for a build pipeline or CMS plugin. UNFCK has no API; it is for people working in the browser.",
    tools: ["image-compressor", "png-compressor", "jpg-compressor", "image-converter", "image-resizer", "heic-to-jpg"],
  },
  {
    slug: "squoosh",
    name: "Squoosh",
    url: "https://squoosh.app",
    kind: "image",
    summary: "Google Chrome Labs' open-source image compressor that runs in the browser.",
    free: { text: "Open source (Apache-2.0); no price or plan is shown on the app.", src: "https://github.com/GoogleChromeLabs/squoosh" },
    paid: { text: "No paid plan is shown.", src: "https://squoosh.app/" },
    account: { text: "No sign-in shown; open the app and drop an image.", src: "https://squoosh.app/" },
    uploads: { text: "Images are compressed locally and never sent to a server; it uses Google Analytics, including before and after image size values.", src: "https://github.com/GoogleChromeLabs/squoosh" },
    desktop: { text: "Runs in the browser; the code is public, so it can be self-hosted.", src: "https://github.com/GoogleChromeLabs/squoosh" },
    bestFor: "Developers who want an open-source, in-browser compressor they can read or self-host.",
    unfckEdge: [
      "Compress a whole batch of images in one go, with the size saved shown for each file.",
      "No image data in analytics: UNFCK doesn't report your image sizes anywhere (its pages only count anonymous visits).",
      "Everything around compression in the same place: resize, crop, convert HEIC, WebP and AVIF, and make PDFs from images.",
    ],
    chooseThem: "Pick Squoosh if you want an open-source tool you can inspect or host yourself. Both keep your images on your device.",
    tools: ["image-compressor", "png-compressor", "jpg-compressor", "image-converter", "image-resizer", "heic-to-jpg"],
  },
  {
    slug: "iloveimg",
    name: "iLoveIMG",
    url: "https://www.iloveimg.com",
    kind: "image",
    summary: "An online image toolkit from the makers of iLovePDF, with a free tier and Premium.",
    free: { text: "Free Basic plan with access to essential tools and limited processing; Premium unlocks unlimited image processing and removes ads.", src: "https://www.iloveimg.com/pricing" },
    paid: { text: "Premium plan, per user, billed monthly or yearly.", src: "https://www.iloveimg.com/pricing" },
    account: { text: "Not stated for the free tools; Premium needs an account.", src: "https://www.iloveimg.com/pricing" },
    uploads: { text: "Images are uploaded for processing and deleted automatically within 2 hours.", src: "https://www.iloveimg.com/help/security" },
    desktop: { text: "A desktop app for Windows and macOS processes files locally.", src: "https://www.iloveimg.com/help/security" },
    bestFor: "People who already use iLovePDF and want the same style of image tools, with an ad-free Premium plan.",
    unfckEdge: [
      "Unlimited image processing for free, with no Premium needed.",
      "Images are never uploaded: compress, resize and convert inside your browser.",
      "No ads inside the tools and no account to create.",
    ],
    chooseThem: "Pick iLoveIMG if you want its desktop app or already pay for the iLovePDF and iLoveIMG Premium bundle for a team.",
    tools: ["image-compressor", "image-resizer", "image-converter", "image-cropper", "heic-to-jpg", "jpg-to-png"],
  },
  {
    slug: "cloudconvert",
    name: "CloudConvert",
    url: "https://cloudconvert.com",
    kind: "convert",
    summary: "An online file converter for hundreds of formats, priced in conversion credits.",
    free: { text: "10 conversions per day, files up to 1 GB, up to 5 minutes of processing per conversion.", src: "https://cloudconvert.com/pricing" },
    paid: { text: "Credit packages (one-time, never expire) and monthly subscriptions, usually one credit per minute of conversion time.", src: "https://cloudconvert.com/pricing" },
    account: { text: "Usable with or without optional registration.", src: "https://cloudconvert.com/privacy" },
    uploads: { text: "Files are transferred to and temporarily stored on CloudConvert's servers, deleted after 24 hours at the latest.", src: "https://cloudconvert.com/privacy" },
    desktop: NOT_STATED("https://cloudconvert.com/"),
    bestFor: "Rare formats and heavy conversions (CAD, ebooks, large video) that a browser can't do, and its developer API.",
    unfckEdge: [
      "No 10-a-day cap: convert as many files as you like.",
      "Your files are never uploaded; conversions run in your browser.",
      "No credits to count or buy.",
    ],
    chooseThem: "Pick CloudConvert for formats UNFCK doesn't cover, very large video jobs that would strain a phone or laptop, or its API.",
    tools: ["image-converter", "video-converter", "audio-converter", "heic-to-jpg", "docx-to-pdf", "pdf-to-word", "video-compressor"],
  },
];

export const COMPETITOR_MAP = Object.fromEntries(COMPETITORS.map((c) => [c.slug, c])) as Record<string, Competitor>;

/** UNFCK's own row, stated the same way (true of every tool today). */
export const UNFCK_FACTS = {
  free: "Every tool is free with no daily, hourly or per-file caps; the only limit is your device's memory.",
  paid: "None. Kept free by tips and labelled ads outside the tools.",
  account: "No account, no sign-up, no trial.",
  uploads: "Files are processed in your browser and never uploaded. (Pages report anonymous visit counts to Cloudflare Web Analytics.)",
  desktop: "Nothing to install; works in any modern browser on desktop and phone.",
};
