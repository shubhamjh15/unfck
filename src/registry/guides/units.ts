import type { Guide } from "./types";

const PAIR = "Type a value and the answer updates as you type. You also get the reverse conversion and a quick table for 1, 2, 5, 10, 20, 50 and 100.";

export const UNIT_GUIDES: Record<string, Guide> = {
  "cm-to-inches": {
    title: "cm to Inches Converter: Exact, With Height Chart",
    description: "Convert centimetres to inches using the exact definition (1 in = 2.54 cm). Charts for heights, screens and sizes, plus feet-and-inches for height.",
    intro: [
      "Enter centimetres to get inches. The conversion uses the international definition, 1 inch = 2.54 cm exactly, so dividing by 2.54 gives the precise answer. Rounded rules of thumb like \"× 0.4\" drift by 1.6%, which is 3 cm on a person's height.",
      PAIR,
    ],
    steps: ["Type the length in centimetres.", "Read the inches, and the reverse below it.", "Use the table for quick round numbers."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["Centimetres", "Inches", "Typical use"],
              rows: [
                ["1 cm", "0.394 in", "A fingernail's width"],
                ["2.5 cm", "0.984 in", "Almost exactly an inch"],
                ["10 cm", "3.937 in", "Phone width"],
                ["15 cm", "5.906 in", "A short ruler"],
                ["30 cm", "11.811 in", "A school ruler, just under a foot"],
                ["50 cm", "19.685 in", "Cabin-bag depth limits"],
                ["100 cm", "39.37 in", "One metre"],
              ],
            },
          },
        ],
      },
      {
        h: "Height in centimetres to feet and inches",
        body: [
          "For heights, people expect feet and inches, not 66.9 inches. Divide the inches by 12: the whole number is feet, and the remainder is inches.",
          {
            table: {
              columns: ["Height", "Feet and inches"],
              rows: [
                ["150 cm", "4′ 11.1″"],
                ["155 cm", "5′ 1″"],
                ["160 cm", "5′ 3″"],
                ["165 cm", "5′ 5″"],
                ["170 cm", "5′ 6.9″"],
                ["175 cm", "5′ 8.9″"],
                ["180 cm", "5′ 10.9″"],
                ["185 cm", "6′ 0.8″"],
                ["190 cm", "6′ 2.8″"],
              ],
            },
          },
          "Going the other way, from a height like 5′ 8″, use the Feet to cm converter or turn it into inches first (5 × 12 + 8 = 68) and use Inches to cm.",
        ],
      },
      {
        h: "Where people get it wrong",
        body: [
          {
            list: [
              "Multiplying by 2.54 instead of dividing. Inches are bigger than centimetres, so the number of inches should always be smaller.",
              "Using 0.39 as the factor. For 180 cm that gives 70.2 in instead of 70.87 in, which is two-thirds of an inch short.",
              "Mixing in fractions: tape measures in the US mark sixteenths. 0.4 in is just over 3/8 in (0.375).",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How many inches is 1 cm?", a: "0.3937 inches. One inch is exactly 2.54 cm, so 1 cm is 1 ÷ 2.54." },
      { q: "What is 170 cm in feet?", a: "5 feet 6.9 inches, which most people round to 5′ 7″." },
      { q: "Is the 2.54 factor exact?", a: "Yes. Since 1959 the inch has been defined as exactly 25.4 millimetres, so there is no rounding in the factor itself." },
      { q: "Can I convert to millimetres or feet too?", a: "Yes. The Length Converter shows a value in every length unit at once." },
    ],
  },

  "inches-to-cm": {
    title: "Inches to cm Converter: Screens, Waist, Height",
    description: "Convert inches to centimetres exactly (× 2.54). Tables for screen sizes, waist and inseam sizes, and paper, plus how to handle fractions of an inch.",
    intro: [
      "Enter inches to get centimetres. Multiply by 2.54, the exact definition of an inch, and that's the whole conversion. The interesting part is what you're measuring, because screens, jeans and paper all use inches differently.",
      PAIR,
    ],
    steps: ["Type the inches (decimals are fine: 15.6).", "Read the centimetres.", "Use the reverse line to check the other direction."],
    sections: [
      {
        h: "Screen sizes are diagonals",
        body: [
          "A \"15.6-inch laptop\" means the screen measures 15.6 inches corner to corner, not across. The same goes for monitors and TVs.",
          {
            table: {
              columns: ["Screen", "Diagonal in cm"],
              rows: [
                ["13.3″ laptop", "33.78 cm"],
                ["15.6″ laptop", "39.62 cm"],
                ["24″ monitor", "60.96 cm"],
                ["27″ monitor", "68.58 cm"],
                ["32″ TV", "81.28 cm"],
                ["55″ TV", "139.7 cm"],
                ["65″ TV", "165.1 cm"],
              ],
            },
          },
          "Indian and European shops often list TVs in cm, so a \"139 cm\" TV is the same 55-inch screen.",
        ],
      },
      {
        h: "Fractions of an inch",
        body: [
          "US tape measures and drill bits use fractions. Convert the fraction to a decimal first, then type it in:",
          {
            table: {
              columns: ["Fraction", "Decimal", "Millimetres"],
              rows: [
                ["1/16″", "0.0625", "1.5875 mm"],
                ["1/8″", "0.125", "3.175 mm"],
                ["1/4″", "0.25", "6.35 mm"],
                ["3/8″", "0.375", "9.525 mm"],
                ["1/2″", "0.5", "12.7 mm"],
                ["3/4″", "0.75", "19.05 mm"],
              ],
            },
          },
          "For small sizes like these, Inches to mm gives a more readable number than centimetres.",
        ],
      },
    ],
    faq: [
      { q: "How many cm is 1 inch?", a: "Exactly 2.54 cm." },
      { q: "What's a 32-inch waist in cm?", a: "81.28 cm. Jeans sizes are nominal, though, so measure the garment if fit matters." },
      { q: "How do I convert a height like 5′ 8″?", a: "Turn it into inches (5 × 12 + 8 = 68) and convert: 172.72 cm. Or type 5.667 into Feet to cm." },
      { q: "Is there a converter for all length units?", a: "Yes, the Length Converter shows millimetres, metres, feet, yards and more from one value." },
    ],
  },

  "feet-to-cm": {
    title: "Feet to cm Converter: Height in Feet & Inches",
    description: "Convert feet to centimetres exactly (1 ft = 30.48 cm), with a full height chart from 5′0″ to 6′2″ and how to enter feet plus inches.",
    intro: [
      "Enter a length in feet to get centimetres. One foot is exactly 30.48 cm (12 inches × 2.54 cm). Most people searching this want their height in cm, so there's a ready chart below.",
      "The field takes decimal feet. For a height like 5′ 8″, divide the inches by 12 and add them: 5 + 8/12 = 5.667 ft. " + PAIR,
    ],
    steps: ["Turn feet and inches into decimal feet (inches ÷ 12).", "Type the value, for example 5.667.", "Read the centimetres."],
    sections: [
      {
        h: "Height chart",
        body: [
          {
            table: {
              columns: ["Height", "Decimal feet", "Centimetres"],
              rows: [
                ["5′ 0″", "5.000", "152.4 cm"],
                ["5′ 2″", "5.167", "157.5 cm"],
                ["5′ 4″", "5.333", "162.6 cm"],
                ["5′ 6″", "5.500", "167.6 cm"],
                ["5′ 8″", "5.667", "172.7 cm"],
                ["5′ 10″", "5.833", "177.8 cm"],
                ["6′ 0″", "6.000", "182.9 cm"],
                ["6′ 2″", "6.167", "188.0 cm"],
              ],
            },
          },
          "The common mistake is typing 5.8 for 5′ 8″. That means 5.8 feet, which is 5′ 9.6″, and it adds about 4 cm to the answer.",
        ],
      },
      {
        h: "Faster for heights: use inches",
        body: [
          "If decimal feet feels awkward, multiply feet by 12, add the inches and use Inches to cm. 5′ 8″ is 68 in, and 68 × 2.54 = 172.72 cm, the same answer without any recurring decimals.",
        ],
      },
    ],
    faq: [
      { q: "How many cm is 1 foot?", a: "Exactly 30.48 cm." },
      { q: "What is 5 foot 6 in cm?", a: "167.64 cm." },
      { q: "Why does 5.8 feet give the wrong height?", a: "Because 0.8 of a foot is 9.6 inches, not 8. Divide inches by 12 first: 8 ÷ 12 = 0.667." },
      { q: "Can I use my height elsewhere?", a: "Yes, the BMI Calculator takes height in cm or feet and inches." },
    ],
  },

  "meters-to-feet": {
    title: "Meters to Feet Converter: m to ft Exactly",
    description: "Convert metres to feet exactly (1 ft = 0.3048 m). Tables for room sizes, heights and altitudes, and how to show the result in feet and inches.",
    intro: [
      "Enter metres to get feet. A foot is defined as exactly 0.3048 m, so feet = metres ÷ 0.3048, roughly 3.281 feet per metre.",
      PAIR,
    ],
    steps: ["Type the metres.", "Read the feet.", "For feet and inches, multiply the decimal part by 12."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Metres", "Feet", "Feet and inches"],
              rows: [
                ["1 m", "3.281 ft", "3′ 3.4″"],
                ["1.5 m", "4.921 ft", "4′ 11.1″"],
                ["1.75 m", "5.741 ft", "5′ 8.9″"],
                ["2 m", "6.562 ft", "6′ 6.7″"],
                ["3 m", "9.843 ft", "9′ 10.1″ (a typical ceiling)"],
                ["10 m", "32.808 ft", ""],
                ["100 m", "328.084 ft", "A sprint track straight"],
              ],
            },
          },
          "Mount Everest's official height, 8,848.86 m, is 29,031.7 ft. That's why you'll see both 29,031 and 29,032 quoted.",
        ],
      },
      {
        h: "Square and cubic metres are different",
        body: [
          "Don't use this factor for areas. One square metre is 3.281 × 3.281 = 10.764 square feet, not 3.281. For floor areas, use Square Meters to Square Feet.",
        ],
      },
    ],
    faq: [
      { q: "How many feet is 1 metre?", a: "3.28084 feet, or 3 feet 3.37 inches." },
      { q: "What's 1.75 m in feet and inches?", a: "5 feet 8.9 inches." },
      { q: "Why does my room's area come out wrong?", a: "Areas square the factor: 1 m² = 10.764 ft². Use the Square Meters to Square Feet tool." },
      { q: "How do I go back from feet?", a: "The reverse line shows it, or use Feet to Meters." },
    ],
  },

  "feet-to-meters": {
    title: "Feet to Meters Converter: ft to m Exactly",
    description: "Convert feet to metres exactly (× 0.3048). Reference tables for buildings, aircraft altitude and room sizes, and how US survey feet differ.",
    intro: [
      "Enter feet to get metres. Multiply by 0.3048, the exact international definition. Ten feet is 3.048 m, so a quick mental shortcut is \"divide by 3.3\".",
      PAIR,
    ],
    steps: ["Type the feet (use decimals for inches: 6′ 6″ = 6.5).", "Read the metres.", "Use the table for round numbers."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Feet", "Metres"],
              rows: [
                ["1 ft", "0.3048 m"],
                ["3 ft", "0.9144 m (one yard)"],
                ["6 ft", "1.8288 m"],
                ["10 ft", "3.048 m"],
                ["100 ft", "30.48 m"],
                ["1,000 ft", "304.8 m"],
                ["35,000 ft", "10,668 m (typical cruising altitude)"],
              ],
            },
          },
          "Aviation worldwide still uses feet for altitude, which is why a pilot's \"flight level 350\" means 35,000 ft, about 10.7 km.",
        ],
      },
      {
        h: "International foot vs US survey foot",
        body: [
          "Until 2022, US land surveys used the survey foot, 1200/3937 m, about 2 parts per million longer. It only matters across long distances: over a mile the difference is about 3 mm. The US retired it at the end of 2022. This converter uses the international foot that everyone else uses.",
        ],
      },
    ],
    faq: [
      { q: "How many metres is 1 foot?", a: "Exactly 0.3048 m." },
      { q: "What's 6 feet in metres?", a: "1.8288 m." },
      { q: "How do I include inches?", a: "Divide the inches by 12 and add them: 6′ 3″ is 6.25 ft, which is 1.905 m." },
      { q: "Is there a converter for all lengths?", a: "Yes, the Length Converter, or Yards to Meters for sports fields." },
    ],
  },

  "km-to-miles": {
    title: "Kilometers to Miles Converter: km to mi",
    description: "Convert kilometres to miles exactly (1 mi = 1.609344 km). Race distances, speed signs and the Fibonacci trick for converting in your head.",
    intro: [
      "Enter kilometres to get miles. One mile is exactly 1.609344 km, so miles = km ÷ 1.609344, about 0.621 miles per kilometre.",
      PAIR,
    ],
    steps: ["Type the distance in km.", "Read the miles.", "Check the reverse line if you're planning a route."],
    sections: [
      {
        h: "Race and route distances",
        body: [
          {
            table: {
              columns: ["Kilometres", "Miles", "What it is"],
              rows: [
                ["5 km", "3.107 mi", "Parkrun / 5K"],
                ["10 km", "6.214 mi", "10K"],
                ["21.0975 km", "13.109 mi", "Half marathon"],
                ["42.195 km", "26.219 mi", "Marathon"],
                ["100 km", "62.137 mi", "Ultra distance"],
              ],
            },
          },
          "For pace per kilometre or per mile, use the Running Pace Calculator.",
        ],
      },
      {
        h: "Convert in your head with Fibonacci numbers",
        body: [
          "Consecutive Fibonacci numbers have a ratio close to 1.618, which is near 1.609. So 5 mi ≈ 8 km, 8 mi ≈ 13 km, 13 mi ≈ 21 km and 21 mi ≈ 34 km. The error stays under 1%, good enough for a road sign.",
        ],
      },
    ],
    faq: [
      { q: "How many miles is 1 km?", a: "0.621371 miles." },
      { q: "Is a 10K 6 miles?", a: "Slightly more: 6.214 miles." },
      { q: "How do I convert speed?", a: "Use km/h to mph, which applies the same factor per hour." },
      { q: "Are nautical miles the same?", a: "No. A nautical mile is 1.852 km. Use the Length Converter for nautical miles." },
    ],
  },

  "miles-to-km": {
    title: "Miles to Kilometers Converter: mi to km Exactly",
    description: "Convert miles to kilometres exactly (× 1.609344). Tables for running, driving and speed limits, and why nautical miles are different.",
    intro: [
      "Enter miles to get kilometres. Multiply by 1.609344, the exact length of the international mile in kilometres. \"Times 1.6\" is a fine estimate; it undershoots by 0.6%.",
      PAIR,
    ],
    steps: ["Type the miles.", "Read the kilometres.", "Use the table for quick values."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Miles", "Kilometres"],
              rows: [
                ["1 mi", "1.609 km"],
                ["3.1 mi", "4.989 km (a 5K)"],
                ["5 mi", "8.047 km"],
                ["13.1 mi", "21.082 km (a half marathon)"],
                ["26.2 mi", "42.165 km (a marathon)"],
                ["60 mi", "96.561 km"],
                ["100 mi", "160.934 km"],
              ],
            },
          },
          "Speed signs convert the same way per hour: 70 mph is 112.7 km/h. Use mph to km/h for speeds.",
        ],
      },
    ],
    faq: [
      { q: "How many km is a mile?", a: "Exactly 1.609344 km." },
      { q: "How long is a marathon in km?", a: "42.195 km, which is 26.219 miles." },
      { q: "What about nautical miles?", a: "A nautical mile is 1.852 km. It's used at sea and in aviation; the Length Converter covers it." },
    ],
  },

  "mm-to-inches": {
    title: "mm to Inches Converter: With Fraction Chart",
    description: "Convert millimetres to inches exactly (÷ 25.4), with a chart of the nearest fractions of an inch for drill bits, wrenches and hardware.",
    intro: [
      "Enter millimetres to get inches. One inch is exactly 25.4 mm. Small sizes are where people need this most (screws, drill bits, jewellery, camera lenses), so there's a fraction chart below.",
      PAIR,
    ],
    steps: ["Type the size in mm.", "Read the decimal inches.", "Use the chart to find the nearest fraction."],
    sections: [
      {
        h: "Nearest fractions",
        body: [
          {
            table: {
              columns: ["Millimetres", "Inches", "Nearest fraction"],
              rows: [
                ["1 mm", "0.0394 in", "about 1/32 in (0.031)"],
                ["3 mm", "0.1181 in", "about 1/8 in (0.125)"],
                ["5 mm", "0.1969 in", "about 3/16 in (0.1875)"],
                ["6.35 mm", "0.25 in", "exactly 1/4 in"],
                ["10 mm", "0.3937 in", "about 25/64 in (0.39)"],
                ["12.7 mm", "0.5 in", "exactly 1/2 in"],
                ["25 mm", "0.9843 in", "just under 1 in"],
              ],
            },
          },
          "\"About\" matters in hardware: a 10 mm wrench and a 3/8 in (9.525 mm) wrench are not interchangeable, so a 3/8 one will round off a 10 mm bolt.",
        ],
      },
    ],
    faq: [
      { q: "How many inches is 1 mm?", a: "0.03937 inches." },
      { q: "Is 25 mm one inch?", a: "Close but not equal: 25 mm is 0.984 in. One inch is 25.4 mm." },
      { q: "How do I go from inches to mm?", a: "Use Inches to mm, which also lists common fractions." },
      { q: "What about centimetres or larger sizes?", a: "Divide mm by 10 for centimetres, or use the Length Converter to see metres, feet and yards at once." },
    ],
  },

  "kg-to-lbs": {
    title: "kg to lbs Converter: Kilograms to Pounds",
    description: "Convert kilograms to pounds exactly (1 lb = 0.45359237 kg), with body-weight and luggage tables and how to show the result in pounds and ounces.",
    intro: [
      "Enter kilograms to get pounds. The pound is defined as exactly 0.45359237 kg, so 1 kg is 2.20462 lb. \"Times 2.2\" is close; for 100 kg it's 0.46 lb short.",
      PAIR,
    ],
    steps: ["Type the kilograms.", "Read the pounds.", "For pounds and ounces, multiply the decimal part by 16."],
    sections: [
      {
        h: "Body weight and luggage",
        body: [
          {
            table: {
              columns: ["Kilograms", "Pounds"],
              rows: [
                ["1 kg", "2.2 lb"],
                ["5 kg", "11.02 lb"],
                ["10 kg", "22.05 lb"],
                ["23 kg", "50.71 lb (a common checked-bag limit)"],
                ["50 kg", "110.23 lb"],
                ["60 kg", "132.28 lb"],
                ["70 kg", "154.32 lb"],
                ["80 kg", "176.37 lb"],
                ["100 kg", "220.46 lb"],
              ],
            },
          },
          "Airlines that quote 23 kg usually accept 50 lb as the equivalent, which is actually 22.68 kg. A bag that's fine in kilograms can be marginally over in pounds.",
        ],
      },
      {
        h: "Pounds and ounces (babies and parcels)",
        body: [
          "There are 16 ounces in a pound. Take the decimal part of the result and multiply by 16. A 3.5 kg baby is 7.716 lb: 7 lb, and 0.716 × 16 = 11.5 oz, so 7 lb 11.5 oz.",
          "For UK-style weights in stone, use kg to Stone.",
        ],
      },
    ],
    faq: [
      { q: "How many pounds is 1 kg?", a: "2.20462 pounds." },
      { q: "What is 70 kg in pounds?", a: "154.32 lb, or 154 lb 5.2 oz." },
      { q: "Is lbs the same as lb?", a: "Yes. \"lb\" is the symbol; \"lbs\" is an informal plural." },
      { q: "Can I compare all weight units at once?", a: "Yes, the Weight Converter shows grams, ounces, stone, tonnes and more." },
    ],
  },

  "lbs-to-kg": {
    title: "lbs to kg Converter: Pounds to Kilograms",
    description: "Convert pounds to kilograms exactly (× 0.45359237). Gym plates, body weight and shipping tables, and the quick halve-and-subtract trick.",
    intro: [
      "Enter pounds to get kilograms. Multiply by 0.45359237, the exact definition of the pound.",
      "Quick mental version: halve the pounds, then take away 10% of that. 180 lb becomes 90, minus 9, giving 81 kg; the exact answer is 81.65 kg. " + PAIR,
    ],
    steps: ["Type the pounds.", "Read the kilograms.", "Use the reverse line to double-check."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Pounds", "Kilograms"],
              rows: [
                ["1 lb", "0.454 kg"],
                ["5 lb", "2.268 kg"],
                ["10 lb", "4.536 kg"],
                ["45 lb", "20.412 kg (a standard barbell plate)"],
                ["100 lb", "45.359 kg"],
                ["150 lb", "68.039 kg"],
                ["180 lb", "81.647 kg"],
                ["200 lb", "90.718 kg"],
              ],
            },
          },
          "Gym plates aren't interchangeable: a 45 lb plate weighs 20.4 kg, while a 20 kg plate is 44.1 lb. Mixing them throws off a lift by a little each side.",
        ],
      },
    ],
    faq: [
      { q: "How many kg is 1 pound?", a: "Exactly 0.45359237 kg." },
      { q: "What is 150 lbs in kg?", a: "68.04 kg." },
      { q: "How do I convert stone?", a: "Use Stone to kg. One stone is 14 lb, which is 6.35 kg." },
      { q: "How do I go back to pounds?", a: "Use kg to lbs, or the Weight Converter to see grams, ounces and stone from one value." },
    ],
  },

  "grams-to-ounces": {
    title: "Grams to Ounces Converter: g to oz",
    description: "Convert grams to avoirdupois ounces (1 oz = 28.349523125 g) for cooking, postage and food labels, and why gold ounces are different.",
    intro: [
      "Enter grams to get ounces. This uses the everyday avoirdupois ounce, exactly 28.349523125 g, the one on food packaging and kitchen scales.",
      PAIR,
    ],
    steps: ["Type the grams.", "Read the ounces.", "Use the table for common package sizes."],
    sections: [
      {
        h: "Common sizes",
        body: [
          {
            table: {
              columns: ["Grams", "Ounces"],
              rows: [
                ["28.35 g", "1 oz"],
                ["50 g", "1.764 oz"],
                ["100 g", "3.527 oz"],
                ["113 g", "3.986 oz (a quarter pound)"],
                ["250 g", "8.818 oz"],
                ["454 g", "16.014 oz (a pound)"],
                ["500 g", "17.637 oz"],
                ["1,000 g", "35.274 oz"],
              ],
            },
          },
        ],
      },
      {
        h: "Weight ounces, fluid ounces and troy ounces",
        body: [
          {
            list: [
              "Ounce (oz) measures weight: 28.35 g. That's this tool.",
              "Fluid ounce (fl oz) measures volume: 29.57 mL in the US. Use mL to fl oz.",
              "Troy ounce (oz t) is for gold and silver: 31.10 g, about 10% heavier. The Weight Converter includes it.",
            ],
          },
          "Recipes that say \"8 oz flour\" mean weight; \"8 fl oz milk\" means volume. A cup of flour does not weigh 8 oz.",
        ],
      },
    ],
    faq: [
      { q: "How many ounces is 100 g?", a: "3.527 oz." },
      { q: "Is a gold ounce the same?", a: "No. Gold is priced per troy ounce, 31.1035 g." },
      { q: "How do I convert cups to grams?", a: "It depends on the ingredient's density. The Cooking Measurement Converter handles volumes; weigh dry ingredients when you can." },
    ],
  },

  "ounces-to-grams": {
    title: "Ounces to Grams Converter: oz to g Exactly",
    description: "Convert ounces to grams exactly (× 28.349523125) for recipes, parcels and nutrition labels, with a table up to a full pound.",
    intro: [
      "Enter ounces to get grams. One avoirdupois ounce is exactly 28.349523125 g, so multiply by 28.35 for everyday use.",
      PAIR,
    ],
    steps: ["Type the ounces.", "Read the grams.", "Round to the nearest gram for cooking."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Ounces", "Grams"],
              rows: [
                ["1 oz", "28.35 g"],
                ["2 oz", "56.7 g"],
                ["4 oz", "113.4 g"],
                ["8 oz", "226.8 g"],
                ["12 oz", "340.19 g"],
                ["16 oz", "453.59 g (one pound)"],
              ],
            },
          },
          "If the recipe says fl oz, it's a volume, so use fl oz to mL instead. Liquids like water are close (1 fl oz of water weighs about 29.6 g); honey or oil are not.",
        ],
      },
    ],
    faq: [
      { q: "How many grams in an ounce?", a: "28.35 grams (exactly 28.349523125)." },
      { q: "How many grams is 8 oz?", a: "226.8 g." },
      { q: "Is 16 oz a pound?", a: "Yes, 16 avoirdupois ounces make 1 lb, which is 453.59 g." },
      { q: "How do I convert grams back to ounces?", a: "Use Grams to Ounces, or the Weight Converter for pounds, kilograms and stone too." },
    ],
  },

  "celsius-to-fahrenheit": {
    title: "Celsius to Fahrenheit Converter: °C to °F",
    description: "Convert °C to °F with the exact formula (× 9/5 + 32). Tables for weather, fever and oven temperatures, plus a fast mental shortcut.",
    intro: [
      "Enter a temperature in Celsius to get Fahrenheit. The formula is °F = °C × 9/5 + 32. Temperatures aren't a simple ratio like lengths, because the two scales start at different zeros.",
      "Shortcut for weather: double it and add 30. For 20 °C that gives 70 °F (exact: 68 °F). It gets worse at extremes. " + PAIR,
    ],
    steps: ["Type the °C (negatives are fine).", "Read the °F.", "Check the formula shown under the result."],
    sections: [
      {
        h: "Weather, body and kitchen",
        body: [
          {
            table: {
              columns: ["Celsius", "Fahrenheit", "Context"],
              rows: [
                ["−40 °C", "−40 °F", "Where the scales meet"],
                ["0 °C", "32 °F", "Water freezes"],
                ["4 °C", "39.2 °F", "Fridge"],
                ["20 °C", "68 °F", "Room temperature"],
                ["30 °C", "86 °F", "Hot day"],
                ["37 °C", "98.6 °F", "Normal body temperature"],
                ["38 °C", "100.4 °F", "Fever threshold"],
                ["100 °C", "212 °F", "Water boils at sea level"],
                ["180 °C", "356 °F", "Most bakes (recipes round to 350 °F)"],
                ["200 °C", "392 °F", "Roasting (recipes round to 400 °F)"],
              ],
            },
          },
          "Fan ovens run hotter: recipes usually say to drop 20 °C (about 35 °F) from the conventional temperature.",
        ],
      },
    ],
    faq: [
      { q: "What's the formula?", a: "°F = °C × 9/5 + 32. For 25 °C: 25 × 1.8 = 45, plus 32 = 77 °F." },
      { q: "Is 38 °C a fever?", a: "38 °C (100.4 °F) is the common fever threshold for adults." },
      { q: "Where are Celsius and Fahrenheit equal?", a: "At −40°." },
      { q: "How do I convert to kelvin?", a: "Use Celsius to Kelvin: add 273.15." },
      { q: "How do I convert Fahrenheit back?", a: "Use Fahrenheit to Celsius, or the Temperature Converter to see every scale at once." },
    ],
  },

  "fahrenheit-to-celsius": {
    title: "Fahrenheit to Celsius Converter: °F to °C",
    description: "Convert °F to °C exactly ((°F − 32) × 5/9). Oven, weather and fever tables, and why you subtract before multiplying.",
    intro: [
      "Enter Fahrenheit to get Celsius. Subtract 32 first, then multiply by 5/9. The order matters: 98.6 °F minus 32 is 66.6, times 5/9 is 37 °C. Multiply first and you'd get a nonsense number.",
      PAIR,
    ],
    steps: ["Type the °F.", "Read the °C.", "Use the oven table for recipes."],
    sections: [
      {
        h: "Oven temperatures",
        body: [
          {
            table: {
              columns: ["Fahrenheit", "Exact Celsius", "What recipes use"],
              rows: [
                ["300 °F", "148.9 °C", "150 °C (slow)"],
                ["350 °F", "176.7 °C", "180 °C (most cakes)"],
                ["375 °F", "190.6 °C", "190 °C"],
                ["400 °F", "204.4 °C", "200 °C (roasting)"],
                ["425 °F", "218.3 °C", "220 °C"],
                ["450 °F", "232.2 °C", "230 °C (pizza, bread)"],
              ],
            },
          },
        ],
      },
      {
        h: "Weather and body",
        body: [
          {
            table: {
              columns: ["Fahrenheit", "Celsius"],
              rows: [
                ["0 °F", "−17.8 °C"],
                ["32 °F", "0 °C"],
                ["50 °F", "10 °C"],
                ["72 °F", "22.2 °C (thermostat comfort)"],
                ["98.6 °F", "37 °C"],
                ["100.4 °F", "38 °C (fever)"],
                ["212 °F", "100 °C"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What's the formula?", a: "°C = (°F − 32) × 5/9." },
      { q: "What's 350 °F in Celsius?", a: "176.7 °C. Recipes round it to 180 °C." },
      { q: "Is 100 °F a fever?", a: "Most guidance treats 100.4 °F (38 °C) and above as a fever." },
      { q: "Can I see kelvin too?", a: "The Temperature Converter shows °C, °F, K and more at once." },
      { q: "How do I convert Celsius to Fahrenheit?", a: "Use Celsius to Fahrenheit: multiply by 9/5 and add 32." },
    ],
  },

  "ml-to-oz": {
    title: "mL to fl oz Converter: Milliliters to Ounces",
    description: "Convert millilitres to US fluid ounces exactly (1 US fl oz = 29.5735 mL). Bottle and cup sizes, plus how UK fluid ounces differ.",
    intro: [
      "Enter millilitres to get US fluid ounces. One US fluid ounce is exactly 29.5735295625 mL. That's what US labels, baby bottles and coffee chains use.",
      PAIR,
    ],
    steps: ["Type the mL.", "Read the US fluid ounces.", "For UK ounces, see below."],
    sections: [
      {
        h: "Bottles, cans and cups",
        body: [
          {
            table: {
              columns: ["Millilitres", "US fl oz", "Typical item"],
              rows: [
                ["5 mL", "0.169 fl oz", "A teaspoon"],
                ["15 mL", "0.507 fl oz", "A tablespoon"],
                ["30 mL", "1.014 fl oz", "A shot glass / small sample"],
                ["100 mL", "3.381 fl oz", "Airport liquids limit"],
                ["250 mL", "8.454 fl oz", "A metric cup"],
                ["330 mL", "11.159 fl oz", "A standard can (EU/India)"],
                ["355 mL", "12.004 fl oz", "A US can"],
                ["500 mL", "16.907 fl oz", "A water bottle"],
                ["1,000 mL", "33.814 fl oz", "One litre"],
              ],
            },
          },
          "The airport limit is why travel bottles say 100 mL / 3.4 fl oz.",
        ],
      },
      {
        h: "US vs UK fluid ounces",
        body: [
          "A UK (imperial) fluid ounce is 28.41 mL, about 4% smaller than the US one. So 500 mL is 16.9 US fl oz but 17.6 UK fl oz. The Volume Converter lists both.",
        ],
      },
    ],
    faq: [
      { q: "How many fl oz is 100 mL?", a: "3.381 US fl oz." },
      { q: "How many mL in an ounce?", a: "29.57 mL for a US fluid ounce, 28.41 mL for a UK one." },
      { q: "Is a fluid ounce a weight?", a: "No, it's a volume. For weights, use Grams to Ounces." },
    ],
  },

  "liters-to-gallons": {
    title: "Liters to Gallons Converter: US & UK Gallons",
    description: "Convert litres to US gallons (3.785411784 L) and see UK gallons (4.54609 L). Fuel, water tank and aquarium tables, and which gallon you need.",
    intro: [
      "Enter litres to get US gallons. One US gallon is exactly 3.785411784 L. If you're in the UK or reading older fuel-economy figures, you need the imperial gallon, 4.54609 L, which is 20% bigger. It's covered below.",
      PAIR,
    ],
    steps: ["Type the litres.", "Read the US gallons.", "For imperial gallons, divide litres by 4.546 or use the Volume Converter."],
    sections: [
      {
        h: "US and UK gallons side by side",
        body: [
          {
            table: {
              columns: ["Litres", "US gallons", "UK gallons"],
              rows: [
                ["1 L", "0.264", "0.22"],
                ["10 L", "2.642", "2.2"],
                ["20 L", "5.283", "4.399"],
                ["50 L", "13.209", "10.998"],
                ["100 L", "26.417", "21.997"],
              ],
            },
          },
          "A 50-litre car fuel tank holds 13.2 US gallons or 11 UK gallons. That's also why UK miles-per-gallon figures look 20% better than US ones for the same car; the Fuel Efficiency Converter handles both.",
        ],
      },
    ],
    faq: [
      { q: "How many litres in a gallon?", a: "3.785 L in a US gallon, 4.546 L in a UK gallon." },
      { q: "How many gallons is 100 litres?", a: "26.42 US gallons or 22 UK gallons." },
      { q: "How do I convert the other way?", a: "Use Gallons to Liters." },
    ],
  },

  "grams-to-tola": {
    title: "Grams to Tola Converter: Gold Weight in Tola",
    description: "Convert grams to tola (1 tola = 11.6638038 g) for gold and silver. Tables for 10 g, 50 g and 100 g, and why gold prices quote both units.",
    intro: [
      "Enter grams to get tola, the traditional South Asian unit for gold and silver. This tool uses the standard tola of 180 grains, which is 11.6638038 g. That's the value fixed in British India and still used in Pakistan, Nepal and the Gulf gold souks.",
      PAIR,
    ],
    steps: ["Type the weight in grams.", "Read the tola.", "Use the reverse line to turn tola back into grams."],
    sections: [
      {
        h: "Reference values",
        body: [
          {
            table: {
              columns: ["Grams", "Tola"],
              rows: [
                ["1 g", "0.0857 tola"],
                ["10 g", "0.8574 tola"],
                ["11.66 g", "about 1 tola"],
                ["50 g", "4.2868 tola"],
                ["100 g", "8.5735 tola"],
                ["116.64 g", "10 tola (the common 10-tola bar)"],
              ],
            },
          },
        ],
      },
      {
        h: "Tola vs 10 grams in gold prices",
        body: [
          "Indian gold prices are now mostly quoted per 10 grams. Many people still call that \"a tola\" out of habit, but 10 g is only 0.857 tola, about 14% less. Pakistani and Nepali markets usually quote per actual tola of 11.66 g. Comparing rates across those markets without converting is how people misread prices by 14%.",
          "Purity is separate from weight. A 22-karat tola contains 91.6% gold, so 11.66 g of 22K jewellery holds 10.69 g of pure gold.",
        ],
      },
    ],
    faq: [
      { q: "How many grams is 1 tola?", a: "11.6638 grams." },
      { q: "Is 10 grams one tola?", a: "No. 10 g is 0.857 tola. The habit of calling 10 g a tola comes from prices being quoted per 10 grams." },
      { q: "Can I convert troy ounces too?", a: "Yes, the Weight Converter includes troy ounces (31.1035 g), carats and tola." },
      { q: "How do I convert gold weight in ounces?", a: "Retail gold is priced per troy ounce (31.1035 g), not the kitchen ounce in Grams to Ounces, which is 28.35 g. Use the Weight Converter and pick troy ounce." },
    ],
  },
};
