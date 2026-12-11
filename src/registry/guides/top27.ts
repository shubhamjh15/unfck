import type { Guide } from "./types";

/** Batch 27. */
export const TOP_GUIDES_27: Record<string, Guide> = {
  "password-strength-checker": {
    title: "Password Strength Checker: How Strong Is It?",
    description: "Check how strong a password is, privately: entropy, offline crack time and warnings for common words, sequences, repeats and years. Never sent anywhere.",
    intro: [
      "Type a password and see its strength rating (very weak to very strong), its estimated entropy in bits, its length and how long an offline attacker guessing 10 billion passwords a second would need. Warnings flag the things that make passwords easy to guess: common passwords, keyboard and number sequences, repeated characters and years.",
      "The password never leaves this page: nothing is sent to a server or a breach database. Still, the safest habit is to test a password that's similar in style rather than your real one.",
    ],
    steps: ["Type a password.", "Read the rating, entropy and crack time.", "Fix the warnings, or generate a stronger one."],
    sections: [
      {
        h: "How the estimate works",
        body: [
          "Entropy is estimated from the length and the character sets used (lowercase 26, uppercase 26, digits 10, symbols 33, plus non-ASCII characters), then reduced for weaknesses: a common password caps it, and repeats and sequences cut it. The rating bands are:",
          {
            table: {
              columns: ["Entropy", "Rating"],
              rows: [["Under 28 bits", "Very weak"], ["28–35", "Weak"], ["36–59", "Fair"], ["60–79", "Strong"], ["80+", "Very strong"]],
            },
          },
          "It's a pattern-based estimate: it can't know whether a password has already leaked, and real attackers also use dictionaries and personal details.",
        ],
      },
      {
        h: "What makes a strong password",
        body: [
          {
            list: [
              "Length beats complexity: 16+ random characters, or 5–6 random words.",
              "Random, not clever: substitutions like P@ssw0rd are the first things attackers try.",
              "Unique for every site, kept in a password manager.",
              "Turn on two-factor authentication for important accounts.",
            ],
          },
          "Create one with the Password Generator, or a memorable one with the Passphrase Generator. To check whether a password appeared in a breach, use a service like Have I Been Pwned's password check, which only receives a partial hash.",
        ],
      },
    ],
    faq: [
      { q: "Is it safe to type my password here?", a: "It isn't sent anywhere; the check runs in this page. To be extra careful, test a similar password instead of your real one." },
      { q: "How long should a password be?", a: "At least 12 characters for random passwords, 16+ for important accounts, or 5–6 words for passphrases." },
      { q: "Why is my long password rated weak?", a: "It probably contains a common password, a keyboard sequence or repeated characters, which attackers try first." },
      { q: "What does the crack time mean?", a: "How long an offline attacker with a fast hash and 10 billion guesses per second would need. Online logins are far slower because of rate limits." },
      { q: "Does it check if my password was leaked?", a: "No. Use a breach-check service for that." },
    ],
  },

  "image-sepia": {
    title: "Sepia Filter: Vintage Photo Effect Online",
    description: "Add a warm sepia tone to photos for a vintage, old-print look. Batch process JPG, PNG, WebP and HEIC, save in any format. Runs in your browser, no upload.",
    intro: [
      "Drop one or more photos and give them a warm brown sepia tone, the look of old printed photographs. Each pixel's colour is remapped with the standard sepia matrix, so highlights turn cream, shadows deep brown and everything in between a warm tan.",
      "Process a whole batch at once and save in the original format or another. Nothing is uploaded.",
    ],
    steps: ["Drop your photos.", "Choose the output format, or keep the same.", "Apply and download."],
    sections: [
      {
        h: "Tips for a convincing vintage look",
        body: [
          {
            list: [
              "Start with a photo that has strong light and shadow; flat images look muddy.",
              "Add grain and a vignette in the Photo Editor for an aged print feel.",
              "Crop to an old format such as 4:5 or a square.",
              "For pure black and white, use Grayscale Image instead.",
            ],
          },
        ],
      },
      {
        h: "Where sepia comes from",
        body: [
          "Sepia toning was a 19th-century darkroom process that replaced the silver in a print with silver sulfide. It made photographs last longer and gave them their warm brown colour, which is why old family photos look the way they do.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a photo sepia?", a: "Drop it here and download the toned copy." },
      { q: "Can I control the strength?", a: "This applies the full sepia effect. For a subtler tone, use the Photo Editor's temperature and saturation sliders." },
      { q: "Does it work with iPhone photos?", a: "Yes, HEIC is supported." },
      { q: "Can I do many photos at once?", a: "Yes, they're all toned the same way." },
      { q: "Are my photos uploaded?", a: "No, processing happens in your browser." },
    ],
  },

  "image-color-palette-extractor": {
    title: "Color Palette From Image: Extract Hex Codes",
    description: "Extract the main colours from any photo, logo or screenshot as a palette with hex codes, CSS variables and an SVG swatch. Choose how many colours. No upload.",
    intro: [
      "Drop an image and get its main colours as a palette: hex codes you can copy, CSS custom properties, and an SVG swatch file. Choose how many colours to extract. It works with photos, logos, screenshots, artwork and brand images.",
      "Use it to build a website theme from a hero photo, match a brand's colours from its logo, or find colours that go together in a picture you like. The image stays on your device.",
    ],
    steps: ["Drop an image.", "Set the number of colours.", "Copy the hex codes or CSS, or download the SVG swatch."],
    sections: [
      {
        h: "From palette to design",
        body: [
          {
            list: [
              "Pick the most saturated extracted colour as your accent, and a muted one for backgrounds.",
              "Check text and background pairs with the Color Contrast Checker.",
              "Generate harmonious extras from one extracted colour with the Color Palette Generator.",
              "Need just the single main colour? Use the Dominant Color Finder.",
            ],
          },
        ],
      },
      {
        h: "Getting cleaner palettes",
        body: [
          "Crop to the part of the image you care about first (a product, not the background), using the Image Cropper. Large flat areas such as sky or a white background tend to dominate; fewer colours (4–6) usually give a more useful palette than many.",
        ],
      },
    ],
    faq: [
      { q: "How do I get the colour codes from an image?", a: "Drop the image here and copy the hex codes of the extracted palette." },
      { q: "How do I find the exact colour of one pixel?", a: "Use your system's colour picker (macOS Digital Color Meter, Windows PowerToys Color Picker) or the screen eyedropper in the Color Studio (Chrome and Edge)." },
      { q: "Can I export the palette?", a: "Yes, as CSS custom properties or an SVG swatch file." },
      { q: "Does it work with logos?", a: "Yes. Logos with few colours give especially clean results." },
      { q: "Is my image uploaded?", a: "No." },
    ],
  },

  "length-converter": {
    title: "Length Converter: m, cm, ft, in, km, Miles",
    description: "Convert length between metres, centimetres, millimetres, kilometres, inches, feet, yards, miles, nautical miles and more, and see every unit at once.",
    intro: [
      "Enter a length, pick its unit and the unit you want, and see the result plus the same length in every other unit: nanometres up to kilometres, inches, feet, yards, miles, nautical miles, mils, astronomical units and light-years.",
      "Conversions use exact definitions (1 inch = 25.4 mm, 1 mile = 1,609.344 m), shown to 10 significant figures.",
    ],
    steps: ["Enter the length.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 inch", "2.54 cm (exact)"],
                ["1 foot", "12 in = 30.48 cm"],
                ["1 yard", "3 ft = 0.9144 m"],
                ["1 mile", "5,280 ft = 1.609344 km"],
                ["1 metre", "3.2808 ft = 39.37 in"],
                ["1 kilometre", "0.6214 miles"],
                ["1 nautical mile", "1,852 m = 1.1508 miles"],
              ],
            },
          },
          "Height in feet and inches: 5 ft 9 in = 69 in = 175.26 cm. For single-pair pages, see cm to Inches, Inches to cm, Feet to Meters, Meters to Feet, Kilometers to Miles and Miles to Kilometers.",
        ],
      },
    ],
    faq: [
      { q: "How many centimetres are in an inch?", a: "Exactly 2.54." },
      { q: "How many feet are in a metre?", a: "3.28084 feet." },
      { q: "How do I convert my height to cm?", a: "Multiply feet by 12, add the inches, then multiply by 2.54. 6 ft 0 in = 72 in = 182.88 cm." },
      { q: "What's the difference between a mile and a nautical mile?", a: "A statute mile is 1,609 m; a nautical mile, used at sea and in the air, is 1,852 m." },
      { q: "How long is a light-year?", a: "About 9.46 trillion kilometres, the distance light travels in a Julian year." },
    ],
  },

  "power-converter": {
    title: "Power Converter: Watts, kW, HP, BTU/h, Tons",
    description: "Convert power between watts, kilowatts, megawatts, horsepower, metric horsepower (PS), BTU per hour and tons of refrigeration. Air conditioner sizing explained.",
    intro: [
      "Enter a power value, pick its unit and the unit you want, and see the result and the same value in every other power unit: watts, kilowatts, megawatts, mechanical horsepower, metric horsepower (PS), BTU per hour and tons of refrigeration.",
      "It's handy for engines and motors (hp ↔ kW), heaters and air conditioners (BTU/h ↔ kW ↔ tons), and electrical appliances.",
    ],
    steps: ["Enter the power.", "Choose the units to convert from and to.", "Read the result and the full list."],
    sections: [
      {
        h: "Common conversions",
        body: [
          {
            table: {
              columns: ["From", "Equals"],
              rows: [
                ["1 kW", "1.341 hp = 1.360 PS = 3,412 BTU/h"],
                ["1 hp (mechanical)", "745.7 W"],
                ["1 PS (metric hp)", "735.5 W"],
                ["12,000 BTU/h", "3.517 kW = 1 ton of refrigeration"],
                ["1 MW", "1,000 kW"],
              ],
            },
          },
        ],
      },
      {
        h: "Air conditioners and heaters",
        body: [
          "AC capacity is sold in BTU/h in the US, in tons in many markets, and in kW in Europe and Australia. A 12,000 BTU \"1-ton\" unit delivers about 3.5 kW of cooling; its electricity draw is lower (often around 1 kW), which is what your bill depends on. Work out running costs with the Electricity Cost Calculator.",
          "For one-step pages, see Horsepower to Kilowatts and Kilowatts to Horsepower. Energy (kWh, joules, calories) is a different quantity: use the Energy Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many watts is 1 horsepower?", a: "745.7 W (mechanical horsepower)." },
      { q: "How many BTU is 1 kW?", a: "About 3,412 BTU per hour." },
      { q: "What is a ton of refrigeration?", a: "12,000 BTU/h (3.517 kW), the heat needed to melt a ton of ice in a day." },
      { q: "What's the difference between power and energy?", a: "Power is a rate (watts); energy is power over time (watt-hours, kWh). A 2 kW heater running 3 hours uses 6 kWh." },
      { q: "Is PS the same as hp?", a: "Close: 1 PS = 0.986 hp." },
    ],
  },

  "mean-absolute-deviation-calculator": {
    title: "Mean Absolute Deviation Calculator (MAD)",
    description: "Calculate the mean absolute deviation of a data set: the average distance of each value from the mean. Step-by-step method, example and comparison with SD.",
    intro: [
      "Paste numbers and get the mean absolute deviation (MAD) and the mean. For 4, 8, 15, 16, 23, 42 the mean is 18 and the MAD is 9.667: on average, values sit about 9.7 away from the mean.",
      "MAD is an easy-to-explain measure of spread, common in middle-school statistics and in forecasting error.",
    ],
    steps: ["Paste the numbers.", "Read the MAD and the mean."],
    sections: [
      {
        h: "How to calculate MAD",
        body: [
          {
            list: [
              "Find the mean: 108 ÷ 6 = 18.",
              "Find each value's distance from the mean, ignoring signs: 14, 10, 3, 2, 5, 24.",
              "Average those distances: 58 ÷ 6 = 9.667.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "MAD vs standard deviation",
        body: [
          "Standard deviation squares the distances before averaging, so it weights outliers more heavily: here the SD is 13.49 (sample) against a MAD of 9.67. MAD is easier to interpret; SD has better mathematical properties and is the standard in most statistics. See the Standard Deviation Calculator, or everything at once in the Statistics Calculator.",
          "Note: \"MAD\" sometimes means median absolute deviation (distances from the median, then their median), a more outlier-resistant measure. This calculator gives the mean absolute deviation.",
        ],
      },
    ],
    faq: [
      { q: "What does mean absolute deviation tell you?", a: "The typical distance of a value from the average. A small MAD means values are clustered; a large one means they're spread out." },
      { q: "Can MAD be negative?", a: "No, distances are always positive or zero." },
      { q: "How do I calculate MAD in Excel?", a: "=AVEDEV(A1:A10)." },
      { q: "Is MAD the same as standard deviation?", a: "No. Both measure spread, but SD squares the deviations, so it's larger when there are outliers." },
      { q: "Is it the mean or median absolute deviation?", a: "Mean absolute deviation around the mean." },
    ],
  },
};
