import type { Guide } from "./types";

const AVIF_INTRO_2 = "Decoding uses your browser's built-in AVIF support (every current browser has it), and the new file is encoded on your device. Nothing is uploaded, and EXIF data such as GPS location is removed during re-encoding.";

export const CONVERTER_GUIDES_2: Record<string, Guide> = {
  "avif-to-png": {
    title: "AVIF to PNG Converter: Open AVIF Anywhere",
    description: "Convert AVIF images to PNG so they open in any app, editor or upload form. Keeps transparency, batch converts, and never uploads your files.",
    intro: [
      "AVIF is excellent for websites, but plenty of software still can't open it: older Photoshop and Office versions, many upload forms, print services and some image viewers. Converting to PNG gives you a lossless file that every program accepts, with transparency kept.",
      AVIF_INTRO_2,
    ],
    steps: ["Drop one or more .avif files.", "Download the PNGs, or all of them as a ZIP."],
    sections: [
      {
        h: "PNG, JPG or WebP: which to convert AVIF to",
        body: [
          {
            table: {
              columns: ["Convert to", "Choose it when"],
              rows: [
                ["PNG", "You'll edit the image, it has transparency, or it contains text and sharp edges"],
                ["JPG", "It's a photo and you need a small file for email, forms or printing"],
                ["WebP", "It's going back on a website and the AVIF isn't supported somewhere"],
              ],
            },
          },
          "Expect the PNG to be much bigger than the AVIF, often 5 to 10 times for photos. AVIF is lossy and very efficient; PNG stores every pixel losslessly. That's fine for editing, but for a photo you only need to send, AVIF to JPG gives a far smaller file.",
        ],
      },
      {
        h: "Where AVIF files come from",
        body: [
          "You'll usually get AVIFs by saving images from websites (many sites and CDNs now serve AVIF automatically), from some Android phones and cameras that shoot in AVIF/HEIF formats, or from design tools exporting for the web. Some phones and cameras also shoot 10-bit HDR AVIF; converting to PNG maps those images to standard 8-bit colour, which can look slightly flatter than on an HDR screen.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my AVIF open in Photoshop or Windows?", a: "Support is recent: older Photoshop versions need a plugin, and Windows Photos needs the free AV1 Video Extension. Converting to PNG or JPG avoids the problem everywhere." },
      { q: "Will converting lose quality?", a: "No. PNG is lossless, so the PNG keeps exactly what the AVIF shows. The file just gets bigger." },
      { q: "Is transparency kept?", a: "Yes. Transparent areas in the AVIF stay transparent in the PNG." },
      { q: "Can I make the PNG smaller?", a: "Run it through the PNG Compressor, which reduces the colour palette and can cut the size by 50–80% with little visible change." },
      { q: "What about animated AVIF?", a: "Only the first frame is converted. PNG doesn't hold animation; for animated images, keep the AVIF or convert to a video." },
    ],
  },

  "avif-to-jpg": {
    title: "AVIF to JPG Converter: Save Web Images as JPG",
    description: "Convert AVIF images to JPG for email, forms, printing and older apps. Adjustable quality, batch conversion, transparency filled with white. No upload.",
    intro: [
      "Saved an image from a website and got an .avif file your app won't open? JPG is the universal fix: every phone, computer, upload form, printer and photo service accepts it. Quality is adjustable (90% by default), and you can convert a whole batch at once.",
      AVIF_INTRO_2,
    ],
    steps: ["Drop the .avif files.", "Set the quality: 85–90% suits photos.", "Download the JPGs."],
    sections: [
      {
        h: "Avoiding the “Save as AVIF” problem",
        body: [
          "Browsers often save images in whatever format the website served, which increasingly means AVIF or WebP. Converting afterwards is quickest, but you can sometimes get the original instead:",
          {
            list: [
              "Right-click → Copy image, then paste into an editor or document, which often converts automatically.",
              "Use the site's own download button, which usually gives the original JPG or PNG.",
              "Check the image URL: some CDNs serve JPG if you remove a format parameter, like format=avif.",
            ],
          },
        ],
      },
      {
        h: "Quality and file size",
        body: [
          "The JPG will usually be larger than the AVIF at similar quality, because AVIF is the more efficient format. 90% keeps the result visually identical to the AVIF; 80% is fine for email and web; 95% is for images you'll edit again. If the image had transparent areas, they become white, since JPG has no transparency. Use AVIF to PNG to keep it.",
        ],
      },
    ],
    faq: [
      { q: "Why is the JPG bigger than the AVIF?", a: "AVIF compresses much better than JPG, so the same picture needs more bytes as a JPG. That's normal. Lower the quality slightly if size matters." },
      { q: "Is there a limit on files?", a: "No. Convert as many as you like; with several files you can download a ZIP." },
      { q: "Does it work on iPhone and Android?", a: "Yes, in any current mobile browser. The JPGs go to your downloads." },
      { q: "Can I convert to WebP instead?", a: "Yes, AVIF to WebP gives a smaller file than JPG that most modern apps accept and that keeps transparency." },
      { q: "Is my location data kept?", a: "No. Re-encoding removes EXIF data, including GPS coordinates. To check what an image contains, use the EXIF Metadata Viewer." },
    ],
  },

  "avif-to-webp": {
    title: "AVIF to WebP Converter: Wider Support, Small Size",
    description: "Convert AVIF images to WebP: still small, transparency kept, and accepted by more apps, CMSs and tools than AVIF. Batch convert in your browser.",
    intro: [
      "WebP is the safe middle ground. It's small like AVIF and keeps transparency, but it's been supported for longer by browsers, image editors, CMSs, email builders and upload forms. Converting AVIF to WebP fixes compatibility without jumping all the way up to JPG or PNG sizes.",
      AVIF_INTRO_2,
    ],
    steps: ["Drop the .avif files.", "Set the quality (90% by default).", "Download the WebP files."],
    sections: [
      {
        h: "When to choose WebP over AVIF",
        body: [
          {
            list: [
              "A plugin, CMS or image pipeline accepts WebP but rejects AVIF.",
              "You need fast encoding: WebP encodes far faster than AVIF, which matters for large batches and on-the-fly resizing.",
              "An older app on your team's machines opens WebP but not AVIF.",
            ],
          },
          "Expect the WebP to be somewhat larger than the AVIF, but still far smaller than an equivalent JPG or PNG.",
        ],
      },
    ],
    faq: [
      { q: "Does WebP keep transparency?", a: "Yes, including soft, semi-transparent edges." },
      { q: "Will it look worse?", a: "At 90% quality the difference from the AVIF is very hard to see. Converting between lossy formats always loses a little, so keep the original if you can." },
      { q: "Which is better for my website, AVIF or WebP?", a: "AVIF is smaller; WebP is faster to encode. Many sites serve AVIF with a WebP fallback. Both work in every current browser." },
      { q: "Can I get JPG or PNG instead?", a: "Yes, with AVIF to JPG or AVIF to PNG." },
      { q: "Can I resize at the same time?", a: "Convert first, then use the Image Resizer for exact dimensions." },
    ],
  },

  "tiff-to-jpg": {
    title: "TIFF to JPG Converter: Scans & Camera Files",
    description: "Convert TIFF scans and camera exports to JPG for email, web and sharing, at a fraction of the size. Adjustable quality, batch, private, in-browser.",
    intro: [
      "TIFF is the format of scanners, archives, print shops and some cameras. It's often uncompressed and huge: a single A4 colour scan at 300 dpi is around 25 MB. JPG cuts that to a few hundred kilobytes with no visible difference for viewing and sharing.",
      "TIFFs are decoded in your browser with UTIF, which reads the common TIFF compression types (none, LZW, PackBits, Deflate, JPEG, and CCITT fax compression for black-and-white scans), then saved as JPG at the quality you choose. Nothing is uploaded, which matters for scanned contracts, IDs and medical documents.",
    ],
    steps: ["Drop the .tif or .tiff files.", "Set the quality: 85–90% for photos and scans.", "Download the JPGs, or all of them as a ZIP."],
    sections: [
      {
        h: "Multi-page TIFFs",
        body: [
          "Fax documents and multi-page scans are often stored as one TIFF containing several pages. This converter saves the first page only. For a multi-page document, a desktop tool (IrfanView on Windows, or Preview on a Mac via File → Export) can split the pages, or scan to PDF in the first place.",
        ],
      },
      {
        h: "Size and quality",
        body: [
          {
            table: {
              columns: ["A4 page at 300 dpi (2480 × 3508)", "Typical size"],
              rows: [
                ["Uncompressed colour TIFF", "26 MB"],
                ["JPG at 90%", "1–3 MB for photos, less for text pages"],
                ["JPG at 80%", "0.5–1.5 MB"],
              ],
            },
          },
          "For scanned text that you want to read or print, 85–90% keeps letters crisp. 16-bit TIFFs from cameras and scanners are converted to 8-bit, which JPG requires; that's invisible for viewing but matters if you planned to colour-grade heavily, in which case keep the TIFF as your master.",
        ],
      },
    ],
    faq: [
      { q: "Why is only one page converted?", a: "The converter reads the first image in the file. Multi-page TIFFs need a desktop tool to split them, or save scans as PDF instead." },
      { q: "Should I use PNG instead?", a: "Choose TIFF to PNG for line art, diagrams and text-only scans where you want no compression artefacts at all. For photos, JPG is much smaller." },
      { q: "Can I combine the JPGs into a PDF?", a: "Yes, use Images to PDF to put several converted pages into one document." },
      { q: "Can I shrink them to a specific size, like under 1 MB?", a: "Use Compress Image to Exact Size, which finds the quality needed to hit your target." },
      { q: "Is the DPI kept?", a: "No: the pixels are all kept, but the DPI tag isn't carried over. Print size depends on the pixel dimensions and the DPI you print at." },
    ],
  },

  "tiff-to-png": {
    title: "TIFF to PNG Converter: Lossless Scans & Diagrams",
    description: "Convert TIFF files to PNG with no quality loss: smaller than uncompressed TIFF, and opens in browsers and every app. Ideal for scans, line art and diagrams.",
    intro: [
      "PNG is the lossless format the web understands. Converting TIFF to PNG keeps every pixel exactly, unlike JPG, while making the file open in browsers, documentation tools, wikis and chat apps that won't display TIFF. It's the right choice for scanned drawings, diagrams, maps, screenshots and anything with text or sharp lines.",
      "TIFFs are decoded in your browser with UTIF, which handles the common compression types, including CCITT fax encoding used for black-and-white scans. The PNG is saved on your device with nothing uploaded.",
    ],
    steps: ["Drop the TIFF files.", "Download the PNGs."],
    sections: [
      {
        h: "TIFF to PNG or TIFF to JPG?",
        body: [
          {
            table: {
              columns: ["Content", "Best choice", "Why"],
              rows: [
                ["Line art, plans, diagrams", "PNG", "Lossless and compresses flat areas well"],
                ["Text documents and forms", "PNG", "No blur around letters"],
                ["Photos and colour scans of photos", "JPG", "5 to 10 times smaller, with no visible difference"],
                ["Images with transparency", "PNG", "JPG has no transparency"],
              ],
            },
          },
        ],
      },
      {
        h: "Things to know",
        body: [
          {
            list: [
              "Only the first page of a multi-page TIFF is converted.",
              "16-bit TIFFs are saved as 8-bit PNG.",
              "Black-and-white fax TIFFs become greyscale PNGs that are still small, because PNG compresses large white areas very well.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is TIFF to PNG lossless?", a: "Yes for standard 8-bit images: every pixel is identical. 16-bit images are reduced to 8 bits per channel." },
      { q: "Why is my PNG still large?", a: "Photographic content doesn't compress well losslessly. Use TIFF to JPG for photos, or the PNG Compressor to reduce the colour palette." },
      { q: "Can I convert a multi-page TIFF?", a: "Only the first page here. Split it with a desktop viewer such as IrfanView or Preview first." },
      { q: "Can I turn the PNGs into a PDF?", a: "Yes, with Images to PDF." },
      { q: "Is the file uploaded?", a: "No. Decoding and encoding both happen in your browser." },
    ],
  },

  "svg-to-png": {
    title: "SVG to PNG Converter: Any Size, Transparent",
    description: "Convert SVG to PNG at 1× to 8× or an exact width, sharp at any size, with transparency kept. For icons, logos and app assets. Nothing is uploaded.",
    intro: [
      "Drop an SVG to get a PNG with a transparent background, rendered at the SVG's own size, at 2×, 3×, 4× or 8×, or at an exact pixel width. Because SVG is vector, the larger sizes are drawn from the shapes themselves rather than enlarged pixels, so a 24-pixel icon exported at 8× is perfectly crisp at 192 pixels.",
      "The SVG is drawn as an image, never opened as a page, so any scripts inside it don't run. Rendering happens in your browser, so unreleased logos and brand assets stay on your device.",
    ],
    steps: [
      "Drop one or more .svg files.",
      "Choose a size: a multiple like 2× or 4×, or type an exact width in pixels.",
      "Download the PNGs.",
    ],
    sections: [
      {
        h: "Which size to export",
        body: [
          {
            table: {
              columns: ["Use", "Export"],
              rows: [
                ["Retina / high-DPI websites", "2× the display size"],
                ["iOS app assets", "@2x and @3x versions"],
                ["Android assets", "1×, 2×, 3× and 4× (mdpi, xhdpi, xxhdpi, xxxhdpi); use exact width for 1.5× hdpi"],
                ["Social media profile image", "Exact width 400–800 px"],
                ["Print", "Width = inches × 300 (a 4-inch logo is 1200 px)"],
                ["Favicon", "Use PNG to ICO or the Favicon Generator after exporting at 256 px or more"],
              ],
            },
          },
          "Outputs are capped at 8192 pixels on the longest side, which keeps very large exports within browser memory limits.",
        ],
      },
      {
        h: "When an SVG renders wrong",
        body: [
          {
            list: [
              "Wrong font: text in the SVG uses a font that isn't installed on your device, so the browser substitutes another. Convert text to outlines in your design tool before exporting the SVG.",
              "Missing images: SVGs that link to external images or web fonts render without them, because browsers block outside resources in SVG images. Embed images in the SVG instead.",
              "Tiny output: the SVG has no width and height, only a viewBox. The viewBox size is used, so pick a larger multiple or an exact width.",
              "Black background in some viewers: the PNG is transparent, and some apps preview transparency as black.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Is the background transparent?", a: "Yes. Anything the SVG doesn't paint stays transparent in the PNG. Use SVG to JPG if you need a solid white background." },
      { q: "How do I get a high-resolution PNG from an SVG?", a: "Choose 4× or 8×, or type the exact width you need, up to 8192 pixels. The SVG is redrawn at that size, so edges stay sharp." },
      { q: "Can I convert many icons at once?", a: "Yes. Drop a whole set; every file gets the same size setting, and you can download them as a ZIP." },
      { q: "Is it safe to open SVGs from unknown sources here?", a: "Yes. SVGs can contain scripts, but here they're rendered as images, where browsers never run scripts." },
      { q: "Can I get WebP instead?", a: "Yes, SVG to WebP gives a smaller file that also keeps transparency." },
    ],
  },

  "svg-to-jpg": {
    title: "SVG to JPG Converter: Logos & Graphics to JPG",
    description: "Convert SVG to JPG at any size, from 1× to 8× or an exact width, with a white background. For documents, upload forms and apps that don't take SVG.",
    intro: [
      "Some places only accept JPG: older CMSs, marketplaces, job sites, Office documents and many upload forms. This renders your SVG at the size you choose and saves a JPG with a white background, since JPG can't store transparency.",
      "Choose a multiple of the SVG's own size, up to 8×, or an exact width in pixels. The vector shapes are redrawn at that size, so the result stays sharp. Everything happens in your browser.",
    ],
    steps: ["Drop the SVG files.", "Choose a size or exact width.", "Set the quality: 90–95% keeps edges clean.", "Download the JPGs."],
    sections: [
      {
        h: "Getting clean edges in JPG",
        body: [
          "JPG compression blurs hard edges slightly, and logos are almost entirely hard edges. Two settings make a visible difference:",
          {
            list: [
              "Quality 90–95%: lower settings show faint smudges around lines and text.",
              "A larger size: export at 2× or more, then let the page or document scale it down. Small JPGs of line art look soft.",
            ],
          },
          "If the destination accepts PNG, SVG to PNG is the better choice for logos: lossless, sharp and transparent.",
        ],
      },
    ],
    faq: [
      { q: "Why is the background white?", a: "JPG has no transparency, so transparent areas are filled with white. Use SVG to PNG or SVG to WebP to keep transparency." },
      { q: "How big can the JPG be?", a: "Up to 8192 pixels on the longest side, with Size set to 8× or an exact width." },
      { q: "Why does the text look different?", a: "The SVG uses a font your device doesn't have. Convert the text to outlines in your design tool, then export the SVG again." },
      { q: "Can I convert to PDF instead?", a: "Convert to JPG or PNG here, then use Images to PDF." },
      { q: "Does it run scripts inside the SVG?", a: "No. The SVG is rendered as an image, where browsers never run scripts." },
    ],
  },

  "svg-to-webp": {
    title: "SVG to WebP Converter: Small, Transparent, Any Size",
    description: "Convert SVG to WebP at 1× to 8× or an exact width. Keeps transparency at a smaller size than PNG. For sites, apps and platforms that won't take SVG.",
    intro: [
      "When a platform won't accept SVG, WebP is usually the best raster replacement: it keeps transparency like PNG at a much smaller file size, and every current browser supports it. Choose a multiple of the SVG's own size or an exact width; the vector is redrawn at that size, so it stays crisp.",
      "Rendering happens in your browser, and the SVG is drawn as an image, so scripts inside it never run.",
    ],
    steps: ["Drop the SVG files.", "Choose a size or exact width.", "Set the quality (90% by default).", "Download the WebP files."],
    sections: [
      {
        h: "Should you convert an SVG at all?",
        body: [
          "On your own website, keep SVG wherever you can: it's sharp at every size, often tiny, and styleable with CSS. Convert when you can't use SVG, for example in social cards and Open Graph images (most platforms don't accept SVG), some email clients, app stores, marketplaces and CMS fields, or illustrations so complex that the SVG file is bigger than a raster image would be.",
          "For logos with few colours, the WebP will be very small. For detailed illustrations with gradients, compare the size against SVG to PNG and keep whichever is smaller.",
        ],
      },
    ],
    faq: [
      { q: "Is transparency kept?", a: "Yes. WebP supports full transparency." },
      { q: "What size should I export for Open Graph images?", a: "1200 × 630 pixels is the common size. Type 1200 as the exact width if your SVG has that aspect ratio." },
      { q: "Why are my fonts wrong?", a: "Fonts the SVG references but your device doesn't have are substituted. Convert text to outlines in your design tool first." },
      { q: "Can I get PNG instead?", a: "Yes, with SVG to PNG. It's lossless but usually larger. For a website favicon, export a large PNG and use the Favicon Generator." },
      { q: "How many files can I convert?", a: "As many as you like, all at the same size setting." },
    ],
  },

  "bmp-to-jpg": {
    title: "BMP to JPG Converter: Shrink Bitmap Images",
    description: "Convert BMP bitmaps to JPG and cut file size by up to 95%. For old Paint images, scanner output and legacy software exports. Batch convert, no upload.",
    intro: [
      "BMP stores every pixel uncompressed, so even ordinary images are huge: a 1920 × 1080 BMP is about 6.2 MB, and a 12-megapixel one about 36 MB. The same image as a high-quality JPG is typically a few hundred kilobytes to a couple of megabytes. BMPs come from old versions of Paint, some scanners, industrial and medical equipment, and legacy Windows software.",
      "Drop as many BMPs as you like and download them as JPGs, converted in your browser at the quality you choose.",
    ],
    steps: ["Drop the .bmp files.", "Set the quality: 85–90% for photos, 95% for screenshots with text.", "Download the JPGs."],
    sections: [
      {
        h: "JPG or PNG for a BMP?",
        body: [
          {
            table: {
              columns: ["BMP contains", "Convert to", "Why"],
              rows: [
                ["Photo", "JPG", "Smallest file, no visible loss at 85–90%"],
                ["Screenshot, UI, text", "PNG", "Lossless and sharp, and still far smaller than BMP"],
                ["Diagram, chart, pixel art", "PNG", "Flat colours compress extremely well losslessly"],
              ],
            },
          },
          "For anything that isn't a photo, BMP to PNG avoids JPG's blur around edges while still cutting the size dramatically.",
        ],
      },
    ],
    faq: [
      { q: "How much smaller will the JPG be?", a: "Usually 90–98% smaller than the BMP, depending on the image and quality setting. To hit an exact limit, like under 500 KB for a form, use Compress Image to Exact Size." },
      { q: "Will I lose quality?", a: "JPG is lossy, but at 85–90% the difference is invisible in photos. Use BMP to PNG for zero loss." },
      { q: "What happens to transparency in a 32-bit BMP?", a: "JPG can't store it, so any transparent areas become white. If you need transparency, try BMP to PNG; how well a BMP's alpha channel is read depends on how it was saved." },
      { q: "Can I convert hundreds of files?", a: "Yes. They're converted one by one on your device; with several files you can download a ZIP." },
      { q: "Is the file uploaded?", a: "No. Everything happens in your browser." },
    ],
  },

  "heic-to-png": {
    title: "HEIC to PNG Converter: iPhone Photos, Lossless",
    description: "Convert iPhone HEIC photos to PNG for editing or apps that need lossless images, decoded on your device. Plus when JPG is the better choice.",
    intro: [
      "iPhones save photos as HEIC (High Efficiency Image Container), which many Windows apps, websites and older software can't open. Converting to PNG gives a lossless copy that opens everywhere, which is ideal when you'll edit the photo further and don't want a second round of compression.",
      "The HEIC file is decoded in your browser by a WebAssembly decoder (about 1.3 MB, loaded the first time) and saved as PNG on your device. Your photos are never uploaded, and the GPS location stored in the original is not carried over.",
    ],
    steps: ["Drop the .heic or .heif files.", "Download the PNGs, or all of them as a ZIP."],
    sections: [
      {
        h: "PNG or JPG for iPhone photos?",
        body: [
          "For most people, JPG is the better choice: a 12-megapixel iPhone photo becomes a 2–4 MB JPG but often a 15–25 MB PNG, with no visible difference. Choose PNG when you'll edit and re-save the image several times, when an app specifically needs PNG, or when you're cutting out a subject and need transparency afterwards.",
          {
            table: {
              columns: ["Goal", "Use"],
              rows: [
                ["Share, email, upload", "HEIC to JPG"],
                ["Edit in Photoshop, GIMP or Canva", "HEIC to PNG"],
                ["Remove a plain, solid-colour background", "HEIC to PNG, then Make Background Transparent"],
                ["Put in a PDF", "HEIC to JPG, then Images to PDF"],
              ],
            },
          },
        ],
      },
      {
        h: "Stop iPhone saving HEIC",
        body: [
          "Settings → Camera → Formats → Most Compatible makes the camera save JPG instead (photos get larger). Alternatively, Settings → Photos → Transfer to Mac or PC → Automatic converts to JPG when you copy photos to a computer by cable.",
        ],
      },
    ],
    faq: [
      { q: "Why is the PNG so large?", a: "PNG is lossless, and photos don't compress well losslessly. That's expected; use HEIC to JPG for small files." },
      { q: "Is HEIC to PNG lossless?", a: "The PNG keeps exactly what the HEIC decodes to; nothing more is lost. HEIC itself is a lossy format, so PNG can't add detail that wasn't there." },
      { q: "Some of my HEIC files fail. Why?", a: "Burst photos, depth-map portraits and Live Photo containers can use HEIC features the decoder doesn't support. Exporting those from the Photos app as JPG usually works." },
      { q: "Is location data removed?", a: "Yes. The PNG doesn't carry the original's EXIF data, including GPS coordinates." },
      { q: "Does it work on Windows?", a: "Yes, in any current browser. You don't need the HEIF extensions from the Microsoft Store." },
    ],
  },

  "mp4-to-mp3": {
    title: "MP4 to MP3 Converter: Extract Audio, No Upload",
    description: "Convert MP4 video to MP3 audio: lectures, podcasts, interviews and music clips. Choose 96 to 320 kbps and mono for speech. Your video stays on your device.",
    intro: [
      "Drop an MP4 to save its soundtrack as MP3: a recorded lecture to listen to on a walk, an interview to transcribe, a podcast video to put in a podcast app, or your own music performance. The video frames are discarded, so a 500 MB video can become a 50 MB MP3.",
      "Your browser decodes the audio track directly and LAME encodes the MP3 on your device. Nothing is uploaded, which makes it safe for meeting recordings and private videos. Several files can be converted in one go.",
    ],
    steps: [
      "Drop one or more .mp4 files.",
      "Pick the quality: 96–128 kbps for speech, 192–256 kbps for music.",
      "Choose mono for single-voice recordings to halve the size.",
      "Download the MP3s.",
    ],
    sections: [
      {
        h: "Size and quality for typical videos",
        body: [
          {
            table: {
              columns: ["Video", "MP3 setting", "Size per hour"],
              rows: [
                ["Zoom or Teams meeting recording", "96 kbps mono", "43 MB"],
                ["Lecture or webinar", "128 kbps mono", "58 MB"],
                ["Podcast video", "128 kbps stereo", "58 MB"],
                ["Music performance", "192–256 kbps stereo", "86–115 MB"],
              ],
            },
          },
          "MP4 audio is usually AAC at 96–256 kbps, so going above the source bitrate only adds size.",
        ],
      },
      {
        h: "If the MP4 won't convert",
        body: [
          "A few MP4s use audio the browser can't decode (some professional or older formats), and MKV, AVI and WMV files aren't read by browsers at all. Video to MP3 (FFmpeg) decodes with FFmpeg in your browser and handles those. To cut just part of the audio, convert first and then use the MP3 Cutter.",
        ],
      },
    ],
    faq: [
      { q: "Can I download audio from YouTube with this?", a: "No. It converts video files you already have on your device. Downloading from streaming sites usually breaks their terms, so use files you own or have permission to use." },
      { q: "Can I get WAV for editing?", a: "Yes. Extract Audio from Video saves MP3 or WAV from MP4, MOV and WebM files." },
      { q: "Is there a length or size limit?", a: "No limit from us. Decoding needs memory for the uncompressed audio, about 10 MB per minute of stereo, so even long lectures work on most computers." },
      { q: "Does it work on iPhone?", a: "Yes, in Safari or any browser. Choose the video from Files or Photos." },
      { q: "Can I convert MOV files from an iPhone?", a: "Yes, with MOV to MP3, which works the same way." },
    ],
  },
};
