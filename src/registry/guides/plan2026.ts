import type { Guide } from "./types";

/**
 * Guides for the tools added from the Dec 2026 growth plan. Passport sizes come from the official pages
 * (US State Department, GOV.UK, Canada.ca, Indian missions), read 2026-12-16.
 */
export const PLAN_2026_GUIDES: Record<string, Guide> = {
  "compress-image-to-20kb": {
    title: "Compress Image to 20 KB Online, Free (Photo or Signature)",
    description: "Get a photo or signature scan under 20 KB for an online form, at the sharpest quality that fits. Free, works on your phone, and nothing is uploaded.",
    intro: [
      "Many application forms cap the photo or signature at 20 KB. A phone photo is usually 2 to 4 MB, a hundred times too big, so quality alone can't get there: the image also has to get smaller in pixels.",
      "Drop the image and you get the sharpest version under 20 KB. The tool tries qualities from high to low at full size first, and only if none fits does it shrink the dimensions a quarter at a time and try again.",
    ],
    steps: ["Drop your photo or signature scan.", "Leave the target at 20 KB. The result stays under 20,000 bytes, so it also fits forms that count 1 KB as 1,000 bytes.", "Keep JPG unless the form says WebP is accepted.", "Download and check the file size before you upload."],
    sections: [
      {
        h: "Get a better result at 20 KB",
        body: [
          {
            list: [
              "Crop first. A photo cropped to the head and shoulders keeps far more detail at 20 KB than a full-length shot.",
              "If the form also gives pixel dimensions (for example 200 × 230 px), resize to them first with the Image Resizer: a small image fits 20 KB at high quality.",
              "For signatures, use the Signature Resizer instead: it trims the empty paper, fits the exact pixel box and stays under the limit in one step.",
              "Light, plain backgrounds compress much smaller than busy ones.",
            ],
          },
        ],
      },
      {
        h: "What fits in 20 KB",
        body: [
          {
            table: {
              columns: ["Image", "At 20 KB"],
              rows: [
                ["Signature, about 300 × 100 px", "Sharp, usually with room to spare"],
                ["Face photo, about 200 × 250 px", "Good quality"],
                ["Face photo, about 400 × 500 px", "Acceptable; some softness"],
                ["Full phone photo", "Only after shrinking to a few hundred pixels across"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "How do I reduce a photo to 20 KB on my phone?", a: "Open this page in your phone's browser, choose the photo, and download the result. It runs in the browser, so there's no app to install and the photo isn't uploaded." },
      { q: "Why does my 20 KB photo look blurry?", a: "The original was large, so it had to be shrunk a lot. Crop to the face first, or resize to the form's pixel size, and the 20 KB will go much further." },
      { q: "The form says the file is still too big. Why?", a: "The result here is always under 20,000 bytes, so size is rarely the reason. Check that the form accepts JPG, that the pixel size matches what it asks for, and that you uploaded the downloaded file and not the original." },
      { q: "Can I compress to 10 KB or 50 KB instead?", a: "Yes: change the target here, or use Compress Image to Exact Size, which takes any target." },
    ],
  },
  "signature-resizer": {
    title: "Signature Resizer: Resize Signature to Pixels & KB, Free",
    description: "Resize a signature scan to the exact pixel size and KB limit an online form asks for. Trims empty paper, centres it on white, saves a JPG. Free.",
    intro: [
      "Online application forms often want the signature at an exact size, such as 300 × 100 pixels and under 20 KB, and reject anything else. Enter both numbers and you get one JPG that meets them.",
      "The empty paper around the ink is trimmed first, so the signature fills the box instead of sitting small in one corner. It's then centred on white and saved at the sharpest JPG quality under the limit.",
    ],
    steps: ["Sign in dark ink on plain white paper and scan it or take a photo in even light.", "Enter the width and height in pixels that the form asks for.", "Enter the size limit in KB.", "Drop the image and download the JPG."],
    sections: [
      {
        h: "Getting a clean signature",
        body: [
          {
            list: [
              "Use a black or dark blue pen; light pencil can fade when it's shrunk.",
              "Photograph from straight above, in daylight, without the phone's shadow on the paper. Shadows can look like ink and stop the trim working.",
              "Sign at a normal size. A signature squeezed into a small space looks cramped when enlarged.",
              "If you need a transparent PNG for documents instead, use the Signature Maker.",
            ],
          },
        ],
      },
      {
        h: "How the size is met",
        body: ["The signature is scaled to fit inside the box without stretching, so it keeps its shape; any space left over is white. Then nine JPG qualities are tested from high to low, and the best one under your KB limit is kept. If even the lowest quality is too big for that pixel size, the tool says so instead of returning a file the form would reject."],
      },
    ],
    faq: [
      { q: "What size should a signature be for an online form?", a: "Use exactly what the form states; it varies between forms. Common requests are a few hundred pixels wide by around 100 high, under 10 to 50 KB." },
      { q: "Will my signature be stretched?", a: "No. It's scaled to fit inside the box with its shape kept, and centred on white." },
      { q: "Is my signature uploaded?", a: "No. Everything happens in your browser, so the image never leaves your device." },
      { q: "Can I get a transparent signature?", a: "This tool makes a JPG on white, which is what forms usually want. For a transparent PNG to put on documents, use the Signature Maker." },
      { q: "The form also wants a photo. Which tool do I use?", a: "For a photo with a KB limit, use Compress Image to 20 KB, or Compress Image to Exact Size for other limits. For a passport-style photo at an exact print size, use the Passport Photo Maker." },
    ],
  },
  "passport-photo-maker": {
    title: "Passport Photo Maker: 2x2 in & 35x45 mm, Free Print Sheet",
    description: "Crop a photo to the exact passport size (US 2x2 in, UK 35x45 mm, Canada 50x70 mm and more) at 300 dpi, plus a 6x4 sheet to print. Free, no upload.",
    intro: [
      "Choose your country's size and your photo is cropped to exactly that shape and saved at 300 dpi, the resolution photo labs print at. You also get a 6 × 4 inch sheet with as many copies as fit, with cut lines.",
      "A single 6 × 4 print costs very little at a photo shop or pharmacy kiosk, so printing the sheet yourself costs far less than a passport photo booth or studio. The tool crops and sizes; it doesn't edit your face or background, which most passport offices don't allow anyway.",
    ],
    steps: ["Stand against a plain white or light wall in even light and take a photo facing the camera.", "Choose your country's size, or enter a custom size in millimetres.", "Use Keep and Zoom so your head fills the frame the way your passport office asks.", "Download the photo for online applications, or the 6 × 4 sheet to print at actual size."],
    sections: [
      {
        h: "Official sizes",
        body: [
          {
            table: {
              columns: ["Passport", "Photo size", "Head size", "Source"],
              rows: [
                ["United States", "2 × 2 in (51 × 51 mm)", "1 to 1⅜ in (25–35 mm), chin to top of head", "US State Department"],
                ["United Kingdom (printed)", "35 × 45 mm", "29–34 mm, chin to crown", "GOV.UK"],
                ["Canada", "50 × 70 mm", "31–36 mm, chin to crown", "Canada.ca"],
                ["India", "2 × 2 in (51 × 51 mm), as listed by Indian embassies", "Check the current Passport Seva rules", "Indian missions"],
              ],
              caption: "Read from each government's site in December 2026. Rules change: check yours before submitting.",
            },
          },
        ],
      },
      {
        h: "Printing the sheet",
        body: [
          {
            list: [
              "Order a standard 6 × 4 inch (10 × 15 cm) print, or print on photo paper at home.",
              "Print at actual size: 100%, with any “fit to page” or “borderless enlarge” option turned off, or the photos will come out the wrong size.",
              "Cut along the grey lines. Check one photo with a ruler before you cut the rest.",
            ],
          },
        ],
      },
      {
        h: "What the tool doesn't do",
        body: ["It doesn't replace the background, retouch your face or check that your pose meets the rules. Passport offices reject altered photos: the US State Department, for example, says not to alter the photo with software, apps, filters or AI. Take the photo against a plain, light background so no editing is needed."],
      },
    ],
    faq: [
      { q: "What size is a US passport photo in pixels?", a: "2 × 2 inches at 300 dpi is 600 × 600 pixels, which is what this tool produces for the US preset." },
      { q: "Can I use this for an online application?", a: "Yes. Use the single photo file. Online systems often set their own pixel and file-size rules, so check them; Compress Image to Exact Size can bring it under a KB limit." },
      { q: "How do I print passport photos at home?", a: "Print the 6 × 4 sheet on photo paper at 100% scale, with “fit to page” turned off, then cut along the lines." },
      { q: "Is my photo uploaded?", a: "No. The photo is cropped and saved in your browser, so it never leaves your device." },
      { q: "My application also needs a signature. How do I size it?", a: "Use the Signature Resizer: enter the pixel size and KB limit the form gives, and it trims, fits and compresses your signature in one step. For a free-form crop instead of a passport size, use the Image Cropper." },
    ],
  },
  "military-time-converter": {
    title: "Military Time Converter: 2200 to 10 PM & Back, Free",
    description: "Convert military time like 2200 or 0730 to 12-hour time and back, with how it's said aloud. Paste a whole schedule at once. Free, instant.",
    intro: [
      "Military time is the 24-hour clock written without a colon: 0000 is midnight, 1200 is noon and 2200 is 10 PM. Type a time either way and get it in military, 24-hour and 12-hour form, plus how it's said aloud.",
      "Paste one time per line to convert a whole shift schedule or timetable at once.",
    ],
    steps: ["Type a time: 2200, 22:00, 10 PM or 10:30 pm all work.", "Add more lines for more times.", "Read the conversions, or copy the results."],
    sections: [
      {
        h: "Military time chart",
        body: [
          {
            table: {
              columns: ["Military", "12-hour", "Military", "12-hour"],
              rows: [
                ["0000", "12:00 AM (midnight)", "1200", "12:00 PM (noon)"],
                ["0100", "1:00 AM", "1300", "1:00 PM"],
                ["0200", "2:00 AM", "1400", "2:00 PM"],
                ["0300", "3:00 AM", "1500", "3:00 PM"],
                ["0400", "4:00 AM", "1600", "4:00 PM"],
                ["0500", "5:00 AM", "1700", "5:00 PM"],
                ["0600", "6:00 AM", "1800", "6:00 PM"],
                ["0700", "7:00 AM", "1900", "7:00 PM"],
                ["0800", "8:00 AM", "2000", "8:00 PM"],
                ["0900", "9:00 AM", "2100", "9:00 PM"],
                ["1000", "10:00 AM", "2200", "10:00 PM"],
                ["1100", "11:00 AM", "2300", "11:00 PM"],
              ],
            },
          },
        ],
      },
      {
        h: "How to convert in your head",
        body: [
          {
            list: [
              "From 0100 to 1259, the hours are the same as the morning clock (and 1200 is noon): 0730 is 7:30 AM.",
              "From 1300 onwards, subtract 12 from the hours for PM: 1745 is 5:45 PM.",
              "0000 to 0059 is the hour after midnight: 0015 is 12:15 AM.",
              "Going the other way, add 12 to any PM hour except 12 PM: 3:20 PM is 1520.",
            ],
          },
        ],
      },
      {
        h: "How it's said",
        body: ["Military times are read as two numbers: 2200 is “twenty-two hundred hours”, 1305 is “thirteen zero five hours”, and leading zeros are spoken, so 0900 is “zero nine hundred hours”."],
      },
    ],
    faq: [
      { q: "What is 2200 in military time?", a: "2200 is 10:00 PM, said “twenty-two hundred hours”." },
      { q: "Is midnight 0000 or 2400?", a: "Midnight at the start of a day is 0000. 2400 is sometimes used for the end of a day; it's the same moment as 0000 the next day." },
      { q: "What is 1500 in regular time?", a: "1500 is 3:00 PM: subtract 12 from 15." },
      { q: "Do you put a colon in military time?", a: "Military style leaves it out (2200). The general 24-hour clock usually writes it with a colon (22:00). Both mean the same time." },
      { q: "How do I work out the hours in a shift?", a: "Use the Time Duration Calculator: type the start and end, or add up several shifts, and it gives the total in hours and minutes. To turn a time into another country's time, use the Time Zone Converter." },
    ],
  },
  "font-generator": {
    title: "Font Generator: Copy & Paste Fancy Fonts (22 Styles)",
    description: "Type once and see your text in 22 fancy fonts: bold, cursive, gothic, bubble, small caps and more. Copy any style for Instagram, TikTok or Discord.",
    intro: [
      "Type a name, bio or caption once and it appears in 22 styles at the same time: bold, italic, cursive, Fraktur (gothic), double-struck, sans-serif, monospace, full-width, circled and squared bubbles, small caps, upside down, strikethrough and underline. Each row has its own copy button.",
      "These aren't font files. They're special Unicode characters that look like styled letters, which is why they survive copy and paste into Instagram, TikTok, X, Discord and other apps that don't let you pick a font.",
    ],
    steps: ["Type or paste your text.", "Scroll the styles; every one updates as you type.", "Press the copy button next to the one you want and paste it into your bio or post."],
    sections: [
      {
        h: "Where fancy fonts work",
        body: [
          {
            list: [
              "Social bios and posts: Instagram, TikTok, X, Facebook, Threads.",
              "Usernames and display names, where the app allows Unicode.",
              "Discord, WhatsApp and most chat apps.",
              "Not in places that only accept plain letters, such as many sign-up forms, usernames on some sites, and email addresses.",
            ],
          },
        ],
      },
      {
        h: "Things to know before you use them",
        body: [
          {
            list: [
              "Screen readers may read fancy letters as maths symbols or skip them, so keep important words, like your name in a bio, in plain text too.",
              "Search engines and in-app search may not match fancy letters to normal words, so a fancy username can be harder to find.",
              "Some styles only have capitals (squared and negative bubbles), and a few older phones may show empty boxes for the newest characters.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I get fancy fonts on Instagram?", a: "Type your text here, copy the style you like, and paste it into your Instagram bio or caption. It works because the letters are Unicode characters, not a font." },
      { q: "Why do some letters show as boxes?", a: "The device or app doesn't have that character. Pick a more widely supported style such as bold or italic." },
      { q: "Can I use these fonts in Word or Google Docs?", a: "You can paste them, but in a document it's better to use real fonts and bold or italic formatting, which stay searchable and accessible." },
      { q: "Is there a cursive font I can copy and paste?", a: "Yes: the Cursive (bold script) and Script rows. Copy either one." },
      { q: "I only need one style. Is there a simpler page?", a: "Yes. The Bold Text Generator, Cursive Text Generator and Small Caps Text pages each show just that one style." },
    ],
  },
  "etsy-fee-calculator": {
    title: "Etsy Fee Calculator: Fees, Profit and Margin per Sale",
    description: "See every Etsy fee on a sale: $0.20 listing, 6.5% transaction and 3% + $0.25 processing, plus Offsite Ads. Get your real profit after costs. Free.",
    intro: [
      "Etsy takes three fees from almost every US sale: $0.20 to list the item, 6.5% of what the buyer pays for the item and shipping, and payment processing of 3% plus $0.25 per order. On a $25 item with $5 shipping that's $3.30, or 11% of the order.",
      "Enter your price, the shipping you charge and your own costs, and you see each fee, the total, and the profit you actually keep. If the sale came through Offsite Ads, enter that fee too.",
    ],
    steps: ["Enter the item price and the shipping you charge the buyer.", "Enter the quantity in the order.", "Add what the item costs you to make and what you pay to ship it.", "If the order came from an Offsite Ad, enter your Offsite Ads rate.", "Read your profit, and each fee in the breakdown."],
    sections: [
      {
        h: "Etsy's fees in the US",
        body: [
          {
            table: {
              columns: ["Fee", "Amount", "Charged on"],
              rows: [
                ["Listing fee", "$0.20", "Each listing, renewed every 4 months or when an item sells"],
                ["Transaction fee", "6.5%", "Item price plus shipping and gift wrap"],
                ["Payment processing", "3% + $0.25", "The order total, per order"],
                ["Offsite Ads", "15% (12% for sellers over $10,000 a year)", "Only orders that came from an Offsite Ad"],
              ],
            },
          },
          "Sales tax that Etsy collects isn't part of these fees. Sellers outside the US pay different processing rates, and a currency conversion fee applies when your listing currency differs from your bank account's.",
        ],
      },
      {
        h: "Price so the fees are covered",
        body: [
          "Fees on a typical order land between 10% and 13% before Offsite Ads. Work out your margin with the Profit Margin Calculator, and if you price by adding a percentage to your cost, the Markup Calculator shows what markup leaves the margin you want after fees.",
        ],
      },
    ],
    faq: [
      { q: "How much does Etsy take from a $20 sale?", a: "With no shipping charged: $0.20 listing, $1.30 transaction fee (6.5%) and $0.85 processing (3% + $0.25), so $2.35 in total, and you receive $17.65 before your own costs." },
      { q: "Does Etsy charge fees on shipping?", a: "Yes. The 6.5% transaction fee and the 3% processing fee both apply to the shipping you charge, not only to the item price." },
      { q: "Is the listing fee charged again when an item sells?", a: "When you list several of the same item and one sells, Etsy renews the listing automatically and charges another $0.20. That's why the fee here is $0.20 for each item in the order." },
      { q: "How does this compare with selling on Amazon?", a: "Amazon takes a category referral fee, usually 8% to 15%, plus fulfilment fees if you use FBA. The Amazon FBA Calculator works out profit per unit there." },
    ],
  },
  "amazon-fba-calculator": {
    title: "Amazon FBA Calculator: Profit, Margin and ROI per Unit",
    description: "Work out Amazon FBA profit per unit from your price, referral fee, FBA fee and product cost. Shows margin, ROI and your break-even price. Free.",
    intro: [
      "An Amazon FBA sale carries two main fees: a referral fee, which is a percentage of the price set by the product's category (at least $0.30 per item on most categories), and a fulfilment fee for picking, packing and shipping, which depends on the item's size and weight.",
      "Enter your price, your category's referral rate, the FBA fee for your item and your own costs. You get profit per unit, margin, return on what you spent, and the lowest price that still breaks even.",
    ],
    steps: ["Enter your selling price.", "Check the category rate and minimum referral fee. Use zero for the minimum if none applies.", "Enter the FBA fee from Amazon's revenue calculator for your item's size tier.", "Add your product cost, shipping to Amazon and storage per unit.", "Read profit, margin, ROI and break-even price."],
    sections: [
      {
        h: "What the fees are",
        body: [
          {
            list: [
              "Referral fee: a percentage of the sale price, most often 15%, lower for some categories. There's a minimum of $0.30 per item on most categories, which matters for cheap products.",
              "FBA fulfilment fee: a flat fee per unit by size tier and shipping weight. Amazon updates these each year, so take yours from Amazon's own calculator.",
              "Monthly storage: charged per cubic foot, and higher from October to December. Divide your monthly bill by the units you sell to get a per-unit figure.",
            ],
          },
        ],
      },
      {
        h: "When the minimum fee makes a difference",
        body: [
          "Start with a sample referral rate of 15% and a minimum fee of $0.30. At a selling price of $2 the two fees meet. Below that, the minimum costs more than 15%. Above it, the percentage sets the fee.",
          {table:{columns:["All other costs", "Price needed at 15%", "Price needed with $0.30 minimum", "Break-even"],rows:[
            ["$0.85", "$1.00", "$1.15", "$1.15"],
            ["$1.70", "$2.00", "$2.00", "$2.00"],
            ["$8.50", "$10.00", "$8.80", "$10.00"],
          ]}},
          "Use the larger amount in each row. The calculator rounds the final price up to the next cent if needed. It assumes one percentage for the full price, so recalculate separately when a change of price also changes the fee tier.",
          "Margin divides profit by the selling price. ROI here divides profit by product cost plus inbound shipping. For margin and markup on their own, use the Profit Margin Calculator or the Markup Calculator.",
        ],
      },
    ],
    faq: [
      { q: "What is Amazon's referral fee?", a: "A percentage of the item's sale price that depends on its category. 15% is the most common rate, some categories are 8% or lower, and most have a $0.30 minimum per item." },
      { q: "What does break-even price mean here?", a: "The lowest price at which the referral fee, FBA fee, storage and your costs are all covered, so profit is zero. Below it you lose money on each sale." },
      { q: "Why do you ask me for the FBA fee?", a: "It depends on the exact size tier and weight of your item and changes each year. Taking it from Amazon's revenue calculator keeps the result right." },
      { q: "Can I compare with Etsy?", a: "Yes: the Etsy Fee Calculator shows the same order's fees and profit on Etsy." },
    ],
  },
  "twitch-bits-calculator": {
    title: "Twitch Bits to USD: How Much Streamers Earn from Bits",
    description: "Convert Twitch Bits to dollars: streamers get $0.01 per Bit cheered in chat and $0.008 per Bit in Extensions. See what 100, 1,000 or 10,000 Bits pay.",
    intro: [
      "A Twitch Partner or Affiliate receives one cent for every Bit cheered in their chat. 100 Bits is $1, 1,000 Bits is $10 and 10,000 Bits is $100.",
      "Bits used inside an Extension are split: the streamer gets 80% of a cent per Bit and the Extension's developer gets 20%. Pick where the Bits were used to see the amount.",
    ],
    steps: ["Enter the number of Bits.", "Choose whether they were cheered in chat or used in an Extension.", "Read what the streamer earns, with 100, 1,000 and 10,000 Bits for comparison."],
    sections: [
      {
        h: "Bits to dollars",
        body: [
          {
            table: {
              columns: ["Bits", "Cheered in chat", "In an Extension"],
              rows: [["100", "$1.00", "$0.80"], ["500", "$5.00", "$4.00"], ["1,000", "$10.00", "$8.00"], ["5,000", "$50.00", "$40.00"], ["10,000", "$100.00", "$80.00"]],
            },
          },
          "Viewers pay more than a cent per Bit when they buy them, and the price depends on the pack size and the platform, so a viewer's spend is higher than the streamer's share. To see a streamer's Bits as a share of their total income, use the Percentage Calculator.",
        ],
      },
    ],
    faq: [
      { q: "How much is 1,000 Bits worth?", a: "$10 to the streamer when cheered in chat, or $8 when used in an Extension." },
      { q: "How much is 100 Bits?", a: "$1 to the streamer in chat. The viewer pays a little more than that to buy them." },
      { q: "Does Twitch take a cut of Bits?", a: "Not of the cent per Bit: Twitch makes its margin on the price viewers pay for Bits. Streamers get the full $0.01 per Bit cheered in chat." },
      { q: "How do I turn yearly stream income into an hourly rate?", a: "Use the Salary Calculator with your yearly total and the hours you stream." },
    ],
  },
  "roof-pitch-calculator": {
    title: "Roof Pitch Calculator: Pitch to Degrees and Rafter Length",
    description: "Turn rise and run into roof pitch (x/12), angle in degrees and slope %, or an angle back into pitch. Includes the rafter multiplier and length. Free.",
    intro: [
      "Roof pitch is the rise for every 12 units of horizontal run. A 6/12 roof climbs 6 inches for each foot across, which is an angle of 26.57° and a slope of 50%.",
      "Enter the rise and run you measured, in any one unit, or the angle if that's what you know. You get the pitch, the angle, the slope percentage and the rafter multiplier; add the run of one side to get the sloped rafter length.",
    ],
    steps: ["Choose whether you know rise and run, or the angle.", "Enter your measurements; rise and run can be in inches, feet or metres as long as both use the same unit.", "Optionally enter the horizontal run of one roof side.", "Read pitch, degrees, slope and rafter length."],
    sections: [
      {
        h: "Common roof pitches",
        body: [
          {
            table: {
              columns: ["Pitch", "Angle", "Slope", "Rafter multiplier"],
              rows: [["3/12", "14.04°", "25%", "1.0308"], ["4/12", "18.43°", "33.3%", "1.0541"], ["6/12", "26.57°", "50%", "1.1180"], ["8/12", "33.69°", "66.7%", "1.2019"], ["12/12", "45°", "100%", "1.4142"]],
            },
          },
          "Multiply the horizontal run of one side by the multiplier to get the sloped length, before adding the overhang.",
        ],
      },
      {
        h: "Measuring rise and run",
        body: [
          "On the roof, hold a level horizontally against the slope, mark 12 inches along it and measure straight down to the roof surface: that number is the rise. From the attic, measure the rafter's rise over a known run instead. The maths is a right triangle, so the Triangle Calculator works it out from any two sides, and the Angle Converter turns degrees into other units.",
        ],
      },
    ],
    faq: [
      { q: "What angle is a 6/12 roof?", a: "26.57 degrees, a 50% slope." },
      { q: "What angle is a 4/12 pitch?", a: "18.43 degrees." },
      { q: "How do I convert degrees to pitch?", a: "Pitch over 12 = tan(angle) × 12. For 30°, tan(30°) × 12 = 6.93, so about 7/12. Choose \"The angle\" here and it does this for you." },
      { q: "How do I work out rafter length?", a: "Multiply the horizontal run of one side by the rafter multiplier for your pitch, then add the overhang. For a 6/12 roof with a 12 ft run, that's 12 × 1.118 = 13.42 ft." },
    ],
  },
  "budget-template": {
    title: "Free Budget Template (Excel): 50/30/20 Monthly Budget",
    description: "Download a monthly budget template for Excel or Google Sheets with Planned and Actual columns and live totals, filled in from your income. Free.",
    intro: [
      "Enter your monthly take-home pay, pick a split, and download a spreadsheet with a planned amount for every category already filled in. The 50/30/20 rule puts half your pay on needs, 30% on wants and 20% on savings and extra debt payments.",
      "The workbook has an Actual column to fill in as the month goes, and the differences and totals update as you type. It opens in Excel, Google Sheets, Numbers and LibreOffice; a CSV copy comes with it.",
    ],
    steps: ["Enter your monthly take-home pay (after tax).", "Choose a split: 50/30/20 is the usual starting point.", "Download the Excel file and open it in your spreadsheet app.", "Change any planned amounts that don't fit your life, then fill in Actual as you spend."],
    sections: [
      {
        h: "Which split to choose",
        body: [
          {
            table: {
              columns: ["Split", "Needs", "Wants", "Savings", "Suits"],
              rows: [["50/30/20", "50%", "30%", "20%", "Most people starting out"], ["60/20/20", "60%", "20%", "20%", "High rent or living costs"], ["70/20/10", "70%", "20%", "10%", "Tight budgets"], ["40/30/30", "40%", "30%", "30%", "Saving hard for a goal"]],
            },
          },
          "Needs are things you must pay: rent, utilities, groceries, transport, insurance and minimum debt payments. Wants are everything optional. Savings include an emergency fund, retirement and paying debt faster than the minimum.",
        ],
      },
      {
        h: "Use it with the other money tools",
        body: [
          "If you know your salary but not your monthly take-home, start with the Salary Calculator. To see how fast extra payments clear a debt in your savings row, try the Loan Payoff Calculator, and the Percentage Calculator checks what share of your pay any line takes.",
        ],
      },
    ],
    faq: [
      { q: "Does the template work in Google Sheets?", a: "Yes. Upload the .xlsx to Google Drive and open it with Google Sheets; the formulas carry over." },
      { q: "What is the 50/30/20 rule?", a: "A simple way to split take-home pay: 50% on needs, 30% on wants and 20% on savings and extra debt payments." },
      { q: "Should I use gross or net income?", a: "Net: the take-home pay that reaches your bank account after tax and deductions." },
      { q: "Can I add my own categories?", a: "Yes. Insert a row inside the category list and the totals include it, because they add up the whole range." },
    ],
  },
  "business-plan-template": {
    title: "Business Plan Template (Word): Free SBA-Style Outline",
    description: "Get a business plan template as a Word file: the traditional sections lenders expect, or a one-page lean plan, with prompts under each heading. Free.",
    intro: [
      "Type your business name and download a Word document laid out with the sections of a business plan, each with short prompts saying what goes there. Fill it in, delete the prompts, and you have a plan.",
      "Choose the traditional format if you're applying for a loan or pitching investors; it follows the sections the US Small Business Administration lists. The lean format is a one-page model for planning fast and testing an idea.",
    ],
    steps: ["Type your business name (optional).", "Choose traditional or lean.", "Download the .docx file and open it in Word, Google Docs or Pages.", "Replace each prompt with your own text."],
    sections: [
      {
        h: "Traditional or lean",
        body: [
          {
            table: {
              columns: ["Compare", "Traditional", "Lean"],
              rows: [["Length", "Many pages", "One page"], ["Sections", "9, from executive summary to appendix", "9 short blocks"], ["Best for", "Bank loans, investors, grants", "Starting out, testing an idea"], ["Financials", "Five-year projections", "Costs and revenue streams only"]],
            },
          },
        ],
      },
      {
        h: "The sections in a traditional plan",
        body: [
          {
            list: ["Executive summary", "Company description", "Market analysis", "Organization and management", "Service or product line", "Marketing and sales", "Funding request", "Financial projections", "Appendix"],
          },
          "For the financial sections, the Profit Margin Calculator and the Loan Calculator give you the figures, and the Invoice Generator is there once the first customers arrive.",
        ],
      },
    ],
    faq: [
      { q: "Does it open in Google Docs?", a: "Yes. Upload the .docx to Google Drive and open it with Google Docs, or open it directly in Word, Pages or LibreOffice." },
      { q: "Which format do banks want?", a: "The traditional format, with financial projections and a funding request. The lean plan is for your own planning." },
      { q: "Is the executive summary written first?", a: "It comes first in the document, but most people write it last, once the rest of the plan is done." },
      { q: "Can I get the outline as text instead?", a: "Yes: the outline also appears as Markdown on the page, ready to copy. Markdown to Word turns edited Markdown back into a document." },
    ],
  },
  "email-signature-generator": {
    title: "Email Signature Generator for Gmail and Outlook, Free",
    description: "Make a clean HTML email signature with your name, title, phone, email and website, then paste it into Gmail, Outlook or Apple Mail. Free, no sign-up.",
    intro: [
      "Fill in your details and get a simple, professional email signature: your name in bold, your title and company in your accent colour, and your phone, email and website as tappable links.",
      "It's built from plain HTML tables with inline styles, the way email clients expect, so it looks the same in Gmail, Outlook and Apple Mail. Copy the preview and paste it into your mail settings.",
    ],
    steps: ["Enter your name, job title and company.", "Add your phone, email and website; leave any blank to skip it.", "Pick an accent colour.", "Copy the preview and paste it into your email app's signature settings."],
    sections: [
      {
        h: "Where to paste it",
        body: [
          {
            table: {
              columns: ["App", "Where"],
              rows: [["Gmail", "Settings > See all settings > General > Signature"], ["Outlook (web and new Outlook)", "Settings > Mail > Compose and reply > Email signature"], ["Apple Mail (Mac)", "Mail > Settings > Signatures"], ["iPhone Mail", "Settings > Apps > Mail > Signature"]],
            },
          },
          "Paste the preview itself, not the code: the formatting comes with it. Apps that take HTML (some CRMs and help desks) can use the code instead.",
        ],
      },
      {
        h: "Keep it working",
        body: [
          "Signatures that are only an image often show as an attachment or get blocked, which is why this one is text. If you want your handwritten signature as an image for documents, make it with the Signature Maker. Use the Color Name Finder to match your brand colour by name.",
        ],
      },
    ],
    faq: [
      { q: "How do I add a signature in Gmail?", a: "Copy the preview, open Gmail's Settings > See all settings, scroll to Signature, create one and paste. Save at the bottom of the page." },
      { q: "Why does my signature look different on the phone?", a: "Phone mail apps sometimes strip styles. This signature uses simple tables and standard fonts, so it holds up better than designs built with images or columns." },
      { q: "Can I add a logo?", a: "Not here; logos need hosting somewhere public and are often blocked by email apps. A text signature is the most reliable." },
      { q: "Is my information stored?", a: "No. The signature is built in your browser and nothing is sent anywhere." },
    ],
  },
  "band-name-generator": {
    title: "Band Name Generator: Random Band Name Ideas, Free",
    description: "Get random band name ideas in seconds, from \"The Velvet Drifters\" to \"Neon Harbor\". Generate as many as you like and copy your favourites. Free.",
    intro: [
      "Press generate for a list of band names built from patterns real bands use: \"The\" plus an adjective and a plural (The Hollow Sparrows), two vivid words (Electric Orchard), or a colour and a noun (Cobalt Satellite).",
      "Generate again for a fresh list. Every name is put together in your browser from word lists, so check before you commit to one.",
    ],
    steps: ["Choose how many names to see.", "Press Generate, and again until something clicks.", "Copy any name with its row button.", "Search the name on streaming services and social media before you use it."],
    sections: [
      {
        h: "Before you pick one",
        body: [
          {
            list: ["Search Spotify, Bandcamp and YouTube: a band with the same name confuses fans and search results.", "Check the social handles and domain are free.", "Say it out loud, and imagine it on a poster.", "If you plan to sell merch or sign a deal, check trademarks too."],
          },
          "For other kinds of names, try the Podcast Name Generator, the Fantasy Name Generator for characters, or the Random Name Generator for people's names.",
        ],
      },
    ],
    faq: [
      { q: "Are these names free to use?", a: "The generator puts words together randomly, so a name may already belong to a band. Search it before you use it; we don't check." },
      { q: "How do I come up with a good band name?", a: "Mix a concrete image with a mood (Rusty Lantern, Velvet Comet), keep it to one to three words, and make sure it's easy to spell and search." },
      { q: "Can I generate more than 50 at once?", a: "Up to 50 per press. Press Generate again for a new list." },
    ],
  },
  "podcast-name-generator": {
    title: "Podcast Name Generator: Catchy Podcast Name Ideas",
    description: "Generate catchy podcast name ideas by format and topic, like \"Money Unpacked\" or \"The Curious Hour\". As many as you like, copy in one click. Free.",
    intro: [
      "Press generate for podcast names in the shapes that work in a podcast app: a topic plus a format (The Design Lab), a topic with a twist (Startup Decoded), or a promise of length (Ten Money Minutes).",
      "Use them as a starting point: swap the topic word for your own niche and you often have your name.",
    ],
    steps: ["Choose how many names to see.", "Press Generate, and again for a fresh list.", "Swap in your own topic word where it fits.", "Search the name in Apple Podcasts and Spotify before you launch."],
    sections: [
      {
        h: "What makes a podcast name work",
        body: [
          {
            list: ["Say the topic: listeners search podcast apps by subject, so \"Money\" in the name helps people find a money show.", "Keep it short enough to read on a small cover image.", "Avoid names close to a big existing show.", "Check the name is free as a domain and social handle."],
          },
          "Need a name for something else? The Band Name Generator and Random Name Generator are a click away, and the Word Counter checks your episode descriptions fit the app limits.",
        ],
      },
    ],
    faq: [
      { q: "Should the podcast name include my name?", a: "Only if people already know you. For a new show, a name that says the topic is easier to find in search." },
      { q: "Can two podcasts have the same name?", a: "Podcast apps allow it, but it splits search results and can cause trademark problems. Search before you choose." },
      { q: "How many words should it be?", a: "One to four. Longer names get cut off in podcast apps." },
    ],
  },
  "clan-name-generator": {
    title: "Clan Name Generator: Cool Clan and Guild Names for Games",
    description: "Generate cool clan, guild and team names for games, like \"Iron Covenant\" or \"Order of the Raven\". As many as you like, copy in one click. Free.",
    intro: [
      "Press generate for clan and guild names that sound right on a scoreboard: an adjective and a group (Shadow Legion), an order (Order of the Viper), or a house (House Ravencrest).",
      "Generate as many as you like, then copy the one your squad agrees on.",
    ],
    steps: ["Choose how many names to see.", "Press Generate, and again for more.", "Copy the name with its row button.", "Check your game's name length limit and whether the name is taken in-game."],
    sections: [
      {
        h: "Fit your game's rules",
        body: [
          {
            list: ["Many games cap clan names at around 16 to 24 characters; count yours before you type it in.", "Some games want a short tag (3 to 5 letters) too: take the initials, like IC for Iron Covenant.", "Keep names free of slurs and offensive words, or the game may rename or ban them."],
          },
          "For a single character, the Fantasy Name Generator gives more personal names, and the Band Name Generator has punchier two-word ideas.",
        ],
      },
    ],
    faq: [
      { q: "What makes a good clan name?", a: "Short, easy to say on voice chat, and with a clear image: an animal, a weapon or an element plus a group word." },
      { q: "Can I make a clan tag from it?", a: "Yes. Most games use 3 to 5 letters; the initials of a two-word name usually work." },
      { q: "Will the name be free in my game?", a: "We can't check that; try it in the game's clan search before you settle on it." },
    ],
  },
  "fantasy-name-generator": {
    title: "Fantasy Name Generator for D&D Characters and Places",
    description: "Generate fantasy names for D&D characters, NPCs and places, like \"Kaelithwen the Bold\" or \"Thaldor of the Vale\". Unlimited, copy in one click. Free.",
    intro: [
      "Press generate for fantasy names built from syllables that sound right at a tabletop: a first name (Vaelrin, Morwyn), a name with an epithet (Kaelithas Stormcaller), or a name and a homeland (Syldor of Highmoor).",
      "Use them for player characters, for the NPCs you need on the spot, or for towns and realms when your players wander off the map.",
    ],
    steps: ["Choose how many names to see.", "Press Generate, and again for more.", "Copy any name with its row button.", "Keep a list of the ones you like for future sessions."],
    sections: [
      {
        h: "Using names at the table",
        body: [
          {
            list: ["Generate twenty before a session and keep them handy for unplanned NPCs.", "Give characters from the same place names with the same sounds, so cultures feel consistent.", "Short names are easier for players to remember than long ones."],
          },
          "For a guild or adventuring party, the Clan Name Generator fits better; for modern people's names, use the Random Name Generator.",
        ],
      },
    ],
    faq: [
      { q: "Can I use these names for D&D?", a: "Yes. They're made from random syllables, not taken from any book or game, so they work for any setting." },
      { q: "Are they male or female names?", a: "Neither on purpose: fantasy syllables don't carry a fixed gender, so give any name to any character." },
      { q: "Can I make place names?", a: "Yes. The first part of names like \"Thaldor of the Vale\" makes a good town or kingdom name too." },
    ],
  },
  "psd-to-png": {
    title: "PSD to PNG Converter: Open PSD Files Without Photoshop",
    description: "Convert a Photoshop PSD to PNG or JPG in your browser, no Photoshop needed. Saves the flattened image exactly as it was last saved. Free, no upload.",
    intro: [
      "Drop a .psd file and get a PNG or JPG of the whole image, as it looked when it was last saved in Photoshop. You don't need Photoshop or any app, and the file never leaves your device.",
      "It reads the flattened copy of the image that Photoshop stores inside the PSD, so text, effects and blend modes come out exactly right. Layers aren't exported one by one.",
    ],
    steps: ["Drop one or more .psd files.", "Choose PNG (keeps transparency) or JPG (smaller).", "Download the images."],
    sections: [
      {
        h: "If it says there's no composite image",
        body: [
          "Photoshop saves the flattened copy only when \"Maximize PSD and PSB File Compatibility\" is on (Preferences > File Handling). It's on by default; if a file was saved with it off, open it in Photoshop or Photopea, turn the setting on and save again.",
        ],
      },
      {
        h: "After converting",
        body: [
          "A PNG of a large PSD can be several megabytes. Shrink it with the Image Compressor, change the format with the Image Converter, or make it a set pixel size with the Image Resizer. For TIFF files from print workflows, use TIFF to PNG.",
        ],
      },
    ],
    faq: [
      { q: "How do I open a PSD file without Photoshop?", a: "Convert it here to PNG or JPG; any device can open those. To edit layers you need a PSD editor such as Photopea or GIMP." },
      { q: "Does it keep transparency?", a: "Yes, when you save as PNG. JPG has no transparency, so transparent areas turn white." },
      { q: "Can I get each layer separately?", a: "No. This saves the flattened image only." },
      { q: "Is my PSD uploaded?", a: "No. It's read in your browser, so client work stays on your device." },
    ],
  },
  "mp3-to-midi": {
    title: "MP3 to MIDI Converter: Turn a Melody into MIDI, Free",
    description: "Turn a sung, hummed or solo-instrument melody in an MP3 or WAV into a MIDI file you can open in any music app. Runs in your browser, free, no upload.",
    intro: [
      "Drop a recording of one melody (singing, humming, whistling, or a single instrument playing one note at a time) and get a MIDI file with those notes. Open it in GarageBand, FL Studio, Ableton, MuseScore or any DAW.",
      "The pitch of the audio is tracked every 10 milliseconds and turned into notes. It can't separate the instruments in a full song or read chords: those need a melody on its own.",
    ],
    steps: ["Drop an MP3, WAV, M4A, OGG or FLAC file with one melody line.", "Wait while it listens through the recording.", "Download the .mid file and open it in your music app.", "Quantise the notes there if you need them on the grid."],
    sections: [
      {
        h: "Get a clean transcription",
        body: [
          {
            list: ["Record close to the microphone in a quiet room.", "Sing or play one note at a time, without chords.", "Trim silence and noise from the start and end with the MP3 Cutter first.", "Check your singing is in tune with the Online Tuner; the notes follow your pitch exactly."],
          },
          "The MIDI file plays at 120 bpm with the notes at their real times, so they line up with your recording but sit between grid lines until you quantise.",
        ],
      },
      {
        h: "What it can't do",
        body: ["It won't turn a full song into separate parts for drums, bass and vocals, or pick out chords. Tools that do that use much larger AI models on a server. For changing audio formats rather than transcribing, use the Audio Converter."],
      },
    ],
    faq: [
      { q: "Can I convert a whole song to MIDI?", a: "Not well. This tracks one melody line; a full mix with drums and chords gives messy results." },
      { q: "Does humming work?", a: "Yes. Humming or whistling a tune is one of the best uses: it gives you a MIDI sketch of an idea to build on." },
      { q: "Why are the notes not on the beat?", a: "They follow your real timing. Use your DAW's quantise function to snap them to the grid." },
      { q: "Is my recording uploaded?", a: "No. The pitch tracking runs in your browser." },
    ],
  },
  "file-compressor": {
    title: "File Compressor: Make Any File Smaller, Free and Private",
    description: "Compress any file in your browser: photos are recompressed, PDFs repacked and other files zipped, keeping whichever is smallest. Free, no upload.",
    intro: [
      "Drop any files and each one is made as small as it safely can be. Photos (JPG, PNG, WebP) are recompressed, PDFs are repacked without changing their text, and anything else is packed into a ZIP at maximum compression.",
      "You never get a bigger file back: if nothing helps, the original is kept. Several files can come back as one ZIP, ready to email or upload.",
    ],
    steps: ["Drop one or more files of any type.", "Leave \"Put several files in one ZIP\" on to get a single download.", "Check the before and after sizes in the table.", "Download."],
    sections: [
      {
        h: "What shrinks, and by how much",
        body: [
          {
            table: {
              columns: ["File type", "What happens", "Typical saving"],
              rows: [["Text, CSV, JSON, logs", "Zipped at maximum compression", "Often 70% or more"], ["Word, Excel, PowerPoint", "Zipped", "Small: these files are already zipped inside"], ["Photos (JPG, PNG, WebP)", "Recompressed", "Depends on the photo; large originals shrink most"], ["PDF", "Repacked without quality loss", "Depends on the PDF"], ["MP4, MP3, ZIP", "Usually left as they are", "Already compressed"]],
            },
          },
        ],
      },
      {
        h: "When you need more",
        body: [
          "For a stronger cut on a specific type, use the dedicated tool: Compress PDF has stronger modes and a target size, the Image Compressor lets you set the quality, and the Video Compressor shrinks MP4 and MOV. To bundle files without changing them, use Create ZIP.",
        ],
      },
    ],
    faq: [
      { q: "Can I compress a video here?", a: "Videos are already compressed, so zipping barely helps. The Video Compressor re-encodes them to a smaller size." },
      { q: "Will compression lower the quality?", a: "Photos are recompressed at good quality, which can soften fine detail slightly. PDFs and zipped files are unchanged inside." },
      { q: "How do I open a compressed .zip?", a: "Double-click it on Windows or Mac, or use Unzip / Extract ZIP in your browser." },
      { q: "Are my files uploaded?", a: "No. Everything is compressed in your browser." },
    ],
  },
  "remove-background": {
    title: "Remove Background from Photos of People, Free and Private",
    description: "Cut the background out of a photo of a person with an AI model that runs in your browser. Get a transparent PNG, with no upload and no sign-up. Free.",
    intro: [
      "Drop a photo of a person and get a PNG with the background removed: hair and shoulders kept, everything behind them transparent. Portraits, profile pictures and photos of people with a product all work.",
      "The cut-out is done by MODNet, an open AI model made for portraits, running in your browser. The first photo downloads the model once (about 26 MB) and your browser keeps it, so the next ones are quick. Your photo is never uploaded.",
    ],
    steps: ["Drop a photo of a person (JPG, PNG or WebP).", "Wait for the model on the first run; it's cached afterwards.", "Download the transparent PNG."],
    sections: [
      {
        h: "Photos that work best",
        body: [
          {
            list: ["One person, or a few people close together, in focus.", "The person clearly separated from the background, with some light on them.", "Head and shoulders or upper body; full-length shots work too, with less fine detail at the edges."],
          },
          "It's trained on people, so a photo with no person in it returns an error instead of a bad guess. For a logo, signature or product on a plain background, Make Background Transparent removes a solid colour with cleaner edges.",
        ],
      },
      {
        h: "What to do next",
        body: [
          "Put a solid colour behind the cut-out with Change Image Background Color, crop it with the Image Cropper, or make an official ID photo with the Passport Photo Maker.",
        ],
      },
    ],
    faq: [
      { q: "Is it really free?", a: "Yes. The model runs on your own device, so there's no server cost to pass on, no credits and no watermark." },
      { q: "Why does it say no person was found?", a: "The model is made for people. For objects and logos, use Make Background Transparent instead." },
      { q: "Why is the first run slow?", a: "The 26 MB model downloads once. After that your browser keeps it, and it runs on your graphics card when the browser allows it." },
      { q: "Can I get a white background instead of transparent?", a: "Yes: remove the background here, then add white with Change Image Background Color." },
    ],
  },
};
