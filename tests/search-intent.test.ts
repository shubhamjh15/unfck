import { describe, expect, it } from "vitest";
import { CATALOG } from "@/registry/catalog";
import { ToolSearch } from "@/registry/search";

const engine = new ToolSearch(CATALOG);
const first = (q: string) => engine.search(q, 1)[0]?.id;

describe("finding a tool by task", () => {
  it("keeps every tool first for its own name", () => {
    for (const t of CATALOG) expect(first(t.name), t.name).toBe(t.id);
  }, 15000);
  it.each([
    ["is this a paragraph?", "paragraph-counter"],
    ["How many sentences is this?", "sentence-counter"],
    ["how many words in my paragraph", "word-counter"],
    ["how many times does a word appear", "count-occurrences"],
    ["count characters without spaces", "character-counter-no-spaces"],
    ["is 5200 a prime number?", "prime-checker"],
    ["prime factors of 210", "prime-factorization"],
    ["list prime numbers up to 100", "prime-number-generator"],
    ["how can I add a column of amounts?", "sum-calculator"],
    ["sum a list of numbers", "sum-calculator"],
    ["2026 minus 1997", "scientific-calculator"],
    ["how many days between two dates?", "date-difference-calculator"],
    ["working days between two dates", "business-days-calculator"],
    ["add 45 working days to a date", "date-calculator"],
    ["how many days until Christmas", "days-until-calculator"],
    ["What day of the week is this date", "day-of-the-week-calculator"],
    ["date to unix time", "date-to-timestamp"],
    ["convert milliseconds since 1970 to a date", "unix-timestamp-converter"],
    ["how do I find duplicates in Excel?", "spreadsheet-duplicate-finder"],
    ["check duplicate rows in google sheets", "spreadsheet-duplicate-finder"],
    ["remove duplicate rows from CSV", "csv-duplicate-remover"],
    ["remove duplicate lines", "remove-duplicate-lines"],
    ["how do i make my PDF smaller?", "compress-pdf"],
    ["how to sign a pdf online", "pdf-editor"],
    ["Combine two PDFs for free", "merge-pdf"],
    ["how to remove the background from a photo", "remove-background"],
    ["turn a picture into a PDF", "images-to-pdf"],
    ["create a meme", "meme-generator"],
    ["strikeout text", "strikethrough-text-generator"],
    ["colour mixing", "color-mixer"],
    ["how do I flip a video horizontally?", "rotate-video"],
    ["unzip a tar.gz", "tar-extract"],
    ["html prettier", "html-formatter"],
    ["beautify json", "json-formatter"],
    ["add page numbers to pdf", "add-page-numbers-to-pdf"],
    ["How do I password protect a PDF in Word?", "protect-pdf"],
    ["remove password from PDF", "unlock-pdf"],
    ["check on page SEO online", "seo-analyzer"],
    ["ускорить аудио онлайн", "audio-speed-changer"],
    ["cắt nhạc trực tuyến miễn phí", "audio-cutter"],
    ["what color is this?", "color-name-finder"],
  ])("understands %s", (q, id) => expect(first(q)).toBe(id));

  it.each([
    ["1000mb in gb", "mb-to-gb"],
    ["how much MB is in GB", "gb-to-mb"],
    ["1 GB is how many MB?", "gb-to-mb"],
    ["how many GB are in 2048 MB?", "mb-to-gb"],
    ["convert megabytes into gigabytes", "mb-to-gb"],
    ["gb → gib", "gb-to-gib"],
    ["6 tablespoons in milliliters", "tablespoons-to-ml"],
    ["100kts to km/h", "knots-to-kmh"],
    ["470kw in hp", "kw-to-hp"],
    ["10 in to cm", "inches-to-cm"],
    ["32°F in °C", "fahrenheit-to-celsius"],
    ["1 kelvin in celsius", "kelvin-to-celsius"],
    ["how many feet in 2 metres", "meters-to-feet"],
    ["how many metres in 1 foot", "feet-to-meters"],
    ["1 yds to mtr", "yards-to-meters"],
    ["kg to lb", "kg-to-lbs"],
    ["how to convert a Word document to PDF", "docx-to-pdf"],
    ["Convert a PDF file into Word", "pdf-to-word"],
    ["change a .jpg to .png", "jpg-to-png"],
    ["png -> jpg", "png-to-jpg"],
    ["webp to jpeg", "webp-to-jpg"],
    ["How can I change csv into excel?", "csv-to-excel"],
    ["how to convert mp4 files to mp3", "mp4-to-mp3"],
    ["3gp to mp4", "3gp-to-mp4"],
    ["excel to csv", "excel-to-csv"],
    ["how to convert mp4 to mp3 online", "mp4-to-mp3"],
  ])("respects direction for %s", (q, id) => expect(first(q)).toBe(id));

  it("does not synthesize missing tools or expand a result past the requested limit", () => {
    const few = new ToolSearch(CATALOG.filter((x) => x.id === "image-flipper"));
    expect(few.search("date to unix time")).toEqual([]);
    expect(engine.search("date calculator", 0)).toEqual([]);
    expect(engine.search("How many sentences?", 1)).toHaveLength(1);
    expect(engine.search("    ")).toEqual([]);
    expect(engine.search("zqjxvnmqp")).toEqual([]);
  });
});
