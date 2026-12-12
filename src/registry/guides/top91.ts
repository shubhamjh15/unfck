import type { Guide } from "./types";

/** Batch 91 (all results are real calculator outputs). */
export const TOP_GUIDES_91: Record<string, Guide> = {
  "grade-calculator": {
    title: "Final Grade Calculator: What Do I Need on the Final?",
    description: "Find the score you need on your final exam to reach a target course grade, from your current grade and the final's weight, and when it's out of reach.",
    intro: [
      "Finals week question number one: “What do I need on the exam to get an A?” The answer depends on your current grade and how much the final counts. Many students guess wrong in both directions.",
      "Enter your current grade (%), the final grade you want (%), and the final exam's weight (%). You get the exact exam score you need, and a clear note if it's above 100%, meaning the target can't be reached with the final alone.",
    ],
    steps: ["Enter your current grade (before the final), such as 82%.", "Enter your target course grade, such as 90%.", "Enter the final's weight, such as 30%.", "Read the score you need."],
    sections: [
      {
        h: "The formula, with examples (real output)",
        body: [
          { code: "needed = (target − current × (1 − weight)) ÷ weight\n\ncurrent 85%, target 80%, final weight 25%:\n(80 − 85 × 0.75) ÷ 0.25 = (80 − 63.75) ÷ 0.25 = 65%" },
          {
            table: {
              columns: ["Current", "Target", "Final weight", "You need"],
              rows: [["85%", "80%", "25%", "65%"], ["82%", "90%", "30%", "108.7%: not reachable with the final alone"], ["70%", "90%", "20%", "170%: not reachable"]],
            },
          },
          "Heavier finals give you more room to move: at 50% weight, each exam point moves your grade by half a point. If the number is above 100%, look for extra credit, a curve, or a lower target. If it's low or negative, you've effectively secured the target already.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**“Current grade” means the weighted grade on everything except the final**, as your course portal shows it, not a simple average of assignments.",
              "**Letter-grade targets:** use your syllabus cutoffs, such as 89.5% or 90% for an A.",
              "**Points-based courses:** grade = earned ÷ possible. Treat the final's possible points ÷ the total points as its weight.",
            ],
          },
          "For your overall GPA, use the GPA Calculator. For weighted averages of several components, use the Weighted Average Calculator. For quick percentages, use the Percentage Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate what I need on my final?", a: "needed = (target − current × (1 − weight)) ÷ weight, with the weight as a decimal. For example, with 85% current, an 80% target and a 25% final: (80 − 63.75) ÷ 0.25 = 65%." },
      { q: "What if the result is over 100%?", a: "You can't reach the target with the final alone. Check for extra credit, dropped scores or curves, or choose a lower target." },
      { q: "What if the result is negative?", a: "You'll reach the target even with 0 on the final. Check your syllabus for minimum exam requirements, though." },
      { q: "Is my current grade the average of my assignments?", a: "Use the weighted grade your course shows before the final, which accounts for category weights such as homework and midterms." },
      { q: "How much does a 20% final affect my grade?", a: "Each point on the final moves your course grade by 0.2 points. Scoring 50 points below your current grade lowers your grade by 10 points." },
      { q: "Can I use it for points-based classes?", a: "Yes. Convert to percentages: current = points earned ÷ points possible so far, and the final's weight = final points ÷ total course points." },
    ],
  },

  "fraction-to-decimal": {
    title: "Fraction to Decimal Converter (Repeating Digits)",
    description: "Convert a fraction to a decimal and see exactly which digits repeat: 1/7 = 0.(142857), 2/3 = 0.(6), 3/8 = 0.375. Mixed numbers and negatives supported.",
    intro: [
      "Most calculators show 1/7 as 0.142857142857 and stop, hiding the pattern. This converter shows the exact decimal, with the repeating part in parentheses: 0.(142857). Useful for homework, recipes, measurements and understanding why some fractions never end.",
      "Enter a fraction (3/8), a mixed number (1 1/4) or a negative fraction (-5/6). You get the exact decimal with its repeating block, and a 14-digit rounded value.",
    ],
    steps: ["Type the fraction: 1/7, 1 1/4 or -5/6.", "Read the exact decimal; the digits in parentheses repeat forever.", "Use the rounded value if you need a fixed number of digits."],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Fraction", "Exact decimal", "Rounded"],
              rows: [["3/8", "0.375", "0.375"], ["1 1/4", "1.25", "1.25"], ["2/3", "0.(6)", "0.66666666666667"], ["1/7", "0.(142857)", "0.14285714285714"], ["-5/6", "-0.8(3)", "-0.83333333333333"], ["22/7", "3.(142857)", "3.1428571428571"]],
            },
          },
          "Notation: 0.8(3) means 0.8333…; only the 3 repeats. In textbooks the repeating part may be written with a bar over it (vinculum) or dots above the first and last repeating digits.",
        ],
      },
      {
        h: "When does a fraction terminate?",
        body: [
          "Simplify the fraction first. If the denominator's only prime factors are 2 and 5, the decimal ends (3/8, 7/20, 1/40). Any other prime factor (3, 7, 11…) makes it repeat. The repeating block for 1/n can be up to n − 1 digits long: 1/7 repeats every 6 digits, 1/17 every 16.",
          "For the reverse, including repeating decimals, use Decimal to Fraction. To reduce a fraction, use the Fraction Simplifier. For arithmetic with fractions, use the Fraction Calculator. Use an ASCII hyphen for negatives (-5/6).",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a fraction to a decimal?", a: "Divide the top number by the bottom: 3 ÷ 8 = 0.375. This tool also shows which digits repeat, such as 1/3 = 0.(3)." },
      { q: "What is 1/7 as a decimal?", a: "0.142857142857… The block 142857 repeats forever, written 0.(142857)." },
      { q: "What is 2/3 as a decimal?", a: "0.666…, written 0.(6), about 0.67 to two decimal places." },
      { q: "How do I convert a mixed number to a decimal?", a: "Enter it with a space, like 2 3/4. The whole number plus the fraction gives 2.75." },
      { q: "Why do some fractions repeat forever?", a: "In simplest form, if the denominator has any prime factor other than 2 or 5, the division never ends, and the remainders cycle, so the digits repeat." },
      { q: "What is 3/8 as a decimal?", a: "0.375, a terminating decimal, because 8 = 2³." },
    ],
  },

  "binary-to-decimal": {
    title: "Binary to Decimal Converter (Exact, Any Length)",
    description: "Convert binary numbers to decimal instantly: 101010 = 42, 11111111 = 255. Exact for any length using big-integer maths. With the method step by step.",
    intro: [
      "Binary is how computers store numbers: only 0s and 1s. Converting to everyday decimal comes up in computer science classes, networking (subnet masks), electronics, permissions and debugging.",
      "Enter a binary number and get its decimal value instantly. Arbitrarily long numbers are converted exactly with BigInt, so 64-bit values and beyond don't lose precision as they would in a normal calculator.",
    ],
    steps: ["Enter the binary number, such as 101010.", "Read the decimal value."],
    sections: [
      {
        h: "How it works (real output)",
        body: [
          "Each digit is worth a power of two, from 2⁰ = 1 on the right. Add the powers where there's a 1:",
          { code: "101010\n= 1×32 + 0×16 + 1×8 + 0×4 + 1×2 + 0×1\n= 32 + 8 + 2\n= 42" },
          {
            table: {
              columns: ["Binary", "Decimal"],
              rows: [["1", "1"], ["1010", "10"], ["101010", "42"], ["11111111", "255 (one byte, all ones)"], ["10000000000", "1024"]],
            },
          },
          "Quick check: n ones in a row equal 2ⁿ − 1 (eight ones = 255).",
        ],
      },
      {
        h: "Related conversions",
        body: [
          "For the reverse, use Decimal to Binary. For hexadecimal, use Binary to Hex. For any base from 2 to 36, use the Number Base Converter. To decode binary that represents text (01001000 → H), use Binary to Text.",
          { code: "// JavaScript\nparseInt(\"101010\", 2)          // 42\nBigInt(\"0b\" + bits)             // any length\n\n# Python\nint(\"101010\", 2)                 # 42" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert binary to decimal?", a: "Multiply each digit by its power of two (1, 2, 4, 8… from the right) and add them up. 1011 = 8 + 2 + 1 = 11. Or enter it here." },
      { q: "What is 101010 in decimal?", a: "42." },
      { q: "What is 11111111 in decimal?", a: "255, the largest value of one byte." },
      { q: "Can it convert very long binary numbers?", a: "Yes. It uses BigInt, so 64-bit, 128-bit and longer values convert exactly." },
      { q: "How do I convert binary to decimal in Python?", a: "int(\"101010\", 2) returns 42." },
      { q: "Is binary text the same as a binary number?", a: "No. Binary text is bytes that encode characters (01001000 = H). Use Binary to Text for that." },
    ],
  },

  "hex-to-decimal": {
    title: "Hex to Decimal Converter (Exact, Any Length)",
    description: "Convert hexadecimal to decimal instantly: FF = 255, 0x1F4 = 500. Exact for huge values with big-integer maths. 0x prefixes accepted, with the method explained.",
    intro: [
      "Hexadecimal (base 16) is everywhere in computing: colour codes, memory addresses, error codes, MAC addresses, hashes and byte values. Converting to decimal helps when reading logs, debugging or doing homework.",
      "Enter a hex number, with or without 0x, upper or lower case, and get the decimal value instantly. Long values are exact thanks to BigInt.",
    ],
    steps: ["Enter the hex number: FF, 0x1F4 or deadbeef.", "Read the decimal value."],
    sections: [
      {
        h: "How it works (real output)",
        body: [
          "Hex digits run 0–9 then A–F (10–15). Each position is a power of 16:",
          { code: "0x1F4\n= 1×256 + 15×16 + 4×1\n= 256 + 240 + 4\n= 500" },
          {
            table: {
              columns: ["Hex", "Decimal"],
              rows: [["F", "15"], ["FF", "255"], ["100", "256"], ["0x1F4", "500"], ["FFFF", "65,535"], ["DEADBEEFCAFEBABE1234", "1,051,570,404,360,395,033,547,316 (exact)"]],
            },
          },
        ],
      },
      {
        h: "Related",
        body: [
          "For the reverse, use Decimal to Hex. For binary, use Hex to Binary. For any base, use the Number Base Converter. A hex colour like #FF8800 is three separate bytes; use HEX to RGB for that. For hex bytes that encode text, use Hex to Text.",
          { code: "// JavaScript\nparseInt(\"1F4\", 16)            // 500\nBigInt(\"0x\" + hex)              // any length\n\n# Python\nint(\"1F4\", 16)                  # 500\n\n' Excel\n=HEX2DEC(\"1F4\")                 ' up to 10 hex digits" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert hex to decimal?", a: "Multiply each digit by its power of 16 and add them up (A = 10 … F = 15). 2F = 2×16 + 15 = 47. Or enter it here." },
      { q: "What is FF in decimal?", a: "255." },
      { q: "Does it accept 0x?", a: "Yes. 0x1F4 and 1F4 both give 500, and letters can be upper or lower case." },
      { q: "How do I convert hex to decimal in Excel?", a: "=HEX2DEC(\"1F4\"). It handles up to 10 hex digits; use this tool for longer values." },
      { q: "Can it handle very large hex numbers?", a: "Yes. BigInt keeps every digit exact, even for 128-bit or longer values." },
      { q: "How do I convert a hex colour to RGB?", a: "Each pair is one channel: #FF8800 = 255, 136, 0. HEX to RGB does it in one step." },
    ],
  },

  "octal-to-decimal": {
    title: "Octal to Decimal Converter (chmod & More)",
    description: "Convert octal (base 8) numbers to decimal: 755 = 493, 777 = 511. Exact for any length. With Unix permission (chmod) octal explained digit by digit.",
    intro: [
      "Octal (base 8, digits 0–7) is best known from Unix file permissions (chmod 755), and also appears in old computing systems, escape sequences (\\101) and some programming literals (0o755).",
      "Enter an octal number and get its decimal value instantly, exactly, at any length.",
    ],
    steps: ["Enter the octal number, such as 755.", "Read the decimal value."],
    sections: [
      {
        h: "How it works (real output)",
        body: [
          { code: "755 (octal)\n= 7×64 + 5×8 + 5×1\n= 448 + 40 + 5\n= 493" },
          {
            table: {
              columns: ["Octal", "Decimal"],
              rows: [["7", "7"], ["10", "8"], ["644", "420"], ["755", "493"], ["777", "511"]],
            },
          },
        ],
      },
      {
        h: "Octal in chmod permissions",
        body: [
          "In chmod, each octal digit is a set of three permission bits (owner, group, others): read = 4, write = 2, execute = 1.",
          {
            table: {
              columns: ["Digit", "Bits", "Permissions"],
              rows: [["7", "111", "rwx"], ["6", "110", "rw-"], ["5", "101", "r-x"], ["4", "100", "r--"], ["0", "000", "---"]],
            },
          },
          "So 755 is rwxr-xr-x (owner full, everyone else read and execute) and 644 is rw-r--r--. The decimal value (493) is rarely needed for permissions, but APIs such as Node's fs.chmod take the number, so write 0o755 there. For the reverse, use Decimal to Octal. For other bases, use the Number Base Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert octal to decimal?", a: "Multiply each digit by its power of 8 (1, 8, 64, 512…) and add them. 755 = 7×64 + 5×8 + 5 = 493." },
      { q: "What is 777 octal in decimal?", a: "511." },
      { q: "What does chmod 755 mean?", a: "Owner: read, write, execute (7); group and others: read and execute (5). It's written rwxr-xr-x." },
      { q: "Can octal numbers contain 8 or 9?", a: "No. Octal digits are 0–7 only; 8 is written as 10." },
      { q: "How do I write octal in code?", a: "JavaScript and Python use the 0o prefix (0o755). In C, a leading 0 (0755) means octal, a common source of bugs." },
      { q: "How do I convert octal to decimal in Python?", a: "int(\"755\", 8) returns 493." },
    ],
  },

  "hex-to-binary": {
    title: "Hex to Binary Converter (Nibble by Nibble)",
    description: "Convert hexadecimal to binary instantly: FF = 11111111. Each hex digit maps to 4 bits. Exact for any length, with the full 0–F lookup table.",
    intro: [
      "Hex is compact; binary shows the actual bits. Converting is common for bitmasks, flags, network masks, register values in electronics, and computer science homework.",
      "Enter a hex number and get its binary form instantly, exactly, at any length. 0x prefixes and lower-case letters are fine.",
    ],
    steps: ["Enter the hex value, such as FF or 0x3C.", "Read the binary."],
    sections: [
      {
        h: "The 4-bit lookup table",
        body: [
          "Each hex digit is exactly four bits (a nibble), so you can convert digit by digit:",
          {
            table: {
              columns: ["Hex", "Binary", "Hex", "Binary"],
              rows: [["0", "0000", "8", "1000"], ["1", "0001", "9", "1001"], ["2", "0010", "A", "1010"], ["3", "0011", "B", "1011"], ["4", "0100", "C", "1100"], ["5", "0101", "D", "1101"], ["6", "0110", "E", "1110"], ["7", "0111", "F", "1111"]],
            },
          },
          { code: "0x3C → 3 = 0011, C = 1100 → 00111100 → 111100\nFF   → 1111 1111       → 11111111   (real output)" },
          "Leading zeros are dropped in the result (111100). Pad to a multiple of 4 or 8 yourself if you need fixed-width bytes.",
        ],
      },
      {
        h: "Related",
        body: [
          "For the reverse, use Binary to Hex. For decimal, use Hex to Decimal. For any base, use the Number Base Converter.",
          { code: "// JavaScript\nparseInt(\"3C\", 16).toString(2)         // \"111100\"\nBigInt(\"0x\" + hex).toString(2)         // any length\n\n# Python\nbin(int(\"3C\", 16))[2:]                  # '111100'\nformat(int(\"3C\", 16), \"08b\")            # '00111100'" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert hex to binary?", a: "Replace each hex digit with its 4-bit pattern: A = 1010, F = 1111, 3 = 0011. 0xA3 = 1010 0011. Or enter it here." },
      { q: "What is FF in binary?", a: "11111111, eight ones: one full byte." },
      { q: "Why are some leading zeros missing?", a: "The result is the number itself, without padding: 0x0F is 1111. Pad to 8 bits (00001111) if you need a full byte." },
      { q: "How many bits is one hex digit?", a: "Four bits, called a nibble. Two hex digits make one byte." },
      { q: "Can it convert very long hex strings?", a: "Yes. BigInt handles any length exactly." },
      { q: "How do I convert hex to binary in Python?", a: "bin(int(\"3C\", 16)) gives '0b111100'. Use format(int(h, 16), \"08b\") for zero-padding." },
    ],
  },

  "words-to-number": {
    title: "Words to Number Converter (Text to Digits)",
    description: "Convert numbers in words into digits: “two million three hundred thousand” → 2300000. Handles “and”, negatives, years like “nineteen eighty-four”, lakh, crore.",
    intro: [
      "Numbers written in words turn up in cheques, contracts, transcripts, voice dictation, invoices and data entry. Turning them back into digits by hand is slow and error-prone with big values.",
      "Type the number in words and get the digits. “And”, hyphens and commas are handled, “minus” or “negative” make it negative, and year-style phrasing (“nineteen eighty-four” → 1984) works. Indian lakh and crore are supported, and large values are exact. Put several numbers on separate lines to convert them all.",
    ],
    steps: ["Type or paste the number in words.", "Read the digits.", "For several numbers, put each on its own line."],
    sections: [
      {
        h: "Examples (real output)",
        body: [
          {
            table: {
              columns: ["Words", "Number"],
              rows: [
                ["two million three hundred thousand", "2,300,000"],
                ["one hundred and twenty-five", "125"],
                ["seven hundred thousand and one", "700,001"],
                ["nineteen eighty-four", "1984"],
                ["twenty twenty-six", "2026"],
                ["minus forty", "-40"],
                ["three crore twenty lakh", "32,000,000"],
                ["eleven hundred", "1,100"],
              ],
            },
          },
          "Supported scales: hundred, thousand, million, billion, trillion, quadrillion, lakh (lac) and crore. Decimals (“three point one four”), fractions and phrases like “a dozen” aren't supported; you'll get a message naming the word it didn't understand.",
        ],
      },
      {
        h: "Related",
        body: [
          "To go the other way, for writing cheques or legal documents, use Number to Words. To read Roman numerals, use the Roman Numeral Converter.",
          { code: "# Python\npip install word2number\nfrom word2number import w2n; w2n.word_to_num(\"two million three hundred thousand\")" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert words to numbers?", a: "Type the number in words here, such as “four thousand two hundred and six”, and read the digits: 4206." },
      { q: "Does it understand “and” and hyphens?", a: "Yes. “one hundred and twenty-five” and “one hundred twenty five” both give 125." },
      { q: "Can it convert years?", a: "Yes. “nineteen eighty-four” gives 1984 and “twenty twenty-six” gives 2026." },
      { q: "Does it support lakh and crore?", a: "Yes. “five lakh” is 500,000 and “two crore” is 20,000,000." },
      { q: "Can I convert several numbers at once?", a: "Yes. Put each on its own line, and each line is converted separately." },
      { q: "Does it handle decimals?", a: "Not yet. Words like “point” aren't supported. Convert the whole part, and type the decimals yourself." },
    ],
  },

  "percent-error-calculator": {
    title: "Percent Error Calculator (Measured vs Actual)",
    description: "Calculate percent error: |measured − actual| ÷ |actual| × 100. 9.6 vs 9.81 gives 2.14%. Shows the absolute error, for lab reports, experiments and estimates.",
    intro: [
      "Percent error measures how far an experimental or estimated value is from the accepted (true) value, as a percentage of the true value. It's a staple of physics and chemistry lab reports, and useful for checking estimates and measurements.",
      "Enter the measured value and the actual (accepted) value, and get the percent error plus the absolute error.",
    ],
    steps: ["Enter your measured or experimental value.", "Enter the actual, accepted or theoretical value.", "Read the percent error and absolute error."],
    sections: [
      {
        h: "Formula and examples (real output)",
        body: [
          { code: "percent error = |measured − actual| ÷ |actual| × 100\n\nmeasured g = 9.6, actual 9.81:\n|9.6 − 9.81| ÷ 9.81 × 100 = 0.21 ÷ 9.81 × 100 = 2.1407%" },
          {
            table: {
              columns: ["Measured", "Actual", "Absolute error", "Percent error"],
              rows: [["9.6", "9.81", "0.21", "2.1407%"], ["105", "100", "5", "5%"]],
            },
          },
          "Percent error is always positive in this form. Some courses keep the sign (measured − actual) to show over- or under-estimation; drop the absolute value bars for that.",
        ],
      },
      {
        h: "Percent error vs percent difference vs percent change",
        body: [
          {
            list: [
              "**Percent error:** compares a measurement with a known true value (divide by the true value).",
              "**Percent difference:** compares two measurements when neither is “true” (divide by their average). Use the Percentage Difference Calculator.",
              "**Percent change:** old value to new value (divide by the old value). Use the Percentage Increase Calculator or the Percentage Decrease Calculator.",
            ],
          },
          "The actual value can't be zero, since the error would be infinite. For lab reports, also round the result sensibly; the Significant Figures Calculator helps with that.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate percent error?", a: "Subtract the actual value from the measured value, take the absolute value, divide by the actual value and multiply by 100. For 9.6 against 9.81: 0.21 ÷ 9.81 × 100 = 2.14%." },
      { q: "Can percent error be negative?", a: "With the standard formula, no; it uses the absolute difference. Some teachers use a signed version to show whether you over- or under-estimated." },
      { q: "What is a good percent error?", a: "It depends on the experiment. In school labs, under 5% is often considered good and under 1% excellent. Precision instruments expect much less." },
      { q: "What's the difference between percent error and percent difference?", a: "Percent error compares against a known true value. Percent difference compares two values with no “true” one, dividing by their average." },
      { q: "What if the actual value is 0?", a: "Percent error is undefined, because you'd divide by zero. Report the absolute error instead." },
      { q: "What is absolute error?", a: "The plain difference |measured − actual|, in the original units: 0.21 m/s² in the gravity example." },
    ],
  },
};
