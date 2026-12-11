import type { Guide } from "./types";

/** Batch 29. */
export const TOP_GUIDES_29: Record<string, Guide> = {
  "savings-goal-calculator": {
    title: "Savings Goal Calculator: How Much Per Month?",
    description: "Find how much to save each month to reach a savings goal by a date, counting what you've already saved and the interest it earns. Formula and examples.",
    intro: [
      "Enter your goal, what you've already saved, the yearly return you expect and how many years you have, and see how much to put aside each month. You also see what your current savings will grow to and how much you'll contribute in total.",
      "To reach 20,000 in 3 years with 2,000 already saved at 4% a year, save about 464.77 a month: your 2,000 grows to about 2,254.54, and you contribute about 16,732; interest makes up the rest.",
    ],
    steps: ["Enter the goal and what you've saved so far.", "Enter the expected yearly return (0 for a plain account) and the years.", "Read the monthly amount."],
    sections: [
      {
        h: "How it's calculated",
        body: [
          { code: "Current savings grow to: S × (1 + r)^n\nStill needed: goal − that\nMonthly saving: needed × r ÷ ((1 + r)^n − 1)\n\nr = yearly return ÷ 12, n = months" },
          "With a 0% return it's simply what's still needed divided by the months.",
        ],
      },
      {
        h: "Common goals",
        body: [
          {
            table: {
              columns: ["Goal", "Typical horizon", "Where to keep it"],
              rows: [
                ["Emergency fund (3–6 months of costs)", "6–24 months", "Easy-access savings"],
                ["Holiday or wedding", "1–2 years", "Savings account"],
                ["House deposit", "3–7 years", "High-interest savings or low-risk investments"],
                ["New car", "2–4 years", "Savings"],
              ],
            },
          },
          "For growth over time without a target, use the Compound Interest Calculator. To see what a deposit might cost each month once you buy, the Mortgage Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How much should I save each month?", a: "Enough to hit your goal on time: enter it here. A common budgeting rule puts 20% of take-home pay toward savings and debt." },
      { q: "What return should I enter?", a: "Your savings account's rate for cash; a cautious figure (3–5%) for investments. Use 0 to plan conservatively." },
      { q: "Does it account for inflation?", a: "No. To keep the goal's buying power, raise the goal using the Inflation Calculator first." },
      { q: "What if I already have more than enough?", a: "The monthly amount shows 0: your savings will reach the goal on their own at that return." },
      { q: "Is this financial advice?", a: "No, it's an estimate for planning." },
    ],
  },

  "depreciation-calculator": {
    title: "Depreciation Calculator: Straight-Line, DDB",
    description: "Build a depreciation schedule by straight-line, double-declining balance or sum-of-years' digits: yearly depreciation and book value, with formulas.",
    intro: [
      "Enter the asset's cost, its salvage (residual) value and useful life, choose a method, and get a year-by-year schedule of depreciation and remaining book value. For a 10,000 asset with a 1,000 salvage value over 5 years, straight-line depreciation is 1,800 a year.",
      "Three methods are supported: straight-line, double-declining balance and sum-of-years' digits.",
    ],
    steps: ["Enter cost, salvage value and useful life in years.", "Choose the method.", "Read the schedule: depreciation and book value each year."],
    sections: [
      {
        h: "The three methods compared",
        body: [
          {
            table: {
              caption: "Cost 10,000, salvage 1,000, 5 years",
              columns: ["Year", "Straight-line", "Double-declining", "Sum-of-years' digits"],
              rows: [
                [1, "1,800", "4,000", "3,000"],
                [2, "1,800", "2,400", "2,400"],
                [3, "1,800", "1,440", "1,800"],
                [4, "1,800", "864", "1,200"],
                [5, "1,800", "296", "600"],
              ],
            },
          },
          "All three depreciate the same total (9,000) and end at the salvage value; they differ in timing. Accelerated methods (double-declining, sum-of-years) front-load the expense, matching assets like vehicles and computers that lose value fastest early on.",
        ],
      },
      {
        h: "Formulas",
        body: [
          { code: "Straight-line:       (cost − salvage) ÷ life\nDouble-declining:    book value × 2 ÷ life  (never below salvage)\nSum-of-years' digits: (cost − salvage) × remaining life ÷ (1 + 2 + … + life)" },
          "Tax depreciation (such as US MACRS or UK capital allowances) follows its own rules and tables; this calculator shows accounting methods. To judge whether an asset paid off, use the ROI Calculator; to see how much of a loan for it remains, the Loan Payoff Calculator; and to compare a replacement price in future money, the Inflation Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is straight-line depreciation?", a: "Spreading the cost minus salvage evenly over the useful life: the same expense every year." },
      { q: "What is salvage value?", a: "What you expect the asset to be worth at the end of its useful life. It isn't depreciated." },
      { q: "Which method should I use?", a: "Straight-line is the simplest and most common. Accelerated methods suit assets that lose value quickly; follow your accounting policy or tax rules." },
      { q: "How do I calculate car depreciation?", a: "For a value estimate, try double-declining over 5–8 years. Real resale values depend on the market." },
      { q: "How do I do this in Excel?", a: "=SLN(cost, salvage, life), =DDB(cost, salvage, life, period) and =SYD(cost, salvage, life, period)." },
    ],
  },

  "electricity-cost-calculator": {
    title: "Electricity Cost Calculator: Appliance Running Cost",
    description: "Work out what an appliance costs to run per day, month and year from its watts, hours of use and your price per kWh. With typical wattages for common devices.",
    intro: [
      "Enter a device's power in watts, how many hours a day it runs and your electricity price per kWh, and see the cost per day (with the kWh used), per month and per year. A 1,500 W heater used 2 hours a day at 0.28 per kWh uses 3 kWh a day: 0.84 a day, 25.20 a month and 306.60 a year.",
    ],
    steps: ["Enter the power in watts (from the label or a plug-in meter).", "Enter hours of use per day.", "Enter your price per kWh from your bill, and read the costs."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "kWh per day = watts × hours ÷ 1000\nCost per day = kWh × price per kWh\nPer month = per day × 30;  per year = per day × 365" },
          "The label often shows the maximum draw; many devices use less most of the time (fridges cycle on and off, TVs vary with brightness). A plug-in energy meter gives the real figure.",
        ],
      },
      {
        h: "Typical wattages",
        body: [
          {
            table: {
              columns: ["Device", "Typical power"],
              rows: [
                ["LED bulb", "5–10 W"],
                ["Wi-Fi router", "5–15 W"],
                ["Laptop", "30–65 W"],
                ["TV (LED, 50\")", "60–120 W"],
                ["Gaming PC under load", "300–600 W"],
                ["Fridge-freezer (average)", "30–60 W"],
                ["Electric kettle", "2,000–3,000 W"],
                ["Space heater", "1,000–2,000 W"],
                ["Window air conditioner", "500–1,500 W"],
                ["EV charging (home, 7 kW)", "7,000 W"],
              ],
            },
          },
          "Comparing with petrol for a trip? The Fuel Cost Calculator works out fuel costs. To convert kW to BTU/h or horsepower, the Power Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate the cost of running an appliance?", a: "Multiply watts by hours and divide by 1,000 for kWh, then multiply by your price per kWh." },
      { q: "What is a kWh?", a: "A kilowatt-hour: 1,000 watts for one hour. It's the unit on your electricity bill." },
      { q: "Where do I find my price per kWh?", a: "On your electricity bill or tariff, often listed as the unit rate. Ignore the daily standing charge, which you pay regardless." },
      { q: "How much does it cost to leave a device on standby?", a: "Enter its standby wattage (often 0.5–5 W) and 24 hours. 5 W around the clock is about 44 kWh a year." },
      { q: "How much does it cost to charge an electric car?", a: "Multiply the kWh added (for example 40 kWh) by your price per kWh. Charging losses add roughly 10%." },
    ],
  },

  "factorial-calculator": {
    title: "Factorial Calculator: Exact n! up to 20,000",
    description: "Calculate exact factorials n! for any whole number up to 20,000, with the digit count and trailing zeros. Uses big-integer maths, so every digit is correct.",
    intro: [
      "Enter a whole number n and get n! (n factorial): the product of every whole number from 1 to n. 5! = 120, and 20! = 2,432,902,008,176,640,000. Results are exact to every digit using big-integer arithmetic, up to 20,000!, which has over 77,000 digits.",
      "You also get the number of digits and the number of trailing zeros, and the full number to copy.",
    ],
    steps: ["Enter n (0 to 20,000).", "Read n!, its digit count and trailing zeros.", "Copy the full result."],
    sections: [
      {
        h: "Factorials to know",
        body: [
          {
            table: {
              columns: ["n", "n!", "n", "n!"],
              rows: [
                [0, "1", 6, "720"],
                [1, "1", 7, "5,040"],
                [2, "2", 8, "40,320"],
                [3, "6", 9, "362,880"],
                [4, "24", 10, "3,628,800"],
                [5, "120", 12, "479,001,600"],
              ],
            },
          },
          "0! = 1 by definition: there's exactly one way to arrange nothing. 52! (the number of orders of a deck of cards) is about 8.07 × 10⁶⁷.",
        ],
      },
      {
        h: "Where factorials are used",
        body: [
          "They count arrangements: 5 books can be ordered in 5! = 120 ways. Choosing subsets uses them too, in the Combination Calculator (nCr) and Permutation Calculator (nPr). Trailing zeros come from factors of 10 (each a 2 × 5), so 100! ends in 24 zeros.",
          { code: "Excel: =FACT(20)  (exact only up to about 20!)\nPython: math.factorial(100)  (exact)" },
        ],
      },
    ],
    faq: [
      { q: "What is 10 factorial?", a: "3,628,800." },
      { q: "Why is 0! equal to 1?", a: "It keeps formulas consistent (n! = n × (n − 1)!), and there's one way to arrange zero items." },
      { q: "Can I calculate the factorial of a decimal?", a: "Not here; factorials are for whole numbers. The gamma function extends them to decimals, and the Scientific Calculator's ! works on non-integers via gamma." },
      { q: "How many trailing zeros does 100! have?", a: "24." },
      { q: "Why does Excel show 21! wrong?", a: "Excel uses 15-digit floating point, so large factorials lose their last digits. This calculator is exact." },
    ],
  },

  "permutation-calculator": {
    title: "Permutation Calculator (nPr): Ordered Arrangements",
    description: "Calculate permutations nPr: the number of ordered arrangements of r items from n, plus arrangements with repetition (nʳ). Exact results, with examples.",
    intro: [
      "Enter n (how many items there are) and r (how many you arrange) and get nPr, the number of ordered arrangements, plus the count with repetition allowed (nʳ). Awarding gold, silver and bronze among 10 runners can happen in 10P3 = 720 ways; a 4-digit code with repeats has 10⁴ = 10,000 possibilities.",
      "Results are exact, however large, using big-integer maths.",
    ],
    steps: ["Enter n, the total items.", "Enter r, how many are arranged.", "Read nPr and the count with repetition."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "nPr = n! ÷ (n − r)! = n × (n − 1) × … × (n − r + 1)\nWith repetition: nʳ\n\n10P3 = 10 × 9 × 8 = 720" },
          "Permutations count orders, so A-B-C and C-B-A are different. If order doesn't matter, divide by r! to get combinations: 720 ÷ 3! = 120 = 10C3, which the Combination Calculator (nCr) gives directly.",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Question", "Calculation", "Answer"],
              rows: [
                ["Ways to seat 5 people in 5 chairs", "5P5 = 5!", "120"],
                ["President, VP and treasurer from 12 members", "12P3", "1,320"],
                ["4-letter codes from 26 letters, no repeats", "26P4", "358,800"],
                ["4-letter codes with repeats", "26⁴", "456,976"],
              ],
            },
          },
          "For n! itself, use the Factorial Calculator; to turn counts into odds, the Probability Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What's the difference between permutations and combinations?", a: "Permutations count arrangements where order matters; combinations count groups where it doesn't." },
      { q: "What does nPr mean?", a: "The number of ways to arrange r items chosen from n, in order. Also written P(n, r)." },
      { q: "How do I calculate permutations in Excel?", a: "=PERMUT(10, 3) returns 720; =PERMUTATIONA(10, 3) allows repetition (1,000)." },
      { q: "How many ways can I arrange the letters of a word?", a: "n! if all letters differ. With repeated letters divide by each repeat's factorial: BOOK = 4! ÷ 2! = 12." },
      { q: "Can r be larger than n?", a: "Not without repetition. With repetition (nʳ), yes." },
    ],
  },

  "random-string-generator": {
    title: "Random String Generator: Tokens, IDs, Keys",
    description: "Generate secure random strings: alphanumeric, hex, Base64URL, letters, digits or your own characters, up to 1,000 at a time. For tokens and test data.",
    intro: [
      "Choose a length, a character set (letters and digits, hex, Base64URL, letters only, digits only, or your own characters) and how many strings you need, and get them one per line. Every character is drawn with your browser's cryptographically secure random generator, so the strings are suitable for API keys, tokens, invite codes and test data.",
      "Lengths up to 4,096 characters and up to 1,000 strings at once. Nothing is sent or stored.",
    ],
    steps: ["Set the length and the character set (or type custom characters).", "Set how many strings.", "Generate and copy."],
    sections: [
      {
        h: "How long should it be?",
        body: [
          {
            table: {
              columns: ["Character set", "Bits per character", "Length for 128 bits"],
              rows: [
                ["Digits (0–9)", "3.32", "39"],
                ["Hex (0–9, a–f)", "4", "32"],
                ["Letters (A–Z, a–z)", "5.70", "23"],
                ["Alphanumeric (62)", "5.95", "22"],
                ["Base64URL (64)", "6", "22"],
              ],
            },
          },
          "128 bits is a common target for secret tokens; 64 bits is plenty for non-secret IDs that just need to be unique.",
        ],
      },
      {
        h: "Which tool for which job",
        body: [
          {
            list: [
              "Passwords people type: the Password Generator, with symbols and readability options.",
              "Short URL-safe IDs: the Nano ID Generator.",
              "Database keys: the UUID Generator (v7 sorts by time).",
              "Codes without look-alike characters: use Custom with something like ABCDEFGHJKMNPQRSTUVWXYZ23456789.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Are these strings secure enough for API keys?", a: "Yes, they come from crypto.getRandomValues. Use at least 22 alphanumeric or 32 hex characters for secrets." },
      { q: "Can I use my own characters?", a: "Yes. Choose Custom and type the characters to pick from." },
      { q: "Can strings repeat?", a: "Each is independent; with reasonable lengths, duplicates are vanishingly unlikely." },
      { q: "How do I generate a random string in code?", a: "Python: secrets.token_urlsafe(16). Node: crypto.randomBytes(16).toString('hex')." },
      { q: "Are the strings stored?", a: "No, they're generated in your browser only." },
    ],
  },
};
