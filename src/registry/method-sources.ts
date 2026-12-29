/** First-party specifications, formula papers and rate schedules a reader can consult.
 * These are independent references, not endorsements or a claim of professional review. */
type MethodSource = { name: string; url: string };
const sources: Record<string, MethodSource[]> = {};
function cite(ids: string, name: string, url: string) {
  for (const id of ids.split(" ")) (sources[id] ??= []).push({ name, url });
}

cite("prime-checker", "Wolfram MathWorld on the definition of a prime number", "https://mathworld.wolfram.com/PrimeNumber.html");
cite("date-to-timestamp unix-timestamp-converter date-format-converter", "MDN on Unix milliseconds, UTC and local date handling", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date");
cite("timezone-converter date-to-timestamp unix-timestamp-converter", "IANA time zone data and rules for clock changes", "https://www.iana.org/time-zones");
cite("date-calculator business-days-calculator", "Microsoft’s WORKDAY examples with holiday dates", "https://support.microsoft.com/en-us/excel/functions/workday-function");
cite("spreadsheet-duplicate-finder csv-duplicate-remover", "Microsoft’s instructions for reviewing duplicate values in Excel", "https://support.microsoft.com/en-us/excel/find-and-remove-duplicates");
cite("sum-calculator excel-to-csv csv-to-excel", "Microsoft’s text import guide for decimal and thousands separators", "https://support.microsoft.com/en-us/excel/text-import-wizard");
cite("excel-to-json excel-to-csv csv-to-excel excel-sheet-viewer", "Microsoft on preserving leading zeros and long numbers in Excel", "https://support.microsoft.com/en-gb/excel/keeping-leading-zeros-and-large-numbers");
cite("spreadsheet-formula-viewer", "Microsoft on switching between formulas and displayed values", "https://support.microsoft.com/en-us/excel/display-or-hide-formulas");
cite("csv-row-counter csv-merger csv-to-json json-to-csv spreadsheet-duplicate-finder", "CSV records, quoted fields and embedded line breaks in RFC 4180", "https://www.rfc-editor.org/rfc/rfc4180#section-2");
cite("date-calculator", "US Naval Observatory rules for Gregorian leap years", "https://aa.usno.navy.mil/faq/leap_years");
cite("date-calculator week-number-calculator", "ISO 8601 calendar dates and week numbers", "https://www.iso.org/iso-8601-date-and-time-format.html");
cite("mb-to-gb gb-to-mb gb-to-gib data-storage-converter", "NIST definitions of decimal and binary prefixes", "https://pml.nist.gov/cuu/Units/binary.html");
cite("paragraph-counter", "Purdue OWL on choosing paragraph breaks by topic", "https://owl.purdue.edu/owl/general_writing/academic_writing/paragraphs_and_paragraphing/index.html");
cite("paragraph-counter word-counter", "Microsoft Word on counting selected text and paragraphs", "https://support.microsoft.com/en-au/word/training/show-word-count");
cite("sentence-counter paragraph-counter", "MDN on how Intl.Segmenter finds sentences and words", "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/Segmenter");
cite("knots-to-kmh", "NOAA on the difference between a nautical mile and a knot", "https://oceanservice.noaa.gov/facts/nautical-mile-knot.html");
cite("word-counter character-counter character-counter-no-spaces text-statistics sentence-counter paragraph-counter", "Unicode text boundaries for words, sentences and grapheme clusters", "https://www.unicode.org/reports/tr29/");
cite("color-contrast-checker", "W3C guidance on non-text contrast in WCAG 2.2", "https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast");
cite("color-contrast-checker color-studio", "W3C guidance on minimum contrast in WCAG 2.2", "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum");
cite("qr-code-generator url-qr-code-generator qr-code-reader", "DENSO WAVE guide to the blank margin around a QR code", "https://www.qrcode.com/en/howto/code.html");
cite("sitemap-xml-generator sitemap-xml-validator", "Google Search Central on sitemap formats and modification dates", "https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap");
cite("robots-txt-generator robots-txt-validator seo-analyzer", "Google Search Central on robots.txt and crawl access", "https://developers.google.com/search/docs/crawling-indexing/robots/intro");
cite("robots-txt-generator robots-txt-validator seo-analyzer meta-tag-generator", "Google Search Central on the noindex directive", "https://developers.google.com/search/docs/crawling-indexing/block-indexing");
cite("pdf-to-excel pdf-to-word pdf-to-text", "Adobe guide to recognizing text in scanned PDFs", "https://helpx.adobe.com/acrobat/desktop/create-documents/scan-documents-to-pdfs/recognize-text.html");
cite("change-pdf-page-size pdf-page-size-checker", "Adobe guide to A4 paper dimensions", "https://www.adobe.com/uk/creativecloud/design/discover/a4-format.html");
cite("bmi-calculator", "CDC adult BMI categories and screening limitations", "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html");
cite("bmr-calculator", "Mifflin and colleagues, resting energy expenditure in adults (1990)", "https://pubmed.ncbi.nlm.nih.gov/2305711/");
cite("body-fat-calculator", "History of the US Navy body composition programme", "https://pubmed.ncbi.nlm.nih.gov/25562863/");
cite("body-surface-area-calculator", "Mosteller’s body surface area calculation", "https://pubmed.ncbi.nlm.nih.gov/3657876/");
cite("body-surface-area-calculator", "Mass and height in the Du Bois surface area equation", "https://pubmed.ncbi.nlm.nih.gov/18428011/");
cite("pregnancy-due-date-calculator", "NHS guide to due dates, cycle length and dating scans", "https://www.nhs.uk/pregnancy/finding-out/due-date-calculator/");
cite("etsy-fee-calculator", "Etsy listing, transaction and advertising fees", "https://www.etsy.com/legal/fees/");
cite("etsy-fee-calculator", "Etsy Payments processing rates by country", "https://www.etsy.com/legal/etsy-payments/");
cite("amazon-fba-calculator", "Amazon US referral fee rates and category minimums", "https://sell.amazon.com/pricing");
cite("amazon-fba-calculator", "Amazon’s own estimator for fulfilment and storage costs", "https://sell.amazon.com/pricing/estimate");
cite("twitch-bits-calculator", "Twitch guide to revenue from Bits in extensions", "https://help.twitch.tv/s/article/earning-revenue-from-bits-in-extensions?language=en_US");
cite("vat-calculator", "UK government VAT rates and examples", "https://www.gov.uk/vat-rates");
cite("gst-calculator reverse-gst-calculator", "GST Council of India announcements and notifications", "https://gstcouncil.gov.in/");
cite("compound-interest-calculator savings-goal-calculator", "Investor.gov compound interest calculator", "https://www.investor.gov/financial-tools-calculators/calculators/compound-interest-calculator");
cite("loan-calculator mortgage-calculator emi-calculator", "CFPB explanation of principal and interest during repayment", "https://www.consumerfinance.gov/ask-cfpb/how-does-paying-down-a-mortgage-work-en-1943/");

export const methodSources = (id: string): MethodSource[] => sources[id] ?? [];
