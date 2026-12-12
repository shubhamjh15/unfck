import type { Guide } from "./types";

/** Highest-demand tools, batch 2 (search volumes from OpenSEO, Dec 2026). */
export const TOP_GUIDES_2: Record<string, Guide> = {
  "fraction-calculator": {
    title: "Fraction Calculator: Add, Subtract, Multiply",
    description: "Add, subtract, multiply and divide fractions and mixed numbers. Get the simplified fraction, the mixed number and the decimal, with the method explained.",
    intro: [
      "Type two fractions or mixed numbers, like 1/2 and 1 1/3, pick the operation, and get the answer three ways: as a simplified fraction (11/6), as a mixed number (1 5/6) and as a decimal (1.8333). Whole numbers and negative fractions work too.",
      "The arithmetic uses exact whole-number maths (BigInt), so there are no rounding errors however large the numerators and denominators get, and every result is reduced to lowest terms.",
    ],
    steps: [
      "Type the first fraction: 3/4, a mixed number like 2 1/2, or a whole number.",
      "Choose +, −, × or ÷.",
      "Type the second fraction. The simplified result, mixed number and decimal appear instantly.",
    ],
    sections: [
      {
        h: "How to add and subtract fractions",
        body: [
          "Fractions need a common denominator before you can add or subtract them. Multiply each fraction's top and bottom by the other's denominator, then add the tops:",
          { code: "a/b + c/d = (a×d + c×b) / (b×d)\n\n1/2 + 1/3 = 3/6 + 2/6 = 5/6\n3/4 − 1/6 = 18/24 − 4/24 = 14/24 = 7/12" },
          "Mixed numbers are turned into improper fractions first: 1 1/3 = (1×3 + 1)/3 = 4/3. So 1/2 + 1 1/3 = 3/6 + 8/6 = 11/6 = 1 5/6.",
        ],
      },
      {
        h: "How to multiply and divide fractions",
        body: [
          { code: "a/b × c/d = (a×c) / (b×d)       2/3 × 3/4 = 6/12 = 1/2\na/b ÷ c/d = a/b × d/c            2/3 ÷ 4/5 = 10/12 = 5/6" },
          "To divide, flip the second fraction (its reciprocal) and multiply: \"keep, change, flip\". Dividing by zero isn't possible, and the calculator says so.",
        ],
      },
      {
        h: "Common fractions as decimals",
        body: [
          {
            table: {
              columns: ["Fraction", "Decimal", "Fraction", "Decimal"],
              rows: [
                ["1/2", "0.5", "1/8", "0.125"],
                ["1/3", "0.333…", "3/8", "0.375"],
                ["2/3", "0.666…", "5/8", "0.625"],
                ["1/4", "0.25", "1/16", "0.0625"],
                ["3/4", "0.75", "1/5", "0.2"],
                ["1/6", "0.1666…", "1/10", "0.1"],
              ],
            },
          },
          "To convert any decimal back into a fraction, including repeating ones, use Decimal to Fraction; to reduce a single fraction, use the Fraction Simplifier.",
        ],
      },
    ],
    faq: [
      { q: "How do I enter a mixed number?", a: "Type the whole number, a space, then the fraction: 2 3/4. For a negative mixed number, type a hyphen as the minus sign: -1 1/2." },
      { q: "Does it simplify the answer?", a: "Yes. Every result is reduced to lowest terms by dividing top and bottom by their greatest common divisor, and shown as a mixed number too." },
      { q: "Can I use whole numbers?", a: "Yes. 3 is read as 3/1, so 3 × 2/5 = 6/5 = 1 1/5." },
      { q: "How do I find a common denominator?", a: "Multiplying the two denominators always works. The lowest common denominator is the LCM of the two, which the LCM Calculator finds; it keeps the numbers smaller when working by hand." },
      { q: "How do I convert a mixed number to an improper fraction?", a: "Multiply the whole number by the denominator, add the numerator, and keep the denominator: 2 3/4 = (2 × 4 + 3)/4 = 11/4. Type 2 3/4 here with + 0 and the result shows 11/4." },
      { q: "How do I convert an improper fraction to a mixed number?", a: "Divide the numerator by the denominator: the whole-number answer is the whole part and the remainder goes over the same denominator. 17/5 = 3 remainder 2 = 3 2/5. Every result here is also shown as a mixed number." },
      { q: "How do I do fractions on a calculator or in Excel?", a: "On a scientific calculator use the a b/c key. In Excel, type =1/2+1/3 and format the cell as Fraction (Format Cells → Fraction) to see 5/6." },
    ],
  },

  "salary-calculator": {
    title: "Salary Calculator: Hourly, Monthly to Yearly",
    description: "Convert pay between hourly, daily, weekly, bi-weekly, monthly and yearly. Set your hours per week and weeks per year for an accurate gross salary.",
    intro: [
      "Enter your pay, choose whether it's per hour, day, week, month or year, and see it converted to every other period: yearly, monthly, bi-weekly, weekly, daily and hourly. Set your actual hours per week and weeks worked per year, so part-time and term-time jobs come out right.",
      "Results are gross pay, before tax and deductions. Nothing you enter leaves your browser.",
    ],
    steps: [
      "Enter the pay amount and choose the period it's quoted in.",
      "Set hours per week (40 is a typical US full-time week, 37.5 in the UK) and weeks per year (52, or fewer for unpaid time off).",
      "Read the yearly, monthly, bi-weekly, weekly, daily and hourly equivalents.",
    ],
    sections: [
      {
        h: "How the conversion works",
        body: [
          { code: "Yearly = hourly × hours per week × weeks per year\nMonthly = yearly ÷ 12\nBi-weekly = yearly ÷ 26\nWeekly = yearly ÷ weeks per year\nDaily = weekly ÷ 5" },
          "Example: $25 an hour at 40 hours for 52 weeks is $52,000 a year, $4,333.33 a month, $2,000 bi-weekly, $1,000 a week and $200 a day.",
        ],
      },
      {
        h: "Hourly to yearly at a glance",
        body: [
          {
            table: {
              caption: "40 hours a week, 52 weeks a year (2,080 hours)",
              columns: ["Hourly", "Yearly", "Monthly"],
              rows: [
                ["$15", "$31,200", "$2,600"],
                ["$20", "$41,600", "$3,467"],
                ["$25", "$52,000", "$4,333"],
                ["$30", "$62,400", "$5,200"],
                ["$40", "$83,200", "$6,933"],
                ["$50", "$104,000", "$8,667"],
              ],
            },
          },
          "Quick rule: double the hourly rate and add three zeros for a rough yearly figure ($25 → $50,000). The exact multiplier for a 40-hour year is 2,080.",
        ],
      },
      {
        h: "Bi-weekly vs semi-monthly",
        body: [
          "Bi-weekly pay comes every two weeks, 26 paychecks a year, so two months a year have three paydays. Semi-monthly pay comes twice a month, 24 paychecks. On $52,000 a year, a bi-weekly check is $2,000 and a semi-monthly check is $2,166.67: the same salary, split differently.",
        ],
      },
    ],
    faq: [
      { q: "How much is $20 an hour a year?", a: "$41,600 at 40 hours a week for 52 weeks. With two unpaid weeks off (50 weeks) it's $40,000." },
      { q: "Does this calculate take-home pay after tax?", a: "No. It converts gross pay. Tax depends on your country, state, filing status and deductions, so use your payroll or tax authority's calculator for net pay." },
      { q: "How many working hours are in a year?", a: "2,080 for a 40-hour week over 52 weeks, or 1,950 at 37.5 hours. Subtract holidays and leave to get hours actually worked." },
      { q: "How do I include overtime?", a: "Work out overtime pay with the Overtime Calculator and add it to the yearly figure. For a single conversion, the Hourly to Annual Salary and Annual to Monthly Salary tools are quicker." },
      { q: "Does it work for any currency?", a: "Yes. Set the currency symbol; the maths is the same in dollars, pounds, euros or rupees." },
    ],
  },

  "decimal-to-fraction": {
    title: "Decimal to Fraction Converter, With Repeating",
    description: "Convert any decimal to a fraction in simplest form, including repeating decimals like 0.333… and 0.1666…. Shows the mixed number and the method.",
    intro: [
      "Type a decimal like 0.375 and get the fraction in lowest terms (3/8), plus the mixed number for values above 1 (2.75 → 2 3/4). Repeating decimals are exact too: put the repeating part in brackets, so 0.(3) is 1/3 and 0.1(6) is 1/6.",
      "The conversion uses exact integer maths, not floating-point approximations, so long decimals convert correctly digit for digit.",
    ],
    steps: [
      "Type a decimal, such as 0.625 or 1.2.",
      "For a repeating decimal, put the repeating digits in brackets: 0.(6) for 0.666…, 0.(142857) for 1/7.",
      "Read the simplified fraction and mixed number.",
    ],
    sections: [
      {
        h: "How to convert a decimal to a fraction",
        body: [
          {
            list: [
              "Write the decimal over 1, then multiply top and bottom by 10 for each digit after the point: 0.375 = 375/1000.",
              "Find the greatest common divisor of top and bottom (125) and divide both by it: 375/1000 = 3/8.",
              "For values above 1, the whole part becomes the mixed number: 2.75 = 275/100 = 11/4 = 2 3/4.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Repeating decimals",
        body: [
          "For 0.(3): let x = 0.333…, so 10x = 3.333…. Subtract: 9x = 3, so x = 3/9 = 1/3. The calculator applies the same trick to any pattern: for 0.1(6), 100x − 10x = 16.66… − 1.66… = 15, so x = 15/90 = 1/6.",
          "A shortcut: a pure repeating block of n digits is that block over n nines. 0.(27) = 27/99 = 3/11.",
        ],
      },
      {
        h: "Decimal to fraction chart",
        body: [
          {
            table: {
              columns: ["Decimal", "Fraction", "Decimal", "Fraction"],
              rows: [
                ["0.1", "1/10", "0.6", "3/5"],
                ["0.125", "1/8", "0.625", "5/8"],
                ["0.2", "1/5", "0.666…", "2/3"],
                ["0.25", "1/4", "0.75", "3/4"],
                ["0.333…", "1/3", "0.8", "4/5"],
                ["0.375", "3/8", "0.875", "7/8"],
                ["0.4", "2/5", "0.9", "9/10"],
                ["0.5", "1/2", "0.0625", "1/16"],
              ],
            },
          },
          "Inches on a tape measure use sixteenths: 0.3125\" = 5/16\". To go the other way, use Fraction to Decimal; to do sums with the result, the Fraction Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is 0.75 as a fraction?", a: "3/4. 0.75 = 75/100, and dividing both by 25 gives 3/4." },
      { q: "How do I write 0.333… as a fraction?", a: "Type 0.(3); the result is exactly 1/3. Typing 0.333 instead gives 333/1000, because a finite decimal is converted exactly as written." },
      { q: "What is 1.5 as a fraction?", a: "3/2, or 1 1/2 as a mixed number." },
      { q: "Can I convert negative decimals?", a: "Yes. −0.25 becomes −1/4." },
      { q: "How do I show decimals as fractions in Excel?", a: "Select the cells, open Format Cells → Fraction and choose \"Up to two digits\" or a fixed denominator like sixteenths. Excel rounds to the nearest fraction it can show; this tool gives the exact one." },
    ],
  },

  "roman-numeral-converter": {
    title: "Roman Numeral Converter: Numbers ⇄ Roman",
    description: "Convert numbers to Roman numerals and Roman numerals back to numbers, 1 to 3999, with validation. Includes a chart, rules and year examples like 2026.",
    intro: [
      "Type a number from 1 to 3,999 and get its Roman numeral (2026 → MMXXVI), or type a Roman numeral and get the number back. The converter detects which you've entered and checks that a numeral is written in standard form, so it will tell you if IIII or VX isn't valid.",
      "It's handy for dates on films and buildings, Super Bowl numbers, book chapters, clock faces, outlines and tattoo dates you want to get exactly right.",
    ],
    steps: [
      "Type a number (1–3999) or a Roman numeral, in capitals or lowercase.",
      "The conversion appears instantly; a numeral is also checked for validity.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "Roman numeral symbols",
        body: [
          {
            table: {
              columns: ["Symbol", "Value", "Symbol", "Value"],
              rows: [
                ["I", 1, "C", 100],
                ["V", 5, "D", 500],
                ["X", 10, "M", 1000],
                ["L", 50, "", ""],
              ],
            },
          },
        ],
      },
      {
        h: "The rules",
        body: [
          {
            list: [
              "Symbols are added from largest to smallest: VIII = 5 + 1 + 1 + 1 = 8.",
              "A smaller symbol before a larger one is subtracted, but only in six pairs: IV (4), IX (9), XL (40), XC (90), CD (400) and CM (900).",
              "I, X, C and M can repeat up to three times; V, L and D never repeat. So 4 is IV, not IIII, and 40 is XL.",
              "The largest standard numeral is MMMCMXCIX (3999). Larger numbers used a bar over a symbol to multiply it by 1,000, which isn't standard in plain text.",
              "There's no symbol for zero.",
            ],
          },
        ],
      },
      {
        h: "Common numbers and years",
        body: [
          {
            table: {
              columns: ["Number", "Roman", "Number", "Roman"],
              rows: [
                [4, "IV", 99, "XCIX"],
                [9, "IX", 400, "CD"],
                [14, "XIV", 1999, "MCMXCIX"],
                [19, "XIX", 2000, "MM"],
                [40, "XL", 2024, "MMXXIV"],
                [49, "XLIX", 2025, "MMXXV"],
                [50, "L", 2026, "MMXXVI"],
                [90, "XC", 3999, "MMMCMXCIX"],
              ],
            },
          },
          "To write a number in English words instead (for cheques or legal documents), use Number to Words.",
        ],
      },
    ],
    faq: [
      { q: "What is 2026 in Roman numerals?", a: "MMXXVI: MM (2000) + XX (20) + VI (6)." },
      { q: "Why do some clocks show IIII instead of IV?", a: "Clockmakers have long used IIII for 4 by tradition and for visual balance with VIII on the other side. In standard Roman numerals, 4 is IV." },
      { q: "How do I write a date in Roman numerals?", a: "Convert the day, month and year separately and join them with dots or dashes: 14.07.2026 becomes XIV.VII.MMXXVI. For an anniversary, the Age Calculator or Date Difference Calculator tells you which number it is." },
      { q: "Can Roman numerals show numbers above 3999?", a: "Not in standard form. Historically a bar over a numeral multiplied it by 1,000 (V̄ = 5,000), but that isn't supported here." },
      { q: "How do I convert Roman numerals in Excel?", a: "=ROMAN(2026) gives MMXXVI, and =ARABIC(\"MMXXVI\") gives 2026." },
    ],
  },

  "square-calculator": {
    title: "Square Calculator: Area, Perimeter, Diagonal",
    description: "Find the area, perimeter and diagonal of a square from its side length. Formulas, worked examples and how to go back from area to side.",
    intro: [
      "Enter the side length of a square and get its area, perimeter and diagonal instantly. Use any unit: the answers are in the same unit (square units for area), so a 5 m side gives 25 m², a 20 m perimeter and a 7.071 m diagonal.",
      "It's useful for floor tiles, garden beds, square rooms, fabric and homework. For rooms that aren't square, the Rectangle Calculator takes length and width.",
    ],
    steps: [
      "Enter the side length.",
      "Read the area, perimeter and diagonal.",
      "Remember the units: area is in square units (ft², m²).",
    ],
    sections: [
      {
        h: "Square formulas",
        body: [
          { code: "Area      A = s²\nPerimeter P = 4s\nDiagonal  d = s × √2 ≈ 1.4142 × s\n\nSide from area:      s = √A\nSide from perimeter: s = P ÷ 4\nSide from diagonal:  s = d ÷ √2" },
          "Example: a square patio with 12 ft sides has an area of 144 ft², a perimeter of 48 ft and a diagonal of 16.97 ft.",
          "Going backwards from an area is a square root: a 100 m² square plot has 10 m sides. The Square Root Calculator handles any number.",
        ],
      },
      {
        h: "Square footage of a room",
        body: [
          "Square footage is just area in square feet. Measure the length and width in feet and multiply; for a square room both are the same. An L-shaped room is easiest split into two rectangles, measured separately and added. To switch to square metres, use Square Feet to Square Meters (1 ft² = 0.0929 m²), or the Area Converter for acres and hectares.",
        ],
      },
      {
        h: "Why the diagonal is s√2",
        body: [
          "The diagonal cuts the square into two right triangles with both short sides equal to s. By Pythagoras, d² = s² + s² = 2s², so d = s√2. The Pythagorean Theorem Calculator solves the general case.",
        ],
      },
    ],
    faq: [
      { q: "How do I find the area of a square?", a: "Multiply the side by itself. A 7 cm square is 49 cm²." },
      { q: "How do I find the side of a square from its area?", a: "Take the square root of the area. An area of 64 m² means 8 m sides." },
      { q: "What is the diagonal of a 10 inch square?", a: "About 14.14 inches (10 × 1.4142)." },
      { q: "How many tiles do I need for a square floor?", a: "Divide the floor area by the area of one tile, then add 10% for cuts and breakage. A 12 ft square floor (144 ft²) with 1 ft² tiles needs about 159 tiles." },
      { q: "Is a square a rectangle?", a: "Yes. A square is a rectangle with all four sides equal, so rectangle formulas work with length = width." },
    ],
  },

  "random-name-generator": {
    title: "Random Name Generator: First, Last, Full Names",
    description: "Generate random fictional full names, first names or last names, up to 1,000 at a time. For test data, games, characters and placeholders.",
    intro: [
      "Pick full names, first names only or last names only, choose how many (up to 1,000) and press Generate. Each name is combined at random from a list of common first and last names drawn from many cultures, so you get a natural, varied mix rather than a list of Johns and Smiths.",
      "The names are fictional combinations: any match with a real person is coincidence. Use them for sample data, game characters, story drafts, form testing and screenshots where you don't want real customer names.",
    ],
    steps: [
      "Choose Full names, First names or Last names.",
      "Set How many.",
      "Press Generate and copy the list, one name per line.",
    ],
    sections: [
      {
        h: "What people use random names for",
        body: [
          {
            list: [
              "Test data: fill a database, CRM or spreadsheet with realistic names. For emails, addresses and phone numbers too, use the Fake Data Generator.",
              "Writing and games: NPCs, side characters and placeholder names while you draft.",
              "Design mock-ups and screenshots without exposing real customers.",
              "Classroom activities and icebreakers, such as role-play cards.",
            ],
          },
        ],
      },
      {
        h: "Picking a name, not making one",
        body: [
          "If you have a list of real names (a class, a team, giveaway entrants) and want to pick one at random, paste them into the Random Line Picker. To split people into groups, use the Random Team Generator.",
        ],
      },
    ],
    faq: [
      { q: "Are these real people's names?", a: "No. First and last names are combined at random, so the full names are fictional. A combination could match a real person by chance, as with any common name." },
      { q: "Can I generate names by gender or nationality?", a: "Not as a setting. The first-name list mixes names from many cultures and genders. Generate a larger batch and pick the ones that fit." },
      { q: "How many names can I generate?", a: "Up to 1,000 at a time." },
      { q: "Can I use the names commercially?", a: "Yes. The generated names are free to use in games, books, software and test data." },
      { q: "How do I generate random names in Excel?", a: "Put first names in column A and last names in B, then use =INDEX(A:A,RANDBETWEEN(1,100))&\" \"&INDEX(B:B,RANDBETWEEN(1,100))." },
    ],
  },

  "bmr-calculator": {
    title: "BMR & Calorie Calculator (Mifflin–St Jeor)",
    description: "Calculate your BMR and daily calorie needs (TDEE) with the Mifflin–St Jeor equation, plus calorie targets for steady weight loss. Free, private.",
    intro: [
      "Enter your sex, age, weight in kilograms and height in centimetres, and choose your activity level. You get your basal metabolic rate (BMR, the calories your body burns at complete rest), your maintenance calories with activity (often called TDEE), and two targets for losing about 0.25 kg or 0.5 kg a week.",
      "It uses the Mifflin–St Jeor equation, which studies have found to be the most accurate of the common formulas for most adults. Your details are calculated in your browser and never stored or sent.",
    ],
    steps: [
      "Choose sex and enter age, weight (kg) and height (cm).",
      "Pick the activity level that matches a typical week.",
      "Read your BMR, maintenance calories and weight-loss targets.",
    ],
    sections: [
      {
        h: "The Mifflin–St Jeor equation",
        body: [
          { code: "Men:   BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age + 5\nWomen: BMR = 10 × weight(kg) + 6.25 × height(cm) − 5 × age − 161\n\nMaintenance (TDEE) = BMR × activity factor" },
          "Example: a 30-year-old man, 70 kg and 175 cm, has a BMR of about 1,649 kcal/day. A 30-year-old woman, 60 kg and 165 cm, has a BMR of about 1,320 kcal/day; moderately active, her maintenance is about 2,046 kcal/day.",
          "If you know pounds and inches, convert first: kg = lb × 0.4536, cm = inches × 2.54.",
        ],
      },
      {
        h: "Activity levels",
        body: [
          {
            table: {
              columns: ["Level", "Factor", "Typical week"],
              rows: [
                ["Sedentary", "1.2", "Desk job, little exercise"],
                ["Light", "1.375", "Exercise 1–3 days a week"],
                ["Moderate", "1.55", "Exercise 3–5 days a week"],
                ["Very active", "1.725", "Hard exercise 6–7 days a week"],
                ["Athlete / physical job", "1.9", "Training twice a day, or heavy manual work"],
              ],
            },
          },
          "Most people overestimate their activity. If unsure, pick one level lower.",
        ],
      },
      {
        h: "Using the numbers",
        body: [
          "A deficit of about 550 kcal a day under maintenance loses roughly 0.5 kg (about 1 lb) a week, and 275 kcal about 0.25 kg. Treat the figures as a starting point: weigh yourself over two to three weeks and adjust by 100–200 kcal if the trend doesn't match. The BMI Calculator and Body Fat Calculator give other views of the same picture.",
        ],
      },
    ],
    faq: [
      { q: "What is the difference between BMR and TDEE?", a: "BMR is what you burn at complete rest. TDEE (total daily energy expenditure) adds everything you do in a day; this calculator shows it as maintenance calories." },
      { q: "How accurate is a BMR calculator?", a: "Mifflin–St Jeor predicts BMR within about 10% for most adults. Muscle mass, genetics and health conditions shift the real figure." },
      { q: "How many calories should I eat to lose weight?", a: "Roughly your maintenance minus 300–550 kcal a day. Very low intakes (under about 1,200 kcal for women or 1,500 for men) should be supervised by a professional." },
      { q: "Does it work for teenagers or pregnancy?", a: "No. The equation is for adults; children, teenagers and pregnant or breastfeeding people have different needs. Ask a doctor or dietitian." },
      { q: "Is this medical advice?", a: "No. It's a general estimate for information only." },
    ],
  },

  "temperature-converter": {
    title: "Temperature Converter: °C, °F, Kelvin, Rankine",
    description: "Convert between Celsius, Fahrenheit, Kelvin and Rankine exactly. Formulas, a quick conversion chart and handy reference temperatures for cooking and weather.",
    intro: [
      "Enter a temperature, choose the scale it's in and the scale you want, and get the exact conversion. It handles Celsius (°C), Fahrenheit (°F), Kelvin (K) and Rankine (°R), converting through kelvin so every pair is exact.",
      "Values below absolute zero (−273.15 °C, −459.67 °F, 0 K) are physically impossible, so the converter refuses them rather than giving a nonsense answer.",
    ],
    steps: [
      "Type the temperature.",
      "Choose the scale you're converting from and to.",
      "Read the result. Negative values are fine.",
    ],
    sections: [
      {
        h: "Temperature conversion formulas",
        body: [
          { code: "°F = °C × 9/5 + 32          °C = (°F − 32) × 5/9\nK  = °C + 273.15             °C = K − 273.15\n°R = °F + 459.67             K  = °R × 5/9" },
          "Mental shortcut from °C to °F: double it and add 30 (20 °C → 70 °F; exact is 68 °F). From °F to °C: subtract 30 and halve.",
        ],
      },
      {
        h: "Reference temperatures",
        body: [
          {
            table: {
              columns: ["What", "°C", "°F", "K"],
              rows: [
                ["Absolute zero", "−273.15", "−459.67", "0"],
                ["Celsius equals Fahrenheit", "−40", "−40", "233.15"],
                ["Home freezer", "−18", "−0.4", "255.15"],
                ["Water freezes", "0", "32", "273.15"],
                ["Room temperature", "20–22", "68–72", "293–295"],
                ["Body temperature", "37", "98.6", "310.15"],
                ["Fever", "38", "100.4", "311.15"],
                ["Water boils (sea level)", "100", "212", "373.15"],
                ["Moderate oven", "180", "356", "453.15"],
                ["Hot oven", "220", "428", "493.15"],
              ],
            },
          },
        ],
      },
      {
        h: "Oven temperatures",
        body: [
          {
            table: {
              columns: ["°F", "°C", "Gas mark"],
              rows: [
                ["300", "150", "2"],
                ["325", "160–170", "3"],
                ["350", "175–180", "4"],
                ["375", "190", "5"],
                ["400", "200", "6"],
                ["425", "220", "7"],
                ["450", "230", "8"],
              ],
            },
          },
          "Fan (convection) ovens usually need about 20 °C (25 °F) less than the recipe states.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert Celsius to Fahrenheit?", a: "Multiply by 9/5 (1.8) and add 32. 25 °C × 1.8 + 32 = 77 °F. For single-direction pages, see Celsius to Fahrenheit and Fahrenheit to Celsius." },
      { q: "What temperature is the same in Celsius and Fahrenheit?", a: "−40. It's the only point where the two scales meet." },
      { q: "Why is Kelvin written without a degree sign?", a: "Kelvin is an absolute scale starting at absolute zero, and since 1967 its unit is simply the kelvin (K), not a degree. A change of 1 K equals a change of 1 °C. See Celsius to Kelvin and Kelvin to Celsius." },
      { q: "What is Rankine used for?", a: "It's an absolute scale using Fahrenheit-sized degrees, still used in some US engineering and thermodynamics work. 0 °R is absolute zero." },
      { q: "Is 37 °C a fever?", a: "No, 37 °C (98.6 °F) is a typical normal body temperature. A fever is usually 38 °C (100.4 °F) or higher." },
    ],
  },

  "pdf-editor": {
    title: "Free PDF Editor Online: Edit, Sign, Fill, Redact",
    description: "Edit PDFs free in your browser: add text and images, sign, fill forms, highlight, white out and permanently redact. No upload, no watermark, no account.",
    intro: [
      "Open a PDF and edit it right in the page: click to add text in Helvetica, Times or Courier, sign with a drawn, typed or uploaded signature, insert images, tick boxes, stamp today's date, draw shapes, arrows and freehand ink, highlight passages and white out content. Fillable forms are detected automatically, so you can fill them in and optionally flatten them.",
      "Redaction here is real. Pages with redactions are flattened when you save, so the text underneath is removed from the file, not just covered with a black box that someone can lift off. Everything is written into the actual PDF with pdf-lib inside your browser tab, so your contract, tax form or medical letter is never uploaded.",
    ],
    steps: [
      "Open or drop a PDF onto the page.",
      "Pick a tool in the top bar (T text, S signature, R rectangle, H highlight, W whiteout, B redact and more), then click or drag on the page. Press ? to see every tool and shortcut.",
      "Select anything to move or resize it; double-click text to edit it. Arrow keys nudge, Delete removes.",
      "Fill any form fields in the panel, then press Save PDF.",
    ],
    sections: [
      {
        h: "What you can do",
        body: [
          {
            table: {
              columns: ["Task", "How"],
              rows: [
                ["Add text", "Text tool (T), then click where it should go. Choose the font, size and colour."],
                ["Sign a PDF", "Signature tool (S): draw it, type it or upload a photo of it. White backgrounds are removed automatically."],
                ["Fill a form", "Fillable fields appear in the side panel. Flatten on save to stop further edits."],
                ["Fill a non-fillable form", "Use the Text tool over the blanks, and check marks for boxes."],
                ["Change existing text", "Cover it with Whiteout, then add new text on top."],
                ["Black out sensitive info", "Redact tool (E). The page is flattened on save so the text is truly gone."],
                ["Add an image or logo", "Image tool: drop a PNG or JPG and resize it."],
                ["Mark up", "Highlight, rectangles, ellipses, lines, arrows and freehand ink."],
              ],
            },
          },
        ],
      },
      {
        h: "Whiteout vs redaction",
        body: [
          "Whiteout draws a white box over content, which is fine for hiding a typo before adding corrected text. The original text is still in the file underneath and can be copied out. Redaction flattens the page to an image on save, so the hidden text is gone. Use redaction for account numbers, ID numbers, addresses and anything legal or confidential.",
        ],
      },
      {
        h: "Before and after editing",
        body: [
          {
            list: [
              "Password-protected PDF? Remove the password first with Unlock PDF.",
              "Need to reorder, rotate or delete pages? Use the PDF Organizer, then come back to edit.",
              "Combining several documents? Merge PDF first.",
              "File too big to email after adding scans or images? Run it through Compress PDF.",
              "Sending something sensitive? Add a password with Password Protect PDF.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I edit the existing text in a PDF?", a: "Not in place. PDFs store text as positioned glyphs, not editable paragraphs. Cover the old text with Whiteout and add new text on top; for heavy rewrites, edit the original Word or Google Docs file instead." },
      { q: "Is this PDF editor really free?", a: "Yes. No account, no watermark, no daily limit and no paid tier. It runs on your device, which costs nothing to host." },
      { q: "Can I sign a PDF without printing it?", a: "Yes. Draw your signature with a mouse or finger, type it in a script font, or upload a photo of your signature. The Signature Maker creates a reusable transparent PNG." },
      { q: "Is it safe to edit confidential PDFs here?", a: "The PDF is opened and saved inside your browser, with no upload. You can confirm in your browser's Network tab that the file is never sent anywhere." },
      { q: "Does it support Chinese, Arabic or emoji text?", a: "Yes, but characters outside the Latin-1 range are embedded as a sharp image of the text, so they won't be selectable or searchable in the saved file." },
      { q: "Is this an alternative to Adobe Acrobat?", a: "For adding text, signing, filling forms, annotating and redacting, yes. Acrobat adds things like OCR, in-place text reflow and document comparison." },
    ],
  },

  "screen-recorder": {
    title: "Free Screen Recorder Online: No Watermark",
    description: "Record your screen, a window or a browser tab with system audio and microphone. No download, no watermark, no time limit. Saves MP4 or WebM.",
    intro: [
      "Record your whole screen, a single app window or one browser tab straight from this page, with your microphone and tab or system audio mixed in. A 3-second countdown gives you time to get ready, you can pause and resume while recording, and stopping the share in your browser also stops the recording.",
      "There's nothing to install, no watermark and no time limit. The video is recorded by your browser and stays on your device: you preview it, then download it as MP4 where your browser supports it, otherwise WebM.",
    ],
    steps: [
      "Choose the quality and whether to include tab/system audio and your microphone.",
      "Press Record, then pick a screen, window or tab in your browser's share dialog.",
      "Pause and resume as needed. Press Stop (or stop sharing), preview, and download.",
    ],
    sections: [
      {
        h: "What you can record with sound",
        body: [
          {
            table: {
              columns: ["Browser / system", "Screen", "Tab audio", "System audio"],
              rows: [
                ["Chrome / Edge on Windows", "Yes", "Yes", "Yes"],
                ["Chrome on ChromeOS", "Yes", "Yes", "Yes"],
                ["Chrome / Edge on Mac", "Yes", "Yes", "No (tab audio only)"],
                ["Firefox", "Yes", "No", "No"],
                ["Safari (Mac)", "Yes", "No", "No"],
                ["Phones and tablets", "Generally no", "-", "-"],
              ],
            },
          },
          "To capture a video call or a YouTube clip on a Mac, share the browser tab (not the whole screen) and tick \"Share tab audio\". Your microphone is recorded on every desktop browser.",
        ],
      },
      {
        h: "Built-in alternatives",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["Windows 11", "Snipping Tool → Record, or Win + Alt + R (Xbox Game Bar) for a single app"],
                ["Mac", "Shift + Cmd + 5, then Record Entire Screen or Selected Portion"],
                ["iPhone / iPad", "Add Screen Recording to Control Center, then tap it"],
                ["Android", "Quick Settings → Screen record"],
                ["This page", "Any desktop browser; records tabs with audio, no install"],
              ],
            },
          },
        ],
      },
      {
        h: "After recording",
        body: [
          {
            list: [
              "Cut the start and end with the Video Trimmer.",
              "Shrink the file for email or Slack with the Video Compressor.",
              "Turn a short clip into a looping GIF with Video to GIF.",
              "Got WebM but need MP4? Convert it with WebM to MP4.",
              "Need just your face? Use the Webcam Recorder; just your voice, the Voice Recorder.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is there a time limit?", a: "No. You can record as long as your device's memory and disk allow. Very long recordings at high quality produce big files, so lower the quality for hour-long sessions." },
      { q: "Does it add a watermark?", a: "No. The download is exactly what your browser recorded." },
      { q: "Is my recording uploaded anywhere?", a: "No. The video is recorded and kept in your browser until you download it. Closing the tab without downloading discards it." },
      { q: "Why can't I record system audio on my Mac?", a: "macOS doesn't let browsers capture system sound. Share a browser tab instead and tick Share tab audio, or use Shift + Cmd + 5 with a third-party audio driver." },
      { q: "Can I record my screen and webcam together?", a: "Not in one video here. Record the screen with your mic, and the webcam separately with the Webcam Recorder if needed." },
      { q: "Can I record on my phone?", a: "Phones and tablets generally don't let web pages capture the screen. Use the built-in screen recorder in iOS Control Center or Android Quick Settings." },
    ],
  },

  "invoice-generator": {
    title: "Free Invoice Generator: Make a PDF Invoice",
    description: "Create invoices, quotes, receipts and purchase orders as real PDFs, with tax, discounts, logo and 160+ currencies. Free, no sign-up, no watermark.",
    intro: [
      "Fill in your details, your client's and the line items, and download a professional invoice as a real PDF: vector, with selectable text, in A4 or US Letter. The preview is the actual PDF rendered as you type, so what you see is exactly what you download, and long invoices continue onto new pages with the table header repeated.",
      "It also makes quotes, estimates, receipts, purchase orders and proforma invoices. Add your logo, per-line tax rates, a percentage or fixed discount, shipping and amounts already paid; totals, tax per rate and the balance due are calculated for you in any of 160+ currencies with local number formatting. There's no account and no watermark, and your business details stay in your browser.",
    ],
    steps: [
      "Choose the document type (invoice, quote, receipt…) and set the number, dates and currency.",
      "Fill in your business details, add a logo, then add the client's details.",
      "Add line items with quantity, price and tax; the totals update live in the preview.",
      "Download the PDF. Optionally save the invoice as a .json file to reuse as a template.",
    ],
    sections: [
      {
        h: "What to put on an invoice",
        body: [
          {
            list: [
              "The word \"Invoice\" and a unique, sequential invoice number. The Invoice Number Generator can plan a numbering scheme.",
              "Issue date and due date (or payment terms such as Net 30).",
              "Your business name, address and contact details, plus your tax or VAT/GST number if you're registered.",
              "The client's name and address.",
              "Each product or service with quantity, unit price and line total.",
              "Subtotal, discounts, tax by rate, shipping and the total due.",
              "How to pay: bank details, a payment link or accepted methods.",
            ],
          },
        ],
      },
      {
        h: "Invoice, quote, receipt or proforma?",
        body: [
          {
            table: {
              columns: ["Document", "When to use it"],
              rows: [
                ["Quote / estimate", "Before work starts, to propose a price. Not a request for payment."],
                ["Proforma invoice", "A preliminary invoice for approval, prepayment or customs, before the final invoice."],
                ["Invoice", "After delivery, to request payment by a due date."],
                ["Receipt", "After payment, as proof that it was paid."],
                ["Purchase order", "Sent by a buyer to a supplier to order goods."],
              ],
            },
          },
        ],
      },
      {
        h: "Working out tax",
        body: [
          "Each line can carry its own tax rate, and the invoice shows a subtotal for each rate, which is how VAT and GST invoices usually need to be laid out. To check a figure or work backwards from a tax-inclusive price, use the GST Calculator or VAT Calculator; for a quick discount or markup, the Percentage Calculator.",
        ],
      },
    ],
    faq: [
      { q: "Is this invoice generator really free?", a: "Yes: unlimited invoices, no account, no watermark and no paid upgrade." },
      { q: "Can I add my logo?", a: "Yes. Add a PNG or JPG logo; it's embedded in the PDF." },
      { q: "Can I save my invoice and edit it later?", a: "Your details and drafts can be remembered in this browser, or saved as a .json file that you open again later. Save one as a template for repeat clients." },
      { q: "Which currencies are supported?", a: "More than 160, with local number formatting. Symbols outside the PDF standard character set, such as ₹, are shown as their ISO code (INR) so they always print correctly." },
      { q: "Can I write the invoice in Hindi, Chinese or another script?", a: "Not fully. The PDF uses standard fonts that cover Latin-1, so other scripts are replaced and flagged before you download." },
      { q: "Can I edit the PDF after downloading?", a: "Yes. Make changes in the generator and download again, or add notes and a signature to the PDF with the PDF Editor." },
    ],
  },

  "typing-test": {
    title: "Typing Speed Test: Check Your WPM and Accuracy",
    description: "Free typing test: measure your words per minute and accuracy in 15, 30, 60 or 120 seconds, or type a full quote. Add punctuation and numbers for a challenge.",
    intro: [
      "Click the text and start typing: the timer starts with your first key. Correct letters turn white and mistakes red, and at the end you get your net WPM, raw WPM, accuracy (including mistakes you fixed) and a per-second speed chart that shows where you slowed down.",
      "Choose a 15, 30, 60 or 120 second test, or type a complete quote. Turn on punctuation and numbers for a harder, more realistic test. Press Tab to restart with new words, or Retry to type the same text again.",
    ],
    steps: [
      "Pick a mode and length, and choose whether to include punctuation and numbers.",
      "Click the text and type. The timer starts on the first keystroke.",
      "Read your WPM, accuracy and speed chart. Press Tab for a new test.",
    ],
    sections: [
      {
        h: "How WPM is calculated",
        body: [
          "Typing speed counts a \"word\" as 5 characters, including spaces, so long and short words are treated fairly. Raw WPM counts everything you typed; net WPM counts only correct characters:",
          { code: "Raw WPM = (all characters typed ÷ 5) ÷ minutes\nNet WPM = (correct characters ÷ 5) ÷ minutes\nAccuracy = correct keystrokes ÷ total keystrokes" },
          "Example: 250 correct characters in 60 seconds is 50 net WPM.",
        ],
      },
      {
        h: "What is a good typing speed?",
        body: [
          {
            table: {
              columns: ["WPM", "Level"],
              rows: [
                ["Under 30", "Beginner or hunt-and-peck"],
                ["30–40", "Typical casual typist"],
                ["40–60", "Average to good; enough for most office jobs"],
                ["60–80", "Fast; touch typist"],
                ["80–100", "Very fast"],
                ["100+", "Exceptional; competitive typists"],
              ],
            },
          },
          "Data-entry and transcription jobs often ask for 40–60 WPM with 95% accuracy or better. Accuracy matters more than raw speed: fixing errors costs more time than typing slightly slower.",
        ],
      },
      {
        h: "How to type faster",
        body: [
          {
            list: [
              "Learn touch typing: keep your fingers on the home row (ASDF JKL;) and don't look at the keys.",
              "Aim for 97%+ accuracy first; speed follows.",
              "Practise 10–15 minutes a day rather than one long session.",
              "Use the speed chart to find where you hesitate, often on punctuation and numbers, and practise those modes.",
              "If keys seem to miss or double, check them with the Keyboard Tester; for raw reflexes rather than typing, try the Reaction Time Test.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is the average typing speed?", a: "Around 40 WPM for adults. Professional typists usually reach 65–75 WPM." },
      { q: "Is a 1-minute test enough?", a: "It's the standard for job requirements and comparing scores. Run several and use the average; 15-second tests overstate speed because you don't tire." },
      { q: "Why is my net WPM lower than my raw WPM?", a: "Raw WPM counts every character you typed; net WPM drops the incorrect ones. A big gap means you're trading accuracy for speed." },
      { q: "Does it count corrected mistakes?", a: "Yes. Accuracy includes errors you went back and fixed, so it reflects how cleanly you actually typed." },
      { q: "Does it work on a phone?", a: "Yes, but scores on a touchscreen are much lower than on a physical keyboard, so they aren't comparable." },
    ],
  },
};
