import type { Guide } from "./types";

/** Batch 21. */
export const TOP_GUIDES_21: Record<string, Guide> = {
  "image-sequence-to-gif": {
    title: "GIF Maker: Turn Images Into an Animated GIF",
    description: "Make an animated GIF from images: set the frame delay, width and looping. JPG, PNG, WebP and HEIC frames, in your order. Free, no watermark, no upload.",
    intro: [
      "Drop two or more images, put them in order, and get an animated GIF. Set how long each frame shows (in milliseconds), the width of the GIF and whether it loops forever. 10 frames at 500 ms make a 5-second animation.",
      "The first image sets the shape: later images are scaled to fit inside it on a white background, so mixed sizes still line up. Each frame gets its own 256-colour palette for the best colour GIF allows. There's no watermark and nothing is uploaded.",
    ],
    steps: [
      "Drop your images onto the box and arrange them in order.",
      "Set the frame delay (ms), width (px) and looping.",
      "Create the GIF and download animation.gif.",
    ],
    sections: [
      {
        h: "Choosing the frame delay",
        body: [
          {
            table: {
              columns: ["Delay", "Frames per second", "Good for"],
              rows: [
                ["40–70 ms", "about 14–25 fps", "Smooth motion from burst photos"],
                ["100 ms", "10 fps", "Flipbook-style animation"],
                ["500 ms", "2 fps", "Step-by-step tutorials, before/after"],
                ["1000–2000 ms", "1 or 0.5 fps", "Slideshows of photos or slides"],
              ],
            },
          },
          "Very short delays (under 20 ms) aren't allowed: many browsers slow them down anyway.",
        ],
      },
      {
        h: "Keeping the file small",
        body: [
          {
            list: [
              "Reduce the width: 480–600 px is plenty for chats and docs.",
              "Use fewer frames; GIF size grows with every frame.",
              "Flat graphics and screenshots compress far better than photos.",
              "For long clips, video formats are much smaller: make one from a recording with Video to GIF, or keep it as MP4.",
            ],
          },
          "To pull frames out of an existing GIF, use the GIF Frame Extractor; to resize the source images first, the Image Resizer.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a GIF from pictures?", a: "Drop the pictures here in order, set the delay and width, and create the GIF." },
      { q: "Does it add a watermark?", a: "No." },
      { q: "Can I make it play only once?", a: "Yes, untick Loop forever." },
      { q: "Why do colours look banded?", a: "GIF is limited to 256 colours per frame, so smooth gradients in photos show banding. That's a limit of the format." },
      { q: "What happens to transparent PNGs?", a: "Frames are placed on a white background, so transparent areas become white." },
    ],
  },

  "z-score-calculator": {
    title: "Z-Score Calculator: Z, Percentile, Probability",
    description: "Calculate a z-score from a value, mean and standard deviation, plus the normal-distribution probability below and above it and the percentile.",
    intro: [
      "Enter a value, the mean and the standard deviation, and get the z-score, the probability of a value below and above it under a normal distribution, and its percentile. A score of 85 where the mean is 70 and the SD is 10 has z = 1.5, which is the 93.32nd percentile: about 6.7% of values are higher.",
    ],
    steps: ["Enter the value x.", "Enter the mean (μ) and standard deviation (σ).", "Read the z-score, P(X < x), P(X > x) and the percentile."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "z = (x − μ) ÷ σ\n\nx = 85, μ = 70, σ = 10  →  z = 1.5" },
          "A z-score says how many standard deviations a value is from the mean: positive above, negative below. Probabilities assume the data follow a normal (bell) curve.",
        ],
      },
      {
        h: "Z-table: common values",
        body: [
          {
            table: {
              columns: ["z", "P(X < x)", "Percentile"],
              rows: [
                ["−2", "0.0228", "2.3%"],
                ["−1", "0.1587", "15.9%"],
                ["0", "0.5000", "50%"],
                ["1", "0.8413", "84.1%"],
                ["1.645", "0.9500", "95% (one-tailed 5% cut-off)"],
                ["1.96", "0.9750", "97.5% (two-tailed 95% interval)"],
                ["2", "0.9772", "97.7%"],
                ["3", "0.9987", "99.9%"],
              ],
            },
          },
          "Don't know the mean and SD yet? Get them from your data with the Standard Deviation Calculator or the Statistics Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is a good z-score?", a: "It depends on the context. Above 2 or below −2 is often called unusual (outside about 95% of values); beyond ±3 is rare." },
      { q: "How do I find a percentile from a z-score?", a: "The P(X < x) value is the percentile. z = 1 is about the 84th percentile." },
      { q: "Can z-scores be negative?", a: "Yes: a negative z means the value is below the mean." },
      { q: "How do I calculate a z-score in Excel?", a: "=STANDARDIZE(x, mean, sd), and =NORM.S.DIST(z, TRUE) for the probability below it." },
      { q: "How accurate are the probabilities?", a: "Accurate to about four decimal places, using a standard approximation of the normal curve." },
    ],
  },

  "probability-calculator": {
    title: "Probability Calculator: A and B, A or B",
    description: "For two independent events, get P(A and B), P(A or B), P(not A), exactly one and neither. Formulas, worked examples and when events aren't independent.",
    intro: [
      "Enter the probability of event A and of event B (as decimals, 0.5 for 50%) and get the probability of both happening, either happening, exactly one, neither, and each not happening. With P(A) = 0.5 and P(B) = 0.3: both = 0.15, either = 0.65, exactly one = 0.5, neither = 0.35.",
      "The results assume A and B are independent: one happening doesn't change the chance of the other, like two coin flips or a die roll and a card draw.",
    ],
    steps: ["Enter P(A) and P(B) as decimals between 0 and 1.", "Read the combined probabilities.", "Multiply by 100 for percentages."],
    sections: [
      {
        h: "Formulas",
        body: [
          {
            table: {
              columns: ["Event", "Formula", "P(A) = 0.5, P(B) = 0.3"],
              rows: [
                ["A and B", "P(A) × P(B)", "0.15"],
                ["A or B (at least one)", "P(A) + P(B) − P(A)P(B)", "0.65"],
                ["Exactly one", "P(A) + P(B) − 2P(A)P(B)", "0.5"],
                ["Neither", "(1 − P(A)) × (1 − P(B))", "0.35"],
                ["Not A", "1 − P(A)", "0.5"],
              ],
            },
          },
        ],
      },
      {
        h: "Examples",
        body: [
          {
            list: [
              "Two coin flips both heads: 0.5 × 0.5 = 0.25. Try it with the Coin Flip tool.",
              "Rolling a 6 on either of two dice: 1/6 + 1/6 − 1/36 = 11/36 ≈ 0.306. The Dice Roller simulates it.",
              "Two independent 90%-reliable parts both working: 0.9 × 0.9 = 0.81.",
            ],
          },
          "If events depend on each other (drawing cards without replacement), use conditional probability: P(A and B) = P(A) × P(B given A). For counting outcomes, use the Combination Calculator (nCr) or Permutation Calculator (nPr).",
        ],
      },
    ],
    faq: [
      { q: "What does independent mean?", a: "The outcome of one event doesn't affect the other. Weather on two different days usually isn't independent; two dice rolls are." },
      { q: "How do I convert a percentage to a probability?", a: "Divide by 100: 30% = 0.3." },
      { q: "What's the probability of at least one success in several tries?", a: "1 minus the chance all fail: with a 20% chance each over 5 tries, 1 − 0.8⁵ = 0.672." },
      { q: "What are odds?", a: "Odds compare successes to failures. A probability of 0.25 is odds of 1 to 3." },
      { q: "Can probability be more than 1?", a: "No. Probabilities run from 0 (impossible) to 1 (certain)." },
    ],
  },

  "circle-calculator": {
    title: "Circle Calculator: Area, Circumference, Radius",
    description: "Enter any one of radius, diameter, circumference or area and get all the others. Circle formulas, worked examples and how to find a radius from area.",
    intro: [
      "Enter one measurement of a circle (radius, diameter, circumference or area) and get the other three. A radius of 5 gives a diameter of 10, a circumference of 31.416 and an area of 78.540. An area of 100 gives a radius of 5.642.",
      "Use any unit; lengths come out in the same unit and area in square units.",
    ],
    steps: ["Choose what you know: radius, diameter, circumference or area.", "Enter the value.", "Read all four measurements."],
    sections: [
      {
        h: "Circle formulas",
        body: [
          { code: "Diameter       d = 2r\nCircumference  C = 2πr = πd\nArea           A = πr²\n\nRadius from circumference  r = C ÷ 2π\nRadius from area           r = √(A ÷ π)" },
          "π ≈ 3.14159. Example: a 30 cm (12 in) pizza has radius 15 cm and area π × 15² ≈ 707 cm²; a 40 cm pizza is 1,257 cm², nearly 78% more pizza.",
        ],
      },
      {
        h: "Everyday uses",
        body: [
          {
            list: [
              "Round tables and rugs: area for fabric, circumference for edging.",
              "Garden beds and ponds: area for soil, mulch or liner.",
              "Wheels: circumference is the distance per turn. A 700c road wheel with tyre is about 2.1 m around.",
              "Pipes: cross-section area for flow.",
            ],
          },
          "For volumes of cylinders, cones and spheres, use the Volume Calculator; for their surfaces, the Surface Area Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I find the area of a circle?", a: "Multiply π by the radius squared. A radius of 3 m gives 28.27 m²." },
      { q: "How do I find the radius from the circumference?", a: "Divide by 2π. A circumference of 62.8 cm gives a radius of 10 cm." },
      { q: "What's the difference between radius and diameter?", a: "The radius goes from the centre to the edge; the diameter goes all the way across, so it's twice the radius." },
      { q: "How do I find the circumference from the diameter?", a: "Multiply by π: a 20 cm diameter gives 62.83 cm." },
      { q: "How do I calculate a circle's area in Excel?", a: "=PI()*A1^2 with the radius in A1." },
    ],
  },

  "surface-area-calculator": {
    title: "Surface Area Calculator: Cube, Box, Cylinder",
    description: "Calculate the surface area of a cube, box, sphere, hemisphere, cylinder or cone. Formulas, worked examples, and how to use it for paint and wrapping.",
    intro: [
      "Pick a shape, enter its dimensions and get the total surface area: the area of every face added up. A box 3 × 4 × 5 has 94 square units of surface; a cylinder with radius 3 and height 4 has 131.95.",
      "Useful for working out paint, wrapping, insulation, labels and material for boxes and tanks.",
    ],
    steps: ["Choose the shape.", "Enter the dimensions in the same unit (radius for round shapes).", "Read the surface area in square units."],
    sections: [
      {
        h: "Surface area formulas",
        body: [
          {
            table: {
              columns: ["Shape", "Formula", "Example", "Surface area"],
              rows: [
                ["Cube", "6s²", "side 3", "54"],
                ["Box (cuboid)", "2(lw + wh + lh)", "3 × 4 × 5", "94"],
                ["Sphere", "4πr²", "radius 3", "113.10"],
                ["Hemisphere (with base)", "3πr²", "radius 3", "84.82"],
                ["Cylinder (closed)", "2πr(r + h)", "radius 3, height 4", "131.95"],
                ["Cone (with base)", "πr(r + √(r² + h²))", "radius 3, height 4", "75.40"],
              ],
            },
          },
          "The cylinder, cone and hemisphere figures include their flat bases. For an open tank or a tube, subtract the bases (πr² each).",
        ],
      },
      {
        h: "Example: painting a room",
        body: [
          "A room 4 m × 3 m with 2.5 m walls has wall area 2 × (4 × 2.5 + 3 × 2.5) = 35 m². Subtract about 2 m² per door and 1.5 m² per window, then divide by the paint's coverage (often 10–12 m² per litre per coat). For the space inside a shape rather than its skin, use the Volume Calculator; for flat shapes, the Area Converter or Circle Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is surface area?", a: "The total area of all the outside faces of a 3D shape, measured in square units." },
      { q: "How do I find the surface area of a box?", a: "Add the areas of the six faces: 2 × (length × width + width × height + length × height)." },
      { q: "What's the difference between surface area and volume?", a: "Surface area covers the outside (paint, wrapping); volume is the space inside (water, soil)." },
      { q: "Does the cylinder include the top and bottom?", a: "Yes. Subtract 2πr² for an open tube." },
      { q: "Which unit is the answer in?", a: "The square of whatever unit you used: cm² for centimetres, ft² for feet." },
    ],
  },

  "itf-14-barcode-generator": {
    title: "ITF-14 Barcode Generator: Carton Barcodes",
    description: "Create ITF-14 barcodes for shipping cartons and cases from a GTIN-14, with the check digit verified. Download PNG or SVG for labels and printing.",
    intro: [
      "Enter a 14-digit GTIN (or 13 digits and let the check digit be added) and download an ITF-14 barcode as PNG or vector SVG. ITF-14 is the barcode printed on outer shipping cartons and cases, readable even on corrugated cardboard.",
      "Adjust height, bar width and colour, and show or hide the number under the bars.",
    ],
    steps: ["Enter the 14-digit GTIN (or the first 13 digits).", "Adjust size and colour if needed.", "Download PNG or SVG."],
    sections: [
      {
        h: "How a GTIN-14 is built",
        body: [
          {
            list: [
              "Indicator digit (1–8): identifies the packaging level, for example 1 for a case of 12 and 2 for a case of 24.",
              "The product's GTIN-13 (EAN-13) without its own check digit.",
              "A new check digit, calculated over all 13 digits.",
            ],
            ordered: true,
          },
          "Example: the default 1540014128876 gets check digit 3, giving 15400141288763.",
        ],
      },
      {
        h: "Printing ITF-14",
        body: [
          {
            list: [
              "ITF-14 is usually printed with a thick bearer bar frame around it, which stops partial scans on rough cardboard; add one in your label design if your printer requires it.",
              "Use SVG for print and keep wide white margins (quiet zones) either side.",
              "For the retail unit inside the carton, use the EAN-13 Barcode Generator or UPC-A Barcode Generator. For other formats, the Barcode Generator.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is ITF-14 used for?", a: "Labelling outer cartons and cases in warehouses and distribution, not individual retail items." },
      { q: "Where do I get a GTIN-14?", a: "Build it from your product's GS1 barcode number plus an indicator digit for the case size. Your GS1 membership covers it." },
      { q: "Why does it say my check digit is wrong?", a: "The last digit doesn't match the other 13. Enter the first 13 digits and the correct check digit is added." },
      { q: "Is ITF-14 the same as Interleaved 2 of 5?", a: "ITF-14 is Interleaved 2 of 5 with exactly 14 digits and GS1 rules. For other lengths, choose ITF in the Barcode Generator." },
      { q: "Is it free?", a: "Yes, with no watermark or limits." },
    ],
  },
};
