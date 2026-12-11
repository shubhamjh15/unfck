import type { Guide } from "./types";

/** High-demand tools, batch 14. */
export const TOP_GUIDES_14: Record<string, Guide> = {
  "color-mixer": {
    title: "Color Mixer: Blend Two Colors Online",
    description: "Mix two colours at any ratio and get the blended colour plus every step in between, mixed in OKLab for clean results. Copy hex codes for CSS and design.",
    intro: [
      "Pick two colours, set how much of the second to mix in, and get the blended colour with its hex code. Set the number of steps to see a smooth scale from one colour to the other, ready to copy for a gradient, a chart palette or hover states.",
      "Colours are mixed in OKLab, a colour space that matches how we perceive colour. That's why red and blue blend to a clean purple here, instead of the murky grey-purple you get from averaging RGB numbers.",
    ],
    steps: ["Choose colour A and colour B.", "Set the amount of B (50% is an even mix) and the number of steps.", "Copy the mixed colour or the whole scale."],
    sections: [
      {
        h: "Screen colour vs paint",
        body: [
          "This mixes light the way screens do. Paint mixes differently, because pigments absorb light: blue and yellow paint make green, while blue and yellow light average to a grey or pale colour. Use this for digital design (CSS, UI, charts, slides); for paint, real pigments behave differently and brands vary.",
        ],
      },
      {
        h: "Useful mixes",
        body: [
          {
            table: {
              columns: ["Goal", "Mix"],
              rows: [
                ["Tint (lighter)", "Your colour + white, 10–40% white"],
                ["Shade (darker)", "Your colour + black, 10–40% black"],
                ["Hover or pressed state", "Brand colour + 10–15% black or white"],
                ["Muted / dusty version", "Your colour + 20–40% grey"],
                ["Gradient midpoint", "The two gradient colours at 50%"],
              ],
            },
          },
          "For a two-colour gradient as CSS, use the CSS Gradient Generator. For harmonious combinations rather than blends, use the Color Palette Generator; to check text on a mixed background is readable, the Color Contrast Checker.",
        ],
      },
    ],
    faq: [
      { q: "What colour do red and blue make?", a: "On screen, a clean purple when mixed in OKLab. In paint, a purple that's darker and duller, depending on the pigments." },
      { q: "Why is OKLab better than mixing RGB?", a: "RGB values aren't spaced the way we see colour, so averages can look grey and dull. OKLab is perceptually uniform, so blends look like natural in-betweens." },
      { q: "How do I mix colours in CSS?", a: "Modern browsers support color-mix(in oklab, #ff3b30 50%, #0a84ff). The result should closely match this tool's OKLab mix." },
      { q: "Can I mix more than two colours?", a: "Mix two, then mix the result with the third." },
      { q: "What do the steps show?", a: "Evenly spaced colours from A to B, useful for a gradient, a heatmap scale or a set of chart colours." },
    ],
  },

  "html-to-pdf": {
    title: "HTML to PDF Converter: Paste HTML, Get a PDF",
    description: "Convert HTML to a paginated PDF in your browser, A4 or US Letter, with clean document styling. Scripts are stripped for safety. No upload, no watermark.",
    intro: [
      "Paste HTML, or open an .html file, and get a paginated PDF: headings, paragraphs, lists, tables, links and basic formatting are typeset with a clean document stylesheet on A4 or US Letter, with adjustable margins and an optional serif font.",
      "The HTML is sanitised first (scripts, styles and forms are removed) so pasted code can't run. Pages are rendered as high-resolution images of the laid-out document, which means the PDF looks exactly like the preview, but its text isn't selectable or searchable.",
    ],
    steps: ["Paste HTML or open an .html file.", "Choose A4 or US Letter, the margin and the font style.", "Create the PDF and download it."],
    sections: [
      {
        h: "What carries over",
        body: [
          {
            table: {
              columns: ["Kept", "Not kept"],
              rows: [
                ["Headings, paragraphs, bold and italic", "Your page's own CSS (a clean document style is used instead)"],
                ["Lists and tables", "Remote images and web fonts (not fetched)"],
                ["Links shown as text", "JavaScript, forms and interactive elements"],
                ["Inline images embedded as data: URIs", "Selectable text (pages are images)"],
              ],
            },
          },
        ],
      },
      {
        h: "Better routes for other needs",
        body: [
          {
            list: [
              "A live web page exactly as it looks: open it in your browser and use Print → Save as PDF (Ctrl + P / Cmd + P). That keeps the site's CSS and selectable text.",
              "Writing in Markdown? Markdown to PDF gives the same clean typesetting from plain text.",
              "A Word document? Word to PDF converts .docx files.",
              "Need selectable, searchable text in a generated PDF? Use the browser's Print → Save as PDF on your HTML file.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is the text in the PDF selectable?", a: "No. Pages are rendered as high-resolution images, so they look exact but text can't be selected or searched. Use the browser's Print → Save as PDF if you need text." },
      { q: "Why do my styles not appear?", a: "Your own CSS is removed and a standard document stylesheet is applied, so any HTML gives a consistent, readable PDF." },
      { q: "Can I convert a URL to PDF?", a: "Not here: nothing is fetched from the internet. Open the page and use your browser's Print → Save as PDF." },
      { q: "Is my HTML uploaded?", a: "No. It's sanitised and rendered in your browser." },
      { q: "Which paper sizes are available?", a: "A4 and US Letter, with margins from 24 to 120 px at 96 dpi." },
    ],
  },

  "ico-to-png": {
    title: "ICO to PNG Converter: Favicon to PNG, Free",
    description: "Convert ICO icon files and favicons to PNG with transparency kept. Batch convert several icons and download a ZIP. Runs in your browser, no upload.",
    intro: [
      "Drop one or more .ico files, like a website's favicon.ico or a Windows icon, and get PNG images you can open, edit and use anywhere. PNG is lossless and keeps the transparent background, so icons look exactly as they did.",
      "Convert several at once and download them together as a ZIP. Conversion happens on your device; nothing is uploaded.",
    ],
    steps: ["Drop your .ico files onto the box, or choose them.", "Convert.", "Download each PNG, or all of them as a ZIP."],
    sections: [
      {
        h: "About ICO files",
        body: [
          "An ICO file can hold several sizes of the same icon (16×16, 32×32, 48×48, 256×256) so Windows and browsers can pick the sharpest one. When converted, you get one PNG from the image your browser decodes from the file, which may not be the largest size inside it. If you need a specific size, check the result's dimensions and scale it with the Image Resizer.",
        ],
      },
      {
        h: "Going the other way",
        body: [
          "To make a favicon from a logo, use PNG to ICO, which builds a multi-size .ico, or the Favicon Generator for the full set of PNG icons modern sites need. For other formats, the Image Converter handles JPG, WebP, AVIF and more.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert ICO to PNG?", a: "Drop the .ico file here and download the PNG. Transparency is preserved." },
      { q: "How do I get a website's favicon as PNG?", a: "Save its favicon (usually at /favicon.ico), then convert it here." },
      { q: "Will the PNG be high resolution?", a: "It can only be as large as the image in the ICO file. Small favicons (16–48 px) stay small; enlarging them makes them blurry." },
      { q: "Can I convert many icons at once?", a: "Yes, drop several and download a ZIP." },
      { q: "Is it safe?", a: "Yes. Files are converted in your browser and never uploaded." },
    ],
  },

  "image-invert": {
    title: "Invert Image Colors: Make a Photo Negative",
    description: "Invert the colours of any image to make a negative, for scanned film, dark-mode screenshots or effects. Transparency kept, batch supported, no upload.",
    intro: [
      "Drop one or more images and get their colour negative: every pixel's red, green and blue values are flipped (255 − value), so white becomes black, blue becomes yellow and red becomes cyan. Transparency is left exactly as it was.",
      "It accepts JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG and iPhone HEIC, and saves in the same format by default. Several images convert in one go, all on your device.",
    ],
    steps: ["Drop your images onto the box.", "Choose the output format, or keep the same.", "Invert and download."],
    sections: [
      {
        h: "What people use it for",
        body: [
          {
            list: [
              "Turning a dark-mode screenshot into a light one for printing (or the reverse), especially for text and diagrams.",
              "Viewing scanned film negatives as positives. Colour negatives also have an orange mask, so the result will look blue-tinted; black-and-white negatives come out right.",
              "X-ray-style or surreal effects for design.",
              "Checking contrast and spotting details that are hard to see in the original.",
            ],
          },
          "For a black-and-white version instead, use Grayscale Image; for other colour effects, the Photo Editor.",
        ],
      },
      {
        h: "Colour opposites",
        body: [
          {
            table: {
              columns: ["Original", "Inverted"],
              rows: [
                ["White #FFFFFF", "Black #000000"],
                ["Red #FF0000", "Cyan #00FFFF"],
                ["Green #00FF00", "Magenta #FF00FF"],
                ["Blue #0000FF", "Yellow #FFFF00"],
                ["Mid grey #808080", "Grey #7F7F7F"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I invert colours on an image?", a: "Drop it here and download the inverted copy. Each colour channel is replaced by 255 minus its value." },
      { q: "Does inverting affect transparency?", a: "No. Transparent areas stay transparent." },
      { q: "Can I invert a PDF?", a: "Convert its pages to images first with PDF to JPG, invert them here, then rebuild with JPG to PDF." },
      { q: "How do I invert colours on iPhone or Windows screen-wide?", a: "iPhone: Settings → Accessibility → Display & Text Size → Smart Invert. Windows: Settings → Accessibility → Color filters → Inverted. Those change the display, not the image file." },
      { q: "Is my image uploaded?", a: "No. It's processed in your browser." },
    ],
  },

  "hourly-to-annual-salary": {
    title: "Hourly to Annual Salary Calculator",
    description: "Turn an hourly wage into a yearly salary, plus monthly and weekly pay, using your real hours per week and weeks per year. Quick chart and the 2,080 rule.",
    intro: [
      "Enter your hourly rate, the hours you work per week and the weeks you're paid per year, and get your gross annual salary with the monthly and weekly equivalents. $20 an hour at 40 hours for 52 weeks is $41,600 a year, $3,466.67 a month and $800 a week.",
      "Adjust the weeks for unpaid time off or seasonal work, and the hours for part-time jobs.",
    ],
    steps: ["Enter your hourly rate.", "Enter hours per week and paid weeks per year.", "Read the annual, monthly and weekly pay."],
    sections: [
      {
        h: "Formula and the 2,080 rule",
        body: [
          { code: "Annual = hourly × hours per week × weeks per year\nMonthly = annual ÷ 12\nWeekly = hourly × hours per week" },
          "A full-time year is 40 × 52 = 2,080 hours, so annual pay ≈ hourly × 2,080. Quick mental version: double the hourly rate and add three zeros ($25 → about $50,000; exact: $52,000).",
        ],
      },
      {
        h: "Hourly to yearly chart",
        body: [
          {
            table: {
              caption: "40 hours a week, 52 weeks",
              columns: ["Hourly", "Annual", "Monthly", "Weekly"],
              rows: [
                ["$12", "$24,960", "$2,080", "$480"],
                ["$15", "$31,200", "$2,600", "$600"],
                ["$18", "$37,440", "$3,120", "$720"],
                ["$20", "$41,600", "$3,467", "$800"],
                ["$25", "$52,000", "$4,333", "$1,000"],
                ["$30", "$62,400", "$5,200", "$1,200"],
                ["$35", "$72,800", "$6,067", "$1,400"],
                ["$45", "$93,600", "$7,800", "$1,800"],
              ],
            },
          },
          "For bi-weekly and daily figures, or to convert from a yearly salary back to hourly, use the Salary Calculator. Annual to Monthly Salary goes from a yearly figure to monthly pay, and the Overtime Calculator adds overtime.",
        ],
      },
    ],
    faq: [
      { q: "How much is $20 an hour a year?", a: "$41,600 full time (40 hours × 52 weeks). With two unpaid weeks off it's $40,000." },
      { q: "Is this before or after tax?", a: "Before tax (gross). Take-home pay depends on your tax situation." },
      { q: "How do I convert a salary to hourly?", a: "Divide the annual salary by 2,080 for a 40-hour week: $60,000 ÷ 2,080 = $28.85 an hour." },
      { q: "What about paid holidays?", a: "If holidays are paid, keep 52 weeks. Reduce the weeks only for unpaid time off." },
      { q: "Does it work for part-time jobs?", a: "Yes. Enter your actual weekly hours, for example 20." },
    ],
  },

  "median-calculator": {
    title: "Median Calculator: Find the Middle Value",
    description: "Find the median of a list of numbers instantly, with the sorted list shown. How to find the median for odd and even counts, and when to use it over the mean.",
    intro: [
      "Paste or type your numbers in any order, separated by commas, spaces or new lines, and get the median along with the sorted list, so you can see exactly where the middle falls. For 4, 8, 15, 16, 23, 42 the median is 15.5.",
      "The median is the value in the middle once the numbers are sorted, so half the values are below it and half above. It isn't pulled around by a few extreme values the way the mean is.",
    ],
    steps: ["Paste or type the numbers.", "Read the median and the sorted list."],
    sections: [
      {
        h: "How to find the median",
        body: [
          {
            list: [
              "Sort the numbers from smallest to largest.",
              "Odd count: the median is the middle one. For 3, 7, 9, 12, 20 it's 9.",
              "Even count: the median is the average of the two middle numbers. For 4, 8, 15, 16, 23, 42 it's (15 + 16) ÷ 2 = 15.5.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Median vs mean",
        body: [
          "Take five salaries: $40k, $45k, $50k, $55k and $500k. The mean is $138k, which describes nobody; the median is $50k, a typical salary. That's why incomes, house prices and response times are usually reported as medians.",
          "For the mean, use the Average Calculator; for the most common value, the Mode Calculator; for everything at once (quartiles, standard deviation and more), the Statistics Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the median of an even set of numbers?", a: "The average of the two middle values after sorting." },
      { q: "Can the median be a decimal?", a: "Yes, when the two middle values of an even-sized list differ by an odd amount: the median of 1, 2 is 1.5." },
      { q: "Does order matter when I enter numbers?", a: "No. The list is sorted for you." },
      { q: "How do I find the median in Excel?", a: "=MEDIAN(A1:A100)." },
      { q: "What's the median of grouped data?", a: "This tool needs the raw values. For a frequency table, list each value as many times as it occurs, or use the grouped-median formula." },
    ],
  },
};
