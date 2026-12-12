import type { Guide } from "./types";

/** Batch 90: unit pairs (figures are real converter outputs; factors are exact definitions). */
export const TOP_GUIDES_90: Record<string, Guide> = {
  "mph-to-kmh": {
    title: "mph to km/h Converter (1 mph = 1.609 km/h)",
    description: "Convert miles per hour to kilometres per hour: 1 mph = 1.609344 km/h exactly. Speed limits, running pace and car specs, with the reverse and a quick table.",
    intro: [
      "US and UK road signs, car speedometers and many sports use miles per hour, while most countries use km/h. Driving abroad, comparing car specs or reading treadmill speeds means converting.",
      "Enter mph and see km/h instantly, with the reverse conversion and a table. A mile is exactly 1.609344 km, so the conversion is exact.",
    ],
    steps: ["Enter the speed in mph.", "Read the km/h and the reverse.", "Use the table for common speeds."],
    sections: [
      {
        h: "Formula and common speeds (real output)",
        body: [
          { code: "km/h = mph × 1.609344\nmph = km/h ÷ 1.609344   (≈ × 0.6214)" },
          {
            table: {
              columns: ["mph", "km/h", "Typical"],
              rows: [["20", "32.2", "UK 20 mph zone"], ["30", "48.3", "Urban limit (US and UK)"], ["50", "80.5", ""], ["60", "96.6", "UK single carriageway"], ["70", "112.7", "UK motorway limit"], ["100", "160.9", ""]],
            },
          },
          "Mental shortcut: multiply by 1.6, or add 60%. 50 mph ≈ 50 + 30 = 80 km/h. Going the other way, km/h × 0.62. Fibonacci numbers also work: 5 mph ≈ 8 km/h, 8 ≈ 13, 13 ≈ 21.",
        ],
      },
      {
        h: "Running and treadmills",
        body: [
          "A 6 mph treadmill pace is 9.66 km/h, which is 10:00 per mile or 6:13 per km. Pace is the inverse of speed: minutes per km = 60 ÷ km/h. For the reverse conversion, use km/h to mph. For knots and m/s, use the Speed Converter. For travel time, use the Speed, Distance & Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert mph to km/h?", a: "Multiply by 1.609. For example, 65 mph × 1.609 = 104.6 km/h." },
      { q: "What is 70 mph in km/h?", a: "112.7 km/h." },
      { q: "What is 100 mph in km/h?", a: "160.9 km/h." },
      { q: "How do I convert km/h to mph?", a: "Multiply by 0.6214, or divide by 1.609. 100 km/h = 62.1 mph." },
      { q: "Is the conversion exact?", a: "Yes. A mile is defined as exactly 1.609344 km, so 1 mph = 1.609344 km/h." },
      { q: "What is 60 mph in km/h?", a: "96.56 km/h, so a 0–60 mph time is nearly the same as 0–100 km/h but slightly quicker." },
    ],
  },

  "gb-to-mb": {
    title: "GB to MB Converter (Decimal & Binary)",
    description: "Convert gigabytes to megabytes: 1 GB = 1,000 MB (decimal, as drives and data plans use), or 1 GiB = 1,024 MiB (binary, as Windows and RAM use). Both explained.",
    intro: [
      "Data plans, file sizes, storage and downloads are measured in GB and MB, and there are two conventions. Drive makers, networks, phones and macOS use decimal (1 GB = 1,000 MB). Windows and RAM use binary (1,024), often still labelled GB.",
      "Enter gigabytes and see megabytes using the decimal standard, with the reverse conversion and a table. The binary figures are explained below.",
    ],
    steps: ["Enter the size in GB.", "Read the MB (decimal) and the reverse.", "Check the binary note if you're comparing with Windows or RAM."],
    sections: [
      {
        h: "Decimal and binary",
        body: [
          {
            table: {
              columns: ["", "Decimal (SI)", "Binary (IEC)"],
              rows: [["1 GB / GiB in MB / MiB", "1,000 MB", "1,024 MiB"], ["Used by", "Storage makers, data plans, macOS, iOS, Android", "Windows File Explorer, RAM, many Linux tools"], ["Bytes in 1 GB / GiB", "1,000,000,000", "1,073,741,824"]],
            },
          },
          { code: "Decimal: MB = GB × 1,000          (5 GB = 5,000 MB)\nBinary:  MiB = GiB × 1,024        (5 GiB = 5,120 MiB)\nCross:   1 GiB = 1,073.74 MB" },
        ],
      },
      {
        h: "Everyday figures",
        body: [
          {
            list: [
              "**Mobile data:** a 10 GB plan is 10,000 MB. Streaming HD video uses roughly 1.5–3 GB per hour.",
              "**Email attachments:** most providers cap at 20–25 MB per message.",
              "**Photos:** a phone photo is 2–5 MB, so 1 GB holds about 200–500.",
              "**Why your 64 GB phone shows less:** decimal GB on the box, system files, and sometimes binary display in software.",
            ],
          },
          "For KB, TB, PB, the binary units and bits, use the Data Storage Converter. To estimate download times, use the Download Time Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How many MB are in 1 GB?", a: "1,000 MB in the decimal standard (storage, data plans). In the binary convention, 1 GiB = 1,024 MiB." },
      { q: "Is 1 GB 1000 or 1024 MB?", a: "Officially 1,000. The 1,024 figure is the binary gibibyte (GiB), which Windows and RAM use but often still label GB." },
      { q: "How many MB is 5 GB?", a: "5,000 MB (decimal), or 5,120 MiB (binary)." },
      { q: "How many GB is 1,500 MB?", a: "1.5 GB (decimal)." },
      { q: "Why does my 1 TB drive show 931 GB?", a: "Windows counts in binary (GiB) but labels them GB. 1,000,000,000,000 bytes ÷ 1,073,741,824 ≈ 931 GiB. The Data Storage Converter shows both." },
      { q: "How many MB per hour does streaming use?", a: "Roughly 700 MB–1 GB per hour for SD video, 1.5–3 GB for HD and 7 GB or more for 4K, depending on the service." },
    ],
  },

  "bar-to-psi": {
    title: "Bar to PSI Converter (1 bar = 14.5 psi)",
    description: "Convert bar to PSI: 1 bar = 14.5038 psi. For tyre pressure, pressure washers, espresso machines, scuba tanks and compressors, with a quick table and kPa.",
    intro: [
      "Pressure gauges in Europe and on many tools read bar, while US tyre gauges, pumps and compressors use PSI (pounds per square inch). Car manuals, bike tyres and espresso machines may list either.",
      "Enter bar and see PSI instantly, with the reverse and a table. 1 bar = 100 kPa, roughly atmospheric pressure at sea level.",
    ],
    steps: ["Enter the pressure in bar.", "Read the PSI and the reverse.", "Use the table for common values."],
    sections: [
      {
        h: "Formula and common pressures (real output)",
        body: [
          { code: "psi = bar × 14.5038\nbar = psi ÷ 14.5038   (≈ × 0.0689)\n1 bar = 100 kPa = 0.1 MPa" },
          {
            table: {
              columns: ["Bar", "PSI", "Typical use"],
              rows: [["1", "14.5", "Atmospheric pressure (approx.)"], ["2.2", "31.9", "Car tyre"], ["2.5", "36.3", "Car tyre (loaded)"], ["6", "87.0", "Road bike tyre (low end)"], ["9", "130.5", "Espresso extraction"], ["10", "145.0", "Air compressor"], ["200", "2,900.8", "Scuba tank"]],
            },
          },
          "Gauge pressure (what a tyre gauge shows) is measured above atmospheric pressure, so 2.2 bar on the gauge is about 3.2 bar absolute.",
        ],
      },
      {
        h: "Related",
        body: [
          "For the reverse, use PSI to Bar. For kPa, MPa, atm, mmHg and inHg, use the Pressure Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many PSI is 1 bar?", a: "14.5038 psi." },
      { q: "How do I convert bar to PSI?", a: "Multiply by 14.5. For example, 2.4 bar × 14.5 = 34.8 psi." },
      { q: "What is 2.2 bar in PSI for tyres?", a: "About 31.9 psi." },
      { q: "How do I convert PSI to bar?", a: "Divide by 14.5, or multiply by 0.0689. 32 psi = 2.21 bar." },
      { q: "Is bar the same as atmospheres?", a: "Close: 1 atm = 1.01325 bar. The difference rarely matters for tyres or tools." },
      { q: "How many kPa is 1 bar?", a: "100 kPa. Many tyre placards show both, such as 230 kPa = 2.3 bar = 33 psi." },
    ],
  },

  "calories-to-kilojoules": {
    title: "Calories to Kilojoules (kcal to kJ)",
    description: "Convert food calories (kcal) to kilojoules: 1 kcal = 4.184 kJ. Read nutrition labels from any country, with the calorie vs Calorie confusion explained.",
    intro: [
      "Nutrition labels in Australia, New Zealand and the EU list energy in kilojoules (kJ), often next to kilocalories (kcal); US labels say “Calories”. Fitness apps and diet plans may use either.",
      "Enter food calories (kcal) and get kilojoules instantly, with the reverse and a table. The tool uses the thermochemical calorie (4.184 J), the standard for food labelling.",
    ],
    steps: ["Enter the energy in kcal (food Calories).", "Read the kJ and the reverse.", "Use the table for typical portions."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "kJ = kcal × 4.184\nkcal = kJ ÷ 4.184   (≈ × 0.239)" },
          {
            table: {
              columns: ["kcal", "kJ", "Roughly"],
              rows: [["100", "418.4", "A small apple and a bit"], ["250", "1,046", "A snack bar"], ["500", "2,092", "A light meal"], ["2,000", "8,368", "Reference daily intake (adult)"], ["2,500", "10,460", ""]],
            },
          },
          "The EU and Australian reference intake of 8,400 kJ is the 2,000 kcal figure, rounded.",
        ],
      },
      {
        h: "Calorie, kcal or Calorie?",
        body: [
          "A “calorie” on a food label is really a kilocalorie (kcal), 1,000 small calories. US labels write it as Calorie with a capital C. So a 250-Calorie snack is 250 kcal = 1,046 kJ, not 250 small calories. For the reverse, use Kilojoules to Calories. For joules, watt-hours and BTU, use the Energy Converter.",
        ],
      },
    ],
    faq: [
      { q: "How many kJ is 1 calorie?", a: "1 food calorie (kcal) = 4.184 kJ. A small calorie (cal) is 4.184 J." },
      { q: "How do I convert calories to kJ?", a: "Multiply kcal by 4.184. For example, 300 kcal × 4.184 = 1,255 kJ." },
      { q: "How many kJ is 2,000 calories?", a: "8,368 kJ. Labels often round it to 8,400 kJ." },
      { q: "Are calories and kcal the same?", a: "On food labels, yes: “Calories” means kilocalories. In science, a calorie (cal) is 1/1,000 of a kcal." },
      { q: "Why do some labels use kJ?", a: "The kilojoule is the SI unit of energy. Australia and New Zealand label in kJ, and the EU requires both kJ and kcal." },
      { q: "How many calories is 1,000 kJ?", a: "About 239 kcal." },
    ],
  },

  "kilojoules-to-calories": {
    title: "Kilojoules to Calories (kJ to kcal)",
    description: "Convert kilojoules to food calories: 1 kJ = 0.239 kcal (divide by 4.184). For Australian, NZ and EU nutrition labels and fitness trackers, with a quick table.",
    intro: [
      "Picked up a snack in Australia or Europe and the label says 1,200 kJ? Most people think in calories, so you need to convert. Fitness apps and smartwatches set to metric units may also report kJ.",
      "Enter kilojoules and see food calories (kcal) instantly, with the reverse and a table.",
    ],
    steps: ["Enter the energy in kJ.", "Read the kcal and the reverse.", "Use the table for typical values."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "kcal = kJ ÷ 4.184   (= kJ × 0.239)\nkJ = kcal × 4.184" },
          {
            table: {
              columns: ["kJ", "kcal"],
              rows: [["100", "23.9"], ["500", "119.5"], ["1,000", "239.0"], ["2,000", "478.0"], ["8,700", "2,079"]],
            },
          },
          "Mental shortcut: divide by 4, then take off about 5%. 1,200 kJ ÷ 4 = 300, minus 5% ≈ 287 kcal; the exact figure is 286.8.",
        ],
      },
      {
        h: "Related",
        body: [
          "Australia's guide value of 8,700 kJ per day is about 2,080 kcal. For the reverse, use Calories to Kilojoules. For other energy units, use the Energy Converter. For daily needs, the Calorie Calculator works in kcal.",
        ],
      },
    ],
    faq: [
      { q: "How many calories is 1 kJ?", a: "0.239 kcal (food calories)." },
      { q: "How do I convert kJ to calories?", a: "Divide by 4.184. For example, 1,500 kJ ÷ 4.184 = 358.5 kcal." },
      { q: "How many calories is 1,000 kJ?", a: "239 kcal." },
      { q: "How many calories is 8,700 kJ?", a: "About 2,079 kcal, the average adult daily energy guide used on Australian labels." },
      { q: "Is 100 kJ a lot?", a: "No. It's about 24 kcal, roughly a few grapes or a teaspoon of sugar." },
      { q: "What's the difference between kJ and kcal?", a: "Both measure energy. 1 kcal = 4.184 kJ. kJ is the SI unit; kcal is the traditional food unit." },
    ],
  },

  "kw-to-hp": {
    title: "kW to HP Converter (Kilowatts to Horsepower)",
    description: "Convert kilowatts to horsepower: 1 kW = 1.341 hp (mechanical). Includes metric PS (1 kW = 1.36 PS) for European car specs, motors, generators and EVs.",
    intro: [
      "Car brochures in Europe list engine power in kW (and often PS), US specs use horsepower, and electric motors, generators and EVs are rated in kW. Comparing them needs a conversion, and there are two kinds of horsepower.",
      "Enter kilowatts and see mechanical (imperial) horsepower instantly, with the reverse and a table. For metric horsepower (PS or CV), see below.",
    ],
    steps: ["Enter the power in kW.", "Read the hp and the reverse.", "Use PS for European car figures."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "hp (mechanical) = kW × 1.34102\nPS (metric hp)  = kW × 1.35962\nkW = hp × 0.7457" },
          {
            table: {
              columns: ["kW", "hp", "PS", "Typical"],
              rows: [["1", "1.34", "1.36", ""], ["50", "67.1", "68.0", "Small car"], ["100", "134.1", "136.0", "Family car"], ["150", "201.2", "203.9", "Sporty car"], ["300", "402.3", "407.9", "Performance EV"]],
            },
          },
          "A “136 PS” European car is a 100 kW / 134 hp car. The PS and hp numbers differ by about 1.4%.",
        ],
      },
      {
        h: "Related",
        body: [
          "For the reverse, horsepower to kW, and watts, BTU/h and more, use the Power Converter. Electrical power is P = V × I, so a 230 V, 10 A appliance draws 2.3 kW.",
        ],
      },
    ],
    faq: [
      { q: "How many hp is 1 kW?", a: "1.341 mechanical horsepower, or 1.360 metric horsepower (PS)." },
      { q: "How do I convert kW to hp?", a: "Multiply by 1.341. For example, 110 kW × 1.341 = 147.5 hp." },
      { q: "What's the difference between hp and PS?", a: "hp is imperial (mechanical) horsepower, 745.7 W. PS (Pferdestärke, also CV in French and Italian) is metric horsepower, 735.5 W. European car specs usually give PS." },
      { q: "How many kW is 100 hp?", a: "74.6 kW." },
      { q: "How do I convert hp to kW?", a: "Multiply by 0.7457. 200 hp × 0.7457 = 149.1 kW." },
      { q: "Is an EV's kW rating its horsepower?", a: "It's its power in kilowatts: multiply by 1.341 for hp. Don't confuse it with battery capacity in kWh, which is energy, not power. Convert kWh with the Energy Converter." },
    ],
  },

  "radians-to-degrees": {
    title: "Radians to Degrees Converter (rad → °)",
    description: "Convert radians to degrees: degrees = radians × 180/π (1 rad = 57.2958°). With common values like π/2, π/3 and π/6, the reverse, and code for calculators.",
    intro: [
      "Maths, physics and programming (JavaScript's Math.sin, Python's math, Excel's SIN) work in radians, while people, maps and drawings use degrees. Converting is one multiplication, but easy to get backwards.",
      "Enter radians and see degrees instantly, with the reverse conversion and a table.",
    ],
    steps: ["Enter the angle in radians (as a decimal, e.g. 1.5708 for π/2).", "Read the degrees and the reverse.", "Use the table for common angles."],
    sections: [
      {
        h: "Formula and common angles",
        body: [
          { code: "degrees = radians × 180 / π   (× 57.29578)\nradians = degrees × π / 180   (× 0.0174533)" },
          {
            table: {
              columns: ["Radians", "Decimal", "Degrees"],
              rows: [["π/6", "0.5236", "30°"], ["π/4", "0.7854", "45°"], ["π/3", "1.0472", "60°"], ["π/2", "1.5708", "90°"], ["π", "3.1416", "180°"], ["3π/2", "4.7124", "270°"], ["2π", "6.2832", "360°"], ["1", "1", "57.2958°"]],
            },
          },
          "One radian is the angle where the arc length equals the radius. A full circle is 2π radians because the circumference is 2π times the radius.",
        ],
      },
      {
        h: "In calculators and code",
        body: [
          { code: "// JavaScript\nconst deg = rad * 180 / Math.PI;\n\n# Python\nimport math; math.degrees(1.5708)    # 90.0002\n\n' Excel / Google Sheets\n=DEGREES(A1)   =RADIANS(A1)" },
          "On a scientific calculator, check the DEG/RAD mode before using sin or cos; wrong mode is the classic source of wrong answers. For the reverse, use Degrees to Radians. For gradians and turns, use the Angle Converter.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert radians to degrees?", a: "Multiply by 180/π, about 57.2958. For example, 2 rad × 57.2958 = 114.59°." },
      { q: "What is 1 radian in degrees?", a: "57.2958°." },
      { q: "What is π/2 in degrees?", a: "90°. π is 180°, π/3 is 60°, π/4 is 45° and π/6 is 30°." },
      { q: "Why do programming languages use radians?", a: "Radians are the natural unit for calculus and trigonometric series, so Math.sin, math.cos and Excel's SIN expect radians. Convert degrees first with × π/180." },
      { q: "How do I convert in Excel?", a: "=DEGREES(radians) and =RADIANS(degrees)." },
      { q: "How many radians are in a full circle?", a: "2π, about 6.2832." },
    ],
  },

  "mpg-to-l100km": {
    title: "MPG to L/100 km Converter (US mpg)",
    description: "Convert US miles per gallon to litres per 100 km: L/100 km = 235.215 ÷ mpg. 30 mpg = 7.84 L/100 km. With UK mpg, the reverse and a quick table.",
    intro: [
      "US car reviews and window stickers quote miles per gallon, while Europe, Canada, Australia and most other countries use litres per 100 km. They run in opposite directions: higher mpg is better, lower L/100 km is better, so it isn't a simple multiplication.",
      "Enter US mpg and see L/100 km instantly, with a reference table. For UK (imperial) mpg, use the factor below.",
    ],
    steps: ["Enter the fuel economy in US mpg.", "Read the L/100 km.", "Use the table, or the UK factor for British figures."],
    sections: [
      {
        h: "Formula and quick table (real output)",
        body: [
          { code: "L/100 km = 235.215 ÷ US mpg\nL/100 km = 282.481 ÷ UK mpg\nUS mpg = 235.215 ÷ L/100 km" },
          {
            table: {
              columns: ["US mpg", "L/100 km"],
              rows: [["10", "23.52"], ["20", "11.76"], ["25", "9.41"], ["30", "7.84"], ["40", "5.88"], ["50", "4.70"]],
            },
          },
          "Because it's a division, the gains shrink as mpg rises: going from 20 to 25 mpg saves 2.35 L/100 km, but 40 to 50 mpg saves only 1.18. That's the “MPG illusion”.",
        ],
      },
      {
        h: "Related",
        body: [
          "For UK mpg, km/L and every direction, use the Fuel Efficiency Converter. To turn consumption into money for a trip, use the Fuel Cost Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert mpg to L/100 km?", a: "Divide 235.215 by the US mpg. 30 mpg → 235.215 ÷ 30 = 7.84 L/100 km. For UK mpg, divide 282.481 instead." },
      { q: "What is 30 mpg in L/100 km?", a: "7.84 L/100 km (US mpg), or 9.42 L/100 km for 30 UK mpg." },
      { q: "Is lower L/100 km better?", a: "Yes. It's the fuel used per 100 km, so lower is more efficient. For mpg, higher is better." },
      { q: "Why does UK mpg differ from US mpg?", a: "A UK gallon (4.546 L) is larger than a US gallon (3.785 L), so the same car shows about 20% more UK mpg." },
      { q: "How do I convert L/100 km to mpg?", a: "Divide 235.215 by L/100 km: 6 L/100 km → 39.2 US mpg." },
      { q: "What's good fuel economy?", a: "Under about 6 L/100 km (over 39 US mpg) is very efficient for a petrol car. Hybrids often reach 4–5 L/100 km." },
    ],
  },
};
