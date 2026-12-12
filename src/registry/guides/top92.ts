import type { Guide } from "./types";

/** Batch 92 (final): QR and barcode variants; payload formats verified in the generator. */
export const TOP_GUIDES_92: Record<string, Guide> = {
  "url-qr-code-generator": {
    title: "URL QR Code Generator (Free, Never Expires)",
    description: "Make a QR code that opens a website: type the address and download a PNG or SVG. https:// is added if missing, and the code never expires. No sign-up.",
    intro: [
      "A QR code that opens a web page is the most common kind: on menus, posters, business cards, packaging, slides and shop windows. Many “free” QR sites route your link through their own short URL, so the code stops working when a trial ends or the service shuts down.",
      "Type the web address and download the code. The URL is encoded directly in the QR, with no redirect and no tracking, so it works for as long as your page does. If you leave out https://, it's added for you, and invalid addresses are rejected before you print anything.",
    ],
    steps: ["Type the web address, such as example.com/menu.", "Set error correction, colours, PNG size and quiet zone if you like.", "Download the PNG or SVG and scan it with your phone to test it."],
    sections: [
      {
        h: "Making it scan reliably",
        body: [
          {
            list: [
              "**Shorter URLs make simpler codes.** A long URL with tracking parameters produces a dense code that needs printing bigger. Strip the tracking first with the Tracking Parameter Remover.",
              "**Size:** at least 2 × 2 cm (0.8 in) for close scanning. A useful rule of thumb is scanning distance ÷ 10, so a code read from 2 m away should be about 20 cm wide.",
              "**Contrast:** dark code on a light background. Inverted or low-contrast colours fail on some phones.",
              "**Quiet zone:** keep a clear margin. The default is 2 modules; use 4 if graphics sit close to it.",
              "**Error correction:** M is fine for most uses; choose Q or H if the code may get scuffed or you'll put a logo over the centre.",
              "**SVG for print:** it stays sharp at any size.",
            ],
          },
        ],
      },
      {
        h: "Static vs dynamic QR codes",
        body: [
          "This generator makes static codes: the URL itself is in the code. They're free forever and private, but you can't change the destination after printing. Dynamic codes from paid services point to a redirect you can edit later and count scans, but they stop working if you stop paying. A middle path: encode a URL on your own domain (example.com/go/menu) and redirect it however you like. The Redirect Rules Generator writes the rules.",
          "To count visits from the code, add UTM tags with the UTM Link Builder; analytics will then show the scans. For other code types, use the Wi-Fi QR Code Generator, the Phone QR Code Generator or the general QR Code Generator. To check an existing code, use the QR Code Reader.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a QR code for a website?", a: "Type the URL here and download the PNG or SVG. Scanning it with any phone camera opens the page. https:// is added if you leave it out." },
      { q: "Do these QR codes expire?", a: "No. The URL is stored directly in the code, with no redirect service in between, so it works as long as the website does." },
      { q: "Can I change the link after printing?", a: "Not with a static code. Point the code at a URL on your own site and change where that URL redirects instead." },
      { q: "How can I track QR code scans?", a: "Add UTM parameters (utm_source=qr&utm_medium=print) to the URL before generating the code, and the visits appear in your analytics." },
      { q: "What size should a printed QR code be?", a: "At least 2 cm square for close-up scanning. For posters, about one tenth of the expected scanning distance." },
      { q: "Is it free for commercial use?", a: "Yes. There's no account, no watermark and no limit, and the codes are yours to print anywhere." },
    ],
  },

  "wifi-qr-code-generator": {
    title: "Wi-Fi QR Code Generator: Share Your Password",
    description: "Make a QR code that connects phones to your Wi-Fi when scanned, with no long passwords to type. WPA/WPA2/WPA3, WEP, open and hidden networks.",
    intro: [
      "Spelling out a long Wi-Fi password to guests, customers or a new office team gets old fast. A Wi-Fi QR code lets them join by pointing their phone camera at it. iPhones (iOS 11 and later) and Android phones support it natively.",
      "Enter the network name (SSID), password and security type, tick Hidden network if yours doesn't broadcast, and download the code. Special characters in the name or password are escaped correctly, a common reason other generators' codes fail. The code is generated in your browser, so your password isn't sent anywhere.",
    ],
    steps: ["Enter the network name exactly as it appears (case matters).", "Enter the password and choose Security: WPA/WPA2/WPA3 (most networks), WEP (old) or None.", "Tick Hidden network if the SSID isn't broadcast.", "Download, print, and test by scanning with a phone."],
    sections: [
      {
        h: "What's inside the code",
        body: [
          { code: "WIFI:T:WPA;S:My Wi-Fi;P:correct\\;horse;;" },
          "That's the standard Wi-Fi QR format: T = security type, S = network name, P = password, H:true for hidden networks. Characters with special meaning (\\ ; , : \") are escaped with a backslash, so a password like correct;horse works.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**Use a guest network** for codes on display (cafés, Airbnbs, offices), so visitors never get onto your main network.",
              "**WPA3:** choose WPA/WPA2/WPA3; phones negotiate the right version.",
              "**Changing the password** means printing a new code; the password is inside it.",
              "**Treat the printout like the password:** anyone who photographs it can join.",
              "**Didn't connect?** Check the SSID's exact spelling and capitals, and that the security type matches the router's setting.",
            ],
          },
          "On a phone you can also share Wi-Fi without printing: Android shows a QR code under Wi-Fi → (network) → Share, and iPhones offer password sharing to nearby Apple devices. For a website link instead, use the URL QR Code Generator; for anything else, the QR Code Generator. To read an existing code, use the QR Code Reader.",
        ],
      },
    ],
    faq: [
      { q: "How do I create a QR code for my Wi-Fi?", a: "Enter your network name, password and security type here, then download the code. Guests scan it with their phone camera to join." },
      { q: "Do Wi-Fi QR codes work on iPhone?", a: "Yes. The iPhone Camera app (iOS 11 and later) recognises Wi-Fi QR codes and offers to join the network. Android cameras and Google Lens do too." },
      { q: "Is it safe to put my Wi-Fi password in a QR code?", a: "The code contains the password in readable form, so anyone who scans or photographs it can join. Use a guest network for public displays. The code itself is made in your browser, so the password isn't sent anywhere." },
      { q: "Why won't my Wi-Fi QR code connect?", a: "Usually the network name or password doesn't match exactly (they're case-sensitive), or the security type is wrong. Check the router settings and regenerate the code." },
      { q: "Does it work with hidden networks?", a: "Yes. Tick Hidden network and the code includes H:true, so phones know to look for the network even though it isn't broadcast." },
      { q: "Do I need a new code if I change my password?", a: "Yes. The password is stored in the code, so generate and print a new one." },
    ],
  },

  "phone-qr-code-generator": {
    title: "Phone Number QR Code Generator (Tap to Call)",
    description: "Make a QR code that dials a phone number when scanned: a tel: link that works with any phone camera. PNG or SVG for cards, signs and flyers. Free.",
    intro: [
      "Typing a phone number from a poster or business card is slow and error-prone. A phone QR code opens the dialler with the number already entered, ready to call. It's ideal for business cards, shop windows, “call for a quote” signs, vehicle wraps and support stickers.",
      "Enter the number, preferably in international format, and download the code. Spaces, dashes and brackets are removed; digits and a leading + are kept. The result is a standard tel: link that every phone understands.",
    ],
    steps: ["Enter the phone number, such as +44 20 7946 0958 or +1 (555) 010-0100.", "Style it if you like (colours, size, error correction).", "Download the PNG or SVG, then scan it to test."],
    sections: [
      {
        h: "What's inside the code",
        body: [
          { code: "+1 (555) 010-0100  →  tel:+15550100100" },
          "Scanning shows the number with a call button. Nothing is dialled automatically, so the person always confirms the call. Include the country code (+1, +44, +91…) so the code works for visitors from abroad and for phones roaming internationally.",
          "To prefill a text message instead, use the SMS QR Code Generator. To share a whole contact card (name, number, email and address) that saves to the address book, use the vCard QR Code Generator. To open a website, use the URL QR Code Generator.",
        ],
      },
      {
        h: "Print tips",
        body: [
          {
            list: [
              "**Business cards:** at least 2 × 2 cm, with error correction M or Q.",
              "**Add the number as text too,** for people who'd rather dial or can't scan.",
              "**Dark on light,** with a clear margin around the code.",
              "**Use SVG** for print shops and large signs.",
            ],
          },
          "Check any code you've received before trusting it with the QR Code Reader.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a QR code that calls a number?", a: "Enter the phone number here and download the code. Scanning it opens the phone's dialler with the number filled in; the person just taps Call." },
      { q: "Does scanning call the number automatically?", a: "No. Phones always show the number and wait for the person to confirm the call." },
      { q: "Should I include the country code?", a: "Yes. Use the + and country code (+1, +44, +91) so the code works for international callers and roaming phones." },
      { q: "Do phone QR codes work on iPhone and Android?", a: "Yes. Both camera apps recognise tel: codes and offer to call." },
      { q: "Can I add a name and email too?", a: "Use the vCard QR Code Generator. It stores a full contact card that phones save to their contacts." },
      { q: "Do the codes expire?", a: "No. The number is stored in the code itself, so it works as long as the number does." },
    ],
  },

  "ean-8-barcode-generator": {
    title: "EAN-8 Barcode Generator (Small Packages)",
    description: "Make EAN-8 barcodes for small retail packages: enter 7 digits and the check digit is added (9638507 → 96385074), or verify an 8-digit code. Download PNG or SVG.",
    intro: [
      "EAN-8 is the compact sibling of EAN-13, made for packages too small for a full-size barcode: lipsticks, sweets, pencils, small cosmetics and pharmacy items. It encodes 8 digits in a shorter symbol.",
      "Enter 7 digits and the 8th (check digit) is calculated for you, or enter all 8 and it's verified. You can set the bar height, bar width and colour, show or hide the number, and download a PNG or a scalable SVG.",
    ],
    steps: ["Enter 7 digits (or 8 to check one): the example 9638507 becomes 96385074.", "Adjust the height, bar width and colour if needed.", "Download the SVG for print artwork or the PNG for labels, then test-scan it."],
    sections: [
      {
        h: "The check digit",
        body: [
          { code: "9 6 3 8 5 0 7  (weights 3,1,3,1,3,1,3 from the left)\n9×3 + 6 + 3×3 + 8 + 5×3 + 0 + 7×3\n= 27 + 6 + 9 + 8 + 15 + 0 + 21 = 86\nnext multiple of 10 is 90 → check digit 4 → 96385074" },
          "If you enter 8 digits with the wrong last digit, you're told which digit it should be, so a typo never reaches print.",
        ],
      },
      {
        h: "When to use EAN-8",
        body: [
          {
            list: [
              "**Only when an EAN-13 won't fit.** GS1 allocates EAN-8 numbers individually on request, for genuinely small packaging. Most products should use EAN-13.",
              "**For retail sale,** numbers must come from GS1, so they're unique worldwide. Made-up numbers can clash with real products.",
              "**In-store use:** numbers starting with 0 or 2 are reserved for internal (restricted circulation) use, such as a shop's own labels.",
              "**Size:** the nominal EAN-8 symbol is about 26.7 × 21.6 mm, scalable from 80% to 200%.",
            ],
          },
          "For standard products use the EAN-13 Barcode Generator; for North American retail, the UPC-A Barcode Generator; for warehouses and shipping, the Code 128 Barcode Generator. The Barcode Generator offers every format in one place.",
        ],
      },
    ],
    faq: [
      { q: "How do I generate an EAN-8 barcode?", a: "Enter 7 digits; the 8th check digit is calculated and the barcode drawn. Download it as PNG or SVG." },
      { q: "How is the EAN-8 check digit calculated?", a: "Multiply the 7 digits by 3, 1, 3, 1, 3, 1, 3 from the left, add the results, and the check digit is what brings the total to the next multiple of 10. 9638507 → 86 → 4." },
      { q: "What's the difference between EAN-8 and EAN-13?", a: "EAN-8 has 8 digits and a smaller symbol for tiny packages. EAN-13 has 13 digits and is the standard retail barcode. Scanners read both." },
      { q: "Can I make up my own EAN-8 number?", a: "For internal use, yes (numbers starting with 0 or 2 are reserved for that). For retail sale, EAN-8 numbers must be assigned by GS1." },
      { q: "What size should an EAN-8 barcode be?", a: "About 26.7 × 21.6 mm at 100%, scalable from 80% to 200%. Use the SVG to keep the bars sharp." },
      { q: "Why does it say my check digit is wrong?", a: "The 8th digit doesn't match the one calculated from the first 7, usually a typo. The message tells you the correct digit." },
    ],
  },
};
