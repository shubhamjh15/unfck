import type { Guide } from "./types";

/** Unit converters with high demand, batch 9 (tables computed from the converter's own factors). */
export const TOP_GUIDES_9: Record<string, Guide> = {
  "acres-to-sqft": {
    title: "Acres to Square Feet Converter (ac to ft²)",
    description: "Convert acres to square feet: 1 acre = 43,560 sq ft exactly. Chart for lots and land, lot dimensions for common sizes, and the formula.",
    intro: [
      "Enter an area in acres and get square feet. One acre is exactly 43,560 square feet, so a quarter-acre lot is 10,890 sq ft and half an acre is 21,780 sq ft.",
      "It's the conversion you need when a listing gives the lot in acres but the house, garden plan or zoning rules use square feet.",
    ],
    steps: ["Enter the area in acres (decimals are fine).", "Read the area in square feet.", "For square metres, use the Area Converter."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "square feet = acres × 43,560\nacres = square feet ÷ 43,560" },
          "Where 43,560 comes from: an acre was historically a strip 1 furlong (660 ft) long and 1 chain (66 ft) wide. 660 × 66 = 43,560.",
        ],
      },
      {
        h: "Acres to square feet chart",
        body: [
          {
            table: {
              columns: ["Acres", "Square feet", "A square lot about"],
              rows: [
                ["0.1", "4,356", "66 × 66 ft"],
                ["0.25", "10,890", "104 × 104 ft"],
                ["0.5", "21,780", "148 × 148 ft"],
                ["1", "43,560", "209 × 209 ft"],
                ["2", "87,120", "295 × 295 ft"],
                ["5", "217,800", "467 × 467 ft"],
                ["10", "435,600", "660 × 660 ft"],
              ],
            },
          },
          "Lots are rarely square: a 100 × 150 ft lot is 15,000 sq ft, or 0.344 acres. Multiply your lot's length by its width and divide by 43,560 to get acres. To compare with metric plots, see Acres to Hectares or Square Feet to Square Meters.",
        ],
      },
    ],
    faq: [
      { q: "How many square feet are in an acre?", a: "Exactly 43,560." },
      { q: "How many square feet is half an acre?", a: "21,780 sq ft." },
      { q: "How big is a quarter-acre lot?", a: "10,890 sq ft, typical of a US suburban lot, about 104 ft on a side if square." },
      { q: "How many acres is 10,000 square feet?", a: "0.2296 acres (10,000 ÷ 43,560)." },
      { q: "How many square metres in an acre?", a: "4,046.86 m²." },
    ],
  },

  "psi-to-bar": {
    title: "PSI to Bar Converter: Tire Pressure Chart",
    description: "Convert PSI to bar: 1 psi = 0.0689 bar, 1 bar = 14.5 psi. Tire pressure chart for cars and bikes, plus kPa, and the formula for quick conversions.",
    intro: [
      "Enter a pressure in pounds per square inch (psi) and get bar. One psi is 0.0689476 bar, and one bar is about 14.504 psi, so 32 psi, a common car tire pressure, is 2.21 bar.",
      "It's the conversion you need at the pump when your car's door sticker and the air machine use different units, and for bike tires, pressure washers, compressors and scuba gauges.",
    ],
    steps: ["Enter the pressure in psi.", "Read it in bar.", "Going the other way? Use Bar to PSI."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "bar = psi × 0.0689476\npsi = bar × 14.5038\nkPa = bar × 100" },
          "Quick estimate: divide psi by 14.5 (or by 15 for a rough number). 30 psi ≈ 2 bar.",
        ],
      },
      {
        h: "Tire pressure chart",
        body: [
          {
            table: {
              columns: ["psi", "bar", "kPa", "Typical use"],
              rows: [
                ["20", "1.38", "138", "Mountain bike (low)"],
                ["26", "1.79", "179", ""],
                ["30", "2.07", "207", "Small cars"],
                ["32", "2.21", "221", "Most cars"],
                ["35", "2.41", "241", "Cars, loaded / SUVs"],
                ["40", "2.76", "276", "Light trucks"],
                ["50", "3.45", "345", "Hybrid bike"],
                ["100", "6.89", "689", "Road bike"],
              ],
            },
          },
          "Use the pressure on your vehicle's door-jamb sticker or manual, not the maximum printed on the tire sidewall. Check tires cold. For atmospheres, pascals, mmHg and more, use the Pressure Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many psi is 1 bar?", a: "14.5038 psi." },
      { q: "What is 32 psi in bar?", a: "2.21 bar (220.6 kPa)." },
      { q: "What is 2.5 bar in psi?", a: "36.3 psi." },
      { q: "Is bar the same as atmosphere?", a: "Almost: 1 atm = 1.01325 bar. Sea-level air pressure is about 1 bar." },
      { q: "What's the difference between psi and psig?", a: "psig is gauge pressure, measured above the surrounding air, which is what tire gauges show. psia is absolute pressure, including the atmosphere's 14.7 psi." },
    ],
  },

  "degrees-to-radians": {
    title: "Degrees to Radians Converter (deg to rad)",
    description: "Convert degrees to radians: multiply by π/180. Exact values for 30°, 45°, 60°, 90°, 180° and 360° as multiples of π, with a chart and code examples.",
    intro: [
      "Enter an angle in degrees and get radians. Multiply by π/180: 90° is π/2 ≈ 1.5708 rad and 180° is π ≈ 3.1416 rad.",
      "Radians are the natural unit for maths, physics and programming: JavaScript's Math.sin, Python's math.sin, Excel's SIN and almost every graphics API expect radians, which is why sin(90) gives 0.894 instead of 1 when you forget to convert.",
    ],
    steps: ["Enter the angle in degrees.", "Read the angle in radians.", "Use Radians to Degrees to convert back."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "radians = degrees × π ÷ 180   (≈ degrees × 0.0174533)\ndegrees = radians × 180 ÷ π   (≈ radians × 57.2958)" },
          "One radian is the angle where the arc length equals the radius, about 57.3°. A full circle is 2π radians because the circumference is 2π times the radius.",
        ],
      },
      {
        h: "Common angles",
        body: [
          {
            table: {
              columns: ["Degrees", "Radians (exact)", "Radians (decimal)"],
              rows: [
                ["30°", "π/6", "0.5236"],
                ["45°", "π/4", "0.7854"],
                ["60°", "π/3", "1.0472"],
                ["90°", "π/2", "1.5708"],
                ["120°", "2π/3", "2.0944"],
                ["180°", "π", "3.1416"],
                ["270°", "3π/2", "4.7124"],
                ["360°", "2π", "6.2832"],
              ],
            },
          },
          "To get an exact form, simplify degrees/180 as a fraction and put π on top: 135° → 135/180 = 3/4 → 3π/4.",
        ],
      },
      {
        h: "In code and spreadsheets",
        body: [
          {
            table: {
              columns: ["Where", "Degrees to radians"],
              rows: [
                ["Excel / Sheets", "=RADIANS(90)"],
                ["Python", "math.radians(90)"],
                ["JavaScript", "deg * Math.PI / 180"],
                ["CSS", "rotate(90deg) or rotate(1.5708rad)"],
              ],
            },
          },
          "The Scientific Calculator can work directly in degrees or radians, and the Angle Converter also covers gradians and turns.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert degrees to radians?", a: "Multiply by π and divide by 180. 60° × π/180 = π/3 ≈ 1.0472." },
      { q: "How many radians is 180 degrees?", a: "π radians, about 3.14159." },
      { q: "How many degrees is 1 radian?", a: "About 57.2958°." },
      { q: "Why do calculators give wrong trig answers?", a: "They're in the wrong mode. Set degrees (DEG) or radians (RAD) to match your input." },
      { q: "Is 2π the same as 360°?", a: "Yes, both are one full turn." },
    ],
  },

  "tablespoons-to-ml": {
    title: "Tablespoons to mL Converter (tbsp to ml)",
    description: "Convert tablespoons to milliliters: 1 US tbsp = 14.79 mL (about 15). Chart for cooking and medicine, plus UK, Australian and metric spoons.",
    intro: [
      "Enter tablespoons and get milliliters. One US tablespoon is 14.787 mL, so in the kitchen it's usually rounded to 15 mL. 2 tablespoons are about 30 mL (one fluid ounce) and 4 tablespoons are about 59 mL (a quarter cup).",
      "Tablespoon sizes vary a little by country, which matters for medicine more than for cooking; see the table below.",
    ],
    steps: ["Enter the number of tablespoons.", "Read the volume in mL.", "For cups, teaspoons and other units, use the Cooking Measurement Converter."],
    sections: [
      {
        h: "Tablespoons to mL chart",
        body: [
          {
            table: {
              columns: ["US tablespoons", "mL", "Also equals"],
              rows: [
                ["½ tbsp", "7.39", "1½ teaspoons"],
                ["1 tbsp", "14.79", "3 teaspoons"],
                ["2 tbsp", "29.57", "1 US fluid ounce"],
                ["3 tbsp", "44.36", ""],
                ["4 tbsp", "59.15", "¼ cup"],
                ["8 tbsp", "118.29", "½ cup"],
                ["16 tbsp", "236.59", "1 US customary cup"],
              ],
            },
          },
        ],
      },
      {
        h: "Tablespoon sizes around the world",
        body: [
          {
            table: {
              columns: ["Spoon", "mL"],
              rows: [
                ["US tablespoon", "14.79"],
                ["UK / metric tablespoon", "15"],
                ["Australian tablespoon", "20"],
                ["Teaspoon (most countries)", "about 5"],
              ],
            },
          },
          "Australian recipes use 4-teaspoon tablespoons, so 1 Australian tbsp of baking powder is a third more than a US one. For liquid medicine, use the dosing syringe or cup supplied, not a kitchen spoon.",
        ],
      },
      {
        h: "Weight isn't volume",
        body: [
          "A tablespoon measures volume, so its weight depends on the ingredient: about 15 g of water, 12–13 g of sugar, 8 g of flour, 21 g of honey and 14 g of butter. For grams and ounces, use Grams to Ounces. For bigger liquid amounts, mL to fl oz and Cups to mL.",
        ],
      },
    ],
    faq: [
      { q: "How many mL in a tablespoon?", a: "14.79 mL for a US tablespoon, 15 mL for a UK/metric one, and 20 mL in Australia." },
      { q: "Is 15 mL a tablespoon?", a: "Yes, a metric tablespoon is exactly 15 mL, and a US tablespoon is close enough for cooking." },
      { q: "How many tablespoons is 30 mL?", a: "About 2 US tablespoons." },
      { q: "How many teaspoons in a tablespoon?", a: "3 (US and UK). In Australia, 4." },
      { q: "How many tablespoons in a cup?", a: "16 US tablespoons in a US cup." },
    ],
  },

  "cups-to-ml": {
    title: "Cups to mL Converter: US and Metric Cups",
    description: "Convert cups to milliliters: 1 US cup = 240 mL, 1 metric cup = 250 mL. Chart for ¼, ⅓, ½, ⅔ and ¾ cups, plus why recipes and packaging differ.",
    intro: [
      "Enter cups and get milliliters. This converter uses the US legal cup of 240 mL, the size on US nutrition labels, with the metric cup of 250 mL (used in Australia, New Zealand and Canada) available in the Cooking Measurement Converter. Half a cup is 120 mL, a third of a cup is 80 mL and a quarter cup is 60 mL.",
      "For most recipes the 4% difference between cup sizes doesn't matter, but in baking it can, so check where the recipe comes from.",
    ],
    steps: ["Enter the number of cups (½ = 0.5, ⅓ = 0.333).", "Read the volume in mL.", "For tablespoons, use Tablespoons to mL."],
    sections: [
      {
        h: "Cups to mL chart",
        body: [
          {
            table: {
              columns: ["Cups", "US cup (240 mL)", "Metric cup (250 mL)"],
              rows: [
                ["¼", "60 mL", "62.5 mL"],
                ["⅓", "80 mL", "83.3 mL"],
                ["½", "120 mL", "125 mL"],
                ["⅔", "160 mL", "166.7 mL"],
                ["¾", "180 mL", "187.5 mL"],
                ["1", "240 mL", "250 mL"],
                ["2", "480 mL", "500 mL"],
                ["4", "960 mL", "1,000 mL"],
              ],
            },
          },
        ],
      },
      {
        h: "Which cup is my recipe using?",
        body: [
          {
            table: {
              columns: ["Cup", "mL", "Used in"],
              rows: [
                ["US legal cup", "240", "US nutrition labels, many modern US recipes"],
                ["US customary cup", "236.6", "Traditional US recipes and measuring cups"],
                ["Metric cup", "250", "Australia, New Zealand, Canada, South Africa"],
                ["UK cup (old imperial)", "284", "Older British recipes; modern UK recipes use grams"],
                ["Japanese cup", "200", "Japanese recipes and rice cookers (a rice cup is 180 mL)"],
              ],
            },
          },
        ],
      },
      {
        h: "Cups of flour or sugar in grams",
        body: [
          "Cups measure volume, so a cup of flour (about 120–125 g) weighs far less than a cup of sugar (about 200 g) or water (240 g). Weighing is more accurate for baking. To convert other kitchen units, use the Cooking Measurement Converter; for fluid ounces, mL to fl oz.",
        ],
      },
    ],
    faq: [
      { q: "How many mL is 1 cup?", a: "240 mL for a US legal cup, 236.6 mL for a US customary cup, and 250 mL for a metric cup." },
      { q: "How many mL is half a cup?", a: "120 mL (US) or 125 mL (metric)." },
      { q: "How many cups is 500 mL?", a: "About 2.08 US cups, or exactly 2 metric cups." },
      { q: "How many cups in a liter?", a: "4.17 US cups, or 4 metric cups." },
      { q: "Is a cup 8 ounces?", a: "A US cup is 8 US fluid ounces (by volume). It's not 8 ounces by weight unless the ingredient is about as dense as water." },
    ],
  },
};
