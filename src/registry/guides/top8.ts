import type { Guide } from "./types";

/** Unit converters with high demand, batch 8 (tables computed from the converter's own factors). */
export const TOP_GUIDES_8: Record<string, Guide> = {
  "yards-to-meters": {
    title: "Yards to Meters Converter (yd to m)",
    description: "Convert yards to meters exactly: 1 yard = 0.9144 m. Conversion chart for sport, fabric and running distances, with the formula and a quick mental trick.",
    intro: [
      "Type a length in yards and get meters instantly. One yard is exactly 0.9144 meters, by international agreement since 1959, so every conversion here is exact rather than rounded.",
      "Yards still turn up in American football, golf, swimming pools, fabric and running tracks, and in UK road signs for short distances.",
    ],
    steps: ["Enter the number of yards.", "Read the result in meters.", "Use Meters to Yards for the opposite direction."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "meters = yards × 0.9144\nyards = meters ÷ 0.9144  (≈ meters × 1.0936)" },
          "Mental shortcut: a meter is about 10% longer than a yard, so subtract 10% from the yards for a quick estimate. 100 yd → roughly 90 m (exact: 91.44 m).",
        ],
      },
      {
        h: "Yards to meters chart",
        body: [
          {
            table: {
              columns: ["Yards", "Meters", "Where you'll see it"],
              rows: [
                [1, "0.9144", "A yard of fabric"],
                [5, "4.572", ""],
                [10, "9.144", "A first down in American football"],
                [25, "22.86", "A short-course swimming pool (25 yd)"],
                [50, "45.72", ""],
                [100, "91.44", "An American football field (goal line to goal line)"],
                [440, "402.336", "The old quarter-mile track"],
                [1760, "1,609.344", "One mile"],
              ],
            },
          },
          "For feet and inches as well, use the Length Converter or Feet to Meters.",
        ],
      },
    ],
    faq: [
      { q: "How many meters is a yard?", a: "Exactly 0.9144 meters, or 91.44 cm." },
      { q: "Is a yard longer than a meter?", a: "No. A meter is about 9.4% longer: 1 m = 1.0936 yards." },
      { q: "How many yards is 100 meters?", a: "109.36 yards." },
      { q: "How do golf yardages convert?", a: "Multiply by 0.9144. A 150-yard shot is 137.2 m; a 400-yard par 4 is 365.8 m." },
      { q: "How many feet are in a yard?", a: "3 feet, or 36 inches." },
    ],
  },

  "celsius-to-kelvin": {
    title: "Celsius to Kelvin Converter (°C to K)",
    description: "Convert Celsius to Kelvin by adding 273.15. Exact conversions, a chart of key temperatures, and why Kelvin has no degree sign or negative values.",
    intro: [
      "Type a temperature in degrees Celsius and get kelvins: add 273.15. 0 °C is 273.15 K, room temperature (20 °C) is 293.15 K, and water boils at 373.15 K.",
      "Values below absolute zero (−273.15 °C) are physically impossible, so the converter refuses them rather than returning a negative kelvin figure.",
    ],
    steps: ["Enter the temperature in °C.", "Read the value in K.", "Use Kelvin to Celsius to go back."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "K = °C + 273.15\n°C = K − 273.15" },
          "A change of 1 °C is exactly a change of 1 K, so temperature differences are the same in both. Only the zero point differs.",
        ],
      },
      {
        h: "Celsius to Kelvin chart",
        body: [
          {
            table: {
              columns: ["°C", "K", "What"],
              rows: [
                ["−273.15", "0", "Absolute zero"],
                ["−196", "77.15", "Liquid nitrogen boils"],
                ["−40", "233.15", "Where °C equals °F"],
                ["−18", "255.15", "Home freezer"],
                ["0", "273.15", "Water freezes"],
                ["20", "293.15", "Room temperature"],
                ["25", "298.15", "Standard lab conditions"],
                ["37", "310.15", "Body temperature"],
                ["100", "373.15", "Water boils at sea level"],
              ],
            },
          },
          "For Fahrenheit too, use the Temperature Converter.",
        ],
      },
    ],
    faq: [
      { q: "Why do you add 273.15?", a: "Kelvin starts at absolute zero, the coldest possible temperature, which is −273.15 °C. Adding 273.15 shifts the zero point." },
      { q: "Is it °K or K?", a: "Just K, with no degree sign. The kelvin has been an absolute unit, not a degree, since 1967." },
      { q: "Can Kelvin be negative?", a: "No. 0 K is absolute zero, so every real temperature is positive in kelvins." },
      { q: "Is 273 or 273.15 correct?", a: "273.15 is exact. School problems often round to 273, which is close enough for most homework." },
      { q: "Where is Kelvin used?", a: "In physics and chemistry (gas laws need absolute temperature), astronomy, and in lighting, where colour temperature like 2700 K (warm) or 6500 K (daylight) describes light." },
    ],
  },

  "liters-to-quarts": {
    title: "Liters to Quarts Converter (L to qt)",
    description: "Convert liters to US liquid quarts: 1 liter = 1.0567 quarts. Chart for cooking, engine oil and coolant, plus US vs UK quarts explained.",
    intro: [
      "Enter liters and get US liquid quarts. One liter is 1.0567 quarts, and one US quart is exactly 0.946352946 liters, so a liter is just a little more than a quart.",
      "You'll need this for engine oil capacities, coolant, slow-cooker and stock-pot sizes, and US recipes.",
    ],
    steps: ["Enter the volume in liters.", "Read the result in US quarts.", "Need gallons? Use Liters to Gallons."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "quarts = liters ÷ 0.946352946  (≈ liters × 1.0567)\nliters = quarts × 0.946352946" },
          "4 US quarts make a US gallon (3.785 L), and 2 pints make a quart.",
        ],
      },
      {
        h: "Liters to quarts chart",
        body: [
          {
            table: {
              columns: ["Liters", "US quarts"],
              rows: [
                ["0.5", "0.528"],
                ["1", "1.057"],
                ["2", "2.113"],
                ["3.785", "4 (one gallon)"],
                ["5", "5.283"],
                ["10", "10.567"],
                ["20", "21.134"],
              ],
            },
          },
          "Engine oil example: a car that takes 4.7 L of oil needs about 5 US quarts. For other kitchen units, see the Cooking Measurement Converter or the Volume Converter.",
        ],
      },
    ],
    faq: [
      { q: "Is a liter bigger than a quart?", a: "Yes, slightly. 1 L = 1.057 US quarts." },
      { q: "How many quarts are in 2 liters?", a: "2.113 US quarts." },
      { q: "Is a UK quart the same?", a: "No. An imperial (UK) quart is 1.1365 L, about 20% bigger than a US liquid quart. This converter uses US liquid quarts." },
      { q: "What about dry quarts?", a: "A US dry quart (1.101 L) is used for things like berries. Recipes and liquids use liquid quarts." },
      { q: "How many cups in a quart?", a: "4 US cups." },
    ],
  },

  "acres-to-hectares": {
    title: "Acres to Hectares Converter (ac to ha)",
    description: "Convert acres to hectares: 1 acre = 0.4047 ha, exactly 4,046.86 m². Chart for land, farms and plots, with the formula and how big an acre really is.",
    intro: [
      "Type an area in acres and get hectares. One acre is 0.40468564224 hectares (4,046.86 square metres), so a hectare is about 2.47 acres.",
      "Acres are used for land in the US, UK, India, Australia and Canada; hectares are the metric standard for farms, forests and planning across most of the world.",
    ],
    steps: ["Enter the area in acres.", "Read it in hectares.", "For the opposite direction, use Hectares to Acres."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "hectares = acres × 0.40468564224\nacres = hectares × 2.4710538" },
          "Quick estimate: divide acres by 2.5. 100 acres is about 40 ha (exact: 40.47 ha).",
        ],
      },
      {
        h: "Acres to hectares chart",
        body: [
          {
            table: {
              columns: ["Acres", "Hectares", "Square metres"],
              rows: [
                ["0.25", "0.1012", "1,011.7"],
                ["0.5", "0.2023", "2,023.4"],
                ["1", "0.4047", "4,046.9"],
                ["2", "0.8094", "8,093.7"],
                ["5", "2.0234", "20,234"],
                ["10", "4.0469", "40,469"],
                ["40", "16.187", "161,874"],
                ["100", "40.469", "404,686"],
                ["640 (1 sq mile)", "258.999", "2,589,988"],
              ],
            },
          },
        ],
      },
      {
        h: "How big is an acre?",
        body: [
          "An acre is 43,560 square feet: roughly 90% of an American football field without the end zones, or a square about 63.6 m (208.7 ft) on each side. A hectare is a 100 m × 100 m square, about the size of an international rugby pitch. For square feet, use Acres to Square Feet; for every other land unit, the Area Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many hectares is 1 acre?", a: "0.4047 hectares." },
      { q: "Which is bigger, an acre or a hectare?", a: "A hectare: 1 ha = 2.471 acres." },
      { q: "How many acres is 10 hectares?", a: "24.71 acres." },
      { q: "How do I convert acres to square metres?", a: "Multiply by 4,046.86. Half an acre is 2,023 m²." },
      { q: "What units are used for land in India?", a: "Acres and hectares officially, plus local units like guntha, bigha and cent that vary by state. The Guntha to Square Feet tool covers the guntha." },
    ],
  },

  "mb-to-gb": {
    title: "MB to GB Converter: Megabytes to Gigabytes",
    description: "Convert MB to GB: 1,000 MB = 1 GB (decimal), and 1,024 MiB = 1 GiB (binary). Why your drive shows less space than advertised, with a chart.",
    intro: [
      "Enter megabytes and get gigabytes. This converter uses decimal (SI) units, as storage makers, mobile carriers and macOS do: 1 GB = 1,000 MB, so 2,500 MB is 2.5 GB.",
      "Windows and many apps count in binary units, 1,024 MB per GB (properly called MiB and GiB), which is why the same file or drive can show two different sizes. The table below shows both.",
    ],
    steps: ["Enter the size in MB.", "Read the size in GB (decimal).", "Divide by 1,024 instead if you need Windows-style GiB."],
    sections: [
      {
        h: "Decimal vs binary",
        body: [
          {
            table: {
              columns: ["MB", "GB (÷ 1,000)", "GiB (÷ 1,024, binary)"],
              rows: [
                [100, "0.1", "0.098"],
                [500, "0.5", "0.488"],
                [700, "0.7", "0.684"],
                [1000, "1", "0.977"],
                [1024, "1.024", "1"],
                [2048, "2.048", "2"],
                [4700, "4.7 (a DVD)", "4.59"],
                [8192, "8.192", "8"],
              ],
            },
          },
          "A \"1 TB\" drive holds 1,000,000,000,000 bytes, which Windows displays as 931 GB because it divides by 1,024 three times. Nothing is missing. The GB to GiB tool converts between the two systems, and the Data Storage Converter handles every unit from bits to petabytes.",
        ],
      },
      {
        h: "Data plans and downloads",
        body: [
          "Mobile data is sold in decimal GB. Rough usage: an hour of web browsing is 60–150 MB, an hour of music streaming 70–150 MB, an hour of HD video 1–3 GB. Internet speeds are in megabits, not megabytes: divide Mbps by 8 for MB/s, or use Megabits to Megabytes and the Download Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many MB are in 1 GB?", a: "1,000 MB in decimal units (used by storage makers and carriers), or 1,024 MiB in binary units (used by Windows)." },
      { q: "Is 500 MB half a gigabyte?", a: "Yes in decimal units: 500 MB = 0.5 GB." },
      { q: "Why does my 64 GB phone show less space?", a: "Part is the binary display (64 GB ≈ 59.6 GiB) and part is the operating system and preinstalled apps." },
      { q: "What is bigger, MB or GB?", a: "GB. A gigabyte is a thousand megabytes." },
      { q: "How do I convert GB to MB?", a: "Multiply by 1,000, or use GB to MB." },
    ],
  },
};
