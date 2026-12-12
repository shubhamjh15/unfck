import type { Guide } from "./types";

const LOCAL = "Images are processed in your browser and never uploaded, so it's safe for personal photos and documents.";
const EXIF = "Saving re-encodes the image, which also strips EXIF data like camera details and GPS location.";

export const IMAGE_GUIDES_2: Record<string, Guide> = {
  "jpg-compressor": {
    title: "JPG Compressor: Reduce JPEG Size With a Slider",
    description: "Shrink JPEG photos with a quality slider and see the real before and after size. Which quality to pick, batch compression, and when to use WebP instead.",
    intro: [
      "Drop one or many JPEGs, set the quality, and download smaller files. The sizes shown are measured from the actual output, so you know exactly what you saved. The default of 72% usually cuts a phone photo by more than half with no difference you'd notice on screen.",
      LOCAL + " " + EXIF,
    ],
    steps: ["Drop JPG files.", "Adjust the quality slider.", "Check the before and after sizes.", "Download one by one or as a ZIP."],
    sections: [
      {
        h: "Which quality to choose",
        body: [
          {
            table: {
              columns: ["Quality", "Typical result", "Use for"],
              rows: [
                ["90–95", "Small saving, visually identical", "Photos you'll print or edit again"],
                ["75–85", "Big saving, no visible change", "Websites, portfolios, email"],
                ["60–70", "Very small files, slight softness in detail", "Chat, thumbnails, previews"],
                ["Below 50", "Blocky artefacts around edges and skies", "Only when size is all that matters"],
              ],
            },
          },
          "Compressing an already-compressed JPEG again loses a little more each time. Always start from the original.",
        ],
      },
      {
        h: "When to use something else",
        body: [
          {
            list: [
              "Need a hard limit like \"under 50 KB\" for a form? Compress Image to Exact Size hits the target for you.",
              "Publishing on a website? WebP is typically 25–35% smaller at the same quality; convert with JPG to WebP.",
              "Image is huge in pixels (a 4000 px photo for a 600 px slot)? Resize first with Image Resizer; that saves far more than lowering quality.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Will compressing change the dimensions?", a: "No, only the encoding quality changes. Width and height stay the same." },
      { q: "Why is my file not smaller?", a: "It may already be heavily compressed. The tool tells you when the new file isn't smaller." },
      { q: "Can I compress PNGs too?", a: "Use the PNG Compressor, or the Image Compressor for mixed formats." },
    ],
  },

  "png-compressor": {
    title: "PNG Compressor: Shrink PNG, Keep Transparency",
    description: "Compress PNG files by reducing them to a smart colour palette, like TinyPNG, keeping transparency. How many colours to keep, and when PNG is the wrong format.",
    intro: [
      "Drop PNGs and get much smaller files that still have transparent backgrounds. It works the way TinyPNG and pngquant do: the image is reduced to a palette of up to 256 carefully chosen colours. For logos, icons, screenshots and illustrations, that often cuts the size by 60–80% with no visible difference.",
      LOCAL,
    ],
    steps: ["Drop PNG files.", "Set the number of colours (128 is a good start).", "Compare the before and after sizes.", "Download."],
    sections: [
      {
        h: "How many colours?",
        body: [
          {
            table: {
              columns: ["Colours", "Good for"],
              rows: [
                ["256", "Screenshots, detailed illustrations, gradients"],
                ["128", "Most UI images and graphics (default)"],
                ["32–64", "Logos, icons, flat illustrations"],
                ["2–16", "Line art, diagrams, simple shapes"],
              ],
            },
          },
          "If smooth gradients start to show bands, raise the colour count.",
        ],
      },
      {
        h: "When PNG is the wrong format",
        body: [
          "Photos saved as PNG are huge because PNG is lossless. If an image is a photo and doesn't need transparency, PNG to JPG or PNG to WebP will make it many times smaller. Keep PNG for transparency, sharp text and flat graphics.",
        ],
      },
    ],
    faq: [
      { q: "Is this lossless?", a: "No, reducing colours is lossy, but on graphics it's usually invisible. For truly lossless output, keep the original." },
      { q: "Does it keep transparency?", a: "Yes, transparent areas stay transparent." },
      { q: "Can I resize at the same time?", a: "The Image Compressor has a max-width option alongside compression." },
    ],
  },

  "jpg-to-webp": {
    title: "JPG to WebP Converter: Smaller Images for the Web",
    description: "Convert JPG photos to WebP in your browser, usually 25–35% smaller at the same visual quality. Batch convert, pick quality, and check compatibility.",
    intro: [
      "Drop JPGs, choose the quality, and download WebP versions. WebP, made by Google, typically produces files 25–35% smaller than JPEG at similar quality, which means faster pages and better Core Web Vitals. All current browsers support it, including Safari.",
      LOCAL + " " + EXIF,
    ],
    steps: ["Drop JPG files (several at once is fine).", "Set the quality (around 80 works well).", "Download the WebP files or a ZIP."],
    sections: [
      {
        h: "Where WebP works, and where it doesn't",
        body: [
          {
            table: {
              columns: ["Place", "WebP OK?"],
              rows: [
                ["Websites and web apps", "Yes, every modern browser"],
                ["WordPress, Shopify, most CMSs", "Yes"],
                ["WhatsApp, Telegram", "Yes (shown as images or stickers)"],
                ["Government and exam portals", "Often no, as they usually accept only JPG or PNG"],
                ["Older desktop software and printers", "Sometimes no"],
              ],
            },
          },
          "Keep your original JPGs. If a site rejects WebP, upload the JPG, or convert back with WebP to JPG.",
        ],
      },
      {
        h: "Going smaller still",
        body: [
          "For the smallest files, JPG to AVIF goes further than WebP, though AVIF takes longer to encode. If the photo is far larger than where it's shown, resize it first with Image Resizer.",
        ],
      },
    ],
    faq: [
      { q: "Does WebP lose quality?", a: "At quality 80+ the difference is hard to see. Lower qualities save more but soften detail." },
      { q: "Does WebP support transparency?", a: "Yes. For PNGs with transparency, use PNG to WebP." },
      { q: "Can I convert many images at once?", a: "Yes, drop as many as you like and download a ZIP." },
    ],
  },

  "webp-to-jpg": {
    title: "WebP to JPG Converter: Open WebP Anywhere",
    description: "Convert WebP images to JPG so they open in every app and upload to forms that reject WebP. Batch convert with a quality slider; transparency becomes white.",
    intro: [
      "Saved an image from a website and got a .webp file your app or upload form won't accept? Drop it here and download a JPG. JPG works with every phone, printer, editor and government portal.",
      LOCAL + " " + EXIF,
    ],
    steps: ["Drop WebP files.", "Set the quality (90 by default).", "Download the JPGs."],
    sections: [
      {
        h: "Why websites give you WebP",
        body: [
          "Sites serve WebP because it's smaller and loads faster. When you right-click and save, you get the WebP file the site served, even though the image looks like any other photo. Converting to JPG makes it compatible again.",
          "JPG has no transparency, so any transparent areas become white. If the image has a transparent background (a logo or sticker), use WebP to PNG instead.",
        ],
      },
    ],
    faq: [
      { q: "Will converting reduce quality?", a: "Slightly, because JPG is lossy. At quality 90 it's not noticeable." },
      { q: "Can I convert animated WebP?", a: "Only the first frame is converted to a still JPG." },
      { q: "Which format should I keep?", a: "Keep WebP for websites, JPG for compatibility. The Image Converter handles every format." },
    ],
  },

  "webp-to-png": {
    title: "WebP to PNG Converter: Keep Transparency",
    description: "Convert WebP to lossless PNG, keeping transparent backgrounds intact. For stickers, logos and graphics saved from websites. Batch convert, no upload.",
    intro: [
      "Drop WebP files and download PNGs. PNG is lossless and keeps transparency, so it's the right choice for logos, stickers, icons and screenshots. Every editor, from Paint to Photoshop to Canva, opens it.",
      LOCAL,
    ],
    steps: ["Drop WebP files.", "Download PNGs, individually or as a ZIP."],
    sections: [
      {
        h: "PNG or JPG?",
        body: [
          {
            table: {
              columns: ["Image", "Best output"],
              rows: [
                ["Logo, sticker, icon with transparency", "PNG (this tool)"],
                ["Screenshot or graphic with text", "PNG"],
                ["Photo", "JPG, much smaller: WebP to JPG"],
              ],
            },
          },
          "PNGs of photos can be several times larger than the WebP you started with. If size matters, run the result through the PNG Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Is transparency kept?", a: "Yes, transparent areas stay transparent." },
      { q: "Is there any quality loss?", a: "No. PNG is lossless, so you get exactly what the WebP decoded to." },
      { q: "What about animated WebP?", a: "Only the first frame is saved." },
    ],
  },

  "image-converter": {
    title: "Image Converter: JPG, PNG, WebP, AVIF, GIF, BMP",
    description: "Convert any image (including HEIC, TIFF and SVG) to JPG, PNG, WebP, AVIF, GIF or BMP in bulk, in your browser. A format guide for every use.",
    intro: [
      "Drop images in any common format (JPG, PNG, WebP, AVIF, GIF, BMP, TIFF, SVG, ICO or iPhone HEIC), pick the output format and download. Convert dozens at once and grab them as a ZIP.",
      LOCAL + " " + EXIF,
    ],
    steps: ["Drop your images.", "Choose the output format.", "Set quality for JPG, WebP or AVIF.", "Download."],
    sections: [
      {
        h: "Which format to choose",
        body: [
          {
            table: {
              columns: ["Format", "Strength", "Weakness", "Use for"],
              rows: [
                ["JPG", "Small photos, opens everywhere", "No transparency, lossy", "Photos, forms, printing"],
                ["PNG", "Lossless, transparency", "Big for photos", "Logos, screenshots, graphics"],
                ["WebP", "25–35% smaller than JPG, transparency", "Some old apps and portals reject it", "Websites"],
                ["AVIF", "Smallest files", "Slow to encode, newer format", "Modern websites"],
                ["GIF", "Opens anywhere", "Only 256 colours", "Simple graphics"],
                ["BMP", "Uncompressed, old-software friendly", "Huge files", "Legacy systems"],
              ],
            },
          },
        ],
      },
      {
        h: "Shortcut pages",
        body: [
          "For one-click conversions, there are dedicated pages like HEIC to JPG, PNG to JPG, JPG to PNG and WebP to JPG. To shrink files rather than change format, use the Image Compressor.",
        ],
      },
    ],
    faq: [
      { q: "Can I convert iPhone HEIC photos?", a: "Yes. A decoder loads the first time you use HEIC (about 1.3 MB)." },
      { q: "What happens to transparency when converting to JPG?", a: "Transparent areas become white, since JPG has no transparency." },
      { q: "Is animation kept?", a: "No, animated images are converted from their first frame." },
    ],
  },

  "image-cropper": {
    title: "Image Cropper: Crop to 16:9, 1:1 or Exact Pixels",
    description: "Crop images to an aspect ratio like 16:9, 4:5 or 1:1, to exact pixel coordinates, or auto-trim plain borders. Batch crop, choose which part to keep.",
    intro: [
      "Three ways to crop: by aspect ratio (the largest area with that shape, kept from the centre, top, bottom, left or right), by exact pixels (x, y, width and height), or auto-trim, which removes plain borders around a scan or screenshot.",
      "Ratio mode works on many images at once, so you can crop a whole folder to 1:1 for a shop or 16:9 for slides in one go. " + LOCAL,
    ],
    steps: ["Drop the images.", "Choose ratio, exact pixels or auto-trim.", "Set the ratio or coordinates.", "Download."],
    sections: [
      {
        h: "Common ratios",
        body: [
          {
            table: {
              columns: ["Ratio", "Use"],
              rows: [
                ["1:1", "Instagram grid, product photos, avatars"],
                ["4:5", "Instagram portrait posts"],
                ["9:16", "Stories, Reels, Shorts, status"],
                ["16:9", "YouTube thumbnails, slides, laptop wallpapers"],
                ["3:2", "Prints (4×6 in), DSLR photos"],
                ["35:45", "Passport-style photos (35 × 45 mm)"],
              ],
            },
          },
          "Cropping removes pixels. If you need a shape without losing any of the picture, Change Aspect Ratio (Pad) adds background instead of cutting.",
        ],
      },
      {
        h: "Exact pixels and auto-trim",
        body: [
          "In exact mode, x and y are measured from the top-left corner. Auto-trim checks the border colour and removes rows and columns that match it within the tolerance. Raise the tolerance for scans with slightly uneven white edges.",
        ],
      },
    ],
    faq: [
      { q: "Can I crop to a circle?", a: "Use the Profile Picture Maker for circular avatars." },
      { q: "How do I crop and resize to exact dimensions?", a: "Crop to the ratio here, then use the Image Resizer to set the pixel size." },
      { q: "Does cropping reduce quality?", a: "No, the remaining pixels are unchanged, though JPGs are re-encoded when saved." },
    ],
  },

  "profile-picture-cropper": {
    title: "Profile Picture Maker: Circle or Square Avatar",
    description: "Turn any photo into a centred circular avatar on a transparent background, or a clean square, at any pixel size. For slides, email signatures and sites.",
    intro: [
      "Drop a photo and get a centred square crop scaled to the size you choose (512 px by default), either as a circle on a transparent background or as a plain square. Both are saved as PNG.",
      LOCAL,
    ],
    steps: ["Drop the photo (put your face near the centre).", "Choose circle or square.", "Set the size in pixels.", "Download the PNG."],
    sections: [
      {
        h: "Circle or square?",
        body: [
          "Most platforms crop your picture into a circle themselves: WhatsApp, LinkedIn, X, Instagram, Google and Zoom all do this. Upload the square version there, because a pre-made circle on a transparent background can look odd if the app shows corners.",
          "Use the circle PNG for places that show it as-is: slide decks, email signatures, team pages on a website, Notion and posters.",
        ],
      },
      {
        h: "Getting a good crop",
        body: [
          {
            list: [
              "The tool takes the largest centred square. If your face is off to one side, crop with the Image Cropper first (1:1, keep left or right).",
              "Upload at least 400 × 400 px; LinkedIn recommends that size, and larger is fine.",
              "A plain background reads best at small sizes. Make Background Transparent works for photos on a solid colour.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Why is the output a PNG?", a: "PNG keeps the transparent area around the circle. JPG would turn it white." },
      { q: "Can I add a border ring?", a: "Add Border to Image puts a solid border around the square version." },
      { q: "Can I make many avatars at once?", a: "Yes, drop several photos together." },
    ],
  },

  "image-rotator": {
    title: "Rotate Image: 90°, 180° or Any Angle",
    description: "Rotate photos by 90°, 180°, 270° or any angle to straighten them. The canvas expands so nothing is cut off; corners can be transparent, white or black.",
    intro: [
      "Enter an angle (clockwise; negative values turn anticlockwise) and download the rotated image. Quarter turns fix sideways photos. Small angles like 2° or −3° straighten a tilted horizon or a crooked scan.",
      "For angles that aren't multiples of 90°, the canvas grows to fit the whole picture and the new corners are filled transparent (saved as PNG), white or black. " + LOCAL,
    ],
    steps: ["Drop the images.", "Enter the angle: 90, 180, 270 or any value.", "For odd angles, choose the corner fill.", "Download."],
    sections: [
      {
        h: "Straightening a crooked photo",
        body: [
          {
            list: [
              "Find something that should be level: a horizon, a table edge, the top of a document.",
              "Rotate by a small angle (start with 1–3°) in the direction that levels it.",
              "Crop away the new corners with the Image Cropper, using the original aspect ratio.",
            ],
          },
          "Why do photos show up sideways? Phones store the rotation as EXIF information, and some apps ignore it. Rotating here bakes the correct orientation into the pixels, so the image looks right everywhere.",
        ],
      },
    ],
    faq: [
      { q: "Which way does 90 turn?", a: "Clockwise. Use −90 or 270 for anticlockwise." },
      { q: "Can I mirror the image instead?", a: "Use Flip Image for mirror effects." },
      { q: "How do I rotate pages in a PDF?", a: "Use Rotate PDF; it keeps text selectable." },
    ],
  },

  "image-flipper": {
    title: "Flip Image Online: Mirror Horizontally or Vertically",
    description: "Mirror a photo horizontally (left-right) or vertically (upside down), or both. Fix mirrored selfies and webcam shots, in bulk and without upload.",
    intro: [
      "Choose horizontal, vertical or both, and download the flipped images. Horizontal flip is the classic mirror: it fixes reversed text in selfies and webcam screenshots, and makes a subject face the other way in a layout.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Choose the flip direction.", "Download."],
    sections: [
      {
        h: "Flip vs rotate",
        body: [
          {
            table: {
              columns: ["Action", "Result", "Tool"],
              rows: [
                ["Flip horizontally", "Mirror image, text reads backwards", "This one"],
                ["Flip vertically", "Upside-down mirror", "This one"],
                ["Flip both ways", "Same as rotating 180°", "This one, or Rotate Image"],
                ["Rotate 90°", "Turned on its side, not mirrored", "Rotate Image"],
              ],
            },
          },
          "Many phone front cameras save selfies mirrored, so text on a T-shirt reads backwards. One horizontal flip fixes it.",
        ],
      },
    ],
    faq: [
      { q: "Does flipping reduce quality?", a: "No pixels are lost, though JPGs are re-encoded when saved." },
      { q: "Can I flip many images at once?", a: "Yes, drop them all and download a ZIP." },
      { q: "Can I flip a PDF page?", a: "Not here; Rotate PDF handles PDF orientation." },
    ],
  },

  "image-grayscale": {
    title: "Grayscale Image: Convert Photos to Black & White",
    description: "Convert photos to grayscale using luminance weighting (Rec. 709), so tones look natural. Grayscale vs 1-bit black and white, and tips for striking results.",
    intro: [
      "Drop photos to turn them into shades of grey. Each pixel's brightness is calculated with the Rec. 709 luminance weights (0.2126 red, 0.7152 green, 0.0722 blue). They match how bright our eyes perceive each colour, so a green field doesn't turn into the same grey as a red car.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Choose the output format (or keep the original).", "Download."],
    sections: [
      {
        h: "Grayscale vs black and white",
        body: [
          {
            table: {
              columns: ["", "Grayscale (this tool)", "Black & White (1-bit)"],
              rows: [
                ["Tones", "256 shades of grey", "Only pure black and pure white"],
                ["Photos", "Natural, classic look", "Graphic, poster-like"],
                ["Scans and signatures", "Fine", "Crisp and tiny"],
              ],
            },
          },
          "For high-contrast scans, signatures and stencil effects, try Black & White (1-bit). For a warm vintage tone, try the Sepia Filter.",
        ],
      },
      {
        h: "Making grayscale photos look good",
        body: [
          "Colour photos that rely on colour contrast (red against green) can look flat in grey. Boost contrast afterwards with the Contrast Adjuster for punchier results.",
        ],
      },
    ],
    faq: [
      { q: "Does grayscale make files smaller?", a: "Somewhat, especially as PNG, but not dramatically for JPG." },
      { q: "Can I convert a PDF to grayscale?", a: "Use PDF to Grayscale." },
      { q: "Can I undo it?", a: "Colour information is discarded, so keep your original." },
    ],
  },

  "image-blur": {
    title: "Blur Image: Soften Photos and Backgrounds",
    description: "Blur a whole image with adjustable strength for backgrounds, wallpapers and soft focus. Why blur isn't a safe way to hide text, and what to use instead.",
    intro: [
      "Set the strength and download a blurred version of the whole image. It's useful for creating soft backgrounds behind text on slides and thumbnails, blurred wallpapers, or placeholder images while a page loads.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Set the blur strength (higher is softer).", "Download."],
    sections: [
      {
        h: "Using blur well",
        body: [
          {
            list: [
              "Background for text: blur at strength 15–30, darken with the Brightness Adjuster, then place white text on top. The text stays readable on any photo.",
              "Subtle softening: strength 2–5 smooths noise and skin texture.",
            ],
          },
        ],
      },
      {
        h: "Don't rely on blur to hide private information",
        body: [
          "This tool blurs the entire image, not a selected area. And light blurring or pixelation of text can sometimes be reversed: researchers have reconstructed pixelated text in screenshots. To hide an account number, address or face, cover it completely with the redaction tool in the Photo Editor before sharing.",
        ],
      },
    ],
    faq: [
      { q: "Can I unblur an image?", a: "Not really. Sharpen Image can make slightly soft photos crisper, but it can't recover lost detail." },
      { q: "Can I blur just one part?", a: "Not with this tool, which blurs everything. To hide part of an image, use the redaction tool in the Photo Editor." },
      { q: "Is there a pixel effect instead?", a: "Yes, Pixelate Image turns the picture into blocks." },
    ],
  },

  "make-background-transparent": {
    title: "Make Background Transparent: Logos & Signatures",
    description: "Remove a white or solid-colour background and save a transparent PNG. For logos, signatures, icons and product shots, with no white halo on dark pages.",
    intro: [
      "Drop an image with a plain background and get a PNG with real transparency. The background colour is detected from the image edges automatically, or you can enter it (for example #ffffff). By default only background connected to the edges is removed, so white areas inside your subject (eyes, letters, highlights) stay.",
      "Edges are softened and the old background colour is lifted out of them, which avoids the ugly white fringe you get from simple removal when the logo sits on a dark website. " + LOCAL,
    ],
    steps: ["Drop the image.", "Leave colour on auto, or type the background colour.", "Adjust tolerance if bits of background remain.", "Download the transparent PNG."],
    sections: [
      {
        h: "What it's great at",
        body: [
          {
            table: {
              columns: ["Image", "Result"],
              rows: [
                ["Logo on white", "Excellent"],
                ["Signature photographed on paper", "Excellent; raise tolerance for shadows"],
                ["Product shot on a plain studio background", "Very good"],
                ["Icon or clipart", "Excellent"],
                ["Person in a room or street", "Not suitable; needs an AI cut-out tool"],
              ],
            },
          },
          "For handwritten signatures, the Signature Maker can also draw a fresh, clean signature with a transparent background.",
        ],
      },
      {
        h: "Settings that fix common problems",
        body: [
          {
            list: [
              "Background specks remain: increase Tolerance a little at a time.",
              "Parts of the subject disappeared: lower Tolerance.",
              "White text or details inside the logo vanished: switch Remove to \"Only the background touching the edges\".",
              "The background is a slightly uneven scan: tolerance around 25–35 usually works.",
            ],
          },
          "To put the result on a new colour later, use Change Image Background Color.",
        ],
      },
    ],
    faq: [
      { q: "Why PNG?", a: "PNG supports transparency; JPG doesn't. A WebP with transparency is also possible via PNG to WebP." },
      { q: "Can it remove a busy photo background?", a: "No. It's made for solid or near-solid backgrounds." },
      { q: "Is my image uploaded?", a: "No, everything happens in your browser." },
    ],
  },

  "image-border": {
    title: "Add Border to Image: Solid Frame, Any Colour",
    description: "Add a solid border of any colour and width around photos, in bulk. Use it for white Instagram frames, print-style edges and clean product shots.",
    intro: [
      "Set a border width in pixels and a colour, and every image gets an even frame on all four sides. The border is added outside the picture, so nothing gets cut: a 20 px border makes the image 40 px wider and taller.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Set border width and colour.", "Download."],
    sections: [
      {
        h: "Popular looks",
        body: [
          {
            table: {
              columns: ["Look", "Width", "Colour"],
              rows: [
                ["Clean white frame for Instagram", "4–6% of image width", "#ffffff"],
                ["Gallery-style thin black line", "4–10 px", "#000000"],
                ["Polaroid-ish feel", "Even border, then add padding at the bottom", "Off-white #f5f2ea"],
                ["Brand-coloured product cards", "10–30 px", "Your brand colour"],
              ],
            },
          },
          "Width is in pixels, so the same number looks thinner on a big photo. For a 4000 px photo, a 200 px border is about 5%.",
        ],
      },
      {
        h: "Related",
        body: [
          "For uneven space (more at the bottom) or a transparent margin, use Add Padding to Image. To fit an image into a square for Instagram without cropping, use Change Aspect Ratio (Pad). For softer edges, combine with Round Image Corners.",
        ],
      },
    ],
    faq: [
      { q: "Does the border cover part of my photo?", a: "No, it's added around the outside." },
      { q: "Can the border be transparent?", a: "Use Add Padding to Image with the transparent option." },
      { q: "Can I add a border to many photos?", a: "Yes, they all get the same border." },
    ],
  },

  "image-rounded-corners": {
    title: "Round Image Corners: Rounded PNG, Any Radius",
    description: "Give images rounded corners with transparent edges, at any radius. Ideal for app screenshots, slides, websites and app-icon style images. Saved as PNG.",
    intro: [
      "Set a corner radius in pixels and download PNGs with smoothly rounded, transparent corners. The radius is capped at half the image's width or height, so a very large value on a square image produces a perfect circle.",
      LOCAL,
    ],
    steps: ["Drop the images.", "Set the corner radius in pixels.", "Download the PNGs."],
    sections: [
      {
        h: "Choosing a radius",
        body: [
          {
            table: {
              columns: ["Image width", "Subtle", "Modern UI look", "Pill or circle"],
              rows: [
                ["600 px", "12 px", "30–40 px", "300 px"],
                ["1200 px", "24 px", "60–80 px", "600 px"],
                ["1920 px", "40 px", "100–120 px", "960 px"],
              ],
            },
          },
          "Rounded screenshots look polished in slides, docs and product pages. For a framed screenshot with a background and shadow, try the Screenshot Studio.",
        ],
      },
    ],
    faq: [
      { q: "Why is the output PNG?", a: "So the corners stay transparent. JPG would fill them with white." },
      { q: "Can I add a border too?", a: "Add Border to Image first, then round the corners here." },
      { q: "How do I make a circular image?", a: "Use the Profile Picture Maker for a centred circle." },
    ],
  },
};
