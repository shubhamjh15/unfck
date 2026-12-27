/** Small, reversible experiments. Only the current page's cases cross the client boundary. */
export interface WorkedCase {
  label: string;
  why: string;
  values?: Record<string, unknown>;
  text?: string;
  opts?: Record<string, unknown>;
  /** A value asserted against the actual processor in recovery.test.ts. */
  expected: string;
}
const form = (label: string, values: Record<string, unknown>, expected: string, why: string): WorkedCase => ({label, values, expected, why});
const text = (label: string, text: string, expected: string, why: string, opts?: Record<string, unknown>): WorkedCase => ({label, text, expected, why, opts});
const units = (label: string, value: number, expected: string, why: string) => form(label, {value}, expected, why);
const cats = "Cat cat CAT category";
const week = { date: "2025-01-31", op: "add", years: 0, weeks: 0, months: 1, days: 0, business: false };
export const WORKED_CASES: Record<string, WorkedCase[]> = {
  "color-contrast-checker": [
    form("Body text", {foreground:"#767676",background:"#ffffff"}, "4.54:1", "This grey just clears 4.5 on white. Compare it with the next lighter shade."),
    form("One step lighter", {foreground:"#777777",background:"#ffffff"}, "4.48:1", "One step up in each channel drops normal text below AA. Large text still clears 3."),
    form("Rounding trap", {foreground:"#959595",background:"#ffffff"}, "2.9953:1", "A two-decimal display would show 3.00. The actual ratio is below 3, so this pair fails even for large text."),
  ],
  "prime-checker": [
    form("1", {n:"1"}, "No", "One has just one positive divisor. It belongs to neither group."),
    form("2", {n:"2"}, "Yes ✓", "Two is the only even prime. Every larger even number also has 2 as a divisor."),
    form("91", {n:"91"}, "7 × 13", "Seven rows of thirteen tiles make a rectangle of 91. That second arrangement proves 91 is composite."),
    form("97", {n:"97"}, "Yes ✓", "Try arranging 97 tiles. Only a single row or a single column uses them all with no gaps."),
    form("121", {n:"121"}, "11^2", "Eleven rows of eleven tiles make a square. The repeated factor appears as an exponent."),
  ],
  "date-calculator": [
    form("+1 month", week, "2025-02-28", "January 31 moves to February 28 because February has no 31st in 2025."),
    form("+30 days", {...week, months:0, days:30}, "2025-03-02", "From the same Friday, 30 calendar days take you two days past the end of February."),
    form("+1 month & 1 weekday", {...week, days:1, business:true}, "2025-03-03", "The calendar month ends on Friday. The next weekday is Monday, March 3."),
  ],
  "sum-calculator": [
    text("Receipt", "12.50\n8.75\n3.25\n-2.00", "22.5", "Four entries include a discount of 2.00. Adding the printed total too would double the bill."),
    text("Decimal commas", "12,50; 4,25", "16.75", "A semicolon separates the two amounts, leaving each comma to mark the decimal part."),
    text("Thousands", "1,250", "251", "The count is two. Delete the comma to enter a single amount of twelve hundred and fifty."),
  ],
  "count-occurrences": [
    text("All matches", cats, "4", "The first three words match, and the beginning of “category” also counts.", {find:"cat"}),
    text("Whole words", cats, "3", "Turning on whole words removes the partial match in “category”.", {find:"cat",wholeWord:true}),
    text("Exact case", cats, "1", "With both switches on, only the standalone lowercase word matches.", {find:"cat",wholeWord:true,caseSensitive:true}),
  ],
  "mb-to-gb": [
    units("500 MB", 500, "0.5 GB", "A 500 MB file uses half of a decimal gigabyte."),
    units("1,000 MB", 1000, "1 GB", "One billion bytes is exactly one GB. A GiB holds more bytes, so the reading in GiB is smaller."),
    units("1,024 MB", 1024, "1.024 GB", "For exactly one GiB you would need 1,024 MiB. Here the starting unit is MB."),
  ],
  "gb-to-mb": [
    units("Data plan", 1.5, "1,500 MB", "Three 500 MB downloads use 1.5 GB before any other data use."),
    units("Drive", 256, "256,000 MB", "This counts decimal megabytes. The binary reading uses 1,048,576 bytes per MiB."),
  ],
  "knots-to-kmh": [
    units("10 knots", 10, "18.52 km/h", "At a steady ten knots, one hour covers ten nautical miles or 18.52 kilometres."),
    units("20 knots", 20, "37.04 km/h", "Double the speed and the distance covered in an hour also doubles."),
    units("35 knots", 35, "64.82 km/h", "A forecast of 35 knots and one of roughly 65 km/h describe the same wind speed."),
  ],
  "median-calculator": [
    text("Odd count", "3 4 4 5 64", "4", "The middle value stays at 4 even though the largest value is 64."),
    text("Even count", "3 4 5 64", "4.5", "There are two middle values. Their average, 4.5, does not appear in the original list."),
  ],
  "average-calculator": [
    text("Short trips", "3 4 4 5", "4", "Four trips total 16 minutes, an average of four minutes each."),
    text("Add a delay", "3 4 4 5 64", "16", "One long trip moves the mean to 16 minutes. The median is still 4."),
  ],
  "range-calculator": [
    text("Across zero", "-2 3 9", "11", "The distance from −2 to zero is 2 and from zero to 9 is another 9."),
    text("Same endpoints", "9 -2 6 3 3 2 0", "11", "Adding observations between the minimum and maximum leaves the range unchanged."),
  ],
  "ratio-simplifier": [
    form("Portrait video", {ratio:"1080:1920"}, "9 : 16", "The width comes first. Swap the two numbers for a landscape frame."),
    form("Print", {ratio:"3000:2000"}, "3 : 2", "This photo fits a landscape 6 × 4 print without cropping."),
    form("Three ingredients", {ratio:"4:6:10"}, "2 : 3 : 5", "Divide every amount by two. Their shares of the whole stay the same."),
  ],
  "z-score-calculator": [
    form("Above average", {x:85,mean:70,sd:10}, "1.5", "Fifteen points above the mean is one and a half standard deviations here."),
    form("Below average", {x:55,mean:70,sd:10}, "-1.5", "The same distance below the mean changes the sign. The probabilities assume a normal distribution."),
  ],
  "word-frequency-counter": [
    text("Across cases", "May may may June", "may\t3", "Without case matching, the name May and the verb may share a row.", {caseSensitive:false,skipStop:false}),
    text("Separate cases", "May may may June", "may\t2", "Case sensitivity separates the capitalized month from the two lowercase entries.", {caseSensitive:true,skipStop:false}),
  ],
  "paragraph-counter": [
    text("New line", "First line.\nStill the same paragraph.", "1", "A single line break keeps these lines in one paragraph."),
    text("Blank line", "First paragraph.\n\nSecond paragraph.", "2", "A blank line between the sentences starts a second paragraph."),
  ],
  "sentence-counter": [
    text("One sentence", "Ready, steady, go!", "1", "Commas separate the three words but leave them in a single sentence."),
    text("Three sentences", "Ready? Steady. Go!", "3", "The same words now end in three separate punctuation marks."),
  ],
  "utf8-decoder": [
    text("Two bytes", "C3 A9", "é", "The two hexadecimal bytes encode a single letter with an accent."),
    text("Four bytes", "F0 9F 8C 8D", "🌍", "This globe uses four UTF-8 bytes for a single Unicode code point."),
  ],
  "word-wrap": [
    text("Narrow column", "red green blue", "red green\nblue", "The space between red and green occupies the fourth column. Blue moves to the next line.", {width:9}),
    text("Wider column", "red green blue", "red green blue", "At fourteen characters the same three words fit on one line.", {width:14}),
  ],
  "tablespoons-to-ml": [
    units("Half spoon", 0.5, "7.39338 mL", "Half a US tablespoon is one and a half US teaspoons."),
    units("Two spoons", 2, "29.5735 mL", "Two US tablespoons make one US fluid ounce."),
  ],
  "cups-to-ml": [
    units("Half cup", 0.5, "120 mL", "This recipe uses a 240 mL cup. Half of a 250 mL metric cup would be 125 mL."),
    units("One and a half", 1.5, "360 mL", "A full cup plus a half cup adds up to 240 + 120 mL."),
  ],
};
