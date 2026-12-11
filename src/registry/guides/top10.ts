import type { Guide } from "./types";

/** High-demand tools, batch 10. */
export const TOP_GUIDES_10: Record<string, Guide> = {
  "time-converter": {
    title: "Time Converter: Seconds, Minutes, Hours, Days",
    description: "Convert between seconds, minutes, hours, days, weeks, months and years, and see every unit at once. Exact definitions, with a quick reference chart.",
    intro: [
      "Enter a value, pick the unit it's in and the unit you want, and get the conversion along with the same value in every other unit at once: nanoseconds and milliseconds up to weeks, months, years and decades.",
      "Months and years use average lengths (a year of 365.2425 days, the Gregorian average, and a month of one twelfth of that, 30.44 days), because real months and years vary. For calendar-exact answers between two dates, use the Date Difference Calculator.",
    ],
    steps: ["Enter the value.", "Choose the unit to convert from and to.", "Read the result, and the value in every other unit below it."],
    sections: [
      {
        h: "Time unit chart",
        body: [
          {
            table: {
              columns: ["Unit", "Seconds", "Minutes", "Hours"],
              rows: [
                ["1 minute", "60", "1", "0.0167"],
                ["1 hour", "3,600", "60", "1"],
                ["1 day", "86,400", "1,440", "24"],
                ["1 week", "604,800", "10,080", "168"],
                ["1 month (average)", "2,629,746", "43,829", "730.5"],
                ["1 year (365.2425 days)", "31,556,952", "525,949", "8,765.8"],
              ],
            },
          },
        ],
      },
      {
        h: "Common conversions",
        body: [
          {
            list: [
              "Minutes to hours: divide by 60. 150 min = 2.5 h = 2 h 30 min.",
              "Hours to days: divide by 24. 100 h = 4.17 days.",
              "Seconds to minutes: divide by 60. 1,000 s = 16 min 40 s.",
              "Days to weeks: divide by 7. 90 days = 12.86 weeks.",
              "Milliseconds to seconds: divide by 1,000. Unix timestamps in JavaScript are in milliseconds.",
            ],
          },
          "To add up durations like 1:30 + 45 min, use the Time Duration Calculator; for shift lengths, the Work Hours Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many seconds are in a day?", a: "86,400 (24 × 60 × 60)." },
      { q: "How many hours are in a year?", a: "8,760 in a 365-day year, 8,784 in a leap year, and 8,765.8 on the Gregorian average used here." },
      { q: "How many weeks are in a year?", a: "52.18 on average (365.2425 ÷ 7): 52 weeks plus one or two days." },
      { q: "How many minutes are in a week?", a: "10,080." },
      { q: "Why are months converted as 30.44 days?", a: "Months are 28 to 31 days long, so a fixed conversion needs an average: 365.2425 ÷ 12 = 30.44 days." },
    ],
  },

  "standard-deviation-calculator": {
    title: "Standard Deviation Calculator: Sample & Population",
    description: "Calculate sample or population standard deviation and variance from a list of numbers, with the mean and count. Step-by-step method and Excel formulas.",
    intro: [
      "Paste your numbers and get the standard deviation, the variance, the mean and the count. Choose Sample (divides by n − 1, for data drawn from a bigger group) or Population (divides by n, when you have every value). Most school, survey and lab problems want the sample version.",
      "Numbers can be separated by commas, spaces or new lines, so you can paste a column from a spreadsheet.",
    ],
    steps: ["Paste or type the numbers.", "Choose Sample or Population.", "Read the standard deviation, variance, mean and count."],
    sections: [
      {
        h: "How to calculate standard deviation by hand",
        body: [
          {
            list: [
              "Find the mean. For 4, 8, 15, 16, 23, 42 it's 108 ÷ 6 = 18.",
              "Subtract the mean from each value: −14, −10, −3, −2, 5, 24.",
              "Square each difference: 196, 100, 9, 4, 25, 576. Add them: 910.",
              "Divide by n − 1 for a sample (910 ÷ 5 = 182) or by n for a population (910 ÷ 6 = 151.67). That's the variance.",
              "Take the square root: sample SD = 13.49, population SD = 12.32.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "What standard deviation tells you",
        body: [
          "It measures how spread out values are around the mean, in the same units as the data. In roughly bell-shaped data, about 68% of values fall within 1 SD of the mean, 95% within 2 SD and 99.7% within 3 SD. So with test scores averaging 70 and SD 10, about 95% of students scored between 50 and 90.",
          "To see how unusual a single value is in SD units, use the Z-Score Calculator. For the full summary with median, mode and quartiles, use the Statistics Calculator; for variance on its own, the Variance Calculator.",
        ],
      },
      {
        h: "In Excel, Google Sheets and Python",
        body: [
          {
            table: {
              columns: ["Tool", "Sample", "Population"],
              rows: [
                ["Excel / Sheets", "=STDEV.S(A1:A10)", "=STDEV.P(A1:A10)"],
                ["Python (statistics)", "statistics.stdev(data)", "statistics.pstdev(data)"],
                ["NumPy", "np.std(data, ddof=1)", "np.std(data)"],
                ["TI-84", "Sx (1-Var Stats)", "σx (1-Var Stats)"],
              ],
            },
          },
          "Note NumPy's default is the population formula, a common source of mismatched answers.",
        ],
      },
    ],
    faq: [
      { q: "Should I use sample or population standard deviation?", a: "Sample, unless your data contains every member of the group. A class's test scores are a population if you only care about that class, and a sample if you're using them to describe all students." },
      { q: "Why divide by n − 1?", a: "A sample's values sit closer to their own mean than to the true population mean, so dividing by n underestimates the spread. n − 1 (Bessel's correction) fixes that." },
      { q: "What's the difference between variance and standard deviation?", a: "Variance is the average squared distance from the mean; standard deviation is its square root, which brings it back to the data's units." },
      { q: "Can standard deviation be negative?", a: "No. It's zero when all values are equal and positive otherwise." },
      { q: "What is a high standard deviation?", a: "It depends on the scale. Compare it to the mean: the coefficient of variation (SD ÷ mean) gives a unit-free measure of spread." },
    ],
  },

  "pythagorean-calculator": {
    title: "Pythagorean Theorem Calculator: a² + b² = c²",
    description: "Find the missing side of a right triangle with the Pythagorean theorem: hypotenuse or leg. Formula, worked examples, Pythagorean triples and real uses.",
    intro: [
      "Fill in any two sides of a right triangle and leave the third blank: the calculator finds it with a² + b² = c². Give both legs (a and b) to get the hypotenuse, or the hypotenuse (c) and one leg to get the other leg. With a = 3 and b = 4, c = 5.",
      "It checks your input too: the hypotenuse must be the longest side, so impossible triangles are flagged.",
    ],
    steps: ["Enter two of a, b and c (c is the hypotenuse, opposite the right angle).", "Leave the side you want blank.", "Read the missing side."],
    sections: [
      {
        h: "The formula",
        body: [
          { code: "c² = a² + b²       →   c = √(a² + b²)\na² = c² − b²       →   a = √(c² − b²)" },
          "Example: a ladder 5 m long with its foot 1.5 m from the wall reaches √(5² − 1.5²) = √22.75 = 4.77 m up the wall.",
          "Example: a TV with a 48 in wide by 27 in tall screen has a diagonal of √(48² + 27²) = 55.1 in, sold as a 55-inch TV.",
        ],
      },
      {
        h: "Pythagorean triples",
        body: [
          {
            table: {
              columns: ["a", "b", "c"],
              rows: [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [6, 8, 10], [9, 40, 41], [20, 21, 29]],
            },
          },
          "Builders use 3-4-5 to check a corner is square: measure 3 units along one wall and 4 along the other; if the diagonal is exactly 5, the corner is 90°.",
        ],
      },
      {
        h: "Beyond right triangles",
        body: [
          "The theorem only works for right triangles. For any triangle, including angles and area, use the Triangle Calculator. For the diagonal of a square, multiply the side by √2 or use the Square Calculator; for square roots on their own, the Square Root Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the hypotenuse?", a: "The longest side of a right triangle, opposite the 90° angle. It's always c in a² + b² = c²." },
      { q: "How do I find a leg if I know the hypotenuse?", a: "Subtract the square of the known leg from the square of the hypotenuse and take the square root: √(13² − 5²) = 12." },
      { q: "Does it work for non-right triangles?", a: "No. Use the law of cosines (c² = a² + b² − 2ab·cos C), which the Triangle Calculator applies." },
      { q: "How do I find the distance between two points?", a: "It's the hypotenuse of the triangle formed by the x and y differences: √((x₂ − x₁)² + (y₂ − y₁)²)." },
      { q: "Can I use decimals?", a: "Yes. Any positive numbers work; the answer is shown to 10 significant figures." },
    ],
  },

  "text-to-binary": {
    title: "Text to Binary Converter: Letters to 0s and 1s",
    description: "Convert text to binary code: each character to 8-bit bytes using UTF-8. Includes emoji and accents, a letter-to-binary chart and how to read binary.",
    intro: [
      "Type text and see it as binary: every byte as eight 0s and 1s, separated by spaces or run together. \"Hi\" becomes 01001000 01101001. The conversion uses UTF-8, the encoding of the web, so accented letters take two bytes, most other scripts three, and emoji four.",
      "To turn binary back into text, use Binary to Text; to see the same bytes in hexadecimal, Text to Hex.",
    ],
    steps: ["Type or paste text.", "Choose whether to separate bytes with spaces.", "Copy the binary."],
    sections: [
      {
        h: "Letters in binary",
        body: [
          {
            table: {
              columns: ["Char", "Decimal", "Binary", "Char", "Decimal", "Binary"],
              rows: [
                ["A", 65, "01000001", "a", 97, "01100001"],
                ["B", 66, "01000010", "b", 98, "01100010"],
                ["C", 67, "01000011", "c", 99, "01100011"],
                ["Z", 90, "01011010", "z", 122, "01111010"],
                ["0", 48, "00110000", "space", 32, "00100000"],
                ["9", 57, "00111001", "!", 33, "00100001"],
              ],
            },
          },
          "Upper and lower case differ by one bit (the 32s place): A is 01000001 and a is 01100001.",
        ],
      },
      {
        h: "How to read binary",
        body: [
          "Each bit is a power of two, from 128 on the left down to 1 on the right. Add the values where the bit is 1: 01001000 = 64 + 8 = 72, which is H in ASCII. That's all a computer stores: numbers, mapped to characters by an encoding.",
          { code: "0  1  0  0  1  0  0  0\n128 64 32 16 8  4  2  1   →  64 + 8 = 72 = 'H'" },
          "For numbers rather than text (turning 72 itself into 1001000), use Decimal to Binary.",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Text", "Binary"],
              rows: [
                ["Hi", "01001000 01101001"],
                ["OK", "01001111 01001011"],
                ["é", "11000011 10101001 (2 bytes in UTF-8)"],
                ["😀", "11110000 10011111 10011000 10000000 (4 bytes)"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I write my name in binary?", a: "Type it here: each letter becomes 8 bits. \"Sam\" is 01010011 01100001 01101101." },
      { q: "Is this ASCII or UTF-8?", a: "UTF-8. For plain English letters, digits and punctuation, UTF-8 and ASCII give identical bytes." },
      { q: "Why is each letter 8 digits?", a: "Computers store text in bytes of 8 bits. ASCII only needs 7, so English letters start with a 0." },
      { q: "How do I convert binary to text?", a: "Paste the 0s and 1s into Binary to Text." },
      { q: "What is 'I love you' in binary?", a: "01001001 00100000 01101100 01101111 01110110 01100101 00100000 01111001 01101111 01110101" },
    ],
  },

  "image-collage-maker": {
    title: "Collage Maker: Photo Grid Collage, Free",
    description: "Make a photo collage online: arrange 2 or more photos into a neat grid with your choice of columns, cell size, gaps and background. JPG, PNG or WebP. No upload.",
    intro: [
      "Drop two or more photos and get a tidy grid collage. Choose the number of columns, the size of each cell in pixels, the gap between photos and the background colour. Photos can fill their cells (cropped neatly to fit) or be shown whole with space around them.",
      "It opens almost any image format, including iPhone HEIC, AVIF, TIFF and BMP, and saves as JPG, PNG or WebP. Your photos are combined on your device and never uploaded.",
    ],
    steps: [
      "Drop your photos onto the box, or choose them. They're placed in the order shown.",
      "Set columns, cell size, gap, background and Fit (fill cells or show whole photo).",
      "Press the button and download the collage.",
    ],
    sections: [
      {
        h: "Settings for common uses",
        body: [
          {
            table: {
              columns: ["Use", "Photos", "Columns", "Cell size"],
              rows: [
                ["Instagram square post", "4 or 9", "2 or 3", "540 px or 360 px → 1080 px wide"],
                ["Before / after", "2", "2", "800 px"],
                ["Story or reel cover", "3", "1", "1080 px (a tall strip)"],
                ["Contact-sheet style overview", "12–30", "4–6", "300 px"],
                ["Printable 4×6 collage", "4", "2", "900 px at 300 dpi"],
              ],
            },
          },
          "The collage width is columns × cell size plus the gaps, so 3 columns of 600 px with 12 px gaps make a picture about 1,800 px wide.",
        ],
      },
      {
        h: "Fill cells or show whole photo?",
        body: [
          "Fill cells crops each photo to the square cell, which looks clean but may cut off edges, so keep subjects centred. Show whole photo keeps every photo complete, with the background colour around photos that aren't square. For photos side by side at their original size, without cropping into cells, use Join Images; for a numbered sheet of thumbnails, the Contact Sheet Generator.",
        ],
      },
    ],
    faq: [
      { q: "How many photos can I put in a collage?", a: "Two or more, with no fixed maximum. Very large collages are limited by your device's memory." },
      { q: "Does the collage maker add a watermark?", a: "No." },
      { q: "Can I use iPhone HEIC photos?", a: "Yes. HEIC, AVIF, TIFF, BMP, SVG and the usual JPG, PNG and WebP are all accepted." },
      { q: "How do I change the order of photos?", a: "Photos are placed in the order they're listed; add them in the order you want, left to right and top to bottom." },
      { q: "Is it free and private?", a: "Yes. The collage is built on your device and nothing is uploaded." },
    ],
  },

  "fuel-cost-calculator": {
    title: "Fuel Cost Calculator: Trip Gas Cost Per Person",
    description: "Work out a road trip's fuel cost and cost per person from distance, fuel economy (L/100 km, km/L or MPG) and fuel price. Metric and imperial.",
    intro: [
      "Enter the distance, your car's fuel economy and the price of fuel, and see how much fuel the trip needs, what it costs and the cost per person if you're splitting it. Economy can be in litres per 100 km, km per litre, US MPG or UK MPG.",
      "For L/100 km and km/L, enter the distance in kilometres and the price per litre; for MPG, enter miles and the price per gallon.",
    ],
    steps: [
      "Enter the trip distance (km, or miles for MPG).",
      "Enter your fuel economy and choose its unit.",
      "Enter the fuel price per litre (or per gallon for MPG) and how many people are sharing.",
    ],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "L/100 km:  fuel = distance × L/100km ÷ 100\nkm/L:      fuel = distance ÷ km/L\nMPG:       fuel (gallons) = miles ÷ MPG\nCost = fuel × price;  per person = cost ÷ people" },
          "Example: 300 km in a car using 7 L/100 km needs 21 L; at 1.80 per litre that's 37.80. A 300-mile trip at 30 MPG needs 10 gallons; at $3.50 a gallon that's $35, or $8.75 each for four people.",
          "Remember the return leg: double the distance for a round trip.",
        ],
      },
      {
        h: "US vs UK miles per gallon",
        body: [
          "A UK (imperial) gallon is 4.546 L and a US gallon 3.785 L, so the same car does about 20% more \"MPG\" in UK figures. 40 MPG (UK) is 33.3 MPG (US) and 7.06 L/100 km. Choose the right unit, or convert between them with the Fuel Efficiency Converter.",
        ],
      },
      {
        h: "Getting a realistic number",
        body: [
          {
            list: [
              "Use your real-world economy from the trip computer; official figures are often 10–20% optimistic.",
              "Motorway driving at 120 km/h (75 mph) uses noticeably more than at 100 km/h (62 mph).",
              "Roof boxes, heavy loads, air conditioning and towing all raise consumption.",
              "Comparing with an electric car? The Electricity Cost Calculator works out charging costs.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I calculate gas cost for a trip?", a: "Divide the miles by your MPG to get gallons, then multiply by the price per gallon. Or enter the three numbers here." },
      { q: "How much fuel does my car use per 100 km?", a: "Fill the tank, reset the trip meter, drive, then fill up again: litres added ÷ km driven × 100." },
      { q: "Can I split fuel costs with friends?", a: "Yes. Enter the number of people and the per-person share is shown." },
      { q: "Does it work for diesel?", a: "Yes. Enter the diesel price and your diesel economy; the maths is the same." },
      { q: "Which currency does it use?", a: "Any. Set the currency symbol, or leave it blank." },
    ],
  },
};
