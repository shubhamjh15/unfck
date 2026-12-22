import type { Guide } from "./types";

export const IMAGE_GUIDES: Record<string, Guide> = {
  "image-compressor": {
    title: "Image Compressor: Shrink JPG, PNG & WebP",
    description: "Compress JPG, PNG, WebP and AVIF images in bulk and see the real size saved. PNGs shrink up to ~80% with no visible change. Free, no upload.",
    intro: [
      "Drop one image or a whole folder's worth, pick a quality, and download smaller files. Every size you see is measured from the actual output, not estimated, and a before/after slider lets you check the result at full size before you download.",
      "JPG, WebP and AVIF are re-encoded at the quality you choose. PNGs are compressed the way TinyPNG and pngquant do it: colours are reduced to a palette of up to 256, which often cuts the file by 60–80% while keeping transparency and looking the same. It all runs in your browser, so your photos are never uploaded.",
    ],
    steps: [
      "Drop your images onto the box. Mixed formats are fine.",
      "Choose Save as: Same format, or WebP for the smallest files that every modern browser can show.",
      "Set the quality. 70–80 is the sweet spot for photos: much smaller, with no difference you'd notice on screen.",
      "Optionally set a max width, such as 1920, to resize very large photos at the same time.",
      "Press Compress, check the before/after slider, and download one file or all as a ZIP.",
    ],
    sections: [
      {
        h: "Which quality and format to choose",
        body: [
          {
            table: {
              columns: ["Goal", "Setting", "What to expect"],
              rows: [
                ["Email or chat", "JPG or WebP, quality 70, max width 1920", "A phone photo usually goes from several MB to a few hundred KB"],
                ["Website images", "WebP, quality 75–80", "Usually 25–35% smaller than an equivalent JPG"],
                ["Screenshots, logos, graphics", "PNG, 128–256 colours", "Large savings while keeping sharp edges and transparency"],
                ["Smallest possible", "AVIF, quality 50–60", "Smallest files; slower to encode for big photos"],
              ],
            },
          },
          "Quality below about 60 starts to show blockiness in skies and smooth gradients. If you need to hit an exact limit such as 100 KB, Compress Image to Exact Size finds the best quality that fits for you.",
        ],
      },
      {
        h: "Why compressing here also protects your privacy",
        body: [
          "Re-encoding an image writes a new file containing only the pixels. Camera metadata such as the phone model, date taken and, importantly, GPS location is not copied over. Photos you compress here are safe to post without revealing where they were taken. To strip metadata without recompressing, use the EXIF remover.",
        ],
      },
      {
        h: "Compressing on iPhone, Android and Mac",
        body: [
          {
            list: [
              "iPhone: iOS has no image compressor. When you attach photos in the Mail app it offers Small, Medium and Large sizes. For control over quality, use this page in Safari.",
              "Android: Google Photos has a Storage saver backup setting, but it doesn't shrink the files on your phone. Use this page in Chrome to compress and download them.",
              "Mac: open the image in Preview, choose File → Export, pick JPEG or HEIC and drag the Quality slider.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I compress an image without losing quality?", a: "For PNGs, palette compression is visually lossless for most graphics and screenshots. For photos, every JPG or WebP re-encode loses a little information, but at quality 75 or more the difference isn't visible on screen. Use the before/after slider to check." },
      { q: "How do I compress an image to 100 KB, 50 KB or 20 KB?", a: "Use Compress Image to Exact Size: type the target in KB and it finds the highest quality that fits, reducing dimensions only if it has to." },
      { q: "Why is my compressed file bigger than the original?", a: "The original was already heavily compressed, or you converted a small JPG to PNG. The tool tells you when the output isn't smaller, so you can keep the original." },
      { q: "How many images can I compress at once?", a: "There's no set limit. Dozens of photos are fine; they're processed one after another on your device." },
      { q: "How do I get under Discord's upload limit?", a: "Free Discord accounts have a 10 MB limit per file. Compress as WebP or JPG at quality 75 with a max width of 2560 and almost any photo fits easily." },
    ],
  },

  "image-resizer": {
    title: "Image Resizer: Resize Photos by Pixels or %",
    description: "Resize images to exact pixels, a percentage or a longest side, one or many at once. Fit, crop or pad to exact sizes. Free, no upload.",
    intro: [
      "Resize one image or a whole batch to exact pixel dimensions, a percentage of the original, or a longest side such as 1024 px. Keep the aspect ratio and set only the width, or set both sides and choose whether to fit inside, fill and crop, or pad with a colour, so every image comes out exactly the size a form or platform asks for.",
      "Resizing uses your browser's high-quality smoothing and happens on your device. Nothing is uploaded, so there's no file size limit beyond your device's memory.",
    ],
    steps: [
      "Drop your images onto the box.",
      "Choose Resize by: Width / height, Percentage or Longest side.",
      "For width and height, type one value and keep Keep aspect ratio on, or type both and choose Fit inside, Fill and crop or Fit and pad.",
      "Choose the output format and quality, then press Resize and download.",
    ],
    sections: [
      {
        h: "Fit, fill or pad: what happens when you set both sides",
        body: [
          {
            table: {
              columns: ["Option", "Result", "Use it for"],
              rows: [
                ["Fit inside", "The whole image fits within the box; one side may be smaller", "Web images where nothing must be cut off"],
                ["Fill and crop", "Fills the box exactly; edges that don't fit are cropped", "Thumbnails, profile pictures, grids"],
                ["Fit and pad", "Exact size; empty space is filled with your chosen colour", "Forms that demand exact dimensions without cropping"],
              ],
            },
          },
        ],
      },
      {
        h: "Resizing in inches or centimetres",
        body: [
          "Image files store pixels, not inches. Physical size only exists when you print: pixels ÷ DPI = inches. So to get a print size, multiply inches by the print resolution, usually 300 DPI.",
          {
            table: {
              columns: ["Print size", "At 300 DPI"],
              rows: [
                ["2 × 2 in (US passport photo)", "600 × 600 px"],
                ["35 × 45 mm (UK, EU and Indian passport photo)", "413 × 531 px"],
                ["4 × 6 in photo print", "1200 × 1800 px"],
                ["A4 page", "2480 × 3508 px"],
              ],
            },
          },
          "Many online forms specify pixels and a file size together (for example 200 × 230 px and under 50 KB). Resize here first, then run the result through Compress Image to Exact Size.",
        ],
      },
      {
        h: "Common sizes for social media",
        body: [
          {
            table: {
              columns: ["Where", "Size"],
              rows: [
                ["Instagram square post", "1080 × 1080 px"],
                ["Instagram portrait post", "1080 × 1350 px (4:5)"],
                ["Instagram / TikTok story or reel", "1080 × 1920 px (9:16)"],
                ["YouTube thumbnail", "1280 × 720 px"],
                ["LinkedIn banner", "1584 × 396 px"],
              ],
              caption: "Platforms change their recommended sizes from time to time.",
            },
          },
          "The Social Media Image Resizer has these presets built in.",
        ],
      },
    ],
    faq: [
      { q: "Can I resize an image without losing quality?", a: "Making an image smaller keeps it sharp, because high-quality smoothing is used. Making it larger can't add detail; the image just gets softer. Save as PNG, or JPG at 92 or higher, to avoid adding compression artefacts." },
      { q: "How do I resize an image to a file size in KB?", a: "Pixel size and file size are different things. To hit a KB limit, use Compress Image to Exact Size, which lowers quality first and dimensions only if needed." },
      { q: "Can I resize many images at once?", a: "Yes. Drop them all; every image gets the same settings and you can download them as a ZIP." },
      { q: "How do I resize an image on Mac or Windows without an app?", a: "Mac: Preview → Tools → Adjust Size. Windows: in Paint, Home → Resize (Ctrl + W), or in the Photos app, the ⋯ menu → Resize image. This page works the same on both and handles batches." },
      { q: "Does resizing keep transparency?", a: "Yes for PNG, WebP and AVIF. JPG has no transparency, so transparent areas become white." },
    ],
  },

  "jpg-to-png": {
    title: "JPG to PNG Converter: Free, Batch, No Upload",
    description: "Convert JPG images to lossless PNG in bulk, in your browser. Need a transparent background? Converting alone won't do it; here's what will.",
    intro: [
      "Drop one JPG or many and download them as PNG files. PNG is lossless, so the converted image is pixel-for-pixel what the JPG showed, and later edits and saves won't add any more compression damage.",
      "One thing most converters don't tell you: changing the format doesn't make the background transparent. A JPG has no transparency, so its white background stays white in the PNG. For logos, signatures and product shots on a plain background, Make Background Transparent clears it and saves a transparent PNG in one step.",
    ],
    steps: [
      "Drop your JPG or JPEG images onto the box.",
      "Press Convert. Each image is decoded and saved as PNG on your device.",
      "Download one file, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "JPG vs PNG: when to convert",
        body: [
          {
            table: {
              columns: ["", "JPG", "PNG"],
              rows: [
                ["Compression", "Lossy: smaller, loses detail each save", "Lossless: nothing lost, ever"],
                ["Transparency", "No", "Yes"],
                ["Photos", "Small files, ideal", "Often 3–10× bigger"],
                ["Text, logos, screenshots", "Blurry halos around edges", "Crisp edges"],
              ],
            },
          },
          "Convert to PNG when you're about to edit an image several times, when a site or app only accepts PNG, or before adding transparency. Don't convert photos you only want to share: the PNG will be much bigger and look the same.",
        ],
      },
      {
        h: "Converting on iPhone, Android, Mac and Windows",
        body: [
          {
            list: [
              "Mac: open the image in Preview, File → Export, set Format to PNG.",
              "Windows: open it in Paint, File → Save as → PNG picture.",
              "iPhone and Android: there's no built-in format switch. Open this page in your browser, choose the photos and download the PNGs.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Will converting JPG to PNG improve quality?", a: "No. The PNG keeps exactly the quality the JPG had, including any compression artefacts. It just stops further loss from future saves." },
      { q: "How do I make a JPG background transparent?", a: "If the background is white or one solid colour, use Make Background Transparent: it clears that colour and saves a transparent PNG. A busy photo background, like a room or street, needs an AI cut-out tool instead." },
      { q: "Why is the PNG so much bigger than the JPG?", a: "PNG stores every pixel losslessly, which is inefficient for photos. That's normal. For graphics, PNG Compressor can shrink it again." },
      { q: "Can I convert many JPGs at once?", a: "Yes. Drop them all and download the results as one ZIP." },
      { q: "Is photo location data kept?", a: "No. The PNG is written from the image pixels only, so camera metadata such as GPS location is not carried over." },
    ],
  },

  "heic-to-jpg": {
    title: "HEIC to JPG: Convert iPhone Photos, Free",
    description: "Convert iPhone HEIC photos to JPG in bulk so they open on Windows, Android and any website. Free, high quality, and your photos stay on your device.",
    intro: [
      "iPhones save photos as HEIC by default. The files are about half the size of JPG, but Windows, many Android apps and lots of upload forms can't open them. Drop your HEIC photos here and download standard JPGs that open everywhere.",
      "Conversion runs in your browser with a WebAssembly HEIC decoder that loads the first time you use it, so your personal photos are never uploaded. Batches are fine: drop a whole set and download one ZIP.",
    ],
    steps: [
      "Drop your .heic or .heif photos onto the box. AirDrop or copy them from your iPhone first if they're not on this device.",
      "Set the JPG quality. 90 is visually identical to the original.",
      "Press Convert and download the JPGs, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "Stop getting HEIC files in the first place",
        body: [
          {
            list: [
              "Shoot JPG instead: on the iPhone, Settings → Camera → Formats → Most Compatible. New photos are saved as JPG, at the cost of more storage.",
              "Convert when copying to a computer: Settings → Photos → Transfer to Mac or PC → Automatic. The iPhone sends JPGs when you import over a cable.",
              "Sharing from the Photos app to most apps and email converts automatically. AirDrop and iCloud downloads keep HEIC.",
            ],
          },
        ],
      },
      {
        h: "Opening HEIC on Windows, Mac and Android",
        body: [
          {
            list: [
              "Windows 10 and 11: install the free HEIF Image Extensions from the Microsoft Store. Some HEIC photos also need HEVC Video Extensions, which Microsoft sells for a small fee. After that, Photos and Paint can open them and Paint can save as JPG.",
              "Mac: HEIC opens natively. To convert, open in Preview, File → Export, Format JPEG.",
              "Android: recent versions of Google Photos open HEIC, but many other apps and websites don't, so convert before sending.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Does converting HEIC to JPG reduce quality?", a: "At quality 90 there's no visible difference. The JPG file is usually larger than the HEIC, because JPG compression is less efficient." },
      { q: "Is HEIC better than JPG?", a: "HEIC stores the same quality in about half the space and supports 16-bit colour, but JPG is supported everywhere. Keep HEIC on your phone and convert when you share." },
      { q: "Can I convert HEIC photos in bulk?", a: "Yes. Drop as many as you like and download them as one ZIP." },
      { q: "Why won't one of my HEIC files convert?", a: "Some burst, depth or Live Photo files store their images in an unusual layout that the browser decoder can't read. Exporting that photo from the iPhone as JPG works around it." },
      { q: "Is location data kept in the JPG?", a: "No. The JPG is written from the image pixels only, so GPS location and camera details aren't carried over. That makes converted photos safer to post." },
      { q: "Do I need to convert HEIC to PNG instead?", a: "Only if you'll edit the image heavily or need a lossless copy. Use HEIC to PNG for that; JPG is better for sharing." },
      { q: "How do I make converted iPhone photos smaller?", a: "iPhone photos are 12 MP or more, so converted JPGs are often 3 to 5 MB. Use the Image Resizer to bring them down to the size you need, or the Image Compressor to cut the file size while keeping the dimensions." },
    ],
  },

  "compress-image-to-size": {
    title: "Compress Image to 20, 50 or 100 KB Exactly",
    description: "Type a target like 50 KB and get the best-quality image that fits, for exam forms, visas and job portals. Batch, free, nothing uploaded.",
    intro: [
      "Application forms for exams, visas, government services and job portals often demand a photo or signature under a set size, such as 20 KB, 50 KB or 100 KB. Type the target, drop the image, and you get the highest-quality version that fits.",
      "It works by testing qualities in a binary search, eight steps from high to low, keeping the best one under your limit. Only if no quality fits does it shrink the image dimensions, by a quarter at a time. Everything runs on your device, which matters for ID photos and signatures.",
    ],
    steps: [
      "Type your target size in KB, for example 50.",
      "Choose JPG (accepted everywhere) or WebP (better quality at the same size, but not all forms accept it).",
      "Drop your photo or signature scan. Several files are fine; each gets the same target.",
      "Download the result and check the size shown on the file before uploading.",
    ],
    sections: [
      {
        h: "Getting it right for forms",
        body: [
          {
            list: [
              "Check the pixel size the form asks for (for example 200 × 230 px) and resize to it first with Image Resizer. A smaller image fits the KB limit at higher quality.",
              "Crop to just the face or signature before compressing. Less background means more quality for what matters.",
              "Type the limit the form gives you. Some forms count 1 KB as 1,000 bytes rather than 1,024, so this tool always stays under the smaller figure: 50 KB means at most 50,000 bytes.",
              "Signatures look best scanned in black ink on white paper; very small targets (10–20 KB) keep them sharp because there's little detail to store.",
            ],
          },
        ],
      },
      {
        h: "What size can you realistically reach?",
        body: [
          {
            table: {
              columns: ["Image", "Comfortable target"],
              rows: [
                ["Passport-style photo, about 400 × 500 px", "20–50 KB with good quality"],
                ["Signature, about 300 × 100 px", "5–20 KB"],
                ["Full phone photo, 12 MP", "200 KB+ for good quality; lower targets shrink the dimensions"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Why does my image come out smaller in pixels?", a: "Quality alone couldn't reach the target, so the tool reduced the dimensions, by 25% at a time, until it fit. Choose a larger target, or crop and resize first, to keep more pixels." },
      { q: "Why is the result under my target instead of exactly at it?", a: "Image size can't be set to the byte. The tool finds the highest quality whose file fits under the limit, which usually lands within a few KB of the target." },
      { q: "Can I compress to 20 KB without the photo looking bad?", a: "For a passport-size photo, yes. For a full-size phone photo, 20 KB means shrinking it a lot. Crop to the face and resize first for the best result." },
      { q: "Does it work for PNG files?", a: "Yes, any image format can go in. The output is JPG or WebP, since those are the formats that can be tuned to a size." },
      { q: "Is it safe for ID photos and signatures?", a: "Yes. The image is processed in your browser and never uploaded." },
      { q: "What if the image still won't get small enough?", a: "Very large dimensions are usually the reason. Shrink the pixel dimensions first with the Image Resizer, or convert it with JPG to WebP: WebP is often noticeably smaller than JPG at similar quality, if the site accepts WebP." },
    ],
  },
};
