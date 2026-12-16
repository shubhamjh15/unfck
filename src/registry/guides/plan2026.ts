import type { Guide } from "./types";

/**
 * Guides for the tools added from the Dec 2026 growth plan. Passport sizes come from the official pages
 * (US State Department, GOV.UK, Canada.ca, Indian missions), read 2026-12-16.
 */
export const PLAN_2026_GUIDES: Record<string, Guide> = {
  "compress-image-to-20kb": {
    title: "Compress Image to 20 KB Online, Free (Photo or Signature)",
    description: "Get a photo or signature scan under 20 KB for an online form, at the sharpest quality that fits. Free, works on your phone, and nothing is uploaded.",
    intro: [
      "Many application forms cap the photo or signature at 20 KB. A phone photo is usually 2 to 4 MB, a hundred times too big, so quality alone can't get there: the image also has to get smaller in pixels.",
      "Drop the image and you get the sharpest version under 20 KB. The tool tries qualities from high to low at full size first, and only if none fits does it shrink the dimensions a quarter at a time and try again.",
    ],
    steps: ["Drop your photo or signature scan.", "Leave the target at 20 KB (or type a little less, such as 19, for a form that counts 1 KB as 1,000 bytes).", "Keep JPG unless the form says WebP is accepted.", "Download and check the file size before you upload."],
    sections: [
      {
        h: "Get a better result at 20 KB",
        body: [
          {
            list: [
              "Crop first. A photo cropped to the head and shoulders keeps far more detail at 20 KB than a full-length shot.",
              "If the form also gives pixel dimensions (for example 200 × 230 px), resize to them first with the Image Resizer: a small image fits 20 KB at high quality.",
              "For signatures, use the Signature Resizer instead: it trims the empty paper, fits the exact pixel box and stays under the limit in one step.",
              "Light, plain backgrounds compress much smaller than busy ones.",
            ],
          },
        ],
      },
      {
        h: "What fits in 20 KB",
        body: [
          {
            table: {
              columns: ["Image", "At 20 KB"],
              rows: [
                ["Signature, about 300 × 100 px", "Sharp, usually with room to spare"],
                ["Face photo, about 200 × 250 px", "Good quality"],
                ["Face photo, about 400 × 500 px", "Acceptable; some softness"],
                ["Full phone photo", "Only after shrinking to a few hundred pixels across"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I reduce a photo to 20 KB on my phone?", a: "Open this page in your phone's browser, choose the photo, and download the result. It runs in the browser, so there's no app to install and the photo isn't uploaded." },
      { q: "Why does my 20 KB photo look blurry?", a: "The original was large, so it had to be shrunk a lot. Crop to the face first, or resize to the form's pixel size, and the 20 KB will go much further." },
      { q: "The form says the file is still too big. Why?", a: "Some forms count 1 KB as 1,000 bytes, so 20 KB means 20,000 bytes, not 20,480. Set the target to 19 KB to be safe." },
      { q: "Can I compress to 10 KB or 50 KB instead?", a: "Yes: change the target here, or use Compress Image to Exact Size, which takes any target." },
    ],
  },
  "signature-resizer": {
    title: "Signature Resizer: Resize Signature to Pixels & KB, Free",
    description: "Resize a signature scan to the exact pixel size and KB limit an online form asks for. Trims empty paper, centres it on white, saves a JPG. Free.",
    intro: [
      "Online application forms often want the signature at an exact size, such as 300 × 100 pixels and under 20 KB, and reject anything else. Enter both numbers and you get one JPG that meets them.",
      "The empty paper around the ink is trimmed first, so the signature fills the box instead of sitting small in one corner. It's then centred on white and saved at the sharpest JPG quality under the limit.",
    ],
    steps: ["Sign in dark ink on plain white paper and scan it or take a photo in even light.", "Enter the width and height in pixels that the form asks for.", "Enter the size limit in KB.", "Drop the image and download the JPG."],
    sections: [
      {
        h: "Getting a clean signature",
        body: [
          {
            list: [
              "Use a black or dark blue pen; light pencil can fade when it's shrunk.",
              "Photograph from straight above, in daylight, without the phone's shadow on the paper. Shadows can look like ink and stop the trim working.",
              "Sign at a normal size. A signature squeezed into a small space looks cramped when enlarged.",
              "If you need a transparent PNG for documents instead, use the Signature Maker.",
            ],
          },
        ],
      },
      {
        h: "How the size is met",
        body: ["The signature is scaled to fit inside the box without stretching, so it keeps its shape; any space left over is white. Then nine JPG qualities are tested from high to low, and the best one under your KB limit is kept. If even the lowest quality is too big for that pixel size, the tool says so instead of returning a file the form would reject."],
      },
    ],
    faq: [
      { q: "What size should a signature be for an online form?", a: "Use exactly what the form states; it varies between forms. Common requests are a few hundred pixels wide by around 100 high, under 10 to 50 KB." },
      { q: "Will my signature be stretched?", a: "No. It's scaled to fit inside the box with its shape kept, and centred on white." },
      { q: "Is my signature uploaded?", a: "No. Everything happens in your browser, so the image never leaves your device." },
      { q: "Can I get a transparent signature?", a: "This tool makes a JPG on white, which is what forms usually want. For a transparent PNG to put on documents, use the Signature Maker." },
      { q: "The form also wants a photo. Which tool do I use?", a: "For a photo with a KB limit, use Compress Image to 20 KB, or Compress Image to Exact Size for other limits. For a passport-style photo at an exact print size, use the Passport Photo Maker." },
    ],
  },
  "passport-photo-maker": {
    title: "Passport Photo Maker: 2x2 in & 35x45 mm, Free Print Sheet",
    description: "Crop a photo to the exact passport size (US 2x2 in, UK 35x45 mm, Canada 50x70 mm and more) at 300 dpi, plus a 6x4 sheet to print. Free, no upload.",
    intro: [
      "Choose your country's size and your photo is cropped to exactly that shape and saved at 300 dpi, the resolution photo labs print at. You also get a 6 × 4 inch sheet with as many copies as fit, with cut lines.",
      "A single 6 × 4 print costs very little at a photo shop or pharmacy kiosk, so printing the sheet yourself costs far less than a passport photo booth or studio. The tool crops and sizes; it doesn't edit your face or background, which most passport offices don't allow anyway.",
    ],
    steps: ["Stand against a plain white or light wall in even light and take a photo facing the camera.", "Choose your country's size, or enter a custom size in millimetres.", "Use Keep and Zoom so your head fills the frame the way your passport office asks.", "Download the photo for online applications, or the 6 × 4 sheet to print at actual size."],
    sections: [
      {
        h: "Official sizes",
        body: [
          {
            table: {
              columns: ["Passport", "Photo size", "Head size", "Source"],
              rows: [
                ["United States", "2 × 2 in (51 × 51 mm)", "1 to 1⅜ in (25–35 mm), chin to top of head", "US State Department"],
                ["United Kingdom (printed)", "35 × 45 mm", "29–34 mm, chin to crown", "GOV.UK"],
                ["Canada", "50 × 70 mm", "31–36 mm, chin to crown", "Canada.ca"],
                ["India", "2 × 2 in (51 × 51 mm), as listed by Indian embassies", "Check the current Passport Seva rules", "Indian missions"],
              ],
              caption: "Read from each government's site in December 2026. Rules change: check yours before submitting.",
            },
          },
        ],
      },
      {
        h: "Printing the sheet",
        body: [
          {
            list: [
              "Order a standard 6 × 4 inch (10 × 15 cm) print, or print on photo paper at home.",
              "Print at actual size: 100%, with any “fit to page” or “borderless enlarge” option turned off, or the photos will come out the wrong size.",
              "Cut along the grey lines. Check one photo with a ruler before you cut the rest.",
            ],
          },
        ],
      },
      {
        h: "What the tool doesn't do",
        body: ["It doesn't replace the background, retouch your face or check that your pose meets the rules. Passport offices reject altered photos: the US State Department, for example, says not to alter the photo with software, apps, filters or AI. Take the photo against a plain, light background so no editing is needed."],
      },
    ],
    faq: [
      { q: "What size is a US passport photo in pixels?", a: "2 × 2 inches at 300 dpi is 600 × 600 pixels, which is what this tool produces for the US preset." },
      { q: "Can I use this for an online application?", a: "Yes. Use the single photo file. Online systems often set their own pixel and file-size rules, so check them; Compress Image to Exact Size can bring it under a KB limit." },
      { q: "How do I print passport photos at home?", a: "Print the 6 × 4 sheet on photo paper at 100% scale, with “fit to page” turned off, then cut along the lines." },
      { q: "Is my photo uploaded?", a: "No. The photo is cropped and saved in your browser, so it never leaves your device." },
      { q: "My application also needs a signature. How do I size it?", a: "Use the Signature Resizer: enter the pixel size and KB limit the form gives, and it trims, fits and compresses your signature in one step. For a free-form crop instead of a passport size, use the Image Cropper." },
    ],
  },
  "military-time-converter": {
    title: "Military Time Converter: 2200 to 10 PM & Back, Free",
    description: "Convert military time like 2200 or 0730 to 12-hour time and back, with how it's said aloud. Paste a whole schedule at once. Free, instant.",
    intro: [
      "Military time is the 24-hour clock written without a colon: 0000 is midnight, 1200 is noon and 2200 is 10 PM. Type a time either way and get it in military, 24-hour and 12-hour form, plus how it's said aloud.",
      "Paste one time per line to convert a whole shift schedule or timetable at once.",
    ],
    steps: ["Type a time: 2200, 22:00, 10 PM or 10:30 pm all work.", "Add more lines for more times.", "Read the conversions, or copy the results."],
    sections: [
      {
        h: "Military time chart",
        body: [
          {
            table: {
              columns: ["Military", "12-hour", "Military", "12-hour"],
              rows: [
                ["0000", "12:00 AM (midnight)", "1200", "12:00 PM (noon)"],
                ["0100", "1:00 AM", "1300", "1:00 PM"],
                ["0200", "2:00 AM", "1400", "2:00 PM"],
                ["0300", "3:00 AM", "1500", "3:00 PM"],
                ["0400", "4:00 AM", "1600", "4:00 PM"],
                ["0500", "5:00 AM", "1700", "5:00 PM"],
                ["0600", "6:00 AM", "1800", "6:00 PM"],
                ["0700", "7:00 AM", "1900", "7:00 PM"],
                ["0800", "8:00 AM", "2000", "8:00 PM"],
                ["0900", "9:00 AM", "2100", "9:00 PM"],
                ["1000", "10:00 AM", "2200", "10:00 PM"],
                ["1100", "11:00 AM", "2300", "11:00 PM"],
              ],
            },
          },
        ],
      },
      {
        h: "How to convert in your head",
        body: [
          {
            list: [
              "From 0100 to 1259, the hours are the same as the morning clock (and 1200 is noon): 0730 is 7:30 AM.",
              "From 1300 onwards, subtract 12 from the hours for PM: 1745 is 5:45 PM.",
              "0000 to 0059 is the hour after midnight: 0015 is 12:15 AM.",
              "Going the other way, add 12 to any PM hour except 12 PM: 3:20 PM is 1520.",
            ],
          },
        ],
      },
      {
        h: "How it's said",
        body: ["Military times are read as two numbers: 2200 is “twenty-two hundred hours”, 1305 is “thirteen zero five hours”, and leading zeros are spoken, so 0900 is “zero nine hundred hours”."],
      },
    ],
    faq: [
      { q: "What is 2200 in military time?", a: "2200 is 10:00 PM, said “twenty-two hundred hours”." },
      { q: "Is midnight 0000 or 2400?", a: "Midnight at the start of a day is 0000. 2400 is sometimes used for the end of a day; it's the same moment as 0000 the next day." },
      { q: "What is 1500 in regular time?", a: "1500 is 3:00 PM: subtract 12 from 15." },
      { q: "Do you put a colon in military time?", a: "Military style leaves it out (2200). The general 24-hour clock usually writes it with a colon (22:00). Both mean the same time." },
      { q: "How do I work out the hours in a shift?", a: "Use the Time Duration Calculator: type the start and end, or add up several shifts, and it gives the total in hours and minutes. To turn a time into another country's time, use the Time Zone Converter." },
    ],
  },
  "font-generator": {
    title: "Font Generator: Copy & Paste Fancy Fonts (22 Styles)",
    description: "Type once and see your text in 22 fancy fonts: bold, cursive, gothic, bubble, small caps and more. Copy any style for Instagram, TikTok or Discord.",
    intro: [
      "Type a name, bio or caption once and it appears in 22 styles at the same time: bold, italic, cursive, Fraktur (gothic), double-struck, sans-serif, monospace, full-width, circled and squared bubbles, small caps, upside down, strikethrough and underline. Each row has its own copy button.",
      "These aren't font files. They're special Unicode characters that look like styled letters, which is why they survive copy and paste into Instagram, TikTok, X, Discord and other apps that don't let you pick a font.",
    ],
    steps: ["Type or paste your text.", "Scroll the styles; every one updates as you type.", "Press the copy button next to the one you want and paste it into your bio or post."],
    sections: [
      {
        h: "Where fancy fonts work",
        body: [
          {
            list: [
              "Social bios and posts: Instagram, TikTok, X, Facebook, Threads.",
              "Usernames and display names, where the app allows Unicode.",
              "Discord, WhatsApp and most chat apps.",
              "Not in places that only accept plain letters, such as many sign-up forms, usernames on some sites, and email addresses.",
            ],
          },
        ],
      },
      {
        h: "Things to know before you use them",
        body: [
          {
            list: [
              "Screen readers may read fancy letters as maths symbols or skip them, so keep important words, like your name in a bio, in plain text too.",
              "Search engines and in-app search may not match fancy letters to normal words, so a fancy username can be harder to find.",
              "Some styles only have capitals (squared and negative bubbles), and a few older phones may show empty boxes for the newest characters.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I get fancy fonts on Instagram?", a: "Type your text here, copy the style you like, and paste it into your Instagram bio or caption. It works because the letters are Unicode characters, not a font." },
      { q: "Why do some letters show as boxes?", a: "The device or app doesn't have that character. Pick a more widely supported style such as bold or italic." },
      { q: "Can I use these fonts in Word or Google Docs?", a: "You can paste them, but in a document it's better to use real fonts and bold or italic formatting, which stay searchable and accessible." },
      { q: "Is there a cursive font I can copy and paste?", a: "Yes: the Cursive (bold script) and Script rows. Copy either one." },
      { q: "I only need one style. Is there a simpler page?", a: "Yes. The Bold Text Generator, Cursive Text Generator and Small Caps Text pages each show just that one style." },
    ],
  },
};
