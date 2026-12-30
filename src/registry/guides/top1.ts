import type { Guide } from "./types";

/** Highest-demand tools, batch 1 (search volumes from OpenSEO, Dec 2026). */
export const TOP_GUIDES_1: Record<string, Guide> = {
  stopwatch: {
    title: "Online Stopwatch With Laps, Full Screen, Free",
    description: "A precise online stopwatch with lap times, fastest and slowest splits, keyboard shortcuts and CSV export. Keeps counting in a background tab.",
    intro: [
      "Press Start (or the Space bar) and the stopwatch counts in hours, minutes, seconds and hundredths. Press L to record a lap: each lap shows its own split and the running total, and the fastest and slowest splits are highlighted so you can see consistency at a glance.",
      "The time is calculated from your device's high-resolution clock, not by adding up ticks, so it stays accurate when you switch tabs, lock the screen briefly or the page is busy. When you're done, export every lap as a CSV file for a spreadsheet.",
    ],
    steps: [
      "Press Start, or the Space bar, to begin timing.",
      "Press Lap, or L, each time a lap, rep or segment ends. The list shows the split and the total so far.",
      "Press Space to pause and again to resume. Export the laps as CSV, or press R while paused to reset to zero.",
    ],
    sections: [
      {
        h: "Keyboard shortcuts",
        body: [
          {
            table: {
              columns: ["Key", "What it does"],
              rows: [
                ["Space", "Start, pause and resume"],
                ["L or Enter", "Record a lap (split)"],
                ["R", "Reset to zero and clear laps (while paused)"],
              ],
            },
          },
          "Shortcuts work as long as the stopwatch page has focus. Click anywhere on it first if you've been typing somewhere else.",
        ],
      },
      {
        h: "Lap time vs split time",
        body: [
          "People use the two words differently, so here is how this page shows them. The lap time is how long that one lap took. The total is the time on the clock when you pressed Lap. If you run four 400 m laps in 1:32, 1:35, 1:31 and 1:38, the totals read 1:32, 3:07, 4:38 and 6:16.",
          "The fastest and slowest laps are highlighted automatically, which is useful for interval training, swimming lengths, speech rehearsals and timing repeated tasks at work.",
        ],
      },
      {
        h: "What people use it for",
        body: [
          {
            list: [
              "Running, swimming and cycling intervals, with each rep as a lap.",
              "Study sessions: time focused blocks, or use the Pomodoro Timer if you want automatic breaks.",
              "Speeches and presentations: lap each section to see where the time goes. The Speaking Time Calculator estimates the length from the script before you rehearse.",
              "Cooking, experiments and lab work, where a CSV of the times is handy afterwards.",
              "Games and quizzes, on a projector or a second screen.",
            ],
          },
        ],
      },
      {
        h: "Other ways to use a stopwatch",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["iPhone", "Clock app → Stopwatch. Swipe the face for the analogue view."],
                ["Android", "Clock app → Stopwatch. Lap is the flag button."],
                ["Apple Watch", "Open the Stopwatch app, or ask Siri to start the stopwatch."],
                ["Google search", "Search \"stopwatch\" for a simple one without laps export."],
                ["Python", "import time; t = time.perf_counter(); … ; print(time.perf_counter() - t)"],
                ["This page", "Any browser, with lap highlighting and CSV export."],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Does the stopwatch keep running if I switch tabs?", a: "Yes. The elapsed time is worked out from the clock when you return, not counted tick by tick, so a background tab doesn't make it lose time. The display just catches up when you look again." },
      { q: "How accurate is an online stopwatch?", a: "The clock itself is accurate to well under a millisecond. The limit is your reaction time pressing the button, typically 0.15 to 0.25 seconds, which is the same with any handheld stopwatch." },
      { q: "Can I export my lap times?", a: "Yes. Export CSV downloads every lap with its split and total, ready for Excel, Google Sheets or Numbers." },
      { q: "Can I use it full screen?", a: "Press F11 on Windows or Ctrl + Cmd + F on a Mac to make the browser full screen, which is handy for a classroom projector or a gym screen." },
      { q: "Does it need an internet connection?", a: "Only to load the page. After that the stopwatch runs entirely on your device." },
      { q: "What's the difference between a stopwatch and a timer?", a: "A stopwatch counts up from zero to measure how long something takes. A timer counts down from a set time and alerts you at zero: use the Countdown Timer for that." },
    ],
  },

  "mortgage-calculator": {
    title: "Mortgage Calculator With Taxes and Insurance",
    description: "Work out your monthly mortgage payment with down payment, property tax and insurance, total interest and a year-by-year amortization schedule.",
    intro: [
      "Enter the home price, your down payment (as a percentage or an amount), the interest rate and the term, and the calculator shows the monthly principal and interest payment, the monthly total including property tax and home insurance, the loan amount and the total interest over the life of the loan.",
      "Below the figures, a year-by-year amortization table shows how much of each year's payments goes to principal and how much to interest, and the balance left at the end of each year. Everything is calculated in your browser as you type.",
    ],
    steps: [
      "Enter the home price and your down payment. Switch \"Down payment in\" between % and an amount.",
      "Enter the interest rate and the term in years (30 and 15 are the most common).",
      "Optionally add yearly property tax and home insurance to see the full monthly cost, then read the schedule below.",
    ],
    sections: [
      {
        h: "The mortgage payment formula",
        body: [
          "The monthly principal and interest payment on a fixed-rate mortgage is:",
          { code: "M = P × r ÷ (1 − (1 + r)^−n)\n\nP = loan amount (price − down payment)\nr = annual rate ÷ 12 ÷ 100\nn = number of monthly payments (years × 12)" },
          "Example: a $400,000 home with 20% down is a $320,000 loan. At 6.5% for 30 years, r = 0.0054167 and n = 360, so M = $2,022.62 a month. Over 30 years you pay $408,142 in interest, more than the loan itself.",
          "In Excel or Google Sheets the same payment is =PMT(6.5%/12, 360, -320000).",
        ],
      },
      {
        h: "How the rate and term change the payment",
        body: [
          {
            table: {
              caption: "$320,000 loan, fixed rate",
              columns: ["Rate", "Term", "Monthly payment", "Total interest"],
              rows: [
                ["6.0%", "30 years", "$1,918.56", "$370,682"],
                ["6.5%", "30 years", "$2,022.62", "$408,142"],
                ["7.0%", "30 years", "$2,128.97", "$446,428"],
                ["6.5%", "15 years", "$2,787.54", "$181,758"],
              ],
            },
          },
          "Half a percentage point moves the payment by about $100 a month on this loan. A 15-year term costs about $765 more a month but saves over $226,000 in interest.",
        ],
      },
      {
        h: "Why so little goes to principal at first",
        body: [
          "Interest is charged on the balance you still owe, which is largest at the start. In the first year of the example loan, $20,695 of your payments is interest and only $3,577 pays down the loan. The split slowly reverses: in the last years almost the whole payment is principal. The amortization table on this page shows the split for every year.",
        ],
      },
      {
        h: "Paying extra each month",
        body: [
          "Extra payments go straight to principal, so they cut both the term and the interest. Paying $2,322.62 instead of $2,022.62 (an extra $300) on the example loan clears it in 254 months instead of 360 and saves about $138,000 in interest. To try your own numbers, enter the balance, rate and the larger payment in the Loan Payoff Calculator.",
        ],
      },
      {
        h: "What's in a real monthly payment (PITI)",
        body: [
          {
            list: [
              "Principal and interest: what this calculator works out from the loan.",
              "Taxes: property tax, often paid monthly into an escrow account. Enter the yearly amount.",
              "Insurance: homeowners insurance. Enter the yearly premium.",
              "Not included: PMI (private mortgage insurance, usually required in the US with less than 20% down), HOA fees and closing costs. Add these from your lender's estimate.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How much house can I afford?", a: "A common rule is that housing costs (principal, interest, tax and insurance) should stay under about 28% of your gross monthly income. On $8,000 a month that's $2,240. Work backwards by adjusting the price here until the monthly total fits." },
      { q: "Does this include PMI?", a: "No. PMI depends on your credit score and lender, typically 0.3% to 1.5% of the loan a year. Divide your quote by 12 and add it to the monthly total." },
      { q: "Is a 15-year or a 30-year mortgage better?", a: "A 15-year loan has a higher payment but usually a lower rate and far less total interest. A 30-year loan keeps the payment affordable and leaves room to pay extra when you can. The tables above show the trade-off for one example." },
      { q: "Does it work for UK, Canadian or Indian home loans?", a: "Yes for the payment itself: the formula is the same for any fixed-rate repayment loan. Set the currency symbol, and use the EMI Calculator for Indian home loans quoted per annum. Canadian fixed mortgages compound semi-annually, so the real payment there is slightly lower than shown." },
      { q: "Does it handle adjustable-rate (ARM) mortgages?", a: "Not directly. Calculate the payment for the initial rate, then again at the rate you expect after the reset, using the remaining balance from the schedule." },
      { q: "Is this financial advice?", a: "No. It's an estimate for planning. Lenders add fees and round differently, so use their Loan Estimate for the final figures." },
    ],
  },

  "random-number-generator": {
    title: "Random Number Generator: 1–100, No Repeats",
    description: "Pick random numbers in any range: 1–10, 1–100 or your own. No repeats, decimals and sorting, using your device's cryptographically secure random source.",
    intro: [
      "Set a minimum and a maximum, choose how many numbers you want and press Generate. Tick No repeats to draw unique numbers, like a raffle or lottery draw, and Sort to put them in order. Set decimal places for random decimals instead of whole numbers.",
      "The numbers come from your browser's cryptographic random source (crypto.getRandomValues), with rejection sampling so every number in the range is exactly as likely as every other. It never uses Math.random, and nothing is sent to a server.",
    ],
    steps: [
      "Enter the Min and Max. Both are included, so 1 to 100 can give 1 or 100.",
      "Set How many, and tick No repeats if each number may appear only once.",
      "Press Generate. Up to 10,000 numbers at a time; long lists come one per line for easy copying.",
    ],
    sections: [
      {
        h: "Common ranges",
        body: [
          {
            table: {
              columns: ["Use", "Min", "Max", "Settings"],
              rows: [
                ["Pick a number 1–10", 1, 10, "How many 1"],
                ["Pick a number 1–100", 1, 100, "How many 1"],
                ["Roll a die", 1, 6, "Or use the Dice Roller"],
                ["Raffle winner from 250 tickets", 1, 250, "How many 1"],
                ["6 lottery numbers from 49", 1, 49, "How many 6, No repeats, Sort"],
                ["Random PIN", 0, 9, "How many 4 (or use the PIN Generator)"],
                ["Random percentage", 0, 100, "Decimal places 2"],
              ],
            },
          },
        ],
      },
      {
        h: "Is it truly random?",
        body: [
          "Computers produce two kinds of randomness. A pseudo-random generator (like Math.random in JavaScript or rand() in Excel) follows a formula from a starting seed; it looks random but is predictable to anyone who knows the state. A cryptographically secure generator, used here, is seeded by the operating system from unpredictable hardware events, and is the same source used to create encryption keys.",
          "A naive way to pick 1 to 6 is to take a random number and use the remainder after dividing by 6. That makes some results slightly more likely than others (modulo bias). This generator throws away the values that would cause the bias and draws again, so the distribution is exactly even.",
        ],
      },
      {
        h: "Random numbers in Excel, Python and other tools",
        body: [
          {
            table: {
              columns: ["Where", "Formula or code"],
              rows: [
                ["Excel / Google Sheets", "=RANDBETWEEN(1,100) (recalculates on every edit)"],
                ["Excel 365, no duplicates", "=TAKE(SORTBY(SEQUENCE(100),RANDARRAY(100)),10)"],
                ["Python", "random.randint(1, 100), or secrets.randbelow(100) + 1 for security"],
                ["Python, no repeats", "random.sample(range(1, 101), 10)"],
                ["JavaScript", "crypto.getRandomValues(new Uint32Array(1))[0] % 100 + 1 (has slight bias)"],
                ["Calculator (Casio)", "RanInt#(1,100) or Ran# × range"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I generate random numbers without repeats?", a: "Tick No repeats. The tool refuses if you ask for more unique whole numbers than the range holds, for example 20 unique numbers between 1 and 10." },
      { q: "Can I use this for a giveaway or raffle?", a: "Yes. Number your entries, set Min to 1 and Max to the number of entries, and draw. For names instead of numbers, paste the list into the Random Line Picker." },
      { q: "Are the numbers really fair?", a: "Yes. Each number in the range has exactly the same chance, using the cryptographically secure random source with rejection sampling to remove bias." },
      { q: "Can I generate negative numbers or decimals?", a: "Both. Min can be negative (for example −50 to 50), and Decimal places (up to 10) gives random decimals within the range." },
      { q: "Can I get the same numbers again?", a: "No. There's no seed to reuse, which is the point of a secure generator. Copy or save the results if you need to keep them." },
      { q: "How do I pick lottery numbers?", a: "Set Min 1, Max to your lottery's highest number (for example 49 or 69), How many to the numbers drawn, and tick No repeats and Sort. Every combination is equally likely, as in the real draw." },
    ],
  },

  "coin-flip": {
    title: "Coin Flip: Heads or Tails, Flip a Coin Online",
    description: "Flip a fair coin online: heads or tails in one click, or flip up to 1,000 times and see the counts and percentages. Uses a secure random source.",
    intro: [
      "Press Flip for an instant heads or tails. Each flip is a true 50/50 using your device's cryptographically secure random generator, not a pattern or an animation that can be predicted.",
      "Set Flips to any number up to 1,000 to toss many coins at once. You get every result in order plus the count and percentage of heads and tails, which is a quick way to see probability at work.",
    ],
    steps: [
      "Leave Flips at 1 for a single toss, or enter up to 1,000.",
      "Press Flip coin.",
      "Read the result. For many flips, you see heads and tails counts, percentages and the full sequence.",
    ],
    sections: [
      {
        h: "Is a coin flip really 50/50?",
        body: [
          "This one is: each flip picks heads or tails with exactly equal probability, independently of every previous flip. A real coin is very close but not quite. A 2023 study of 350,757 flips by 48 people found a coin lands on the same side it started about 50.8% of the time, because of slight wobble in the toss.",
          "Streaks are normal. In 100 fair flips, a run of 6 or more heads or tails in a row happens more often than not. Ten heads in a row does not make tails \"due\": the next flip is still 50/50 (the gambler's fallacy).",
        ],
      },
      {
        h: "What to expect over many flips",
        body: [
          {
            table: {
              columns: ["Flips", "Typical range of heads", "Chance of exactly half"],
              rows: [
                [10, "3 to 7", "24.6%"],
                [100, "40 to 60", "8.0%"],
                [1000, "469 to 531", "2.5%"],
              ],
            },
          },
          "The share of heads gets closer to 50% as you flip more (the law of large numbers), but getting exactly half becomes less likely. Try 1,000 flips to see it.",
        ],
      },
      {
        h: "Ways to use it",
        body: [
          {
            list: [
              "Settle a decision or a yes/no question: heads yes, tails no.",
              "Decide who kicks off, serves or goes first in a game.",
              "Teach probability in class with 10, 100 and 1,000 flips.",
              "For more than two options, use the Dice Roller or the Random Number Generator; to pick from a list of names, use the Random Line Picker.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I flip more than one coin?", a: "Yes, up to 1,000 flips at once, with the full sequence and the heads/tails percentages." },
      { q: "Is this coin flip rigged or random?", a: "Random. It uses crypto.getRandomValues, the secure random source browsers use for encryption, so neither side is favoured and results can't be predicted." },
      { q: "How do I flip a coin with Google?", a: "Searching \"flip a coin\" shows Google's own coin. This page works the same way and adds multiple flips and statistics." },
      { q: "What are the odds of getting heads 3 times in a row?", a: "1 in 8 (12.5%): 1/2 × 1/2 × 1/2. Five in a row is 1 in 32, and ten in a row is 1 in 1,024." },
      { q: "Does it work on my phone?", a: "Yes, in any mobile browser. Nothing to install." },
    ],
  },

  metronome: {
    title: "Online Metronome: Free, Accurate, Tap Tempo",
    description: "A rock-steady online metronome: 20–300 BPM, 4/4, 3/4, 6/8 and more, subdivisions, accents, tap tempo and a speed trainer. Free, nothing to install.",
    intro: [
      "Set the tempo from 20 to 300 BPM, choose the time signature and press Start. The clicks are scheduled ahead on the browser's audio clock rather than with page timers, so the beat stays steady even when the page is busy or your device is under load.",
      "Accent the first beat of every bar, subdivide into eighths, sixteenths or triplets, and pick from three click sounds. Tap tempo finds the BPM of a song you're listening to, and the speed trainer raises the tempo every few bars up to a target, the classic way to build speed on a hard passage.",
    ],
    steps: [
      "Set the BPM with the slider, the arrow keys or by typing, and pick the beats per bar.",
      "Press Start or Space. Press T repeatedly in time with a song to set the tempo by tapping.",
      "Turn on the speed trainer to step the tempo up automatically as you practise.",
    ],
    sections: [
      {
        h: "Common tempos",
        body: [
          {
            table: {
              columns: ["BPM", "Italian term", "Feels like"],
              rows: [
                ["40–60", "Largo / Lento", "Very slow, a funeral march"],
                ["66–76", "Adagio", "Slow ballad"],
                ["76–108", "Andante", "Walking pace"],
                ["108–120", "Moderato / Allegretto", "Most pop songs"],
                ["120–156", "Allegro", "Fast and bright, dance music"],
                ["168–200", "Presto", "Very fast, punk, drum and bass halves"],
              ],
            },
          },
          "60 BPM is exactly one click per second, handy for timing practice. 120 BPM is two per second.",
        ],
      },
      {
        h: "Time signatures and subdivisions",
        body: [
          {
            list: [
              "4/4: four beats per bar, the default for most pop, rock and hip-hop.",
              "3/4: three beats, waltzes and many folk songs.",
              "6/8: six eighth notes in two groups of three. Count it as two strong beats with three subdivisions each.",
              "9/8 and 12/8: three or four groups of three, common in blues shuffles and jigs.",
              "Subdivisions add quieter clicks between beats: eighths (2 per beat), triplets (3), sixteenths (4). They make it much easier to keep fast runs even.",
            ],
          },
        ],
      },
      {
        h: "How to practise with a metronome",
        body: [
          {
            list: [
              "Start slow enough to play the passage perfectly, often 60–70% of the target tempo.",
              "Play it cleanly three times, then raise the tempo by 4 to 8 BPM. The speed trainer automates this.",
              "If mistakes appear, drop back two steps rather than pushing through.",
              "Tune up with the Online Tuner before you start, and use the Tone Generator for a steady reference pitch when practising intonation.",
              "To build your own internal time, halve the tempo and hear each click as beats 2 and 4, like a drummer's backbeat.",
            ],
            ordered: true,
          },
        ],
      },
    ],
    faq: [
      { q: "Is this online metronome accurate?", a: "Yes. Each click is scheduled in advance on the Web Audio clock, which runs independently of the page, so it doesn't drift or stutter like metronomes built on ordinary JavaScript timers." },
      { q: "How do I find the BPM of a song?", a: "Press T (or the Tap button) in time with the beat for a few bars; the tempo settles on the average. The BPM Tapper does the same and shows the result as you tap." },
      { q: "Can I use it for 6/8 time?", a: "Yes. Choose 6/8 and the accents fall on beats 1 and 4, so you feel the two main pulses." },
      { q: "Does it work on my phone?", a: "Yes. Turn off silent mode on an iPhone, because the ring/silent switch mutes browser audio." },
      { q: "Why is my metronome out of sync with my recording software?", a: "Bluetooth headphones add 100–300 ms of delay. Use wired headphones or your DAW's built-in click when recording." },
    ],
  },

  "gpa-calculator": {
    title: "GPA Calculator: 4.0 Scale With Credits",
    description: "Calculate your GPA on the 4.0 scale from letter grades and credit hours. One course per line, with a breakdown of grade points per course.",
    intro: [
      "Type one course per line with its letter grade and credit hours, like \"A- 3\" or \"Biology B+ 4\", and the calculator returns your GPA on the standard US 4.0 scale and your total credits. A table shows the grade points each course contributes, so you can see which classes pull your average up or down.",
      "You can also enter grades as grade points (for example 3.7) if your transcript uses numbers. The calculation runs in your browser; your grades aren't sent or saved anywhere.",
    ],
    steps: [
      "Enter one course per line: the grade and the credit hours, separated by a space, comma or tab. A course name in front is fine.",
      "The GPA and total credits update as you type.",
      "Check the table: points = grade value × credits.",
    ],
    sections: [
      {
        h: "How GPA is calculated",
        body: [
          "Multiply each grade's points by the course credits, add those up, and divide by the total credits:",
          { code: "GPA = Σ (grade points × credits) ÷ Σ credits" },
          "Example: A− (3.7) in a 3-credit course, B+ (3.3) in a 4-credit course, A (4.0) in a 3-credit course and B (3.0) in a 3-credit course. That's 11.1 + 13.2 + 12 + 9 = 45.3 points over 13 credits, a GPA of 3.48.",
        ],
      },
      {
        h: "Letter grade to GPA points",
        body: [
          {
            table: {
              columns: ["Letter", "Points", "Typical %"],
              rows: [
                ["A+ / A", "4.0", "93–100"],
                ["A−", "3.7", "90–92"],
                ["B+", "3.3", "87–89"],
                ["B", "3.0", "83–86"],
                ["B−", "2.7", "80–82"],
                ["C+", "2.3", "77–79"],
                ["C", "2.0", "73–76"],
                ["C−", "1.7", "70–72"],
                ["D+", "1.3", "67–69"],
                ["D", "1.0", "65–66"],
                ["D−", "0.7", "below 65"],
                ["F", "0.0", "below 60–65"],
              ],
            },
          },
          "Some schools count A+ as 4.3; enter 4.3 as the grade if yours does. Percentage cut-offs vary by school, so check your syllabus.",
        ],
      },
      {
        h: "Cumulative and weighted GPA",
        body: [
          {
            list: [
              "Cumulative GPA: list every course from every semester. Or add a line per past semester with its GPA as the grade and its total credits as the credits; the result is the same.",
              "Weighted (high school) GPA: honors and AP classes often get +0.5 or +1.0 on top of the 4.0 scale. This calculator gives the unweighted GPA (numeric grades are accepted up to 4.3); for a weighted GPA, add the bonus points for those courses to the result by hand: extra points × their credits ÷ total credits.",
              "Pass/fail courses usually don't count toward GPA. Leave them out.",
              "GPA is a credit-weighted average. The Weighted Average Calculator does the same maths for any values and weights, such as assignment scores and their percentage of the final grade.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "What is a good GPA?", a: "On the 4.0 scale, 3.0 (a B average) is generally solid, 3.5 and above is strong, and many graduate programs and scholarships ask for at least 3.0 to 3.5." },
      { q: "How do I raise my GPA?", a: "Courses with more credits move it more. Add a line for your planned courses with the grades you're aiming for to see what's realistic, and use the Final Grade Calculator to find the exam score you need in a single course." },
      { q: "How do I convert a percentage to GPA?", a: "Map each percentage to its letter grade using your school's scale (the table above shows the common one), then enter the letters here." },
      { q: "Does it support the 4.3 or 5.0 scale?", a: "Letters are scored on the 4.0 scale, and you can type numeric grade points up to 4.3 (for schools where A+ is 4.3). Weighted 5.0 scales aren't supported directly; see the weighted GPA note above." },
      { q: "How do I calculate GPA in Excel?", a: "Put grade points in column B and credits in column C, then use =SUMPRODUCT(B2:B10,C2:C10)/SUM(C2:C10)." },
    ],
  },

  "scientific-calculator": {
    title: "Scientific Calculator Online: Free, No Sign-up",
    description: "A free online scientific calculator: sin, cos, tan, log, ln, square roots, powers, factorials, π and e, in degrees or radians. Type whole expressions.",
    intro: [
      "Type an expression the way you'd write it, like sqrt(2) * sin(45) + 3^2 − 5!, and see the answer instantly. Switch between degrees and radians for trigonometry, and put several calculations on separate lines to work through a problem step by step: each line gets its own result.",
      "The expression is read by a small, purpose-built math parser, not JavaScript's eval, so nothing you paste can run as code. It understands implicit multiplication (2π, 3(4+1)), percentages, factorials and nested functions.",
    ],
    steps: [
      "Choose degrees or radians for angles.",
      "Type an expression. The result appears as you type.",
      "Add more lines for more calculations; copy the results with one click.",
    ],
    sections: [
      {
        h: "Functions and symbols you can use",
        body: [
          {
            table: {
              columns: ["Type", "Meaning", "Example"],
              rows: [
                ["+ − * / ^", "Add, subtract, multiply, divide, power", "2^10 = 1024"],
                ["!", "Factorial", "5! = 120"],
                ["%", "Percent (divides by 100)", "15% * 80 = 12"],
                ["sqrt( ), cbrt( ), nroot(x, n)", "Square, cube and nth roots", "nroot(81, 4) = 3"],
                ["sin cos tan", "Trigonometry (in the chosen unit)", "sin(30) = 0.5 in degrees"],
                ["asin acos atan", "Inverse trig", "atan(1) = 45 in degrees"],
                ["sinh cosh tanh", "Hyperbolic functions", "cosh(0) = 1"],
                ["log( ), log(x, b)", "Base-10 log, or log to any base", "log(8, 2) = 3"],
                ["ln( ), log2( ), exp( )", "Natural log, base-2 log, e^x", "ln(e) = 1"],
                ["abs floor ceil round", "Absolute value and rounding", "round(2.5) = 3"],
                ["min( ) max( ) pow( )", "Smallest, largest, power", "max(3, 7, 2) = 7"],
                ["pi (π), e, tau, phi", "Constants", "2π = 6.2832"],
              ],
            },
          },
          "You can type × ÷ − π and √ directly; they're converted for you.",
        ],
      },
      {
        h: "Degrees or radians?",
        body: [
          "If sin(90) gives 0.894 instead of 1, you're in radians. School geometry and most everyday angles use degrees; calculus, physics formulas and programming languages use radians. One full turn is 360° or 2π radians, so 180° = π. The Angle Converter switches between the two.",
        ],
      },
      {
        h: "Order of operations",
        body: [
          "The calculator follows the standard order (PEMDAS / BODMAS): brackets first, then powers and factorials, then multiplication and division, then addition and subtraction, left to right. So 2 + 3 × 4 = 14, and (2 + 3) × 4 = 20. When in doubt, add brackets.",
        ],
      },
    ],
    faq: [
      { q: "Is this like a TI-84 or Casio calculator?", a: "For arithmetic, powers, roots, logs, trig and factorials, yes. It doesn't graph functions or solve equations; for those use the Quadratic Equation Solver, the System of Equations Solver or a graphing tool." },
      { q: "How do I type exponents and roots?", a: "Use ^ for powers (3^4) and sqrt( ) for square roots. For other roots use nroot(x, n), or a fractional power such as 27^(1/3)." },
      { q: "How do I enter scientific notation?", a: "Multiply by a power of ten: 6.02 * 10^23. Very large or small results are shown in e-notation, for example 6.02e23." },
      { q: "Why does it say Undefined?", a: "The expression has no real answer, such as 0/0 or sqrt(−1). Dividing any other number by zero shows ∞ or −∞." },
      { q: "Can I do several calculations at once?", a: "Yes: one per line. Each line shows its own result, and a line with an error is flagged without stopping the others." },
    ],
  },

  "tip-calculator": {
    title: "Tip Calculator: Tip, Total and Split the Bill",
    description: "Work out the tip and total on any bill, then split it between people. See the tip per person instantly, with common US tipping percentages explained.",
    intro: [
      "Enter the bill, the tip percentage and the number of people, and you instantly see the tip, the total, what each person pays and each person's share of the tip. It's built for the end of a meal, a taxi ride or a salon visit when you want the number fast.",
      "Everything works on your phone in the browser, with no app to install and nothing stored.",
    ],
    steps: [
      "Enter the bill amount (before or after tax, see below).",
      "Set the tip percentage, for example 15, 18 or 20.",
      "Enter how many people are splitting. The per-person amount updates as you type.",
    ],
    sections: [
      {
        h: "The math, and a quick mental trick",
        body: [
          { code: "Tip = bill × tip % ÷ 100\nTotal = bill + tip\nPer person = total ÷ people" },
          "Example: a $64 bill with a 15% tip is $9.60, for a total of $73.60, or $36.80 each for two people.",
          "In your head: 10% is the bill with the decimal point moved one place ($6.40). Double it for 20% ($12.80); add half of the 10% for 15% ($6.40 + $3.20 = $9.60).",
        ],
      },
      {
        h: "How much to tip in the US",
        body: [
          {
            table: {
              columns: ["Service", "Usual tip"],
              rows: [
                ["Sit-down restaurant", "15–20%, 20% or more for great service"],
                ["Bar", "$1–2 per drink, or 15–20% of the tab"],
                ["Food delivery", "15–20%, at least $3–5"],
                ["Taxi / rideshare", "15–20%"],
                ["Hair salon, nails, spa", "15–20%"],
                ["Hotel housekeeping", "$2–5 per night"],
                ["Movers", "$20–50 per mover for a full day, or 15–20% of the bill"],
                ["Counter service / takeout", "Optional, 0–10%"],
              ],
            },
          },
          "To add sales tax to a price first, use the Sales Tax Calculator; for any other 'what is X% of Y' sum, the Percentage Calculator. Customs differ: in much of Europe service is often included and rounding up is normal, and in Japan tipping is generally not expected.",
        ],
      },
      {
        h: "Tip before or after tax?",
        body: [
          "Etiquette guides usually say to tip on the pre-tax amount, but many people tip on the total for simplicity; on a $100 meal with 8% tax, the difference at 20% is $1.60. Enter whichever amount you prefer as the bill.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate a 20% tip?", a: "Multiply the bill by 0.2, or move the decimal point one place left and double it. On $85 that's $17." },
      { q: "How do I split a bill with a tip?", a: "Enter the number of people. Each person's total and tip share are shown. To split unevenly or add up different items, use the Split Bill Calculator." },
      { q: "Is the tip calculated on the total with tax?", a: "It's calculated on whatever you enter as the bill. Enter the pre-tax subtotal if you want to tip before tax." },
      { q: "What is a gratuity?", a: "Another word for a tip. Some restaurants add an automatic gratuity (often 18%) for large groups; check the bill so you don't tip twice." },
      { q: "Can I use other currencies?", a: "Yes. Set the currency symbol, or leave it blank; the math is the same in any currency." },
    ],
  },

  "dice-roller": {
    title: "Dice Roller: Roll d6, d20 and D&D Dice Online",
    description: "Roll 1 to 100 virtual dice: d4, d6, d8, d10, d12, d20 or d100, with the total and every roll shown. Fair, secure randomness for board games and D&D.",
    intro: [
      "Choose how many dice and how many sides, press Roll, and you get every individual result plus the total. Standard six-sided dice show as die faces; d4, d8, d10, d12, d20 and d100 cover every polyhedral set used in Dungeons & Dragons and other tabletop games.",
      "Rolls use your device's cryptographically secure random generator with rejection sampling, so every face is exactly equally likely. That's fairer than many physical dice, which can be slightly unbalanced.",
    ],
    steps: [
      "Set Dice to the number you want to roll (1 to 100).",
      "Pick the sides: d4, d6, d8, d10, d12, d20 or d100.",
      "Press Roll dice to see each result and the total.",
    ],
    sections: [
      {
        h: "Dice notation (for D&D and tabletop RPGs)",
        body: [
          "Games write rolls as NdS + M: roll N dice with S sides and add M. To roll 2d6 + 3, set 2 dice, d6, and add 3 to the total. For advantage in D&D 5e, roll 2 dice with d20 and take the higher; for disadvantage, take the lower.",
          {
            table: {
              columns: ["Die", "Common use"],
              rows: [
                ["d4", "Dagger damage, Magic Missile, healing potions (2d4 + 2)"],
                ["d6", "Board games, Fireball (8d6), sneak attack"],
                ["d8", "Longsword, cleric hit dice"],
                ["d10", "Heavy weapons, percentile tens"],
                ["d12", "Greataxe, barbarian hit dice"],
                ["d20", "Attack rolls, ability checks, saving throws"],
                ["d100", "Percentile tables, wild magic"],
              ],
            },
          },
        ],
      },
      {
        h: "Odds of rolling two six-sided dice",
        body: [
          {
            table: {
              columns: ["Total", "Ways", "Chance"],
              rows: [
                ["2 or 12", "1", "2.8%"],
                ["3 or 11", "2", "5.6%"],
                ["4 or 10", "3", "8.3%"],
                ["5 or 9", "4", "11.1%"],
                ["6 or 8", "5", "13.9%"],
                ["7", "6", "16.7%"],
              ],
            },
          },
          "7 is the most likely total with two dice, which is why it matters so much in Catan and craps. With a single d20, every number has a 5% chance, including a natural 20.",
        ],
      },
    ],
    faq: [
      { q: "Is this dice roller fair?", a: "Yes. Each roll uses crypto.getRandomValues with rejection sampling, so every face has the same chance and results can't be predicted." },
      { q: "Can I roll a d20?", a: "Yes. Choose d20 as the sides. Roll two at once for advantage or disadvantage." },
      { q: "How many dice can I roll at once?", a: "Up to 100, which covers even 20d6 lightning bolts and big Yahtzee-style experiments." },
      { q: "How do I roll 1d6 for a board game?", a: "Set Dice to 1 and sides to d6. For Monopoly or Catan, use 2 dice." },
      { q: "Can I roll dice with any number of sides?", a: "This page has the standard sizes. For any other range, such as 1 to 30, use the Random Number Generator, and for a two-way choice use the Coin Flip." },
    ],
  },

  "morse-code-translator": {
    title: "Morse Code Translator: Text to Morse and Back",
    description: "Translate English text to Morse code and Morse code back to text. Detects the direction automatically, with the full A–Z, 0–9 and punctuation chart.",
    intro: [
      "Type text and get Morse code, or paste dots and dashes and get text: the translator detects which way to go automatically. Letters are separated by spaces and words by a slash (/), the usual written convention, and it also accepts | or three or more spaces between words when decoding.",
      "It covers A–Z, the digits 0–9 and common punctuation (. , ? ' ! / ( ) & : ; = + - _ \" $ @). Unknown Morse sequences are shown as � so you can spot typos.",
    ],
    steps: [
      "Type or paste text, or Morse code using . and -.",
      "The translation appears instantly. Set Direction to force encode or decode if needed.",
      "Copy the result.",
    ],
    sections: [
      {
        h: "Morse code chart",
        body: [
          {
            table: {
              columns: ["Letter", "Code", "Letter", "Code", "Digit", "Code"],
              rows: [
                ["A", ".-", "N", "-.", "1", ".----"],
                ["B", "-...", "O", "---", "2", "..---"],
                ["C", "-.-.", "P", ".--.", "3", "...--"],
                ["D", "-..", "Q", "--.-", "4", "....-"],
                ["E", ".", "R", ".-.", "5", "....."],
                ["F", "..-.", "S", "...", "6", "-...."],
                ["G", "--.", "T", "-", "7", "--..."],
                ["H", "....", "U", "..-", "8", "---.."],
                ["I", "..", "V", "...-", "9", "----."],
                ["J", ".---", "W", ".--", "0", "-----"],
                ["K", "-.-", "X", "-..-", ".", ".-.-.-"],
                ["L", ".-..", "Y", "-.--", ",", "--..--"],
                ["M", "--", "Z", "--..", "?", "..--.."],
              ],
            },
          },
        ],
      },
      {
        h: "How Morse code timing works",
        body: [
          "Morse code was designed to be sent as sound or light, so timing matters. A dot is one unit; a dash is three units. The gap between dots and dashes within a letter is one unit, between letters three units, and between words seven units. Common letters got the shortest codes: E is a single dot and T a single dash.",
          "SOS is ... --- ... sent as one continuous signal with no letter gaps. It was chosen because it's easy to send and recognise, not because it stands for \"save our souls\".",
        ],
      },
      {
        h: "Examples",
        body: [
          {
            table: {
              columns: ["Text", "Morse code"],
              rows: [
                ["SOS", "... --- ..."],
                ["HELLO", ".... . .-.. .-.. ---"],
                ["I LOVE YOU", ".. / .-.. --- ...- . / -.-- --- ..-"],
                ["HELP", ".... . .-.. .--."],
                ["2026", "..--- ----- ..--- -...."],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I translate Morse code to English?", a: "Paste the dots and dashes with spaces between letters and / between words. The translator detects it's Morse and decodes it." },
      { q: "Can it translate Morse code audio or a picture?", a: "No. It works with written dots and dashes. Listen to or read the signal, write it down as . and -, then paste it here." },
      { q: "Why do some characters come out as �?", a: "That sequence isn't a valid Morse character, often because two letters ran together without a space. Check the spacing." },
      { q: "What's the difference between Morse code and the NATO alphabet?", a: "Morse turns letters into dots and dashes for telegraph or radio signals; the NATO phonetic alphabet turns them into words (Alfa, Bravo, Charlie) for voice. Use the NATO Phonetic Alphabet Converter for that." },
      { q: "Is Morse code still used?", a: "Yes: by amateur radio operators, in aviation navigation beacon IDs, and as an accessibility input method on phones (Gboard has a Morse keyboard). For puzzle and escape-room codes, the Caesar Cipher and Text to Binary tools cover the other classics." },
    ],
  },
};
