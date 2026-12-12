import type { Guide } from "./types";

/** Batch 89: unit pairs (all figures are real converter outputs; factors are exact definitions). */
export const TOP_GUIDES_89: Record<string, Guide> = {
  "inches-to-mm": {
    title: "Inches to mm Converter (1 in = 25.4 mm)",
    description: "Convert inches to millimetres instantly: 1 inch = 25.4 mm exactly. Includes the reverse, a quick table and fractional inches for tools and screws.",
    intro: [
      "Inches show up in screen sizes, bolts, pipe fittings, paper, woodworking plans and imported product specs. Millimetres are what metric drawings, tools and most of the world use. Since 1959 the inch has been defined as exactly 25.4 mm, so the conversion is exact.",
      "Enter inches and see millimetres as you type, with the reverse conversion and a reference table.",
    ],
    steps: ["Enter the value in inches (decimals such as 0.375 work).", "Read the millimetres and the reverse conversion.", "Use the table for quick values."],
    sections: [
      {
        h: "Formula and quick table",
        body: [
          { code: "mm = inches × 25.4\ninches = mm ÷ 25.4" },
          {
            table: {
              columns: ["Inches", "mm", "Inches", "mm"],
              rows: [
                ["1/16\" (0.0625)", "1.5875", "1", "25.4"],
                ["1/8\" (0.125)", "3.175", "2", "50.8"],
                ["1/4\" (0.25)", "6.35", "5", "127"],
                ["3/8\" (0.375)", "9.525", "10", "254"],
                ["1/2\" (0.5)", "12.7", "20", "508"],
                ["3/4\" (0.75)", "19.05", "50", "1,270"],
              ],
            },
          },
          "Fractional inches: divide first (3/8 = 0.375), then multiply by 25.4. The Fraction to Decimal converter does the first step.",
        ],
      },
      {
        h: "Common uses",
        body: [
          {
            list: [
              "**Screens:** a 27\" monitor is 685.8 mm diagonally; a 6.1\" phone is about 155 mm.",
              "**Wrenches and sockets:** 1/2\" = 12.7 mm, close to a 13 mm socket, but not identical. Use the right standard on tight fasteners.",
              "**Paper:** US Letter is 8.5 × 11 in = 215.9 × 279.4 mm.",
              "**3D printing and CAD:** imported inch models need scaling by 25.4.",
            ],
          },
          "For the other direction, use mm to Inches. For centimetres, use Inches to cm. For every length unit at once, use the Length Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many mm is 1 inch?", a: "Exactly 25.4 mm. The international inch was defined that way in 1959." },
      { q: "How do I convert inches to mm?", a: "Multiply by 25.4. For example, 3 inches × 25.4 = 76.2 mm. For fractions, convert to decimal first: 5/8\" = 0.625 × 25.4 = 15.875 mm." },
      { q: "What is 1/4 inch in mm?", a: "6.35 mm. 1/2\" is 12.7 mm and 3/4\" is 19.05 mm." },
      { q: "Is a 13 mm wrench the same as 1/2 inch?", a: "Close, but no: 1/2\" is 12.7 mm. It may fit loosely and round off a tight bolt, so use the matching system when possible." },
      { q: "How many inches is 100 mm?", a: "About 3.937 inches (100 ÷ 25.4)." },
      { q: "How big is a 55-inch TV in cm?", a: "The diagonal is 55 × 2.54 = 139.7 cm, or 1,397 mm." },
    ],
  },

  "meters-to-yards": {
    title: "Meters to Yards Converter (1 m = 1.0936 yd)",
    description: "Convert meters to yards instantly: 1 meter = 1.0936 yards. With the reverse, a quick table, and common distances for sports, fabric and gardening.",
    intro: [
      "Yards are still used for American football fields, golf distances, fabric and landscaping in the US and UK, while most specs and maps use meters. The yard is defined as exactly 0.9144 m, so 1 m = 1.093613… yd.",
      "Enter meters and see yards instantly, with the reverse conversion and a reference table.",
    ],
    steps: ["Enter the length in meters.", "Read the yards and the reverse conversion.", "Use the table for quick values."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "yards = meters × 1.093613\nmeters = yards × 0.9144" },
          {
            table: {
              columns: ["Meters", "Yards"],
              rows: [["1", "1.09361"], ["5", "5.46807"], ["10", "10.9361"], ["50", "54.6807"], ["100", "109.361"], ["400", "437.445"], ["1,000", "1,093.61"]],
            },
          },
          "A quick estimate: add 10% to the meters. 100 m ≈ 110 yards; the exact figure is 109.4.",
        ],
      },
      {
        h: "Everyday examples",
        body: [
          {
            list: [
              "**Sprinting:** a 100 m race is 109.4 yards; a 400 m track lap is 437.4 yards.",
              "**Golf:** a 150-yard shot is 137.2 m.",
              "**Swimming:** 25-yard US pools are 22.86 m, shorter than 25 m pools, so times aren't directly comparable.",
              "**Fabric:** 3 m of fabric is 3.28 yards.",
            ],
          },
          "For the reverse, use Yards to Meters. For feet, use Meters to Feet. For every length unit, use the Length Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many yards are in a meter?", a: "1.0936 yards. A meter is about 9% longer than a yard." },
      { q: "How do I convert meters to yards?", a: "Multiply by 1.0936, or divide by 0.9144. 50 m × 1.0936 = 54.68 yards." },
      { q: "Is a yard bigger than a meter?", a: "No. A yard is 0.9144 m (91.44 cm), so a meter is a little longer." },
      { q: "How many yards is 100 meters?", a: "109.36 yards." },
      { q: "How many yards is a 400 m track?", a: "About 437.4 yards. Older tracks of 440 yards were slightly longer than today's 400 m." },
      { q: "How many feet are in a meter?", a: "3.2808 feet. A yard is 3 feet." },
    ],
  },

  "kg-to-stone": {
    title: "kg to Stone Converter (with Pounds)",
    description: "Convert kilograms to stone and pounds, the UK way of giving body weight: 70 kg = 11 st 0.3 lb. Exact factor 1 st = 6.35029318 kg. Reverse and table included.",
    intro: [
      "In the UK and Ireland, body weight is often given in stone and pounds (“11 stone 4”), while scales, doctors and gyms elsewhere use kilograms. One stone is 14 pounds, or exactly 6.35029318 kg.",
      "Enter kilograms and see stone as a decimal, with the reverse conversion and a quick table. To get stone and pounds, see the method below.",
    ],
    steps: ["Enter your weight in kg.", "Read the result in stone.", "Turn the decimal part into pounds (below) for the usual “st lb” form."],
    sections: [
      {
        h: "kg to stone and pounds",
        body: [
          { code: "stone = kg ÷ 6.35029318        (or kg × 0.157473)\npounds left over = decimal part × 14\n\n70 kg → 11.0231 st → 11 st + 0.0231 × 14 = 0.32 lb → 11 st 0.3 lb\n85 kg → 13.3851 st → 13 st + 0.3851 × 14 = 5.39 lb → 13 st 5.4 lb" },
          {
            table: {
              columns: ["kg", "Stone (decimal)", "st lb"],
              rows: [["50", "7.87", "7 st 12.2 lb"], ["60", "9.45", "9 st 6.3 lb"], ["70", "11.02", "11 st 0.3 lb"], ["80", "12.60", "12 st 8.4 lb"], ["90", "14.17", "14 st 2.4 lb"], ["100", "15.75", "15 st 10.5 lb"]],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "For the reverse, use Stone to kg. For pounds only, use lbs to kg, or the Weight Converter for everything. To put weight in context for health, use the BMI Calculator, which accepts either system.",
        ],
      },
    ],
    faq: [
      { q: "How many stone is 70 kg?", a: "11.02 stone, or 11 stone 0.3 pounds." },
      { q: "How many kg are in a stone?", a: "6.35029318 kg exactly (14 pounds × 0.45359237 kg)." },
      { q: "How do I convert kg to stone and pounds?", a: "Divide kg by 6.35 to get stone. Take the whole number as stone, multiply the decimal part by 14 for the pounds. For example, 80 kg = 12.60 st = 12 st 8.4 lb." },
      { q: "How many pounds are in a stone?", a: "14 pounds." },
      { q: "How much is 100 kg in stone?", a: "15.75 stone, or 15 st 10.5 lb." },
      { q: "Is stone used outside the UK?", a: "Mainly in the UK and Ireland, for body weight. Official contexts there use kilograms too." },
    ],
  },

  "kelvin-to-celsius": {
    title: "Kelvin to Celsius Converter (°C = K − 273.15)",
    description: "Convert Kelvin to Celsius: °C = K − 273.15. 0 K is absolute zero (−273.15 °C) and 300 K is 26.85 °C. With the reverse, a table, and Fahrenheit for reference.",
    intro: [
      "Kelvin is the SI temperature scale used in physics, chemistry, astronomy, cryogenics, LED and lighting specs (colour temperature) and engineering. It starts at absolute zero, so there are no negative values. A one-kelvin step equals a one-degree-Celsius step; only the starting point differs.",
      "Enter a temperature in kelvin and get Celsius instantly, with the reverse conversion and a table.",
    ],
    steps: ["Enter the temperature in K.", "Read the Celsius value and the reverse.", "Use the table for reference points."],
    sections: [
      {
        h: "Formula and reference points",
        body: [
          { code: "°C = K − 273.15\nK = °C + 273.15\n°F = (K − 273.15) × 9/5 + 32" },
          {
            table: {
              columns: ["Kelvin", "Celsius", "What it is"],
              rows: [
                ["0 K", "−273.15 °C", "Absolute zero"],
                ["77 K", "−196.15 °C", "Liquid nitrogen boils"],
                ["273.15 K", "0 °C", "Water freezes"],
                ["293.15 K", "20 °C", "Room temperature"],
                ["310.15 K", "37 °C", "Body temperature"],
                ["373.15 K", "100 °C", "Water boils at sea level"],
              ],
            },
          },
          "It's written “kelvin” or K, never “degrees Kelvin” or °K; the degree sign was dropped in 1967.",
        ],
      },
      {
        h: "Colour temperature (lighting)",
        body: [
          "Light bulbs and screens use kelvin for colour: 2,700 K is warm white, 4,000 K neutral and 6,500 K daylight. That's the colour of light from an ideal hot object at that temperature. Don't convert it to Celsius; it isn't how hot the bulb gets.",
          "For Celsius and Fahrenheit, use Celsius to Fahrenheit or Fahrenheit to Celsius. For every scale, use the Temperature Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Kelvin to Celsius?", a: "Subtract 273.15. For example, 300 K − 273.15 = 26.85 °C." },
      { q: "What is 0 Kelvin in Celsius?", a: "−273.15 °C, absolute zero: the lowest possible temperature." },
      { q: "What is room temperature in Kelvin?", a: "About 293–298 K (20–25 °C)." },
      { q: "Is a change of 1 K the same as 1 °C?", a: "Yes. The scales have the same step size; they just start at different points." },
      { q: "Why don't we say degrees Kelvin?", a: "Since 1967 the unit has been called simply the kelvin (symbol K), without the degree sign, because it's an absolute scale." },
      { q: "What does 6500K mean on a light bulb?", a: "Its colour temperature: a cool, bluish daylight white. It describes the colour of the light, not how hot the bulb is." },
    ],
  },

  "gallons-to-liters": {
    title: "Gallons to Liters Converter (US & UK)",
    description: "Convert US gallons to liters: 1 US gallon = 3.785411784 L exactly. Includes the UK (imperial) gallon, 4.54609 L, and a quick table.",
    intro: [
      "Gallons measure fuel, milk, paint, aquariums and water tanks in the US, while most of the world uses liters. There are two different gallons: the US gallon (3.785 L) and the larger UK imperial gallon (4.546 L). Mixing them up gives a 20% error.",
      "Enter US gallons and get liters instantly, with the reverse and a table. For UK gallons, multiply by 4.54609 instead (below).",
    ],
    steps: ["Enter the amount in US gallons.", "Read the liters and the reverse conversion.", "For imperial gallons, use the UK factor below."],
    sections: [
      {
        h: "Formula and quick table (US gallons)",
        body: [
          { code: "liters = US gallons × 3.785411784\nliters = UK gallons × 4.54609\nUS gallons = liters ÷ 3.785411784" },
          {
            table: {
              columns: ["US gallons", "Liters", "UK gallons", "Liters"],
              rows: [["1", "3.785", "1", "4.546"], ["2", "7.571", "2", "9.092"], ["5", "18.93", "5", "22.73"], ["10", "37.85", "10", "45.46"], ["20", "75.71", "20", "90.92"], ["50", "189.3", "50", "227.3"]],
            },
          },
        ],
      },
      {
        h: "Everyday examples",
        body: [
          {
            list: [
              "**Fuel:** a 15-gallon US car tank holds about 57 L.",
              "**Aquariums:** a 20-gallon US tank is about 76 L; water weighs about 1 kg per liter, so 76 kg plus the tank.",
              "**Milk:** a US gallon jug is 3.79 L; UK milk comes in pints (568 ml).",
              "**Fuel prices:** a price per US gallon ÷ 3.785 gives the price per liter.",
            ],
          },
          "For the reverse, use Liters to Gallons. For quarts, use Liters to Quarts. For fuel economy (mpg), use the Fuel Efficiency Converter. For all volume units, use the Volume Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many liters are in a gallon?", a: "3.785 liters in a US gallon, and 4.546 liters in a UK (imperial) gallon." },
      { q: "How do I convert gallons to liters?", a: "Multiply US gallons by 3.785, or UK gallons by 4.546. 10 US gallons = 37.85 L." },
      { q: "Why are US and UK gallons different?", a: "They come from different historical definitions: the US gallon from the old wine gallon (231 cubic inches), the UK imperial gallon from 10 pounds of water (1824). The imperial gallon is about 20% larger." },
      { q: "How many liters is 5 gallons?", a: "18.93 L (US) or 22.73 L (UK)." },
      { q: "How much does a gallon of water weigh?", a: "About 3.79 kg (8.34 lb) for a US gallon, and 4.55 kg (10 lb) for an imperial gallon." },
      { q: "Which gallon does this tool use?", a: "The US gallon. For UK gallons, multiply by 4.54609, or use the Volume Converter." },
    ],
  },

  "oz-to-ml": {
    title: "fl oz to mL Converter (US Fluid Ounces)",
    description: "Convert US fluid ounces to millilitres: 1 fl oz = 29.5735 mL. For drinks, recipes, cosmetics and travel liquids, with UK fl oz explained.",
    intro: [
      "Fluid ounces label drinks, baby formula, cosmetics and recipe measures in the US, while most of the world uses millilitres. Note: a fluid ounce measures volume, not weight; that's a different ounce (28.35 g).",
      "Enter US fluid ounces and see millilitres instantly, with the reverse conversion and a reference table.",
    ],
    steps: ["Enter the amount in fl oz.", "Read the mL and the reverse.", "Use the table for common sizes."],
    sections: [
      {
        h: "Formula and common sizes (real output)",
        body: [
          { code: "mL = US fl oz × 29.5735\nmL = UK fl oz × 28.4131\nfl oz = mL ÷ 29.5735" },
          {
            table: {
              columns: ["US fl oz", "mL", "Typical item"],
              rows: [["1", "29.57", "A shot glass is about 1.5 fl oz (44 mL)"], ["3.4", "100.5", "TSA carry-on liquid limit (100 mL)"], ["8", "236.6", "1 US cup"], ["12", "354.9", "A can of soda"], ["16", "473.2", "1 US pint"], ["20", "591.5", "A bottle of soda"], ["33.8", "1,000", "1 liter"]],
            },
          },
        ],
      },
      {
        h: "US vs UK fluid ounces",
        body: [
          "A US fluid ounce is 29.57 mL; a UK (imperial) fluid ounce is 28.41 mL, about 4% smaller. But a UK pint has 20 fl oz (568 mL) while a US pint has 16 (473 mL). Check which system a recipe uses. For other kitchen measures, use Cups to mL, Tablespoons to mL or the Cooking Measurement Converter. For general volume units, use the Volume Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many mL is 1 fl oz?", a: "29.57 mL for a US fluid ounce, and 28.41 mL for a UK fluid ounce." },
      { q: "How many mL is 8 oz?", a: "236.6 mL (8 US fl oz), which is one US cup." },
      { q: "Is 3.4 oz the same as 100 mL?", a: "Almost: 3.4 US fl oz is 100.5 mL. That's why airport liquid limits are written as 3.4 oz / 100 mL." },
      { q: "How many oz in a liter?", a: "33.8 US fluid ounces." },
      { q: "Is a fluid ounce the same as an ounce of weight?", a: "No. Fluid ounces measure volume; ounces (28.35 g) measure weight. They're only roughly equal for water." },
      { q: "How many ounces are in a can of soda?", a: "12 US fl oz, about 355 mL." },
    ],
  },

  "sqm-to-sqft": {
    title: "Square Meters to Square Feet (m² to ft²)",
    description: "Convert square meters to square feet: 1 m² = 10.7639 ft². For apartments, floor plans, flooring and property listings, with room-size examples.",
    intro: [
      "Property sizes, floor plans and flooring are listed in square meters in most of the world and in square feet in the US, UK and India. Comparing a 75 m² flat with a 900 sq ft one needs a conversion.",
      "Enter square meters and see square feet instantly, with the reverse and a table.",
    ],
    steps: ["Enter the area in m².", "Read the ft² and the reverse.", "Use the table for typical sizes."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "ft² = m² × 10.7639\nm² = ft² × 0.092903" },
          {
            table: {
              columns: ["m²", "ft²", "Typical space"],
              rows: [["1", "10.76", ""], ["10", "107.6", "A small bedroom"], ["20", "215.3", "A living room"], ["50", "538.2", "A one-bedroom flat"], ["100", "1,076.4", "A family home"], ["1,000", "10,764", "A small office floor"]],
            },
          },
          "Quick estimate: multiply by 10 and add 8%. 50 m² ≈ 500 + 40 = 540 ft².",
        ],
      },
      {
        h: "Measuring a room",
        body: [
          "Multiply length × width in meters, then convert. A 4 m × 3.5 m room is 14 m² = 150.7 ft². Area converts with the square of the length factor (3.28084² = 10.7639), so don't multiply by 3.28. For the reverse, use Square Feet to Square Meters. For acres and hectares, use the Area Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many square feet are in a square meter?", a: "10.7639 ft²." },
      { q: "How do I convert m² to sq ft?", a: "Multiply by 10.7639. For example, 75 m² × 10.7639 = 807.3 ft²." },
      { q: "How big is 100 square meters in square feet?", a: "1,076.4 ft²." },
      { q: "Why isn't it 3.28?", a: "3.28 converts meters to feet. For area both dimensions convert, so the factor is 3.28084² = 10.7639." },
      { q: "How do I calculate square meters of a room?", a: "Multiply length by width in meters: 5 m × 4 m = 20 m², which is 215.3 ft²." },
      { q: "Is carpet area the same as built-up area?", a: "No. Carpet area is the usable floor; built-up and super built-up areas include walls and shared spaces. Compare like with like when converting listings." },
    ],
  },

  "sqft-to-sqm": {
    title: "Square Feet to Square Meters (ft² to m²)",
    description: "Convert square feet to square meters: 1 ft² = 0.092903 m² exactly. For property listings, flooring, paint and planning permits, with a quick table and examples.",
    intro: [
      "US, UK and Indian property listings, flooring boxes and building plans often use square feet, while permits, EU listings and metric materials use square meters.",
      "Enter square feet and see square meters instantly, with the reverse and a table. The foot is exactly 0.3048 m, so 1 ft² is exactly 0.09290304 m².",
    ],
    steps: ["Enter the area in ft².", "Read the m² and the reverse.", "Use the table for common sizes."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "m² = ft² × 0.092903\nft² = m² × 10.7639" },
          {
            table: {
              columns: ["ft²", "m²"],
              rows: [["1", "0.0929"], ["10", "0.929"], ["100", "9.29"], ["500", "46.45"], ["1,000", "92.90"], ["1,500", "139.4"], ["2,000", "185.8"]],
            },
          },
          "Quick estimate: divide by 10 and take off 7%. 1,000 ft² ≈ 100 − 7 = 93 m².",
        ],
      },
      {
        h: "Flooring and paint",
        body: [
          "Flooring is often sold by the m² box in metric countries and by the ft² box in the US. Convert the room area, then add 5–10% for cutting waste. Paint coverage is given as m² per liter or ft² per gallon. The reverse is Square Meters to Square Feet. For acres, use the Area Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many square meters is 1 square foot?", a: "0.092903 m², a little under a tenth of a square meter." },
      { q: "How do I convert sq ft to m²?", a: "Multiply by 0.092903, or divide by 10.7639. 1,200 ft² = 111.5 m²." },
      { q: "How many square meters is 1,000 sq ft?", a: "92.9 m²." },
      { q: "How big is a 2,000 sq ft house in m²?", a: "About 185.8 m²." },
      { q: "How many square feet make a square meter?", a: "10.7639 ft²." },
      { q: "Is the conversion exact?", a: "Yes. The foot is defined as exactly 0.3048 m, so 1 ft² = 0.09290304 m² exactly." },
    ],
  },

  "hectares-to-acres": {
    title: "Hectares to Acres Converter (1 ha = 2.471 ac)",
    description: "Convert hectares to acres: 1 hectare = 2.4711 acres. For farmland, property, forestry and land listings, with a quick table and football-pitch comparisons.",
    intro: [
      "Land is measured in hectares in most of the world and in acres in the US, UK, Canada, India and Australia (alongside hectares). Comparing farms, plots and parks across listings means converting.",
      "Enter hectares and see acres instantly, with the reverse and a table. A hectare is 10,000 m² (100 m × 100 m); an acre is 4,046.86 m².",
    ],
    steps: ["Enter the area in hectares.", "Read the acres and the reverse.", "Use the table for quick values."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "acres = hectares × 2.471054\nhectares = acres × 0.404686" },
          {
            table: {
              columns: ["Hectares", "Acres"],
              rows: [["1", "2.471"], ["2", "4.942"], ["5", "12.36"], ["10", "24.71"], ["50", "123.6"], ["100", "247.1"]],
            },
          },
        ],
      },
      {
        h: "Getting a feel for the size",
        body: [
          {
            list: [
              "**1 hectare** ≈ 1.4 football (soccer) pitches, or a square 100 m on each side.",
              "**1 acre** ≈ 0.76 of a football pitch; a square about 63.6 m (208.7 ft) on each side.",
              "**1 km²** = 100 hectares = 247.1 acres.",
              "**1 square mile** = 640 acres = 259 hectares.",
            ],
          },
          "For the reverse, use Acres to Hectares. For square meters and square feet, use the Area Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many acres are in a hectare?", a: "2.471 acres." },
      { q: "How do I convert hectares to acres?", a: "Multiply by 2.471. 10 hectares × 2.471 = 24.71 acres." },
      { q: "Which is bigger, a hectare or an acre?", a: "A hectare: about 2.47 times the size of an acre." },
      { q: "How many square meters are in a hectare?", a: "10,000 m², a 100 m × 100 m square." },
      { q: "How big is an acre in square meters?", a: "4,046.86 m², or 43,560 square feet." },
      { q: "How many hectares is a square kilometer?", a: "100 hectares." },
    ],
  },
};
