import type { Guide } from "./types";

/** High-demand tools, batch 13. */
export const TOP_GUIDES_13: Record<string, Guide> = {
  "fraction-simplifier": {
    title: "Fraction Simplifier: Reduce to Lowest Terms",
    description: "Simplify any fraction to lowest terms instantly, with the mixed number and decimal. Shows how to reduce fractions using the greatest common divisor.",
    intro: [
      "Type a fraction like 42/56 and get it in lowest terms (3/4), plus the mixed number for improper fractions and the decimal value. It also accepts mixed numbers (2 6/8 → 11/4 = 2 3/4) and negative fractions.",
      "It uses exact whole-number arithmetic, so even very large numerators and denominators reduce correctly.",
    ],
    steps: ["Type the fraction, for example 18/24.", "Read the simplified fraction, mixed number and decimal."],
    sections: [
      {
        h: "How to simplify a fraction",
        body: [
          {
            list: [
              "Find the greatest common divisor (GCD) of the numerator and denominator. For 42/56, the GCD is 14.",
              "Divide both by it: 42 ÷ 14 = 3 and 56 ÷ 14 = 4, so 42/56 = 3/4.",
              "A fraction is in lowest terms when the GCD of top and bottom is 1.",
            ],
            ordered: true,
          },
          "Without the GCD, you can divide repeatedly by small common factors: 42/56 → 21/28 (÷2) → 3/4 (÷7). The GCD Calculator finds the GCD directly.",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Fraction", "GCD", "Simplified", "Decimal"],
              rows: [
                ["4/8", 4, "1/2", "0.5"],
                ["6/9", 3, "2/3", "0.666…"],
                ["15/25", 5, "3/5", "0.6"],
                ["18/24", 6, "3/4", "0.75"],
                ["36/48", 12, "3/4", "0.75"],
                ["45/60", 15, "3/4", "0.75"],
                ["100/150", 50, "2/3", "0.666…"],
                ["22/7", 1, "22/7 = 3 1/7", "3.142857…"],
              ],
            },
          },
          "To add, subtract, multiply or divide fractions, use the Fraction Calculator; to turn a decimal into a fraction, Decimal to Fraction.",
        ],
      },
    ],
    faq: [
      { q: "What is 42/56 in simplest form?", a: "3/4. Both divide by 14." },
      { q: "How do I know a fraction is fully simplified?", a: "When the numerator and denominator share no common factor other than 1." },
      { q: "Can I simplify an improper fraction?", a: "Yes. 18/8 becomes 9/4, shown as the mixed number 2 1/4." },
      { q: "Can I simplify a ratio this way?", a: "Yes, the same method works. The Ratio Simplifier handles ratios with more than two parts." },
      { q: "How do I simplify fractions in Excel?", a: "Format the cell as a fraction (Format Cells → Fraction → Up to three digits), or compute =A1/GCD(A1,B1)&\"/\"&B1/GCD(A1,B1)." },
    ],
  },

  "decimal-to-hex": {
    title: "Decimal to Hex Converter: Base 10 to 16",
    description: "Convert decimal numbers to hexadecimal instantly, with exact BigInt precision for huge numbers. Step-by-step method, a chart and code examples.",
    intro: [
      "Type a decimal (base-10) number and get its hexadecimal (base-16) value: 255 is FF, 4,095 is FFF and 65,535 is FFFF (the result is shown in lowercase, ff, which means the same). Numbers of any size convert exactly, because the conversion uses BigInt rather than floating-point maths.",
      "Hex is how programmers write bytes, memory addresses and colours: two hex digits are exactly one byte.",
    ],
    steps: ["Enter a decimal number.", "Read the hexadecimal result.", "Need another base? Use the Number Base Converter."],
    sections: [
      {
        h: "How to convert decimal to hex by hand",
        body: [
          "Divide by 16 repeatedly and write down the remainders; read them from last to first. Remainders 10–15 become A–F.",
          { code: "1000 ÷ 16 = 62 remainder 8\n  62 ÷ 16 =  3 remainder 14 (E)\n   3 ÷ 16 =  0 remainder 3\n\n1000 = 0x3E8" },
        ],
      },
      {
        h: "Decimal to hex chart",
        body: [
          {
            table: {
              columns: ["Decimal", "Hex", "Decimal", "Hex"],
              rows: [
                [0, "0", 16, "10"],
                [9, "9", 32, "20"],
                [10, "A", 100, "64"],
                [11, "B", 128, "80"],
                [12, "C", 255, "FF"],
                [13, "D", 256, "100"],
                [14, "E", 1000, "3E8"],
                [15, "F", 65535, "FFFF"],
              ],
            },
          },
          "Colours: rgb(255, 128, 0) is #FF8000, each channel as two hex digits. The RGB to HEX tool does that conversion for you.",
        ],
      },
      {
        h: "In code and spreadsheets",
        body: [
          {
            table: {
              columns: ["Where", "Decimal to hex"],
              rows: [
                ["Excel / Sheets", "=DEC2HEX(255)  → FF"],
                ["Python", "hex(255)  → '0xff'"],
                ["JavaScript", "(255).toString(16)  → 'ff'"],
                ["C / printf", "printf(\"%X\", 255)  → FF"],
              ],
            },
          },
          "To go the other way, use Hex to Decimal.",
        ],
      },
    ],
    faq: [
      { q: "What is 255 in hex?", a: "FF, the largest value of one byte." },
      { q: "What does 0x mean?", a: "A prefix that marks a number as hexadecimal in most programming languages: 0xFF = 255." },
      { q: "Can it convert negative numbers?", a: "Yes, as a negative hex value (−255 → −FF). Two's-complement representations depend on the bit width, which this tool doesn't assume." },
      { q: "Is hex case-sensitive?", a: "No. FF and ff are the same number." },
      { q: "Is there a size limit?", a: "No practical limit: BigInt keeps every digit exact." },
    ],
  },

  "pace-calculator": {
    title: "Running Pace Calculator: Pace per km and Mile",
    description: "Work out your running pace per km and per mile from distance and time, plus speed. Pace chart for 5K, 10K, half marathon and marathon finish times.",
    intro: [
      "Enter a distance and your time and see your pace per kilometre and per mile, and your average speed. 10 km in 52:30 is a 5:15 per km pace, 8:27 per mile, at 11.43 km/h.",
      "Use it to plan a race goal, check a training run or translate a pace between metric and imperial.",
    ],
    steps: ["Enter the distance and pick km or miles.", "Enter the time as h:mm:ss or mm:ss.", "Read pace per km, pace per mile and speed."],
    sections: [
      {
        h: "Race finish times by pace",
        body: [
          {
            table: {
              columns: ["Pace /km", "Pace /mile", "5K", "10K", "Half marathon", "Marathon"],
              rows: [
                ["4:00", "6:26", "20:00", "40:00", "1:24:23", "2:48:47"],
                ["4:30", "7:15", "22:30", "45:00", "1:34:56", "3:09:53"],
                ["5:00", "8:03", "25:00", "50:00", "1:45:29", "3:30:59"],
                ["5:30", "8:51", "27:30", "55:00", "1:56:02", "3:52:04"],
                ["6:00", "9:39", "30:00", "1:00:00", "2:06:35", "4:13:10"],
                ["7:00", "11:16", "35:00", "1:10:00", "2:27:41", "4:55:22"],
              ],
            },
          },
          "A half marathon is 21.0975 km (13.1 mi) and a marathon 42.195 km (26.2 mi). Real races add a little for weaving and corners, so aim a few seconds per km faster than your target.",
        ],
      },
      {
        h: "Pace vs speed",
        body: [
          { code: "pace = time ÷ distance        (e.g. min per km)\nspeed = distance ÷ time       (e.g. km/h)\nkm/h = 60 ÷ pace in minutes   (5:00/km = 12 km/h)" },
          "Runners use pace; cyclists and treadmills often show speed. For other speed and distance sums (driving, cycling, walking), use the Speed, Distance & Time Calculator; to convert units, Kilometers to Miles.",
        ],
      },
    ],
    faq: [
      { q: "What is a good running pace?", a: "For recreational runners, 5:30–7:00 per km (9–11 min per mile) is common on easy runs. Race pace is faster, and easy runs should feel conversational." },
      { q: "How do I convert pace per km to pace per mile?", a: "Multiply by 1.609. A 5:00/km pace is 8:03 per mile." },
      { q: "How fast do I need to run a sub-2-hour half marathon?", a: "Faster than 5:41 per km (9:09 per mile)." },
      { q: "What pace is a 4-hour marathon?", a: "About 5:41 per km or 9:09 per mile." },
      { q: "Can I enter time without hours?", a: "Yes, mm:ss works: 25:00 for a 5K." },
    ],
  },

  "vigenere-cipher": {
    title: "Vigenère Cipher: Encode and Decode With a Key",
    description: "Encrypt and decrypt text with the Vigenère cipher using any keyword. Case kept, punctuation untouched. How it works, the tableau and how it was broken.",
    intro: [
      "Type a message, enter a keyword and choose Encode or Decode. Each letter is shifted by the matching letter of the key, repeating the key along the message, so the same plaintext letter becomes different ciphertext letters. With the key LEMON, ATTACKATDAWN becomes LXFOPVEFRNHR.",
      "Upper and lower case are kept, and spaces, digits and punctuation pass through without using up key letters. It's a classic for puzzles, escape rooms and learning cryptography; it isn't secure for real secrets.",
    ],
    steps: ["Type or paste your text.", "Enter the keyword (letters only).", "Choose Encode or Decode and copy the result."],
    sections: [
      {
        h: "How it works",
        body: [
          "Each key letter is a Caesar shift: A = 0, B = 1 … Z = 25. Line the key up under the message and shift each letter by its key letter:",
          { code: "Plain:  A T T A C K A T D A W N\nKey:    L E M O N L E M O N L E\nCipher: L X F O P V E F R N H R" },
          "Decoding shifts backwards by the same key. With a one-letter key it's just the Caesar Cipher.",
        ],
      },
      {
        h: "How it was broken",
        body: [
          "For three centuries the Vigenère cipher was called \"le chiffre indéchiffrable\". In the 1850s and 1860s, Charles Babbage and Friedrich Kasiski showed how to break it: repeated chunks of ciphertext reveal the key length, then each position is just a Caesar cipher solvable by letter frequency. Short keys and long messages make it easy.",
          "If the key is random, as long as the message and never reused, it becomes a one-time pad, which is unbreakable. Modern encryption uses AES instead. For other classic ciphers, try the Atbash Cipher or ROT13 Encoder / Decoder.",
        ],
      },
    ],
    faq: [
      { q: "How do I decode a Vigenère cipher?", a: "Enter the ciphertext and the key, choose Decode. Without the key, you need to find the key length (Kasiski examination) and then solve each position by frequency analysis." },
      { q: "Do spaces and punctuation use up key letters?", a: "No. Only letters advance the key, so the result matches most puzzle and textbook conventions." },
      { q: "Can the key contain numbers?", a: "No. Non-letters in the key are ignored." },
      { q: "Is the Vigenère cipher secure?", a: "No. It's been breakable since the 19th century. Use it for learning and puzzles only." },
      { q: "What's the difference from a Caesar cipher?", a: "A Caesar cipher shifts every letter by the same amount; Vigenère changes the shift letter by letter according to the key." },
    ],
  },

  "online-ruler": {
    title: "Online Ruler: Actual Size in cm, mm and Inches",
    description: "A true-to-size online ruler in cm, mm and inches, calibrated with any bank card, plus a measuring tool and protractor. Accurate to about 0.5 mm.",
    intro: [
      "Most online rulers are wrong, because a web page can't know how big your screen's pixels are. This one is calibrated: hold any bank card or ID card against the screen (they're all exactly 85.60 mm wide), drag the slider until the outline matches, and the ruler then shows real centimetres, millimetres and inches down to 1/16 inch. You can also calibrate by typing your screen's diagonal size.",
      "Switch to Measure to drag a line and read its length and angle, or to the protractor for angles. Calibration is remembered in this browser, so you only do it once per device.",
    ],
    steps: [
      "Click Calibrate, hold a card against the screen and drag the slider until the outline matches the card.",
      "Save, then lay the object against the ruler on screen.",
      "Switch to Measure or Protractor as needed.",
    ],
    sections: [
      {
        h: "Getting an accurate measurement",
        body: [
          {
            list: [
              "Keep browser zoom at 100% (Ctrl + 0 or Cmd + 0); zoom changes the scale.",
              "Calibrate carefully: a good card match is usually within 0.5 mm.",
              "Recalibrate on each device and if you change the display resolution or scaling.",
              "Don't press objects hard against the screen; small items like rings, screws and coins are easiest.",
            ],
          },
        ],
      },
      {
        h: "Common things to measure",
        body: [
          {
            table: {
              columns: ["Item", "Size"],
              rows: [
                ["Bank / ID card", "85.60 × 53.98 mm"],
                ["US quarter", "24.26 mm"],
                ["1 euro coin", "23.25 mm"],
                ["A4 paper", "210 × 297 mm"],
                ["US Letter paper", "8.5 × 11 in (215.9 × 279.4 mm)"],
              ],
            },
          },
          "Converting a reading? Use cm to Inches or mm to Inches. For angles only, the Online Protractor; to check your screen for stuck pixels while you're here, the Dead Pixel Test.",
        ],
      },
    ],
    faq: [
      { q: "Is an online ruler accurate?", a: "Only when calibrated. After matching a bank card, this ruler is typically within 0.5 mm." },
      { q: "How can I measure something without a ruler?", a: "Use this calibrated on-screen ruler, or a known object: a bank card is 85.6 mm wide, and US Letter paper is 11 in long." },
      { q: "How do I measure my ring size?", a: "Lay a ring that fits on the ruler and measure its inside diameter in mm, then check a ring size chart: 17.3 mm is about a US 7." },
      { q: "Does it work on phones?", a: "Yes, but the short screen limits length. Calibrate with a card the same way." },
      { q: "Why does my ruler change size?", a: "Browser zoom or display scaling changed. Reset zoom to 100% or recalibrate." },
    ],
  },

  "tone-generator": {
    title: "Online Tone Generator: Hz Frequency, Noise",
    description: "Generate a tone at any frequency from 1 Hz to 24 kHz: sine, square, sawtooth, triangle, plus white, pink and brown noise, sweeps and binaural beats.",
    intro: [
      "Pick a frequency with the logarithmic slider or type it exactly, choose sine, square, sawtooth or triangle, and press Play. The matching musical note and cents are shown, so 440 Hz reads as A4. Switch to white, pink or brown noise, pan the sound left or right, add a binaural beat, or run an exponential sweep between any two frequencies.",
      "Everything is generated live in your browser with the Web Audio API. Start at a low volume: pure tones, especially high ones, can be unpleasant and are hard on ears and tweeters at full volume.",
    ],
    steps: ["Press Play (or Space), starting at low volume.", "Set the frequency and waveform.", "Use the sweep to test speakers or your hearing range."],
    sections: [
      {
        h: "What people use it for",
        body: [
          {
            table: {
              columns: ["Use", "Setting"],
              rows: [
                ["Tuning reference", "440 Hz sine (A4)"],
                ["Find a rattle or buzz in a car or room", "Slow sweep 20–200 Hz"],
                ["Test a subwoofer", "20–120 Hz sine"],
                ["Check left/right speakers", "Pan fully left, then right"],
                ["Hearing range check", "Sweep up to 20 kHz at low volume"],
                ["Mask background noise, focus or sleep", "Pink or brown noise"],
                ["Tinnitus frequency matching", "Sine, adjust until it matches (talk to an audiologist)"],
              ],
            },
          },
        ],
      },
      {
        h: "Hearing range",
        body: [
          "Young people typically hear from about 20 Hz to 20 kHz. The upper limit falls with age: many adults over 40 no longer hear 15 kHz, and over 50 often not 12 kHz. Above about 16 kHz, what you hear also depends on your speakers and the browser's sample rate, so a silent result isn't proof of hearing loss. For a proper test, see an audiologist.",
        ],
      },
      {
        h: "Noise colours",
        body: [
          "White noise has equal energy at every frequency and sounds hissy. Pink noise falls off at higher frequencies and sounds more balanced, like steady rain. Brown noise falls off more steeply, a deep rumble like a waterfall. To check each speaker separately with test sounds, use the Speaker & Headphone Test; to tune an instrument, the Online Tuner.",
        ],
      },
    ],
    faq: [
      { q: "What frequency is middle C?", a: "261.63 Hz (C4). A4, the usual tuning note, is 440 Hz." },
      { q: "What is a binaural beat?", a: "Two slightly different tones, one in each ear (say 200 Hz and 210 Hz), which the brain hears as a 10 Hz pulse. You need headphones. Claims about effects on focus or sleep are not well established." },
      { q: "Can a tone generator damage speakers or hearing?", a: "Yes at high volume, especially sustained high frequencies or very low bass. Start quiet and raise the level slowly." },
      { q: "What's the lowest frequency I can play?", a: "1 Hz, though most speakers can't reproduce anything below about 20–40 Hz." },
      { q: "Does it work on phones?", a: "Yes. Turn off silent mode on iPhones, which mutes browser audio." },
    ],
  },
};
