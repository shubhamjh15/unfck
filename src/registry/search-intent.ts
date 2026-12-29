/**
 * Keep explicit conversions directional. "500 MB in GB" and "how many MB
 * in 1 GB" have the same pair of units but ask opposite questions.
 * Values are existing IDs or components of IDs. ToolSearch checks the
 * active catalogue before using a match, including on filtered lists.
 */
const pairs: Record<string, string> = {
  meters: "m meter metre meters metres mtr", feet: "ft foot feet",
  cm: "cm centimetre centimeter centimetres centimeters",
  inches: "in inch inches", mm: "mm millimetre millimeter millimetres millimeters",
  km: "km kilometer kilometers kilometre kilometres", miles: "mi mile miles",
  yards: "yd yds yard yards", lbs: "lb lbs pound pounds", kg: "kg kgs kilogram kilograms",
  grams: "g gm gram grams", ounces: "oz ounce ounces", stone: "st stone stones",
  celsius: "c celsius centigrade", fahrenheit: "f fahrenheit", kelvin: "k kelvin",
  gallons: "gal gallon gallons", liters: "l litre liter litres liters", quarts: "qt quart quarts",
  ml: "ml milliliter millilitre millilitres milliliters", cups: "cup cups", tablespoons: "tbsp tbls tablespoon tablespoons",
  hectares: "ha hectare hectares", acres: "acre acres", sqm: "sqm m2", sqft: "sqft ft2",
  knots: "kt kts knt kn knot knots", kmh: "kmh km/h kph kmph", mph: "mph mi/h", ms: "m/s",
  kw: "kw kwatt kilowatt kilowatts", hp: "hp horsepower", degrees: "deg degree degrees", radians: "rad radian radians",
  gb: "gb gbs gigabyte gigabytes", mb: "mb mbs megabyte megabytes", gib: "gib gibibyte gibibytes",
  calories: "kcal calorie calories", kilojoules: "kj kilojoule kilojoules",
  jpg: "jpg jpeg jpegs jpgs", pdf: "pdf pdfs", images: "image images picture pictures photo photos",
  excel: "excel xlsx xls spreadsheet", word: "word docx", text: "txt text", timestamp: "epoch timestamp",
};
const unit = new Map<string, string>();
for (const [key, list] of Object.entries(pairs)) for (const name of list.split(" ")) unit.set(name, key);
const clean = (s: string) => unit.get(s) ?? s;
function convert(q: string): string | undefined {
  let phrase = q.replace(/\b(?:square|sq\.?) (?:feet|ft)\b/g, "sqft")
    .replace(/\b(?:square|sq\.?) (?:met(?:re|er)s?|m)\b/g, "sqm")
    .replace(/\b(?:microsoft|ms) word\b/g, "word")
    .replace(/\bhorse power\b/g, "horsepower")
    .replace(/\b(?:file|files|table|transparent) (to|into|as)\b/g, "$1")
    .replace(/\b(to|into) transparent (png|gif|webp)\b/g, "$1 $2")
    .replace(/\b(mb|gb|cm|mm|kg|lb)to /g, "$1 to ")
    .replace(/\b(?:word|docx|pdf) (?:document|file)s?\b/g, (s) => s.split(" ")[0])
    .replace(/\bunix (?:time|timestamp)\b/g, "timestamp")
    .replace(/\b(?!3gp\b)(\d+(?:\.\d+)?)(?=[a-z])/g, "$1 ")
    .replace(/\b(?:a|an|one|the|my|\d+(?:\.\d+)?)\b/g, " ")
    .replace(/(^| )\.(?=[a-z])/g, " ").replace(/\s+/g, " ").trim();
  const reverse = phrase.match(/^(?:how many|how much) (\S+) (?:(?:are|is|fit|go) )?(?:in|into|per|make|equal) (\S+)\b/);
  if (reverse) phrase = `${reverse[2]} to ${reverse[1]}`;
  else phrase = phrase.replace(/\b(?:is|equals?) (?:how many|how much) /g, "to ");
  const m = phrase.replace(/^how to /, "").match(/(?:^| )([a-z0-9/]+) (?:to|into|in|as) ([a-z0-9/]+)\b/);
  if (!m) return;
  const a = clean(m[1]), b = clean(m[2]);
  if ((a === "pdf" || b === "pdf") && /\b(?:password|encrypt|unlock|decrypt)\b/.test(q)) return;
  if (a === "word" && b === "markdown") return "docx-to-markdown";
  if (a === "word" && b === "pdf") return "docx-to-pdf";
  if (a === "timestamp" && b === "date") return "unix-timestamp-converter";
  // Knots are speed. The page explains why distance in km also needs a duration.
  if (a === "knots" && b === "km") return "knots-to-kmh";
  if (a === "mbps" && (b === "mb" || b === "mb/s")) return "mbps-to-mbs";
  if (a === "ml" && b === "ounces") return "ml-to-oz";
  if (a === "ounces" && b === "ml") return "oz-to-ml";
  return `${a}-to-${b}`;
}

export function preferredTool(q: string, available: ReadonlySet<string>): string | undefined {
  const pair = convert(q);
  if (pair && available.has(pair)) return pair;
  const has = (re: RegExp) => re.test(q);
  if (has(/^\d+(?:\.\d+)? (?:minus|plus|times|divided by) \d+(?:\.\d+)?(?: equals)?$/)) return "scientific-calculator";
  if (has(/\b(?:kts?|knots?|knt)\b/) && has(/\b(?:km|kmh|kilometers|kilometres)\b/)) return "knots-to-kmh";
  if (has(/\b(?:page seo|seo (?:check\w*|audit|analy[sz]\w*)|on page checker)\b/) && !has(/\b(?:robots|sitemap|title|link|schema)\b/)) return "seo-analyzer";
  if (has(/\bhourly\b/) && has(/\b(?:annual|yearly)\b/)) return "hourly-to-annual-salary";
  if (has(/\bprime(?:s)?\b/)) {
    if (has(/\bfactor/)) return "prime-factorization";
    if (has(/\b(list|generate|between|up to|primes below)\b/)) return "prime-number-generator";
    if (has(/\b(check|is|whether)\b/)) return "prime-checker";
  }
  if (has(/\b(?:count|counter|how many|how long|is this)\b/)) {
    if (has(/\b(?:occurrences?|times does|appears?|repeats?)\b/)) return "count-occurrences";
    if (has(/\bcharacters?\b/) && has(/\b(without|exclude|excluding|no)\s+(?:white)?spaces?\b/)) return "character-counter-no-spaces";
    // Use the noun being counted. "Words in a paragraph" is not a paragraph count.
    const noun = q.match(/\b(word|sentence|character|paragraph|line)s?\b/);
    if (noun && !has(/\b(?:frequency|specific|unique|duplicate|syllable|reading|pages?|vowels?|pdf|excel)\b/)) return noun[1] + "-counter";
  }
  if (has(/\b(?:excel|sheets?|spreadsheets?|workbook|csv|xlsx)\b/) && has(/\b(?:duplicat\w*|repeated|dedup\w*)\b/)) {
    if (has(/\bcsv\b/) && has(/\b(remove|delete|dedup\w*)\b/)) return "csv-duplicate-remover";
    return "spreadsheet-duplicate-finder";
  }
  if (has(/\b(?:dates?|days?|weekdays?|workdays?|months?|weeks?|calendar)\b/)) {
    if (has(/\b(?:times?|hours?)\b/) && has(/\b(?:durations?|minutes?)\b/) && !has(/\bdates?\b/)) return "time-duration-calculator";
    if (has(/\bday of (?:the )?week\b/)) return "day-of-the-week-calculator";
    if (has(/\b(?:timestamp|epoch|unix|since 1970)\b/) && !has(/\bexcel\b/)) {
      return has(/\bdate (?:and time )?(?:to|into|as)\b/) ? "date-to-timestamp" : "unix-timestamp-converter";
    }
    if (has(/\b(?:add|added|addition|adding|plus|subtract|subtraction|minus|from today|from now)\b/)) return "date-calculator";
    if (has(/\b(?:business|working|workdays?|weekdays?)\b/)) return "business-days-calculator";
    if (has(/\b(?:until|till|since)\b/)) return "days-until-calculator";
    if (has(/\b(?:between|apart|difference|elapsed)\b/)) return "date-difference-calculator";
  }
  if (has(/\b(?:sum|summation|total|add)\b/) && has(/\b(?:column|amounts?|numbers?|list|values?|summation|sum)\b/) &&
      !has(/\b(?:pdfs?|pages?|images?|squares?|fractions?|matrix|digits?|running time|average|series|percentage|checksum|binary|hours?|dates?)\b/)) return "sum-calculator";
  const measure = q.match(/\b(quartile|range|mode|median|variance)\b/);
  if (measure && has(/\b(?:calculate|finder|solver|measure)\b/)) return measure[1] + "-calculator";
  if (has(/\bpdfs?\b/)) {
    if (has(/\b(?:page number|page numbers|number pages)\b/)) return "add-page-numbers-to-pdf";
    if (has(/\b(?:password|encrypt|unlock|decrypt)\b/)) return has(/\b(?:remove|unlock|decrypt)\b/) ? "unlock-pdf" : "protect-pdf";
    if (has(/\b(?:merge|join|combine|append)\b/) && !has(/\b(?:images?|jpg|photos?|pages?)\b/)) return "merge-pdf";
    if (has(/\b(?:sign|signature|annotate|redact|edit|fill)\b/) && !has(/\b(?:remove|metadata|size)\b/)) return "pdf-editor";
    if (has(/\b(?:compress|shrink|smaller|reduce)\b/) && !has(/\b(?:page size|dimensions)\b/)) return "compress-pdf";
  }
  if (has(/\b(?:background|bg)\b/) && has(/\b(?:remove|erase|delete|cut out|get rid of)\b/) && !has(/\b(?:pdf|video|noise|music|audio|sound|hum)\b/)) return "remove-background";
  if (has(/\b(?:tar\.gz|tgz|tarball|tar|untar)\b/) && has(/\b(?:unzip|open|unpack|extract|viewer)\b/)) return "tar-extract";
  if (has(/\bmeme(?:s)?\b/) && has(/\b(?:make|maker|create|generate|build|edit|editor|creator)\b/)) return "meme-generator";
  if (has(/\b(?:flip|flipper|mirror|rotate)\b/) && has(/\b(?:video|mp4|mov)\b/)) return "rotate-video";
  if (has(/\b(?:colour|color)s?\b/) && has(/\b(?:mix|mixing|blend|blending)\b/)) return "color-mixer";
  if (has(/\b(?:zip|zipper)\b/) && has(/\b(?:directory|folder|create|zipper)\b/) && !has(/\b(?:extract|unzip|open|view)\b/)) return "zip-files";
  if (has(/\b(?:audio|music)\b/) && has(/\b(?:editing|edit)\b/)) return "audio-editor";
  if (has(/\b(?:untar|tarball)\b/)) return "tar-extract";
  if (has(/\b(?:slicer|knife|cut|trim|split)\b/) && has(/\bmp3\b/)) return "mp3-cutter";
  if (has(/\bcountdown clock\b/)) return "countdown-timer";
  if (has(/\barea conversion\b/)) return "area-converter";
  if (has(/\bcursive\b/) && has(/\b(?:writing|text|letters|maker|creator)\b/)) return "cursive-text-generator";
  if (has(/\b(?:view|preview|open)\b/) && has(/\bcsv\b/)) return "csv-viewer";
  if (has(/\b(?:strikeout|strike out|strike through|cross out|strikethrough)\b/) && !has(/\b(?:remove|pdf)\b/)) return "strikethrough-text-generator";
}

// A few additional search aliases. These affect only local search and are
// never sent to analytics or added to page metadata.
const labels = new Map<string, string>([
  ["замедлить аудио", "audio speed changer"], ["ускорить звук", "audio speed changer"],
  ["ускорить аудио", "audio speed changer"], ["замедлить музыку", "audio speed changer"],
  ["извлечь звук из видео", "extract audio from video"], ["микрофон тест", "mic test"],
  ["соединить текст", "join lines"], ["объединить текст", "join lines"], ["разделить текст на части", "text splitter"],
  ["зачеркнутый текст", "strikethrough text"], ["подчеркнуть текст", "underline text"],
  ["ворд в маркдаун", "docx to markdown"], ["word в markdown", "docx to markdown"],
  ["изменить размер страницы pdf", "change pdf page size"], ["проверка robots txt", "robots.txt validator"],
  ["míchání barev rgb", "color mixer"], ["girar video", "rotate video"], ["rotar video", "rotate video"],
  ["aggiungere mesi ad una data", "add months to a date"], ["cắt nhạc trực tuyến miễn phí", "audio cutter"],
  ["yards en metres", "yards to meters"], ["matrix invertieren rechner", "matrix inverse"],
  ["mememaker", "meme generator"], ["mp3cut", "mp3 cutter"], ["stonetokg", "stone to kg"],
  ["urlparse", "url parser"], ["pitch generator", "tone generator"], ["signal generator", "tone generator"],
  ["texttohex", "text to hex"], ["ut8 decoder", "utf8 decoder"],
]);
export function searchLabel(query: string): string {
  const key = query.trim().toLowerCase().replace(/ (?:online|онлайн)$/, "");
  return labels.get(key) ?? query;
}
