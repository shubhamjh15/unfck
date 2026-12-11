import type { Guide } from "./types";

/** Highest-demand tools, batch 5: device tests, recorder and statistics. */
export const TOP_GUIDES_5: Record<string, Guide> = {
  "mic-test": {
    title: "Microphone Test: Is My Mic Working? Check Now",
    description: "Test your microphone online: live level meter, waveform, spectrum and a record-and-playback check. Find out if your mic is silent, too quiet or clipping.",
    intro: [
      "Choose a microphone, press Start and allow access when your browser asks. Speak normally and you'll see the input level in dBFS with a peak hold, a live waveform and a frequency spectrum. The tool tells you in plain words whether the mic is silent, too quiet, fine or clipping.",
      "Then record a short clip and play it back to hear exactly what other people hear on a call. You can toggle noise suppression and echo cancellation to compare how they change your sound. The audio stays in this tab and is never uploaded.",
    ],
    steps: [
      "Choose a microphone from the list and press Start. Allow access when asked.",
      "Speak at your normal volume and watch the meter.",
      "Record a test clip and play it back.",
    ],
    sections: [
      {
        h: "Reading the level meter",
        body: [
          {
            table: {
              columns: ["Peak level", "Meaning", "What to do"],
              rows: [
                ["No movement", "Silent: no signal at all", "Check mute switches, the right device and permissions (below)"],
                ["Below about −40 dBFS", "Too quiet", "Move closer, raise the input gain in system settings"],
                ["−20 to −6 dBFS", "Good level for speech", "Nothing: you're set"],
                ["Hitting 0 dBFS", "Clipping (distortion)", "Lower the gain or move back a little"],
              ],
            },
          },
          "dBFS means decibels relative to full scale: 0 is the loudest a digital signal can be, so all real levels are negative.",
        ],
      },
      {
        h: "Microphone not working? Fix it step by step",
        body: [
          {
            list: [
              "Hardware: check the mute button on the headset or cable, and that the plug is fully in (USB or 3.5 mm).",
              "Browser permission: click the lock or settings icon next to the address bar and set Microphone to Allow, then reload.",
              "Windows: Settings → System → Sound → Input, pick the right device and check the volume. Also Settings → Privacy & security → Microphone → allow desktop and browser access.",
              "Mac: System Settings → Privacy & Security → Microphone, turn on your browser. Then Sound → Input to choose the device and level.",
              "Another app may be holding the mic (Zoom, Teams, Discord). Close it and try again.",
              "Device names only appear after you've allowed access once; if the list shows generic names, allow access and press Start again.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Testing the rest of your setup",
        body: [
          "Before a call or interview, check your camera with the Webcam Test and your output with the Speaker & Headphone Test. To record something longer and save it as MP3 or WAV, use the Voice Recorder.",
        ],
      },
    ],
    faq: [
      { q: "How do I know if my mic is working?", a: "Press Start and speak. If the meter moves and the playback sounds clear, it works. If the meter stays still, follow the troubleshooting steps above." },
      { q: "Is the microphone test private?", a: "Yes. The sound is analysed and recorded only in this tab; nothing is uploaded or saved." },
      { q: "Why does my mic sound muffled or robotic on playback?", a: "Noise suppression can do that. Toggle it off and record again to compare. Bluetooth headsets also switch to low-quality audio while the mic is in use." },
      { q: "Why is my mic so quiet?", a: "Raise the input level in your system sound settings, move closer (5–15 cm for a headset), and check you've selected the right device, not a built-in laptop mic across the room." },
      { q: "Does it work on iPhone and Android?", a: "Yes, in Safari and Chrome. Allow microphone access when prompted." },
    ],
  },

  "reaction-time-test": {
    title: "Reaction Time Test: How Fast Are Your Reflexes?",
    description: "Test your reaction time: click when the box turns green. Get your average, best and median over 3, 5 or 10 rounds, with a chart and a rating.",
    intro: [
      "Wait for the box to turn green, then click it, or press Space, as fast as you can. Over 3, 5 or 10 rounds you get your average, your best and your median time in milliseconds, with a bar chart of every round and a rating.",
      "Clicking before it turns green is caught and doesn't count, so you can't game it by guessing. The wait before green is random each round.",
    ],
    steps: [
      "Choose 3, 5 or 10 rounds and click to start.",
      "Wait for green, then click or press Space immediately.",
      "Repeat for each round and read your average, best and median.",
    ],
    sections: [
      {
        h: "What is a good reaction time?",
        body: [
          {
            table: {
              columns: ["Average", "Rating"],
              rows: [
                ["Under 180 ms", "Exceptional, competitive esports range"],
                ["180–220 ms", "Fast"],
                ["220–270 ms", "Typical adult"],
                ["270–350 ms", "Slower than average"],
                ["Over 350 ms", "Distracted, tired, or high device latency"],
              ],
            },
          },
          "Most people score around 250 ms on a visual test like this one. Reacting to sound is usually faster, around 170 ms.",
        ],
      },
      {
        h: "Your device is part of your score",
        body: [
          "The time includes your mouse or keyboard delay and your screen's delay, not just your brain. A 60 Hz screen adds up to about 16 ms before the green even appears; wireless mice and TVs in non-game mode add more. A 144 Hz or 240 Hz gaming monitor and a wired mouse can take 20–40 ms off. Check your display with the Refresh Rate Test and your mouse with the Mouse Tester.",
        ],
      },
      {
        h: "How to improve",
        body: [
          {
            list: [
              "Use the median rather than the best: it ignores lucky and distracted rounds.",
              "Sleep, caffeine and warming up all make a measurable difference; fatigue and alcohol slow you down.",
              "Watch the centre of the box with a relaxed hand resting on the button.",
              "Reaction time slows gradually with age, roughly a few milliseconds per decade after your twenties.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is the average human reaction time?", a: "About 250 ms for a visual signal like a colour change, measured on typical hardware." },
      { q: "Is 200 ms a good reaction time?", a: "Yes, that's fast: better than most people on a standard setup." },
      { q: "Why is my reaction time slower on my phone?", a: "Touchscreens add their own sensing delay, often 30–80 ms, so phone scores aren't comparable with mouse scores." },
      { q: "What happens if I click too early?", a: "The round is flagged as too early and doesn't count, so you can try it again." },
      { q: "Does typing speed relate to reaction time?", a: "Only loosely. Typing is mostly practised finger patterns; measure it separately with the Typing Speed Test." },
    ],
  },

  "voice-recorder": {
    title: "Online Voice Recorder: Record and Save as MP3",
    description: "Record your voice in the browser with pause and resume, a live level meter and multiple takes. Download as MP3, WAV or the original. Nothing is uploaded.",
    intro: [
      "Choose a microphone, press Record and talk. Pause and resume as often as you like, keep an eye on the level meter so you don't clip, and record several takes to compare side by side. There's no time limit and no account.",
      "Each take can be downloaded in your browser's native format (WebM/Opus, or M4A in Safari) or converted on your device to MP3 or WAV. Recordings exist only in this tab until you download them; nothing is uploaded.",
    ],
    steps: [
      "Choose a microphone and press Record; allow access when asked.",
      "Pause and resume as needed, then press Stop.",
      "Play the take back, then download it as MP3, WAV or the original format.",
    ],
    sections: [
      {
        h: "Which format should I download?",
        body: [
          {
            table: {
              columns: ["Format", "Best for", "Size (1 min of speech)"],
              rows: [
                ["MP3", "Sharing, email, WhatsApp, any device", "About 1 MB"],
                ["WAV", "Editing, transcription services, archiving", "About 5–10 MB"],
                ["Original (WebM/Opus or M4A)", "Smallest file with good quality", "Under 1 MB"],
              ],
            },
          },
        ],
      },
      {
        h: "Getting a clean recording",
        body: [
          {
            list: [
              "Record in a small, soft room: curtains, carpet and a sofa absorb echo. Bathrooms and empty rooms sound hollow.",
              "Stay 10–20 cm from the mic and speak across it rather than straight into it to avoid popping P and B sounds.",
              "Keep the meter peaking well below the top; you can't fix clipping afterwards.",
              "Turn off fans and notifications, and record a quick test take first. Check your mic with the Microphone Test if it sounds wrong.",
            ],
          },
        ],
      },
      {
        h: "After recording",
        body: [
          "Trim the silence at the start and end, cut out mistakes and even out the volume in the Audio Editor. To convert to another format such as M4A or OGG, use the Audio Converter; to remove pauses automatically, Remove Silence from Audio.",
        ],
      },
    ],
    faq: [
      { q: "Is there a time limit?", a: "No. Long recordings use more memory, so download each take when you're done, and before closing the tab." },
      { q: "Are my recordings uploaded or stored?", a: "No. They exist only in this tab's memory until you download them. Closing or reloading the tab deletes them." },
      { q: "Can I record on my iPhone or Android phone?", a: "Yes, in Safari or Chrome. Allow microphone access; iPhones save the original as M4A." },
      { q: "How do I record my voice as an MP3?", a: "Record, then choose MP3 when downloading. The conversion happens on your device with the LAME encoder." },
      { q: "Can I record computer audio, not just my voice?", a: "Not here: this records the microphone. To capture a tab's sound with your voice, use the Screen Recorder with tab audio on." },
    ],
  },

  "statistics-calculator": {
    title: "Statistics Calculator: Mean, Median, SD, Quartiles",
    description: "Paste numbers to get count, sum, mean, median, mode, range, standard deviation, variance and quartiles at once. Sample or population, explained.",
    intro: [
      "Paste or type a list of numbers, separated by commas, spaces or new lines, and get the full summary at once: count, sum, mean, median, mode, minimum, maximum, range, standard deviation, variance, and the first and third quartiles.",
      "By default the standard deviation and variance are for a sample (dividing by n − 1). Tick \"Treat as the whole population\" when your numbers are every value there is, not a sample of them. You can paste a column straight from Excel or Google Sheets.",
    ],
    steps: [
      "Paste or type your numbers in any separated format.",
      "Tick \"Treat as the whole population\" if the data is complete, not a sample.",
      "Read the statistics; they update as you type.",
    ],
    sections: [
      {
        h: "Worked example",
        body: [
          "For 4, 8, 15, 16, 23, 42:",
          {
            table: {
              columns: ["Statistic", "Value", "How"],
              rows: [
                ["Count", 6, "Number of values"],
                ["Sum", 108, "4 + 8 + 15 + 16 + 23 + 42"],
                ["Mean", 18, "108 ÷ 6"],
                ["Median", 15.5, "Middle of 15 and 16"],
                ["Mode", "No mode", "No value repeats"],
                ["Range", 38, "42 − 4"],
                ["Sample SD", "13.49", "√(910 ÷ 5)"],
                ["Population SD", "12.32", "√(910 ÷ 6)"],
                ["Q1 / Q3", "9.75 / 21.25", "Linear interpolation"],
              ],
            },
          },
        ],
      },
      {
        h: "Mean, median or mode?",
        body: [
          {
            list: [
              "Mean (average): best for roughly symmetric data. One extreme value pulls it a lot: here, 42 lifts the mean to 18 although most values are below it.",
              "Median: the middle value. Better for skewed data like incomes or house prices.",
              "Mode: the most common value. Useful for categories and shoe sizes.",
            ],
          },
        ],
      },
      {
        h: "Sample vs population, and matching Excel",
        body: [
          "Use the sample formulas (n − 1) when your data is a subset used to estimate a bigger group, which is the usual case in surveys and experiments. Use population (n) only when you have every value.",
          {
            table: {
              columns: ["This calculator", "Excel / Google Sheets"],
              rows: [
                ["Mean", "=AVERAGE(A:A)"],
                ["Median", "=MEDIAN(A:A)"],
                ["Mode", "=MODE.MULT(A:A)"],
                ["Sample SD / variance", "=STDEV.S(A:A) / =VAR.S(A:A)"],
                ["Population SD / variance", "=STDEV.P(A:A) / =VAR.P(A:A)"],
                ["Q1 / Q3", "=QUARTILE.INC(A:A,1) / =QUARTILE.INC(A:A,3)"],
              ],
            },
          },
          "For a deeper look at one measure, see the Standard Deviation Calculator and Quartile Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate the mean?", a: "Add all the values and divide by how many there are. 2, 4 and 9 sum to 15, so the mean is 5." },
      { q: "What if there are two modes?", a: "Both are listed. If no value repeats, it says No mode." },
      { q: "Should I use sample or population standard deviation?", a: "Sample, unless your data includes every member of the group you're describing. Most real-world data is a sample." },
      { q: "Why don't my quartiles match my textbook?", a: "There are several quartile methods. This uses linear interpolation, the same as Excel's QUARTILE.INC. Some textbooks use the median of each half, which can differ slightly on small data sets." },
      { q: "Can I paste numbers from a spreadsheet?", a: "Yes. Copy a column or row and paste: new lines, tabs, commas and spaces all work as separators." },
    ],
  },

  "proportion-calculator": {
    title: "Proportion Calculator: Solve A:B = C:X",
    description: "Solve proportions like 2:5 = 8:X by cross-multiplication, the rule of three. For recipes, unit prices, map scales, dosages and homework.",
    intro: [
      "Enter three known values of a proportion A : B = C : X and get the fourth. With 2 : 5 = 8 : X, the answer is X = 20. The calculator shows the rule it used (X = B × C ÷ A), so you can check it or copy the method into homework.",
      "This is the \"rule of three\" that solves a huge range of everyday problems: if 2 cups of flour make 5 pancakes, how many do 8 cups make?",
    ],
    steps: [
      "Enter A and B, the known pair.",
      "Enter C, the value that corresponds to A in the new pair.",
      "Read X, the value that corresponds to B.",
    ],
    sections: [
      {
        h: "Cross-multiplication",
        body: [
          { code: "A / B = C / X   →   A × X = B × C   →   X = B × C ÷ A\n\n2 / 5 = 8 / X   →   X = 5 × 8 ÷ 2 = 20" },
          "Multiply diagonally across the equals sign and divide by the remaining number. It works whenever two quantities rise and fall together at a constant rate (direct proportion).",
        ],
      },
      {
        h: "Real-world examples",
        body: [
          {
            table: {
              columns: ["Problem", "Set up", "Answer"],
              rows: [
                ["3 kg cost $7.50; what do 5 kg cost?", "3 : 7.50 = 5 : X", "$12.50"],
                ["A recipe for 4 uses 300 g pasta; for 6 people?", "4 : 300 = 6 : X", "450 g"],
                ["Map 1 : 50,000; 7 cm on the map is?", "1 : 50,000 = 7 : X", "350,000 cm = 3.5 km"],
                ["Car does 400 km on 32 l; fuel for 650 km?", "400 : 32 = 650 : X", "52 l"],
                ["A 1920-px-wide image is 1080 tall; height at 1280 wide?", "1920 : 1080 = 1280 : X", "720 px"],
              ],
            },
          },
        ],
      },
      {
        h: "When proportions don't apply",
        body: [
          "Inverse proportion is the opposite: more of one means less of the other. If 4 painters take 6 days, 8 painters take 3 days, so you multiply straight across instead: X = 4 × 6 ÷ 8. To express a single ratio as 1 : x or scale it, use the Ratio Calculator; to compare prices per unit, the Unit Price Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is the rule of three?", a: "A method for finding the fourth number in a proportion: multiply the two values on the diagonal and divide by the third. It's the same as cross-multiplication." },
      { q: "How do I solve a proportion with X on the left?", a: "Rearrange it so X is the fourth term: X : 5 = 8 : 20 is the same as 20 : 8 = 5 : X." },
      { q: "Can I use decimals and fractions?", a: "Yes, decimals work directly. Convert fractions first: 1/2 is 0.5." },
      { q: "How do I check a proportion is true?", a: "Cross-multiply: 2 : 5 = 8 : 20 is true because 2 × 20 = 5 × 8 = 40." },
      { q: "Is percentage a proportion?", a: "Yes: X% of Y is the proportion X : 100 = answer : Y. The Percentage Calculator handles every form directly." },
    ],
  },

  "lcm-calculator": {
    title: "LCM Calculator: Least Common Multiple of Numbers",
    description: "Find the least common multiple (LCM) of two or more numbers instantly, with methods explained: listing multiples, prime factors and the GCD formula.",
    intro: [
      "Enter two or more whole numbers, separated by commas or spaces, and get their least common multiple: the smallest number that every one of them divides into exactly. The LCM of 4, 6 and 15 is 60.",
      "It uses exact big-integer arithmetic, so it stays correct for very large numbers and long lists, where the LCM can grow quickly.",
    ],
    steps: [
      "Type the numbers, for example 4, 6, 15.",
      "Read the least common multiple.",
      "Use it as the common denominator for fractions, or to find when repeating events line up.",
    ],
    sections: [
      {
        h: "Three ways to find the LCM",
        body: [
          {
            list: [
              "List multiples: 4 → 4, 8, 12, 16, 20, 24…; 6 → 6, 12, 18, 24…. The first in both lists is 12.",
              "Prime factors: write each number as primes and take the highest power of each: 4 = 2², 6 = 2 × 3, 15 = 3 × 5, so LCM = 2² × 3 × 5 = 60.",
              "GCD formula (fastest, and what this calculator uses): LCM(a, b) = |a × b| ÷ GCD(a, b). For three or more numbers, apply it pairwise: LCM(LCM(4, 6), 15) = LCM(12, 15) = 60.",
            ],
            ordered: true,
          },
          "Find prime factors with the Prime Factorization Calculator and the greatest common divisor with the GCD Calculator.",
        ],
      },
      {
        h: "Where LCM is used",
        body: [
          {
            list: [
              "Adding fractions: the lowest common denominator of 1/4 + 1/6 is LCM(4, 6) = 12, so 3/12 + 2/12 = 5/12. The Fraction Calculator does the whole sum.",
              "Schedules: buses every 12 and 18 minutes leave together every LCM(12, 18) = 36 minutes.",
              "Gears and cycles: two gears with 12 and 20 teeth return to the same position after LCM(12, 20) = 60 teeth.",
            ],
          },
        ],
      },
      {
        h: "LCM of common pairs",
        body: [
          {
            table: {
              columns: ["Numbers", "LCM", "Numbers", "LCM"],
              rows: [
                ["2, 3", 6, "6, 8", 24],
                ["3, 4", 12, "8, 12", 24],
                ["4, 6", 12, "9, 12", 36],
                ["5, 10", 10, "12, 15", 60],
                ["6, 9", 18, "12, 18", 36],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "What is the LCM of 12 and 18?", a: "36. 12 = 2² × 3 and 18 = 2 × 3², so LCM = 2² × 3² = 36." },
      { q: "What's the difference between LCM and GCD?", a: "The LCM is the smallest number both divide into; the GCD (or HCF) is the largest number that divides both. For 12 and 18, LCM = 36 and GCD = 6, and 36 × 6 = 12 × 18." },
      { q: "Can I find the LCM of more than two numbers?", a: "Yes, enter as many as you like." },
      { q: "What is the LCM if one number is 0?", a: "0, by convention, since 0 is a multiple of every number." },
      { q: "How do I find the LCM in Excel?", a: "=LCM(4, 6, 15) returns 60." },
    ],
  },
};
