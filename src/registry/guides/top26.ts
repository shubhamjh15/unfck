import type { Guide } from "./types";

/** Batch 26. */
export const TOP_GUIDES_26: Record<string, Guide> = {
  "json-diff": {
    title: "JSON Diff: Compare Two JSON Files Online",
    description: "Compare two JSON documents and see every added, removed and changed value by its path, like $.user.email. Key order is ignored. Runs privately in your browser.",
    intro: [
      "Paste the original JSON on one side and the changed JSON on the other, and get a table of every difference: values that were added, removed or changed, each with its path (such as $.user.email or $.items[2].price) and the old and new values.",
      "Differences are structural, not textual, so reordered keys and different formatting don't count as changes; only data does. Both documents stay in your browser.",
    ],
    steps: ["Paste the original JSON.", "Paste the changed JSON.", "Read the table of added, removed and changed paths."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "Original: {\"name\": \"Ada\", \"role\": \"admin\", \"tags\": [\"a\"]}\nChanged:  {\"role\": \"owner\", \"name\": \"Ada\", \"tags\": [\"a\", \"b\"], \"active\": true}" },
          {
            table: {
              columns: ["Change", "Path", "Old", "New"],
              rows: [
                ["Changed", "$.role", "\"admin\"", "\"owner\""],
                ["Added", "$.tags[1]", "", "\"b\""],
                ["Added", "$.active", "", "true"],
              ],
            },
          },
          "The different key order (name before role) isn't reported, because it doesn't change the data.",
        ],
      },
      {
        h: "How arrays are compared",
        body: [
          "Arrays are compared position by position. If an item is inserted at the start of a list, every later item shows as changed. For lists where order doesn't matter, sort both sides first (the JSON Key Sorter and JSON Array Sorter help), then compare.",
          "Invalid JSON on either side? Find the error with the JSON Validator. For a line-by-line comparison of any text, use the Text Diff Checker.",
        ],
      },
    ],
    faq: [
      { q: "Does key order matter?", a: "No. Objects are compared by key, so reordering keys isn't a difference." },
      { q: "Does formatting matter?", a: "No. Whitespace and indentation are ignored; only values are compared." },
      { q: "Can I compare API responses?", a: "Yes, paste two responses. Nothing is sent anywhere, so it's safe for private data." },
      { q: "What does the $ in the path mean?", a: "The root of the document. $.a.b[0] means key a, then key b, then the first array item." },
      { q: "Is there a size limit?", a: "No set limit; very large files depend on your device's memory." },
    ],
  },

  "image-text-overlay": {
    title: "Add Text to Image: Captions on Photos, Free",
    description: "Add a caption to photos: a text bar above or below the image, or text on top of it, with size and colours you choose. Batch captions, any format, no upload.",
    intro: [
      "Type a caption, choose a style and add it to one or many images. Put the text on a coloured bar below or above the picture (so nothing is covered), or directly on the image at the top or bottom, meme-style. Set the text size, text colour and bar colour, and save in the original format or another.",
      "The same caption is added to every image you drop, which is handy for labelling a batch of photos. Images never leave your device.",
    ],
    steps: ["Drop your images.", "Type the caption and pick the style: bar below, bar above, or on the image at top or bottom.", "Set size and colours, then save."],
    sections: [
      {
        h: "Which style to use",
        body: [
          {
            table: {
              columns: ["Style", "Best for"],
              rows: [
                ["Bar below", "Labels, product photos, screenshots where nothing should be covered"],
                ["Bar above", "\"When you…\" captions in the Twitter/X meme style"],
                ["On image, top / bottom", "Classic meme text over the picture"],
              ],
            },
          },
        ],
      },
      {
        h: "More control",
        body: [
          "For several text boxes, dragging text anywhere, outlines and multi-panel layouts, use the Meme Generator. For a faint repeated mark that protects images, Watermark Images. For text plus arrows and boxes on screenshots, the Screenshot Studio.",
        ],
      },
    ],
    faq: [
      { q: "How do I add text to a photo online free?", a: "Drop the photo, type your text, choose a style and save. No sign-up or watermark." },
      { q: "Can I add the same caption to many photos?", a: "Yes, every image you drop gets the caption." },
      { q: "Can I move the text anywhere?", a: "This tool places it at the top or bottom. For free placement, use the Meme Generator." },
      { q: "Does it work with iPhone photos?", a: "Yes, HEIC is supported along with JPG, PNG, WebP and more." },
      { q: "Are my photos uploaded?", a: "No." },
    ],
  },

  "compression-ratio-calculator": {
    title: "Compression Ratio Calculator: Space Saved %",
    description: "Calculate the compression ratio and percentage of space saved from original and compressed file sizes, for ZIP, images, video and backups. With examples.",
    intro: [
      "Enter the original size and the compressed size, in the same unit, and get the compression ratio (such as 4 : 1) and the percentage of space saved (75%). It works for ZIP and gzip archives, image and video compression, database backups and any before-and-after file sizes.",
    ],
    steps: ["Enter the original size.", "Enter the compressed size in the same unit (bytes, KB, MB…).", "Read the ratio and space saved."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "Compression ratio = original ÷ compressed     (1000 ÷ 250 = 4 : 1)\nSpace saved       = (1 − compressed ÷ original) × 100   (75%)" },
          "Ratio and space saved are two views of the same thing: 2 : 1 saves 50%, 4 : 1 saves 75%, 10 : 1 saves 90%.",
        ],
      },
      {
        h: "Typical ratios",
        body: [
          {
            table: {
              columns: ["Content", "Typical ratio"],
              rows: [
                ["Plain text, CSV, logs (ZIP / gzip)", "3 : 1 to 10 : 1"],
                ["Source code, JSON, HTML (gzip)", "4 : 1 to 8 : 1"],
                ["JPG, MP3, MP4, already-compressed files", "About 1 : 1 (little gain)"],
                ["Photos, PNG → JPG", "5 : 1 to 20 : 1"],
                ["Uncompressed WAV → MP3 at 128 kbps", "About 11 : 1"],
              ],
            },
          },
          "Try it on real files: compress with Create ZIP or GZIP Compress, or shrink images with the Image Compressor, and compare the sizes. For mixed units, convert first with the Data Storage Converter.",
        ],
      },
    ],
    faq: [
      { q: "What is a good compression ratio?", a: "It depends on the data. 3 : 1 is good for text in a ZIP; JPGs and videos barely compress further because they're already compressed." },
      { q: "Why is my ZIP the same size as the files?", a: "The files were already compressed (photos, videos, MP3s, PDFs with images)." },
      { q: "Can the compressed file be bigger?", a: "Yes, slightly, for random or already-compressed data, because of archive headers. The ratio is then below 1 : 1." },
      { q: "Do units matter?", a: "Only that both sizes use the same unit." },
      { q: "What's the difference between lossless and lossy?", a: "Lossless (ZIP, PNG, FLAC) restores the exact original; lossy (JPG, MP3, MP4) discards detail for much higher ratios." },
    ],
  },

  "variance-calculator": {
    title: "Variance Calculator: Sample and Population",
    description: "Calculate the sample or population variance of a list of numbers, with the mean. Step-by-step method, Excel formulas, and when to use n or n − 1.",
    intro: [
      "Paste numbers and get the variance (sample or population) and the mean. For 4, 8, 15, 16, 23, 42 the mean is 18, the sample variance is 182 and the population variance is 151.67.",
      "Variance measures how spread out values are: the average squared distance from the mean. Its square root is the standard deviation.",
    ],
    steps: ["Paste the numbers.", "Choose sample or population.", "Read the variance and mean."],
    sections: [
      {
        h: "How to calculate variance",
        body: [
          {
            list: [
              "Find the mean: 108 ÷ 6 = 18.",
              "Subtract the mean from each value and square it: 196, 100, 9, 4, 25, 576.",
              "Add them: 910.",
              "Divide by n − 1 for a sample (910 ÷ 5 = 182) or by n for a population (910 ÷ 6 = 151.67).",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Sample or population?",
        body: [
          "Use the sample formula when your numbers are a subset used to describe a bigger group, which is the usual case. Use population only when you have every value. Excel: =VAR.S(range) for samples and =VAR.P(range) for populations.",
          "Because variance is in squared units (cm², $²), the Standard Deviation Calculator is usually easier to interpret. For a full summary, the Statistics Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between variance and standard deviation?", a: "Standard deviation is the square root of the variance, which puts it back in the data's own units." },
      { q: "Why divide by n − 1?", a: "A sample's values are closer to their own mean than to the true population mean, so dividing by n underestimates spread. n − 1 corrects that." },
      { q: "Can variance be negative?", a: "No. It's zero when all values are the same, and positive otherwise." },
      { q: "What does a high variance mean?", a: "The values are spread widely around the mean." },
      { q: "How do I calculate variance in Python?", a: "statistics.variance(data) for a sample, statistics.pvariance(data) for a population." },
    ],
  },

  "combination-calculator": {
    title: "Combination Calculator (nCr): Ways to Choose",
    description: "Calculate combinations nCr: the number of ways to choose r items from n when order doesn't matter, with and without repetition. Exact for huge numbers.",
    intro: [
      "Enter n (the total number of items) and r (how many you choose) and get nCr, the number of different groups when order doesn't matter, plus the count with repetition allowed. Choosing 6 numbers from 49 gives 13,983,816 combinations, which is why the odds of a 6/49 lottery jackpot are about 1 in 14 million.",
      "Results use exact big-integer arithmetic, so even enormous counts are shown in full.",
    ],
    steps: ["Enter n, the total number of items.", "Enter r, how many are chosen.", "Read nCr and the count with repetition."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "nCr = n! ÷ (r! × (n − r)!)\nWith repetition: (n + r − 1)! ÷ (r! × (n − 1)!)\n\n5C2 = 10   (pairs from 5 people)\n49C6 = 13,983,816\n49C6 with repetition = 25,827,165" },
        ],
      },
      {
        h: "Combinations vs permutations",
        body: [
          {
            table: {
              columns: ["Question", "Order matters?", "Use"],
              rows: [
                ["How many lottery tickets are possible?", "No", "Combinations (nCr)"],
                ["How many 3-person committees from 10?", "No", "10C3 = 120"],
                ["How many ways to award gold, silver, bronze among 10?", "Yes", "Permutations: 10P3 = 720"],
                ["How many 4-digit PINs?", "Yes, with repeats", "10⁴ = 10,000"],
              ],
            },
          },
          "For ordered arrangements use the Permutation Calculator (nPr); for n! on its own, the Factorial Calculator; to turn counts into odds, the Probability Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is nCr?", a: "The number of ways to choose r items from n when order doesn't matter. Also written C(n, r) or \"n choose r\"." },
      { q: "What are the odds of winning a 6/49 lottery?", a: "1 in 13,983,816 for the jackpot." },
      { q: "What does 'with repetition' mean?", a: "The same item can be chosen more than once, like scoops of ice cream from a set of flavours." },
      { q: "How do I calculate combinations in Excel?", a: "=COMBIN(49, 6). With repetition: =COMBINA(49, 6)." },
      { q: "Why is nCr the same as nC(n − r)?", a: "Choosing r items to take is the same as choosing n − r items to leave." },
    ],
  },

  "scientific-notation-converter": {
    title: "Scientific Notation Converter: E and Engineering",
    description: "Convert numbers to and from scientific notation, E notation and engineering notation. 0.000045 = 4.5 × 10⁻⁵ = 4.5e-5. Rules, examples and calculator tips.",
    intro: [
      "Enter a number in any form (0.000045, 4.5e-5 or 45000000) and see it in scientific notation (4.5 × 10⁻⁵), E notation (4.5e-5), engineering notation (45 × 10⁻⁶, exponent a multiple of 3) and ordinary decimal form.",
      "It's the quick way to read calculator and spreadsheet output, write very large and small numbers in science homework, and match SI prefixes like micro and mega.",
    ],
    steps: ["Enter a number, including E notation like 6.02e23.", "Read the scientific, E, engineering and decimal forms.", "Copy the one you need."],
    sections: [
      {
        h: "The rules",
        body: [
          {
            list: [
              "Scientific notation is a × 10ⁿ with 1 ≤ |a| < 10.",
              "Move the decimal point until one non-zero digit is in front of it; count the moves. Left moves make n positive, right moves negative.",
              "45,000,000 → 4.5 × 10⁷. 0.000045 → 4.5 × 10⁻⁵.",
              "Engineering notation keeps n a multiple of 3, so it maps onto prefixes: 45 × 10⁻⁶ = 45 micro.",
            ],
          },
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Number", "Scientific", "E notation", "Engineering"],
              rows: [
                ["299,792,458 (speed of light, m/s)", "2.99792458 × 10⁸", "2.99792458e8", "299.792458 × 10⁶"],
                ["0.000045", "4.5 × 10⁻⁵", "4.5e-5", "45 × 10⁻⁶"],
                ["6,020,000,000,000,000,000,000,000", "6.02 × 10²³", "6.02e23", "602 × 10²¹"],
                ["0.0025", "2.5 × 10⁻³", "2.5e-3", "2.5 × 10⁻³"],
              ],
            },
          },
          "To round to a set number of significant figures first, use the Significant Figures Calculator. For powers of ten and other exponents, the Exponent Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What does E mean on a calculator?", a: "\"Times ten to the power of\". 3.2E5 means 3.2 × 10⁵ = 320,000." },
      { q: "How do I write 0.0005 in scientific notation?", a: "5 × 10⁻⁴." },
      { q: "What's the difference between scientific and engineering notation?", a: "Engineering notation uses exponents that are multiples of 3 (10³, 10⁻⁶), which line up with SI prefixes like kilo and micro." },
      { q: "How do I stop Excel showing numbers in E notation?", a: "Format the cells as Number with the decimal places you want, or as Text before typing long IDs." },
      { q: "Can I convert from scientific notation back to a normal number?", a: "Yes. Enter it in E form (4.5e-5) and read the decimal line." },
    ],
  },
};
