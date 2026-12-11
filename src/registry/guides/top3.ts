import type { Guide } from "./types";

/** Highest-demand tools, batch 3: maths and time calculators. */
export const TOP_GUIDES_3: Record<string, Guide> = {
  "ratio-calculator": {
    title: "Ratio Calculator: Scale and Simplify A:B",
    description: "Turn any ratio A:B into 1:x and a decimal, then scale it: find B when A changes. For recipes, mixing, maps, screens and maths homework.",
    intro: [
      "Enter the two parts of a ratio, A and B, and see it written as 1 : x and as a decimal (A ÷ B). Add a new value for A and the calculator scales the ratio for you, giving the matching B. So 3 : 5 becomes 1 : 1.6667, and scaling A to 12 gives B = 20.",
      "That covers most everyday ratio problems: scaling a recipe, mixing paint, concrete or fuel, reading a map scale, or keeping an image's proportions when you resize it.",
    ],
    steps: [
      "Enter A and B, for example 3 and 5 for 3:5.",
      "Read the ratio as 1 : x and the decimal A ÷ B.",
      "Optionally enter a new A to get the matching B.",
    ],
    sections: [
      {
        h: "How to scale a ratio",
        body: [
          "Ratios stay the same when both parts are multiplied by the same number. To find the missing part, multiply the known part by the ratio:",
          { code: "New B = new A × B ÷ A\n\n3 : 5 with new A = 12  →  B = 12 × 5 ÷ 3 = 20" },
          "Example: a dressing uses oil and vinegar in a 3 : 1 ratio. With 90 ml of oil you need 90 × 1 ÷ 3 = 30 ml of vinegar.",
        ],
      },
      {
        h: "Everyday ratios",
        body: [
          {
            table: {
              columns: ["Use", "Ratio", "Meaning"],
              rows: [
                ["Widescreen video", "16 : 9", "1920 × 1080, 3840 × 2160"],
                ["Classic photo", "3 : 2", "6000 × 4000 camera sensor"],
                ["Rice to water (white rice)", "1 : 2", "1 cup rice to 2 cups water"],
                ["Two-stroke fuel mix", "50 : 1", "100 ml oil per 5 l of petrol"],
                ["Concrete (cement:sand:gravel)", "1 : 2 : 3", "A common general-purpose mix"],
                ["Map scale", "1 : 25,000", "1 cm on the map = 250 m on the ground"],
              ],
            },
          },
        ],
      },
      {
        h: "Ratios, fractions and percentages",
        body: [
          "A ratio of 3 : 5 compares two parts. As a share of the whole, the first part is 3 ÷ (3 + 5) = 3/8 = 37.5% and the second is 5/8 = 62.5%. To reduce a ratio to its simplest whole numbers (12 : 18 → 2 : 3), use the Ratio Simplifier; to solve a/b = c/x problems with any unknown, the Proportion Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate a ratio?", a: "Divide one quantity by the other. 15 boys and 10 girls is 15 : 10, which is 1.5 : 1 or 3 : 2 in simplest form." },
      { q: "How do I split an amount in a ratio?", a: "Add the parts, divide the amount by that total, then multiply by each part. £600 in 2 : 3 is £600 ÷ 5 = £120 per part, so £240 and £360." },
      { q: "What does 1 : x mean?", a: "It's the ratio scaled so the first part is 1, which makes ratios easy to compare. 4 : 10 and 6 : 15 are both 1 : 2.5." },
      { q: "How do I keep an image's aspect ratio when resizing?", a: "Enter the original width and height as A and B and the new width as the new A. The new B is the height that keeps the proportions. The Image Resizer does this automatically." },
      { q: "Can ratios have decimals?", a: "Yes. 1.5 : 2 is valid; multiply both parts by 2 to get the whole-number form 3 : 4." },
    ],
  },

  "factor-calculator": {
    title: "Factor Calculator: All Factors and Factor Pairs",
    description: "List every factor of a number and its factor pairs, with the count of factors. Works for numbers up to 10¹⁵, with methods and examples explained.",
    intro: [
      "Enter a whole number and get all of its factors in order, the factor pairs that multiply to it, and how many factors it has. For 60 that's 1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30 and 60: twelve factors in six pairs (1 × 60, 2 × 30, 3 × 20, 4 × 15, 5 × 12, 6 × 10).",
      "It uses exact whole-number arithmetic and works for numbers up to 10¹⁵ (a million billion). Negative numbers are factored by their absolute value.",
    ],
    steps: [
      "Type a whole number, like 60 or 1,024.",
      "Read the list of factors, the factor pairs and the number of factors.",
      "Copy the list for homework or a spreadsheet.",
    ],
    sections: [
      {
        h: "How to find all factors of a number",
        body: [
          {
            list: [
              "Start at 1 and test each number up to the square root of n.",
              "Whenever d divides n exactly, both d and n ÷ d are factors: a factor pair.",
              "Stop at √n; every pair has one member at or below it. For 60, √60 ≈ 7.7, so you only test 1 to 7.",
            ],
            ordered: true,
          },
          "That's exactly how the calculator works, which is why it stays fast even for very large numbers.",
        ],
      },
      {
        h: "Factors of common numbers",
        body: [
          {
            table: {
              columns: ["Number", "Factors", "Count"],
              rows: [
                [12, "1, 2, 3, 4, 6, 12", 6],
                [24, "1, 2, 3, 4, 6, 8, 12, 24", 8],
                [36, "1, 2, 3, 4, 6, 9, 12, 18, 36", 9],
                [48, "1, 2, 3, 4, 6, 8, 12, 16, 24, 48", 10],
                [100, "1, 2, 4, 5, 10, 20, 25, 50, 100", 9],
                [144, "1, 2, 3, 4, 6, 8, 9, 12, 16, 18, 24, 36, 48, 72, 144", 15],
              ],
            },
          },
          "Perfect squares (36, 100, 144) have an odd number of factors, because one pair is a number times itself.",
        ],
      },
      {
        h: "Factors vs prime factors vs multiples",
        body: [
          "Factors divide a number exactly. Prime factors are the primes that multiply to give it: 60 = 2² × 3 × 5, which the Prime Factorization Calculator finds. Multiples are the other way round: 60, 120, 180 are multiples of 60. For the largest factor two numbers share, use the GCD Calculator; for their smallest common multiple, the LCM Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What are the factors of 24?", a: "1, 2, 3, 4, 6, 8, 12 and 24, in the pairs 1 × 24, 2 × 12, 3 × 8 and 4 × 6." },
      { q: "Is 1 a factor of every number?", a: "Yes. 1 and the number itself are always factors. A number whose only factors are those two is prime; check one with the Prime Number Checker." },
      { q: "How many factors does a number have?", a: "From its prime factorisation n = p^a × q^b × …, the count is (a+1)(b+1)…. For 60 = 2² × 3 × 5 that's 3 × 2 × 2 = 12." },
      { q: "Can factors be negative?", a: "In strict terms −1, −2 and so on also divide 60, but factor lists normally show positive factors only, as this calculator does." },
      { q: "Why doesn't 0 have factors here?", a: "Every number divides 0, so its list would be endless. Enter a non-zero number." },
    ],
  },

  "volume-calculator": {
    title: "Volume Calculator: Box, Cylinder, Sphere, Cone",
    description: "Calculate the volume of a cube, box, sphere, hemisphere, cylinder, cone or pyramid. Formulas, worked examples and unit conversions for litres and gallons.",
    intro: [
      "Pick a shape, enter its dimensions and get the volume instantly. It covers cubes, rectangular boxes, spheres, hemispheres, cylinders, cones and rectangular pyramids, so you can size a tank, a planter, a box, a concrete pour or a homework problem.",
      "The result is in cubic units of whatever you measured in: centimetres give cm³, feet give ft³. The tables below convert those to litres and gallons.",
    ],
    steps: [
      "Choose the shape.",
      "Enter the dimensions in the same unit: side (cube), length × width × height (box, pyramid), radius (sphere, hemisphere), or radius and height (cylinder, cone).",
      "Read the volume in cubic units.",
    ],
    sections: [
      {
        h: "Volume formulas",
        body: [
          {
            table: {
              columns: ["Shape", "Formula", "Example (3, 4, 5)", "Volume"],
              rows: [
                ["Cube", "s³", "side 3", "27"],
                ["Box (cuboid)", "l × w × h", "3 × 4 × 5", "60"],
                ["Sphere", "4/3 × π × r³", "radius 3", "113.1"],
                ["Hemisphere", "2/3 × π × r³", "radius 3", "56.55"],
                ["Cylinder", "π × r² × h", "radius 3, height 4", "113.1"],
                ["Cone", "1/3 × π × r² × h", "radius 3, height 4", "37.70"],
                ["Pyramid (rectangular base)", "1/3 × l × w × h", "3 × 4 × 5", "20"],
              ],
            },
          },
          "Radius is half the diameter. If you measured across a tank, divide by 2 first.",
        ],
      },
      {
        h: "From cubic units to litres and gallons",
        body: [
          {
            table: {
              columns: ["Volume", "Equals"],
              rows: [
                ["1,000 cm³", "1 litre"],
                ["1 m³", "1,000 litres"],
                ["1 ft³", "28.32 litres = 7.48 US gallons"],
                ["1 in³", "16.39 ml"],
                ["1 US gallon", "231 in³ = 3.785 litres"],
                ["1 yd³", "27 ft³ = 0.765 m³"],
              ],
            },
          },
          "Example: a round tank 1 m across (radius 0.5 m) and 1.2 m tall holds π × 0.5² × 1.2 = 0.942 m³, or about 942 litres. For more conversions use Liters to Gallons or Cubic Meters to Cubic Feet.",
        ],
      },
      {
        h: "Concrete, soil and mulch",
        body: [
          "Bulk materials are sold by the cubic yard (US) or cubic metre. A slab 10 ft × 10 ft × 4 in deep is 10 × 10 × 0.333 = 33.3 ft³ = 1.23 yd³. Order 5–10% extra for spillage and uneven ground. To paint or wrap a shape rather than fill it, use the Surface Area Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate the volume of a box?", a: "Multiply length × width × height. A box 40 × 30 × 20 cm holds 24,000 cm³, which is 24 litres." },
      { q: "How do I find the volume of a cylinder?", a: "π × radius² × height. A can 6.6 cm across (radius 3.3) and 12.2 cm tall is about 417 cm³." },
      { q: "How many litres are in a cubic foot?", a: "28.317 litres, or 7.48 US gallons." },
      { q: "What's the difference between volume and capacity?", a: "Volume is the space a shape takes up; capacity is how much it holds. For thin-walled containers they're the same, but for thick walls measure the inside dimensions." },
      { q: "How do I calculate the volume of an irregular shape?", a: "Split it into simple shapes and add their volumes, or measure it by water displacement: the rise in water level times the container's base area." },
    ],
  },

  "time-duration-calculator": {
    title: "Time Duration Calculator: Add Hours & Minutes",
    description: "Add and subtract times like 1:30 + 45m − 0:20 and get the total in h:mm:ss, decimal hours, minutes and seconds. For timesheets, videos and workouts.",
    intro: [
      "Type durations one per line, or join them with + and −, and get the total instantly: in hours:minutes:seconds, decimal hours, minutes, seconds, and days-hours-minutes. It understands the formats people actually write: 1:30, 1:30:15, 90m, 1h 20m, 2.5h and 30s. A plain number counts as minutes.",
      "It's the quick way to total a timesheet, a playlist or a list of video clips, add up workout splits, or subtract a break from a shift.",
    ],
    steps: [
      "Enter durations, one per line, or on one line with + and −.",
      "Use any mix of formats: 1:45, 2h 10m, 95m, 0.75h, 45s.",
      "Read the total in h:mm:ss and decimal hours.",
    ],
    sections: [
      {
        h: "Example",
        body: [
          { code: "1:30\n45m\n2h 15m\n- 0:20\n\nTotal: 4:10:00  =  4.1667 hours  =  250 minutes" },
          "Each line is converted to seconds, added or subtracted, and the total converted back, so minutes never \"overflow\" past 60 the way they do when you add times as ordinary decimals.",
        ],
      },
      {
        h: "Hours and minutes to decimal hours",
        body: [
          "Payroll and invoicing usually need decimal hours: divide the minutes by 60. 7 h 45 min is 7 + 45/60 = 7.75 hours, not 7.45.",
          {
            table: {
              columns: ["Minutes", "Decimal", "Minutes", "Decimal"],
              rows: [
                [5, "0.083", 35, "0.583"],
                [10, "0.167", 40, "0.667"],
                [15, "0.25", 45, "0.75"],
                [20, "0.333", 50, "0.833"],
                [25, "0.417", 55, "0.917"],
                [30, "0.5", 60, "1.0"],
              ],
            },
          },
        ],
      },
      {
        h: "Adding times in Excel or Google Sheets",
        body: [
          "Enter durations as 1:30:00 and add with =SUM(A1:A10). Format the total cell as [h]:mm:ss so it can go past 24 hours (otherwise 25 hours shows as 1:00). Multiply by 24 to get decimal hours: =SUM(A1:A10)*24.",
          "For hours worked between a start and end time, use the Work Hours Calculator; to convert between seconds, minutes, hours, days and weeks, the Time Unit Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I add hours and minutes together?", a: "Add the hours and minutes separately, then turn every 60 minutes into an hour: 2:45 + 1:30 = 3 h 75 min = 4:15. Or paste them here and get it instantly." },
      { q: "How do I subtract time?", a: "Put a minus sign before the duration: 8:00 - 0:45 = 7:15." },
      { q: "What does a plain number mean?", a: "Minutes. 90 is read as 1 hour 30 minutes. Add h or s for hours or seconds." },
      { q: "Can the total go above 24 hours?", a: "Yes. Totals are shown in hours (e.g. 37:30:00) and also as days, hours and minutes." },
      { q: "How do I convert 2.75 hours to hours and minutes?", a: "Type 2.75h: it's 2:45:00. The decimal part × 60 gives the minutes (0.75 × 60 = 45)." },
    ],
  },

  "work-hours-calculator": {
    title: "Work Hours Calculator: Shift Hours Minus Breaks",
    description: "Calculate hours worked from start and end times, minus unpaid breaks, for one day or a whole week. Handles overnight shifts and shows decimal hours.",
    intro: [
      "Enter when you started and finished, your unpaid break in minutes and how many days you worked that shift. You get the hours per day and the total, both in hours and minutes and as decimal hours for payroll. 09:00 to 17:30 with a 30-minute break is 8 hours a day, 40 hours over 5 days.",
      "Night shifts work too: if the end time is earlier than the start (22:00 to 06:00), it's treated as an overnight shift.",
    ],
    steps: [
      "Enter the start and end times in 24-hour format, like 08:30 and 17:15.",
      "Enter the unpaid break in minutes.",
      "Set the number of days, then read the per-day and total hours.",
    ],
    sections: [
      {
        h: "How hours worked are calculated",
        body: [
          { code: "Hours per day = (end − start) − break\nTotal = hours per day × days\nDecimal hours = minutes ÷ 60" },
          "Example: 07:45 to 16:15 with a 45-minute lunch is 8 h 30 min − 45 min = 7 h 45 min, or 7.75 decimal hours. Over a 5-day week that's 38.75 hours.",
        ],
      },
      {
        h: "12-hour to 24-hour time",
        body: [
          {
            table: {
              columns: ["12-hour", "24-hour", "12-hour", "24-hour"],
              rows: [
                ["12:00 am (midnight)", "00:00", "12:00 pm (noon)", "12:00"],
                ["6:00 am", "06:00", "1:00 pm", "13:00"],
                ["8:30 am", "08:30", "5:30 pm", "17:30"],
                ["11:00 am", "11:00", "10:00 pm", "22:00"],
              ],
            },
          },
          "For pm times from 1 pm onwards, add 12 to the hour.",
        ],
      },
      {
        h: "Different hours each day",
        body: [
          "If your start and end times change day to day, calculate each day here and add the daily totals in the Time Duration Calculator, which adds lines like 7:45, 8:10 and 6:30 for you. Worked more than 40 hours? The Overtime Calculator works out the pay, and the Salary Calculator converts the result to a yearly figure.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate hours worked for a timesheet?", a: "Subtract the start time from the end time, then subtract unpaid breaks. Enter the times here and it does both, with decimal hours for payroll." },
      { q: "Does it work for overnight shifts?", a: "Yes. When the end time is earlier than the start, it's treated as crossing midnight: 22:00 to 06:00 is 8 hours before breaks." },
      { q: "How do I convert minutes to decimal hours?", a: "Divide by 60. 15 minutes is 0.25, 30 is 0.5, 45 is 0.75." },
      { q: "Are breaks paid?", a: "It depends on your employer and local law. In the US, short breaks (usually under 20 minutes) are typically paid and meal breaks of 30 minutes or more usually aren't. Enter only unpaid break time." },
      { q: "How do I calculate hours worked in Excel?", a: "With start in A2 and end in B2, use =(B2-A2)*24 - break/60. For overnight shifts use =MOD(B2-A2,1)*24." },
    ],
  },
};
