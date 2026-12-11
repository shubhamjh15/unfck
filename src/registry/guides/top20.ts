import type { Guide } from "./types";

/** Batch 20. */
export const TOP_GUIDES_20: Record<string, Guide> = {
  "hex-to-rgb": {
    title: "HEX to RGB Converter: Color Code to rgb()",
    description: "Convert a HEX colour code to RGB instantly. Accepts 3, 4, 6 and 8-digit hex, colour names and any CSS colour syntax. Formula, chart and Excel method.",
    intro: [
      "Paste a hex colour like #7cffc4 and get it as rgb(124, 255, 196). Short hex (#fc0), hex with alpha (#7cffc480), CSS colour names and any other CSS colour syntax (hsl(), oklch(), lab()…) are accepted as input. For HSL, OKLCH, CMYK and every other format at once, use the Color Converter.",
      "The maths follows the CSS Color 4 specification, so the values match what browsers render.",
    ],
    steps: ["Paste a hex code (with or without #).", "Read the RGB value and the other formats.", "Copy the one you need."],
    sections: [
      {
        h: "How HEX to RGB works",
        body: [
          "A hex code is three pairs of base-16 digits: red, green and blue, each from 00 (0) to FF (255). Convert each pair to decimal:",
          { code: "#7CFFC4\n7C = 7×16 + 12 = 124   (red)\nFF = 15×16 + 15 = 255  (green)\nC4 = 12×16 + 4 = 196   (blue)\n→ rgb(124, 255, 196)" },
          "Short hex doubles each digit: #FC0 = #FFCC00. An 8-digit hex adds alpha: #7CFFC480 has 80 hex = 128/255 ≈ 50% opacity.",
        ],
      },
      {
        h: "Common colours",
        body: [
          {
            table: {
              columns: ["HEX", "RGB", "Name"],
              rows: [
                ["#000000", "rgb(0, 0, 0)", "black"],
                ["#FFFFFF", "rgb(255, 255, 255)", "white"],
                ["#FF0000", "rgb(255, 0, 0)", "red"],
                ["#00FF00", "rgb(0, 255, 0)", "lime"],
                ["#0000FF", "rgb(0, 0, 255)", "blue"],
                ["#808080", "rgb(128, 128, 128)", "grey"],
                ["#FFA500", "rgb(255, 165, 0)", "orange"],
              ],
            },
          },
          "Going the other way? RGB to HEX. For all formats at once, the Color Converter; to check text on that colour is readable, the Color Contrast Checker.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert HEX to RGB?", a: "Split the code into three pairs and convert each from hexadecimal: #FF8000 → 255, 128, 0." },
      { q: "Is HEX the same as RGB?", a: "Yes, they describe the same sRGB colour; hex is just RGB written in base 16." },
      { q: "How do I convert HEX to RGB in Excel?", a: "=HEX2DEC(MID(A1,2,2)), =HEX2DEC(MID(A1,4,2)) and =HEX2DEC(MID(A1,6,2)) for a code like #7CFFC4 in A1." },
      { q: "What about CMYK for print?", a: "Use the Color Converter or HEX to CMYK for a simple conversion. Professional print needs your printer's ICC colour profile for exact matches." },
      { q: "Does it accept colour names?", a: "Yes, any CSS name like tomato or rebeccapurple." },
    ],
  },

  "utm-builder": {
    title: "UTM Link Builder: Campaign URLs for GA4",
    description: "Build UTM tracking links for Google Analytics 4: source, medium, campaign, term, content and ID, correctly encoded, lowercase by default. Free and private.",
    intro: [
      "Paste your page URL, fill in the campaign source, medium and name (plus term, content and campaign ID if you use them), and copy a correctly encoded tracking link. Parameters already on the URL are kept, and everything is lowercased by default because GA4 treats \"Email\" and \"email\" as different values.",
      "Example: https://unfck.site/tools with source newsletter, medium email and campaign december-launch becomes https://unfck.site/tools?utm_source=newsletter&utm_medium=email&utm_campaign=december-launch.",
    ],
    steps: ["Paste the landing page URL.", "Fill in source, medium and campaign (term, content and ID are optional).", "Copy the tracking link."],
    sections: [
      {
        h: "What each UTM parameter means",
        body: [
          {
            table: {
              columns: ["Parameter", "Answers", "Examples"],
              rows: [
                ["utm_source", "Who sent the visit?", "google, newsletter, linkedin, partner-site"],
                ["utm_medium", "What kind of channel?", "email, cpc, social, referral, affiliate"],
                ["utm_campaign", "Which campaign?", "black-friday-2026, spring-launch"],
                ["utm_term", "Which keyword (paid search)?", "free pdf editor"],
                ["utm_content", "Which link or ad variant?", "header-button, image-ad-b"],
                ["utm_id", "Campaign ID for data import", "cmp-1042"],
              ],
            },
          },
        ],
      },
      {
        h: "Rules that keep reports clean",
        body: [
          {
            list: [
              "Use GA4's standard medium names (email, cpc, social, referral, display, affiliate) so traffic lands in the right default channel group.",
              "Stay lowercase and consistent; agree a naming sheet with your team.",
              "Never put UTMs on internal links between your own pages: it restarts the session attribution.",
              "Use hyphens instead of spaces. If you do use spaces or special characters, they're encoded correctly here.",
            ],
          },
          "Long links? Shorten them with your link shortener of choice; the parameters survive the redirect. To strip UTMs and other trackers from a link you're sharing, use the Tracking Parameter Remover; for any other parameters, the Query String Builder. Put the link in a QR code with the QR Code Generator for print campaigns.",
        ],
      },
    ],
    faq: [
      { q: "What is a UTM link?", a: "A normal URL with utm_ parameters added so analytics tools can tell which campaign, source and medium brought each visit." },
      { q: "Which UTM parameters are required?", a: "utm_source, utm_medium and utm_campaign are the core three. Term, content and ID are optional." },
      { q: "Are UTM parameters case-sensitive?", a: "Yes, in GA4. \"Facebook\" and \"facebook\" are separate rows, which is why lowercase is on by default." },
      { q: "Do UTMs hurt SEO?", a: "No, if you use them on external campaign links only. Search engines usually consolidate them with the canonical URL." },
      { q: "Is this the same as Google's Campaign URL Builder?", a: "Yes, it builds the same links, keeps existing parameters, encodes values properly and runs privately in your browser." },
    ],
  },

  "jfif-to-jpg": {
    title: "JFIF to JPG Converter: Open JFIF Anywhere",
    description: "Convert JFIF images to standard .jpg files, in bulk, free and in your browser. Why Windows saves pictures as JFIF and how to stop it.",
    intro: [
      "Drop one or more .jfif files and get standard .jpg images that every app, website and upload form accepts. JFIF is JPEG with a different file extension, so this simply re-saves each image as a .jpg; at the default quality of 90 the result looks the same as the original.",
      "Convert several at once and download them as a ZIP. Re-saving removes EXIF data such as GPS location, and nothing is uploaded.",
    ],
    steps: ["Drop your .jfif files onto the box.", "Leave quality at 90 (or raise it).", "Convert and download, singly or as a ZIP."],
    sections: [
      {
        h: "Why do I have JFIF files?",
        body: [
          "JFIF (JPEG File Interchange Format) is the standard container most JPEG images use internally. Windows associates the .jfif extension with JPEG through a registry setting, and some versions save images copied from the web or from Chrome as .jfif. Many upload forms then reject the file because they only accept .jpg or .jpeg.",
        ],
      },
      {
        h: "Other quick fixes",
        body: [
          {
            list: [
              "Rename it: changing .jfif to .jpg usually works, because the data is already JPEG. Some apps still check more strictly, which is when converting helps.",
              "Windows: open in Paint → File → Save as → JPEG picture.",
              "Stop Windows saving as JFIF: in the Registry Editor, set HKEY_CLASSES_ROOT\\MIME\\Database\\Content Type\\image/jpeg → Extension to .jpg (advanced users; back up the registry first).",
            ],
          },
          "Need PNG or WebP instead? The Image Converter handles every format. To shrink the result, use the Image Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Is JFIF the same as JPG?", a: "Yes, the image data is JPEG. Only the file extension differs." },
      { q: "Can I just rename .jfif to .jpg?", a: "Usually yes. Converting is the safer option when an app or form still refuses the renamed file." },
      { q: "Will I lose quality?", a: "Re-saving JPEG loses a tiny amount at quality 90, not visible in normal use. Raise the quality slider for archival copies." },
      { q: "Can I convert many JFIF files at once?", a: "Yes, drop them together and download a ZIP." },
      { q: "Is it safe?", a: "Yes. Conversion happens in your browser and nothing is uploaded." },
    ],
  },

  "image-sharpen": {
    title: "Sharpen Image Online: Fix Soft, Blurry Photos",
    description: "Sharpen soft or slightly blurry photos online with an adjustable strength. Batch process JPG, PNG, WebP and HEIC in your browser, with no upload.",
    intro: [
      "Drop a photo that's a little soft (slight camera shake, a resized image, a scan) and sharpen it with an adjustable strength. The filter boosts the contrast at edges, which makes detail look crisper. Several images can be processed in one go and saved in their original format or another.",
      "Sharpening can't recover detail that was never captured: a badly out-of-focus or motion-blurred photo will look harsher, not clearer. It works best on mild softness.",
    ],
    steps: ["Drop your photos onto the box.", "Set the strength (60 is a good start).", "Process, compare and download."],
    sections: [
      {
        h: "Getting good results",
        body: [
          {
            list: [
              "Use a light touch: 30–60 for photos, more for screenshots and text.",
              "Sharpen last, after resizing and other edits; resizing softens images again.",
              "Look at 100% zoom. Bright halos along edges or a gritty sky mean it's too strong.",
              "Noisy, high-ISO photos get noisier when sharpened; reduce noise first.",
            ],
          },
        ],
      },
      {
        h: "More control",
        body: [
          "The Photo Editor has an unsharp-mask sharpening slider with a live before/after preview, alongside exposure and colour adjustments. The opposite effect, softening a background or hiding details, is in Blur Image; to resize first, use the Image Resizer.",
        ],
      },
    ],
    faq: [
      { q: "Can I unblur a photo?", a: "You can make a mildly soft photo look sharper. Heavily blurred photos can't be restored by sharpening; that needs AI reconstruction, which invents detail." },
      { q: "Does sharpening reduce quality?", a: "Too much creates halos and noise. Moderate strength improves perceived sharpness without visible artefacts." },
      { q: "Which formats are supported?", a: "JPG, PNG, WebP, AVIF, GIF (first frame), BMP, TIFF, SVG and iPhone HEIC." },
      { q: "Can I sharpen many photos at once?", a: "Yes, they're all processed with the same strength." },
      { q: "Are my photos uploaded?", a: "No, processing happens in your browser." },
    ],
  },

  "image-pixelator": {
    title: "Pixelate Image Online: Pixel Art and Censor Effect",
    description: "Pixelate a whole image into square blocks: adjustable block size for a pixel-art look or to obscure details. Batch, any format, no upload.",
    intro: [
      "Drop an image and turn it into square blocks of colour. Choose the block size: small blocks give a retro pixel-art look, large ones make details unreadable. Several images can be pixelated in one go, in their original format or another.",
      "This pixelates the whole picture. To hide only part of a photo, such as a face, a number plate or an address, use the pixelation tool in the Photo Editor or the Screenshot Studio and drag over the area.",
    ],
    steps: ["Drop your images onto the box.", "Set the block size in pixels.", "Process and download."],
    sections: [
      {
        h: "Choosing a block size",
        body: [
          {
            table: {
              columns: ["Block size", "Effect"],
              rows: [
                ["4–8 px", "Subtle, retro 8-bit look"],
                ["12–20 px", "Clearly pixel art; faces still recognisable at a distance"],
                ["30 px or more", "Details hidden; only colours and shapes remain"],
              ],
            },
          },
          "Block size is in pixels of the original image, so a large photo needs bigger blocks for the same look as a small one.",
        ],
      },
      {
        h: "Is pixelation safe for hiding information?",
        body: [
          "Not always. Small blocks over text can sometimes be reversed by guessing what produced them, especially for numbers. For anything sensitive, cover it with a solid box (the redaction tools in the Screenshot Studio and the Photo Editor) rather than pixelating it. Blur Image gives a softer look for backgrounds.",
        ],
      },
    ],
    faq: [
      { q: "How do I pixelate part of an image?", a: "Use the Photo Editor or Screenshot Studio and drag the pixelate tool over the area; this page pixelates the whole image." },
      { q: "Can pixelation be undone?", a: "The original detail is gone from the saved file, but small blocks over short text can sometimes be guessed. Use a solid box for secrets." },
      { q: "How do I make pixel art from a photo?", a: "Pixelate with a block size of 8–16, then reduce colours if you like. Shrinking the image with the Image Resizer first gives a similar effect." },
      { q: "Does it keep transparency?", a: "Yes for PNG and WebP output." },
      { q: "Is my image uploaded?", a: "No, it's processed in your browser." },
    ],
  },

  "favicon-generator": {
    title: "Favicon Generator: favicon.ico, Apple, Android",
    description: "Make a complete favicon set from one image: favicon.ico, 16 and 32 px PNGs, Apple touch icon, Android and maskable icons, web manifest and the HTML.",
    intro: [
      "Drop a logo or square image and get every icon a modern website needs: a favicon.ico (16, 32 and 48 px inside), favicon-16x16.png and favicon-32x32.png, a 180 px apple-touch-icon.png, 192 and 512 px Android Chrome icons, a 512 px maskable icon, a site.webmanifest and the HTML snippet to paste into your <head>.",
      "Set the site name and theme colour, and the background used behind the Apple and maskable icons. Everything is generated in your browser.",
    ],
    steps: [
      "Drop a square image (SVG or a PNG of at least 512 px is ideal).",
      "Enter the site name, background and theme colour.",
      "Download the files, put them in your site's root folder and paste the snippet into <head>.",
    ],
    sections: [
      {
        h: "What you get",
        body: [
          {
            table: {
              columns: ["File", "Size", "Used by"],
              rows: [
                ["favicon.ico", "16, 32, 48 px", "Browser tabs, bookmarks, Windows"],
                ["favicon-16x16.png / favicon-32x32.png", "16 / 32 px", "Modern browser tabs"],
                ["apple-touch-icon.png", "180 px", "iPhone and iPad home screen"],
                ["android-chrome-192x192.png / -512x512.png", "192 / 512 px", "Android home screen, PWA install"],
                ["maskable-512x512.png", "512 px", "Android adaptive icon shapes"],
                ["site.webmanifest", "-", "App name, icons and colours for PWAs"],
              ],
            },
          },
          { code: "<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"48x48\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"32x32\" href=\"/favicon-32x32.png\">\n<link rel=\"icon\" type=\"image/png\" sizes=\"16x16\" href=\"/favicon-16x16.png\">\n<link rel=\"apple-touch-icon\" href=\"/apple-touch-icon.png\">\n<link rel=\"manifest\" href=\"/site.webmanifest\">" },
        ],
      },
      {
        h: "Tips for a favicon that reads well",
        body: [
          {
            list: [
              "Simplify: at 16 px a detailed logo turns to mush. Use a symbol or one letter.",
              "Keep strong contrast; test against light and dark browser tabs.",
              "Leave padding inside the maskable icon: Android may crop it to a circle.",
              "Google Search shows your favicon in results, so make sure /favicon.ico isn't blocked in robots.txt.",
            ],
          },
          "Only need a single .ico? Use PNG to ICO. For iOS and Android app store icon sets, the App Icon Generator.",
        ],
      },
    ],
    faq: [
      { q: "What size should a favicon be?", a: "Provide several: 16 and 32 px for tabs, 48 px in the .ico, 180 px for Apple and 192/512 px for Android. This generator makes all of them from one image." },
      { q: "Do I still need favicon.ico?", a: "Yes, it's the fallback browsers and tools request by default at /favicon.ico." },
      { q: "Can I use an SVG as my favicon?", a: "Modern browsers support SVG favicons, but Safari and many tools still need PNG and ICO. Use the SVG as the source here." },
      { q: "Why doesn't my new favicon show?", a: "Browsers cache favicons aggressively. Hard-refresh, open the favicon URL directly, or try a private window." },
      { q: "Is my logo uploaded?", a: "No. Icons are generated in your browser." },
    ],
  },
};
