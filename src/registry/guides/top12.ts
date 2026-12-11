import type { Guide } from "./types";

/** High-demand tools, batch 12. */
export const TOP_GUIDES_12: Record<string, Guide> = {
  "bpm-tapper": {
    title: "BPM Tapper: Find a Song's Tempo by Tapping",
    description: "Find the BPM of any song by tapping along on the pad or any key. Shows average, median and recent BPM, tap steadiness, and half- and double-time readings.",
    intro: [
      "Play a song and tap along to the beat, on the pad or any key on your keyboard. After about 8 taps the reading settles, and you see the average, the median and the most recent BPM, plus how steady your tapping is. Half-time and double-time readings are shown too, because people often tap every other beat.",
      "Stop tapping for more than 2.5 seconds and the next tap starts a fresh measurement, so you can move straight on to the next song. Press R to reset.",
    ],
    steps: ["Play the song and tap in time with the beat.", "Keep going for 8 or more taps until the reading settles.", "Pause to start over, or press R to reset."],
    sections: [
      {
        h: "Which number to trust",
        body: [
          {
            list: [
              "Median BPM ignores the odd early or late tap, so it's usually the most reliable.",
              "Average BPM is accurate once you've tapped 15–20 beats steadily.",
              "Recent BPM follows tempo changes, useful for live recordings that speed up.",
              "If the result looks half or double what you expect (70 instead of 140), check the half/double readings: both are valid ways to feel the same song.",
            ],
          },
        ],
      },
      {
        h: "Typical tempos by genre",
        body: [
          {
            table: {
              columns: ["Genre", "BPM"],
              rows: [
                ["Hip-hop", "80–100 (sometimes felt as 160–200)"],
                ["Pop", "100–130"],
                ["House", "118–128"],
                ["Techno", "125–140"],
                ["Dubstep", "140 (felt as 70)"],
                ["Drum and bass", "160–180"],
                ["Running cadence", "160–180 steps per minute"],
              ],
            },
          },
          "Once you know the tempo, practise along with the Metronome set to the same BPM, and tune up first with the Online Tuner. To slow a track down for practice, use the Audio Speed Changer. For audio editing to the beat, a beat lasts 60 ÷ BPM seconds: 0.5 s at 120 BPM.",
        ],
      },
    ],
    faq: [
      { q: "How do I find the BPM of a song?", a: "Tap along to the beat for 10–20 taps here; the median BPM is the tempo. For a recording you're editing, DAWs like Ableton and FL Studio can also detect tempo automatically." },
      { q: "How accurate is tap tempo?", a: "Within 1–2 BPM after about 20 steady taps. The spread readout tells you how consistent your taps are." },
      { q: "Can I tap on my phone?", a: "Yes, tap the pad with your finger." },
      { q: "Why does it show half or double my tempo?", a: "Many songs can be felt at two speeds. Choose the one that matches how the music is counted, usually where the snare lands on beats 2 and 4." },
      { q: "How do I convert BPM to milliseconds?", a: "60,000 ÷ BPM gives one beat in ms: 500 ms at 120 BPM, useful for delay effects." },
    ],
  },

  "jpg-to-avif": {
    title: "JPG to AVIF Converter: Smaller Images, Free",
    description: "Convert JPG to AVIF in your browser for much smaller files at the same quality. Batch convert with a quality slider, download as ZIP. No upload.",
    intro: [
      "Drop one or many JPG photos and convert them to AVIF, the newest widely supported web image format and usually the smallest of all. At similar visual quality, an AVIF is often around half the size of the JPG, which makes pages load faster and saves bandwidth.",
      "Set the quality with the slider (60 is a good default for photos). Several files convert in one go and can be downloaded together as a ZIP. Browsers without a built-in AVIF encoder use a WebAssembly encoder, which is slower for big photos but gives the same result. Nothing is uploaded.",
    ],
    steps: ["Drop your JPG files onto the box, or choose them.", "Set the quality.", "Convert and download each file, or all of them as a ZIP."],
    sections: [
      {
        h: "AVIF vs WebP vs JPG",
        body: [
          {
            table: {
              columns: ["Format", "Typical size vs JPG", "Browser support", "Best for"],
              rows: [
                ["JPG", "100%", "Everything", "Maximum compatibility, email, print shops"],
                ["WebP", "about 70–75%", "All modern browsers", "A safe smaller default for the web"],
                ["AVIF", "about 50%", "All current major browsers", "The smallest files for websites"],
              ],
            },
          },
          "Sizes vary by image; check the result. For maximum compatibility on a website, serve AVIF with a WebP or JPG fallback using the HTML <picture> element.",
        ],
      },
      {
        h: "Choosing a quality",
        body: [
          {
            list: [
              "50–65: photos for websites. Hard to tell from the original at normal size.",
              "70–80: product photos and portfolios where detail matters.",
              "Below 40: visible smoothing on skin and fine textures.",
            ],
          },
          "Converting removes EXIF data such as camera details and GPS location, which is good for privacy. To go back to JPG, use AVIF to JPG; for other formats in one place, the Image Converter; to shrink JPGs without changing format, the Image Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Is AVIF better than JPG?", a: "For file size, yes: AVIF is usually much smaller at the same visual quality and supports transparency and HDR. JPG is still more compatible with older software, email and print services." },
      { q: "Can I open AVIF files on Windows and Mac?", a: "Yes on current versions: Windows 11 Photos (with the AV1 extension) and macOS Ventura or later open AVIF. Older systems may need a converter." },
      { q: "Why is converting to AVIF slow?", a: "AVIF encoding is demanding, and browsers without a native encoder use WebAssembly. Large photos can take several seconds each." },
      { q: "Does WordPress support AVIF?", a: "Yes, WordPress 6.5 and later accept AVIF uploads if your server's image library supports it." },
      { q: "Is my photo uploaded?", a: "No. Conversion happens in your browser." },
    ],
  },

  "online-tuner": {
    title: "Online Tuner: Guitar, Bass, Ukulele, Violin",
    description: "Tune any instrument with your microphone: guitar, bass, ukulele, violin, cello. Shows the note, cents sharp or flat and a needle. Adjustable A4 reference.",
    intro: [
      "Press Start, allow the microphone and play one note: the tuner shows the nearest note, how many cents sharp or flat you are, and a needle that turns green when you're within 5 cents. It's chromatic, so it tunes any instrument or voice, and you can pick an instrument to snap to its standard strings.",
      "Change the reference pitch anywhere from A4 = 415 to 466 Hz for baroque pitch, orchestras that tune to 442 Hz, or 432 Hz. Pitch is detected in your browser; the microphone audio isn't recorded or sent anywhere.",
    ],
    steps: ["Press Start and allow microphone access.", "Pick your instrument, or leave it chromatic.", "Play one string and let it ring; tune until the needle centres and turns green."],
    sections: [
      {
        h: "Standard tunings",
        body: [
          {
            table: {
              columns: ["Instrument", "Strings (low to high)"],
              rows: [
                ["Guitar (standard)", "E2 A2 D3 G3 B3 E4"],
                ["Guitar (drop D)", "D2 A2 D3 G3 B3 E4"],
                ["Bass (4-string)", "E1 A1 D2 G2"],
                ["Ukulele (soprano/concert/tenor)", "G4 C4 E4 A4 (re-entrant)"],
                ["Violin", "G3 D4 A4 E5"],
                ["Viola", "C3 G3 D4 A4"],
                ["Cello", "C2 G2 D3 A3"],
              ],
            },
          },
          "A memory aid for guitar: Eddie Ate Dynamite, Good Bye Eddie.",
        ],
      },
      {
        h: "Tips for accurate tuning",
        body: [
          {
            list: [
              "Tune in a quiet room, one string at a time. Chords can't be tuned.",
              "Pluck firmly and let the note ring; read it after the initial attack settles.",
              "Tune up to the note: if you're sharp, go below and come back up, so the string holds its pitch.",
              "Low bass strings are easier to read if you play the 12th-fret harmonic.",
              "On a laptop, hold the instrument close to the built-in microphone.",
            ],
          },
          "Need a reference pitch to tune by ear? The Tone Generator plays any frequency, and A4 is 440 Hz. Then keep time with the Metronome. If the tuner doesn't react at all, check your input with the Microphone Test.",
        ],
      },
    ],
    faq: [
      { q: "How do I tune a guitar online?", a: "Press Start, choose Guitar, play the low E string and turn its peg until the needle is centred and green. Repeat for A, D, G, B and high E." },
      { q: "What is a cent?", a: "One hundredth of a semitone. Within 5 cents is in tune for most listeners." },
      { q: "Why does the tuner jump around?", a: "Background noise, several strings ringing, or the attack of the note. Mute the other strings and wait a moment after plucking." },
      { q: "Should I tune to 440 or 432 Hz?", a: "440 Hz is the modern standard and what other musicians and recordings use. Change it only if your ensemble does." },
      { q: "Does it work on my phone?", a: "Yes, in Safari and Chrome. Allow microphone access when asked." },
    ],
  },

  "json-to-table": {
    title: "JSON Table Viewer: View JSON as a Table",
    description: "Paste a JSON array of objects and see it as a readable table with one column per key. Copy it as a Markdown table. Runs locally, nothing uploaded.",
    intro: [
      "Paste JSON (typically an array of objects from an API response, an export or a log) and see it laid out as a table, one row per object and one column per key. It's far easier to scan, compare and spot missing values than nested braces.",
      "Copy the result as a Markdown table for a README, a GitHub issue or documentation. Parsing happens in your browser, so API responses with private data stay on your machine.",
    ],
    steps: ["Paste JSON, or open a .json file.", "Read the table.", "Copy it as Markdown, or convert to CSV for a spreadsheet."],
    sections: [
      {
        h: "Example",
        body: [
          { code: "[\n  { \"id\": 1, \"name\": \"Ada\", \"role\": \"admin\" },\n  { \"id\": 2, \"name\": \"Linus\", \"role\": \"editor\" }\n]" },
          {
            table: {
              columns: ["id", "name", "role"],
              rows: [[1, "Ada", "admin"], [2, "Linus", "editor"]],
            },
          },
          "Objects with different keys still line up: a key missing from one object just leaves that cell empty.",
        ],
      },
      {
        h: "Next steps",
        body: [
          {
            list: [
              "Open it in Excel or Google Sheets: use JSON to CSV, or JSON to Excel for an .xlsx file.",
              "JSON won't parse? Find the error with the JSON Validator, or tidy it with the JSON Formatter.",
              "Nested objects are flattened into columns like address.city automatically; to get flattened JSON back as a file, use the JSON Flattener.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I view JSON as a table?", a: "Paste a JSON array of objects here. Each object becomes a row and each key a column." },
      { q: "What if my JSON is a single object, not an array?", a: "That works too. If the object holds an array under a key (like \"data\" or \"results\"), the first array found is shown as the table; otherwise the object becomes a single row." },
      { q: "How are nested objects shown?", a: "Nested objects are flattened automatically into dotted columns such as address.city. Arrays inside a row are shown as their JSON text in one cell." },
      { q: "Is my data uploaded?", a: "No. JSON is parsed and displayed in your browser." },
      { q: "Can I export the table?", a: "Copy it as Markdown here, or use JSON to CSV or JSON to Excel for spreadsheet files." },
    ],
  },

  "loan-payoff-calculator": {
    title: "Loan Payoff Calculator: When Will It Be Paid?",
    description: "See how long it takes to pay off a loan with a fixed monthly payment, how many payments, and the total interest. Find out what paying extra saves.",
    intro: [
      "Enter your loan balance, interest rate and monthly payment, and see how long until it's paid off, the number of payments and the total interest you'll pay. It works for car loans, student loans, personal loans and mortgages.",
      "Try a bigger payment to see what paying extra saves: on a $15,000 loan at 7%, paying $500 a month instead of $400 clears it 9 months sooner and saves about $440 in interest.",
    ],
    steps: ["Enter the current balance.", "Enter the annual interest rate and your monthly payment.", "Read the payoff time, number of payments and total interest."],
    sections: [
      {
        h: "What paying extra does",
        body: [
          {
            table: {
              caption: "$15,000 balance at 7% interest",
              columns: ["Monthly payment", "Payments", "Total interest"],
              rows: [
                ["$300", 60, "$2,786"],
                ["$400", 43, "$1,977"],
                ["$500", 34, "$1,537"],
              ],
            },
          },
          "Every extra dollar goes straight to principal, which lowers the interest charged every month after. Check first that your lender applies extra payments to principal and doesn't charge an early-repayment fee.",
        ],
      },
      {
        h: "The formula",
        body: [
          { code: "n = −log(1 − r × P ÷ M) ÷ log(1 + r)\n\nP = balance, M = monthly payment, r = annual rate ÷ 12 ÷ 100" },
          "If the payment doesn't cover the month's interest (P × r), the balance never falls and the calculator tells you the minimum. To work out the payment for a new loan, use the Loan Calculator; for credit cards, the Credit Card Payoff Calculator; for a mortgage with a full schedule, the Mortgage Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate how long to pay off a loan?", a: "Enter the balance, rate and monthly payment here. It uses the standard amortisation formula above." },
      { q: "Should I pay off my loan early?", a: "It saves interest at your loan's rate, a guaranteed return. Compare it with savings rates, keep an emergency fund, and check for prepayment penalties." },
      { q: "Is it better to pay biweekly?", a: "Paying half the monthly amount every two weeks makes 26 half-payments a year, the same as 13 monthly payments, so the loan is paid off sooner." },
      { q: "Why is my payment not reducing the balance?", a: "It's at or below the monthly interest. Raise it above the figure shown." },
      { q: "Is this exact?", a: "It assumes a fixed rate and the same payment every month. Lenders compound and round slightly differently, so treat it as a close estimate." },
    ],
  },

  "credit-card-payoff-calculator": {
    title: "Credit Card Payoff Calculator: Months, Interest",
    description: "See how many months it takes to pay off a credit card balance at your APR and monthly payment, the total interest and total paid. Compare payment amounts.",
    intro: [
      "Enter your card balance, APR and what you'll pay each month, and see how many months it takes to clear, the total interest and the total you'll pay. It assumes no new purchases, so it shows the real cost of the debt you have now.",
      "The numbers are often a shock: $5,000 at 22.9% APR paying $150 a month takes 54 months and costs about $3,000 in interest. Paying $300 instead takes 21 months and about $1,100.",
    ],
    steps: ["Enter your balance and the card's APR.", "Enter your planned monthly payment.", "Read the months to pay off, total interest and total paid."],
    sections: [
      {
        h: "How much your payment matters",
        body: [
          {
            table: {
              caption: "$5,000 balance at 22.9% APR, no new spending",
              columns: ["Monthly payment", "Months", "Total interest"],
              rows: [
                ["$150", 54, "$3,022"],
                ["$200", 35, "$1,860"],
                ["$300", 21, "$1,076"],
                ["$500", 12, "$602"],
              ],
            },
          },
          "At 22.9% APR the first month's interest on $5,000 is about $95, so a $100 payment barely moves the balance.",
        ],
      },
      {
        h: "Ways to pay it off faster",
        body: [
          {
            list: [
              "Avalanche: pay minimums on every card and put extra on the highest-APR card first. It saves the most interest.",
              "Snowball: put extra on the smallest balance first for quick wins that keep you motivated.",
              "Balance transfer: a 0% intro APR card (usually with a 3–5% fee) can pause interest while you pay down principal.",
              "Stop new spending on the card while paying it off, or the months shown here will grow.",
            ],
          },
          "For fixed loans such as personal or car loans, use the Loan Payoff Calculator; to compare a debt consolidation loan's payment, the Loan Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How long will it take to pay off my credit card?", a: "Enter your balance, APR and monthly payment here. Interest is added each month on the remaining balance, as card issuers do." },
      { q: "Why does paying the minimum take so long?", a: "Minimum payments are mostly interest, often 1% of the balance plus that month's interest, so the principal falls very slowly." },
      { q: "How is credit card interest calculated?", a: "Your APR ÷ 12 is applied to the balance each month (issuers actually use a daily rate, which is very close). 24% APR is about 2% a month." },
      { q: "Does it include new purchases?", a: "No. It assumes the balance only goes down. Add new spending to the balance to see its effect." },
      { q: "Is this financial advice?", a: "No, it's an estimate for planning." },
    ],
  },
};
