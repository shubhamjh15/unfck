import type { Guide } from "./types";

/** High-demand tools, batch 16. */
export const TOP_GUIDES_16: Record<string, Guide> = {
  "audio-editor": {
    title: "Online Audio Editor: Cut, Trim, Fade, MP3",
    description: "Edit audio in your browser: cut, trim, fade, normalize, amplify, reverse, change speed and remove rumble, then export MP3 or WAV. Free, no upload.",
    intro: [
      "Open an MP3, WAV, M4A, OGG or FLAC file, or a video to edit its soundtrack, and you get a zoomable waveform. Drag to select a region, then cut, copy, paste, delete or keep just the selection. Apply equal-power fades, normalize to −1 dB, amplify, reverse, change speed, remove low rumble with an 80 Hz high-pass filter, soften hiss, trim silence from both ends, or switch between mono and stereo.",
      "Insert another file at the cursor to join recordings. Every step can be undone. Export a 16, 24 or 32-bit WAV or an MP3 at 96–320 kbps, encoded on your device: the audio is never uploaded.",
    ],
    steps: [
      "Drop an audio file, or a video to edit its sound.",
      "Drag on the waveform to select; zoom in for precise edits.",
      "Apply cuts and effects; undo anything that doesn't sound right.",
      "Export as MP3 or WAV.",
    ],
    sections: [
      {
        h: "Common jobs, step by step",
        body: [
          {
            table: {
              columns: ["Job", "How"],
              rows: [
                ["Trim the start and end", "Select the part to keep → Keep selection (or Trim silence for quiet ends)"],
                ["Remove a cough or mistake", "Select it → Delete"],
                ["Make a ringtone", "Select up to 30 s → Keep selection → Fade in/out → export MP3"],
                ["Even out a quiet recording", "Normalize (peaks to −1 dB)"],
                ["Join two recordings", "Place the cursor at the end → Insert file"],
                ["Reduce rumble from wind or traffic", "High-pass (80 Hz)"],
                ["Make a podcast intro fade", "Select the first seconds → Fade in"],
              ],
            },
          },
        ],
      },
      {
        h: "Export settings",
        body: [
          {
            list: [
              "MP3 192 kbps: good for speech and most music; 320 kbps for the best MP3 quality.",
              "MP3 96–128 kbps: smallest files for voice notes and podcasts.",
              "WAV 16-bit: lossless, for further editing or CDs; 24/32-bit for professional workflows.",
            ],
          },
          "Speed changes also change pitch, like speeding up a tape. For single quick jobs there are dedicated tools: the MP3 Cutter for cutting, the Audio Joiner for joining files, Remove Silence from Audio for pauses and the Audio Converter for format changes. Record something new with the Voice Recorder.",
        ],
      },
    ],
    faq: [
      { q: "Is this a free Audacity alternative?", a: "For everyday editing (cutting, fades, normalizing, joining and exporting MP3/WAV), yes, with nothing to install. Audacity adds multitrack editing, plugins and advanced noise reduction." },
      { q: "Can I edit the audio of a video?", a: "Yes. Drop the video and its soundtrack opens in the editor; export the edited audio as MP3 or WAV." },
      { q: "Is there a file size or length limit?", a: "No server limit. The editor keeps uncompressed audio for undo, so files over about an hour can use a lot of memory." },
      { q: "Does it reduce quality?", a: "Edits are made on uncompressed audio. Export WAV for lossless output; MP3 export uses the bitrate you choose." },
      { q: "Is my audio uploaded?", a: "No. Decoding, editing and encoding all happen in your browser." },
    ],
  },

  "overtime-calculator": {
    title: "Overtime Calculator: Time and a Half Pay",
    description: "Calculate overtime pay at time and a half, double time or any multiplier: regular pay, overtime pay, overtime hourly rate and total. With US overtime rules.",
    intro: [
      "Enter your hourly rate, regular hours, overtime hours and the multiplier (1.5 for time and a half, 2 for double time) and get your total pay, split into regular pay and overtime pay, plus your overtime hourly rate. At $20 an hour, 40 regular hours and 5 overtime hours at 1.5× is $800 + $150 = $950.",
    ],
    steps: ["Enter your hourly rate.", "Enter regular and overtime hours.", "Set the multiplier (1.5 or 2) and read the pay."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "Overtime rate = hourly rate × multiplier\nOvertime pay = overtime rate × overtime hours\nTotal = (hourly rate × regular hours) + overtime pay" },
          {
            table: {
              columns: ["Hourly rate", "Time and a half", "Double time"],
              rows: [["$15", "$22.50", "$30"], ["$20", "$30", "$40"], ["$25", "$37.50", "$50"], ["$30", "$45", "$60"]],
            },
          },
        ],
      },
      {
        h: "When overtime applies (US)",
        body: [
          {
            list: [
              "Under the federal Fair Labor Standards Act, non-exempt employees get at least 1.5× their regular rate for hours over 40 in a workweek.",
              "Some states go further: California pays 1.5× over 8 hours in a day and 2× over 12 hours in a day.",
              "Salaried \"exempt\" employees generally don't get overtime; the rules depend on duties and salary level.",
            ],
          },
          "Other countries set their own rules, often in contracts or collective agreements. Work out your hours first with the Work Hours Calculator, and see the yearly effect with the Salary Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate time and a half?", a: "Multiply your hourly rate by 1.5. $18 an hour becomes $27 an hour for overtime." },
      { q: "How much is 10 hours of overtime at $20 an hour?", a: "$300 at time and a half (10 × $30), or $400 at double time." },
      { q: "Is overtime based on daily or weekly hours?", a: "Federally in the US, weekly (over 40). Some states, like California, also have daily overtime." },
      { q: "Is overtime taxed more?", a: "It's taxed as ordinary income. A bigger paycheck can mean more withheld, but the tax rate itself doesn't change because it's overtime." },
      { q: "Can I use other multipliers?", a: "Yes, any multiplier of 1 or more, such as 1.25 or 2.5 for holiday pay." },
    ],
  },

  "body-surface-area-calculator": {
    title: "Body Surface Area Calculator (BSA, m²)",
    description: "Calculate body surface area (BSA) in m² from height and weight using the Mosteller and Du Bois formulas, with formulas, typical values and uses explained.",
    intro: [
      "Enter weight in kilograms and height in centimetres and get your body surface area in square metres by two standard formulas: Mosteller and Du Bois. A person 175 cm tall weighing 70 kg has a BSA of about 1.84–1.85 m².",
      "BSA is used in medicine to scale some drug doses (notably chemotherapy), heart output measurements and burn assessments, because it tracks metabolic rate better than weight alone. This is a reference calculation, not a dosing tool.",
    ],
    steps: ["Enter weight in kg and height in cm.", "Read BSA by Mosteller and by Du Bois.", "Check any clinical use with a qualified professional."],
    sections: [
      {
        h: "Formulas",
        body: [
          { code: "Mosteller: BSA = √( height(cm) × weight(kg) ÷ 3600 )\nDu Bois:   BSA = 0.007184 × weight^0.425 × height^0.725" },
          "For 175 cm and 70 kg: Mosteller gives 1.845 m² and Du Bois 1.848 m². The two usually agree within a few percent for adults; Mosteller is the most widely used because it's simple and accurate.",
          "Pounds and inches? Convert first: kg = lb × 0.4536, cm = in × 2.54.",
        ],
      },
      {
        h: "Typical values",
        body: [
          {
            table: {
              columns: ["Person", "Typical BSA"],
              rows: [["Newborn", "about 0.25 m²"], ["Child, 10 years", "about 1.1 m²"], ["Adult woman", "about 1.6–1.7 m²"], ["Adult man", "about 1.9 m²"]],
            },
          },
          "For weight-for-height screening, use the BMI Calculator; for daily calorie needs, the Calorie & BMR Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is a normal body surface area?", a: "Around 1.7 m² is often used as an average adult value; most adults fall between about 1.5 and 2.2 m²." },
      { q: "Which BSA formula is best?", a: "Mosteller is the most common in clinical practice. Du Bois is the oldest (1916) and still widely used. For typical adults they give nearly the same result." },
      { q: "Why is BSA used for drug dosing?", a: "Some drugs' effects and clearance scale with metabolic rate, which follows body surface area more closely than weight." },
      { q: "Can I use it for children?", a: "The formulas apply, but paediatric dosing must always be set and checked by a clinician." },
      { q: "Is this medical advice?", a: "No. It's for reference and education only." },
    ],
  },

  "kmh-to-mph": {
    title: "km/h to mph Converter: Speed Chart",
    description: "Convert kilometres per hour to miles per hour: divide by 1.609. Speed chart for road limits from 30 to 130 km/h, with the formula and a quick mental trick.",
    intro: [
      "Enter a speed in km/h and get it in mph. One mile is exactly 1.609344 km, so divide km/h by 1.609344: 100 km/h is 62.1 mph and 120 km/h is 74.6 mph.",
      "Handy for driving abroad, reading a car's speedometer, comparing cycling and running speeds, and sports stats.",
    ],
    steps: ["Enter the speed in km/h.", "Read the speed in mph.", "For the reverse, use mph to km/h."],
    sections: [
      {
        h: "Formula and mental trick",
        body: [
          { code: "mph = km/h ÷ 1.609344   (≈ km/h × 0.6214)\nkm/h = mph × 1.609344" },
          "In your head: multiply by 6 and drop the last digit. 80 km/h → 480 → 48 mph (exact: 49.7).",
        ],
      },
      {
        h: "km/h to mph chart",
        body: [
          {
            table: {
              columns: ["km/h", "mph", "Typical limit"],
              rows: [
                [30, "18.6", "Urban zones in many European cities"],
                [50, "31.1", "Built-up areas across Europe"],
                [60, "37.3", ""],
                [80, "49.7", "Rural roads"],
                [100, "62.1", "Rural highways, Australian highways"],
                [110, "68.4", ""],
                [120, "74.6", "Motorways in Spain, Belgium and others"],
                [130, "80.8", "Motorways in France and Italy"],
                [200, "124.3", ""],
              ],
            },
          },
          "For knots, m/s and every other speed unit use the Speed Converter; for travel time from speed and distance, the Speed, Distance & Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How fast is 100 km/h in mph?", a: "62.14 mph." },
      { q: "Is 1 km/h faster than 1 mph?", a: "No. 1 mph is 1.609 km/h, so mph is the bigger unit." },
      { q: "What is 70 mph in km/h?", a: "112.7 km/h, the UK motorway limit." },
      { q: "How do I convert km/h to m/s?", a: "Divide by 3.6: 36 km/h = 10 m/s." },
      { q: "Is kph the same as km/h?", a: "Yes, kph is an informal way of writing km/h." },
    ],
  },

  "hp-to-kw": {
    title: "Horsepower to kW Converter (hp to kW)",
    description: "Convert horsepower to kilowatts: 1 hp = 0.7457 kW. Chart for car engines and motors, plus metric horsepower (PS), and the formula.",
    intro: [
      "Enter horsepower and get kilowatts. One mechanical horsepower is 745.7 watts, or 0.7457 kW, so a 150 hp engine produces 111.9 kW and a 300 hp engine 223.7 kW.",
      "Car makers in Europe list power in kW (often with PS), while the US uses hp. Electric motors, generators and pumps are usually rated in kW.",
    ],
    steps: ["Enter the power in horsepower.", "Read the result in kW.", "For the reverse, use Kilowatts to Horsepower."],
    sections: [
      {
        h: "Formula",
        body: [
          { code: "kW = hp × 0.745699872\nhp = kW × 1.341022" },
          "Quick estimate: multiply hp by 0.75, or take three quarters. 200 hp ≈ 150 kW (exact: 149.1 kW).",
        ],
      },
      {
        h: "hp to kW chart",
        body: [
          {
            table: {
              columns: ["hp", "kW", "Example"],
              rows: [
                ["1", "0.75", ""],
                ["50", "37.3", "Small city car (older)"],
                ["100", "74.6", "Compact car"],
                ["150", "111.9", "Family car"],
                ["200", "149.1", "Sporty saloon"],
                ["300", "223.7", "Performance car"],
                ["500", "372.8", "Supercar"],
              ],
            },
          },
        ],
      },
      {
        h: "hp, PS and bhp",
        body: [
          "Mechanical (imperial) horsepower is 745.7 W. Metric horsepower, PS in German or CV in French and Italian, is slightly smaller at 735.5 W, so 100 PS = 98.6 hp = 73.5 kW. bhp (brake horsepower) is measured at the crankshaft before drivetrain losses. The Power Converter handles PS, watts and BTU/h too.",
        ],
      },
    ],
    faq: [
      { q: "How many kW is 1 hp?", a: "0.7457 kW (745.7 W)." },
      { q: "How many hp is 100 kW?", a: "134.1 hp." },
      { q: "Is PS the same as hp?", a: "Nearly: 1 PS = 0.986 hp. The difference matters only for exact figures." },
      { q: "How do I compare an electric car's kW with a petrol car's hp?", a: "Convert one to the other. A 150 kW electric motor is 201 hp. To compare running costs as well, the Electricity Cost Calculator and Fuel Cost Calculator help." },
      { q: "What is a 1.5 hp motor in watts?", a: "About 1,119 W (1.12 kW)." },
    ],
  },

  "linear-equation-solver": {
    title: "System of Equations Solver: 2 Equations, x and y",
    description: "Solve two linear equations in x and y instantly with Cramer's rule. Shows when there's no solution or infinitely many. Worked example and the methods explained.",
    intro: [
      "Enter the coefficients of two equations in the form a₁x + b₁y = c₁ and a₂x + b₂y = c₂, and get x and y. For 2x + 3y = 8 and x − y = −1, the solution is x = 1, y = 2.",
      "If the lines are parallel (no solution) or the same line (infinitely many), the solver says so instead of giving a misleading answer.",
    ],
    steps: ["Rewrite both equations as ax + by = c.", "Enter a₁, b₁, c₁ and a₂, b₂, c₂ (use negatives where needed).", "Read x and y."],
    sections: [
      {
        h: "Cramer's rule",
        body: [
          { code: "D  = a₁b₂ − a₂b₁\nx  = (c₁b₂ − c₂b₁) ÷ D\ny  = (a₁c₂ − a₂c₁) ÷ D\n\n2x + 3y = 8,  x − y = −1:\nD = 2(−1) − 1(3) = −5\nx = (8(−1) − (−1)(3)) ÷ −5 = 1\ny = (2(−1) − 1(8)) ÷ −5 = 2" },
          "If D = 0, the lines don't cross at a single point.",
        ],
      },
      {
        h: "Solving by hand: substitution and elimination",
        body: [
          {
            list: [
              "Substitution: from x − y = −1, x = y − 1. Put it in the first: 2(y − 1) + 3y = 8, so 5y = 10, y = 2, x = 1.",
              "Elimination: multiply the second equation by 2 (2x − 2y = −2) and subtract it from the first: 5y = 10, y = 2.",
              "Check: 2(1) + 3(2) = 8 ✓ and 1 − 2 = −1 ✓.",
            ],
          },
          "For three or more unknowns, write the system as a matrix and use the Matrix Inverse Calculator. For x², use the Quadratic Equation Solver.",
        ],
      },
    ],
    faq: [
      { q: "How do I enter y = 2x + 1?", a: "Rearrange to ax + by = c: −2x + y = 1, so a = −2, b = 1, c = 1." },
      { q: "What does no single solution mean?", a: "The two lines are parallel (never meet, no solution) or identical (infinitely many solutions)." },
      { q: "Can it solve three equations?", a: "No, this solver is for two equations in two unknowns. Use matrices for larger systems." },
      { q: "Can the answers be fractions?", a: "Yes, they're shown as decimals. Use Decimal to Fraction to turn them into fractions." },
      { q: "How do I solve a system in Excel?", a: "Put the coefficients in a 2×2 range and the constants in a column, then =MMULT(MINVERSE(A1:B2), C1:C2)." },
    ],
  },
};
