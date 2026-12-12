import type { Guide } from "./types";

/** Batch 83 (behaviour and ranges verified in the image processors). */
export const TOP_GUIDES_83: Record<string, Guide> = {
  "png-to-ico": {
    title: "PNG to ICO Converter (Multi-Size Icons)",
    description: "Turn a PNG, JPG, WebP or SVG into a multi-size .ico with 16 to 256 px icons inside, or the sizes you choose. For favicons, Windows apps and shortcuts.",
    intro: [
      "Windows icons and old-style favicons use the .ico format, a single file that holds the same image at several sizes so each place (taskbar, desktop, browser tab, file explorer) can pick the sharpest one.",
      "Drop a PNG (or JPG, WebP or SVG) and get an .ico containing 16, 32, 48, 64, 128 and 256 px versions. Change the size list to include only what you need. Each size is stored as a PNG inside the ICO, so transparency is kept. Batch conversion works, and nothing is uploaded.",
    ],
    steps: [
      "Drop one or more images. Square images work best.",
      "Edit Sizes if needed, such as 16,32,48 for a favicon or 16,32,48,256 for a Windows app.",
      "Download the .ico files.",
    ],
    sections: [
      {
        h: "Which sizes to include",
        body: [
          {
            table: {
              columns: ["Use", "Sizes"],
              rows: [
                ["favicon.ico for websites", "16, 32, 48"],
                ["Windows app or shortcut icon", "16, 24, 32, 48, 64, 256"],
                ["Folder or drive icon", "16, 32, 48, 256"],
                ["Everything (default)", "16, 32, 48, 64, 128, 256"],
              ],
            },
          },
          "256 px is the largest size the ICO format supports. For 512 or 1024 px icons (macOS, PWAs, app stores) use PNGs instead. Make a whole favicon set (ICO, apple-touch-icon and the manifest icons) with the Favicon Generator.",
        ],
      },
      {
        h: "Getting a crisp icon",
        body: [
          {
            list: [
              "**Start square.** Non-square images are stretched to square. Pad them first with Change Aspect Ratio (Pad) at 1:1 to keep proportions.",
              "**Start big,** at 256 px or more, or use an SVG, so the larger sizes are sharp.",
              "**Simplify for 16 px:** fine detail and thin text vanish at tab size. A bold symbol or one letter reads better.",
              "**Transparency** is kept, so a logo on a transparent PNG stays transparent in the icon.",
            ],
          },
          "To get the images back out of an .ico, use ICO to PNG.",
        ],
      },
      {
        h: "Using the .ico",
        body: [
          { code: "<!-- Website: put favicon.ico in the site root, and/or link it -->\n<link rel=\"icon\" href=\"/favicon.ico\" sizes=\"any\">\n\n// Windows: right-click a shortcut → Properties → Change Icon → Browse → choose the .ico\n// Folder: right-click → Properties → Customize → Change Icon" },
        ],
      },
    ],
    faq: [
      { q: "How do I convert PNG to ICO?", a: "Drop the PNG here and download the .ico. It contains 16, 32, 48, 64, 128 and 256 px versions by default; edit the size list to change that." },
      { q: "What size should a favicon.ico be?", a: "Include 16, 32 and 48 px in one .ico file. Modern sites also add a 180 px apple-touch-icon and 192 and 512 px PNGs in the web manifest, which the Favicon Generator makes in one go." },
      { q: "Can I make a 512×512 ICO?", a: "No. The ICO format tops out at 256×256. For larger icons use PNG, or ICNS for macOS apps." },
      { q: "Does ICO support transparency?", a: "Yes. Each size here is stored as a PNG inside the ICO, so transparent backgrounds are kept." },
      { q: "Why does my icon look stretched?", a: "The source wasn't square, and it was stretched to fit the square icon sizes. Pad it to 1:1 first with Change Aspect Ratio (Pad), then convert." },
      { q: "How do I change a Windows shortcut or folder icon?", a: "Right-click → Properties → Change Icon (shortcuts), or Customize → Change Icon (folders), then browse to your .ico file." },
    ],
  },

  "image-black-and-white": {
    title: "Black and White Image Converter (1-Bit, Dither)",
    description: "Convert photos and scans to pure black and white: a sharp threshold for documents and line art, or dithering for a newspaper-print look. In-browser.",
    intro: [
      "“Black and white” usually means grayscale, but sometimes you need truly two-tone: only pure black and pure white pixels. That's what thermal and receipt printers, laser engravers, vinyl cutters, e-ink displays, stencils, fax-style documents and 1-bit pixel art need.",
      "Drop images and set the threshold. Pixels darker than it become black and the rest white, which is crisp for documents and line art. Or switch on Floyd–Steinberg dithering, which keeps photographic tones by scattering black and white dots, like newspaper print.",
    ],
    steps: [
      "Drop one or more images.",
      "Adjust Threshold (0–255, default 128). Lower gives more white, higher gives more black.",
      "Tick Dither for photos, or leave it off for text, logos and line art.",
      "Choose the output format and download.",
    ],
    sections: [
      {
        h: "Threshold or dithering?",
        body: [
          {
            table: {
              columns: ["", "Threshold (plain)", "Dithering (Floyd–Steinberg)"],
              rows: [
                ["Looks like", "Bold, graphic, posterised", "Halftone or newspaper texture"],
                ["Best for", "Scanned documents, signatures, logos, line art, stencils", "Photos, portraits, gradients"],
                ["Edges", "Clean and sharp", "Grainy at close range"],
                ["Laser engraving and thermal printing", "Text and logos", "Photos"],
              ],
            },
          },
          "Brightness is computed with the standard luminance weights (0.2126 R + 0.7152 G + 0.0722 B), so green tones read lighter than blue, as your eye sees them.",
        ],
      },
      {
        h: "Tips",
        body: [
          {
            list: [
              "**Faded scans:** raise the threshold (150–180) to recover light pencil or faint print.",
              "**Dark photos:** lower the threshold, or brighten the image first with the Brightness Adjuster.",
              "**For grayscale** rather than two-tone, use Grayscale Image. For a quick tone fix before converting, try the Contrast Adjuster. It's what most people mean by “black and white photo”.",
              "**Save as PNG** for crisp, small files. JPG adds grey smudges around the edges.",
            ],
          },
        ],
      },
      {
        h: "Black and white printing and screens",
        body: [
          "To print in black and white without converting the file, choose Black & White or Grayscale in your printer dialog. In Word, File → Print → Printer Properties → Color → Grayscale. For a black and white phone screen, use your phone's accessibility settings: iPhone → Accessibility → Display & Text Size → Color Filters → Grayscale; Android → Digital Wellbeing → Bedtime mode or Accessibility → Color correction.",
        ],
      },
    ],
    faq: [
      { q: "How do I make an image pure black and white?", a: "Drop it here and adjust the threshold. Every pixel becomes either pure black or pure white. Turn on dithering for photos to keep their tones with a dot pattern." },
      { q: "What's the difference between black and white and grayscale?", a: "Grayscale keeps up to 256 shades of grey. Pure black and white (1-bit) has only two colours, black and white. Grayscale Image does the former; this tool does the latter." },
      { q: "What is dithering?", a: "A technique that simulates shades of grey using patterns of black and white dots. Floyd–Steinberg dithering spreads each pixel's rounding error to its neighbours, giving a natural-looking halftone." },
      { q: "What threshold should I use?", a: "Start at 128. Raise it (150–180) when lines are too faint or the result is mostly white; lower it (90–110) when dark areas swallow detail." },
      { q: "Is this good for laser engraving?", a: "Yes. Engravers burn black pixels. Use plain threshold for logos and text, and dithering for photos. Save as PNG and match the image's resolution to the engraver's DPI." },
      { q: "Are my images uploaded?", a: "No. Processing happens in your browser." },
    ],
  },

  "image-contrast": {
    title: "Image Contrast Adjuster Online",
    description: "Increase or decrease the contrast of photos and scans with a −100 to +100 slider. Make washed-out images pop or soften harsh ones. Free, in-browser.",
    intro: [
      "Contrast is the difference between the light and dark parts of an image. Hazy photos, faded scans and screenshots from projectors look flat and grey, while harsh midday shots can look too punchy. A little contrast adjustment fixes both.",
      "Drop one or more images and set the amount: positive values deepen shadows and brighten highlights; negative values pull everything towards mid-grey. The default, +25, is a gentle boost. Download the results in the same format or another.",
    ],
    steps: [
      "Drop one or more images.",
      "Set the amount from −100 to +100 (default +25).",
      "Choose the output format and download.",
    ],
    sections: [
      {
        h: "How the slider behaves",
        body: [
          "Each colour channel is stretched away from mid-grey (128) by a factor of (1 + amount/100)²: +25 multiplies the distance from grey by about 1.56, +50 by 2.25, and −50 by 0.25. At −100 every pixel becomes flat grey. Values that go past black or white are clipped.",
          {
            table: {
              columns: ["Amount", "Effect", "Good for"],
              rows: [
                ["+10 to +25", "Subtle punch", "Most photos, product shots"],
                ["+40 to +70", "Strong", "Faded scans, whiteboard photos, hazy landscapes"],
                ["−10 to −30", "Softer, matte look", "Harsh sunlight, a faded “film” style"],
              ],
            },
          },
          "Strong contrast also boosts saturation-looking colour and can clip detail in shadows and highlights. Go in small steps.",
        ],
      },
      {
        h: "Contrast together with other adjustments",
        body: [
          "Contrast and brightness work together: if the image gets too dark after adding contrast, lift it with the Brightness Adjuster. If the colours look dull, add a little with the Saturation Adjuster. For adjustments with a live preview (crop, rotate and several sliders at once), use the Photo Editor. For documents, Black & White (1-bit) gives the maximum possible contrast.",
        ],
      },
      {
        h: "Contrast on your screen, Photoshop and phones",
        body: [
          "This tool edits image files. To adjust your monitor's contrast, use its on-screen menu buttons. On Windows 11 laptops, Settings → Display handles brightness, and contrast themes are under Accessibility → Contrast themes. In Photoshop, Image → Adjustments → Brightness/Contrast or Curves. On an iPhone, Photos → Edit → Adjust → Contrast. In Procreate, Adjustments → Curves.",
        ],
      },
    ],
    faq: [
      { q: "How do I increase contrast in a photo?", a: "Drop it here and set a positive amount, such as +25 for a gentle boost or +50 for a strong one. Download the result. Batch processing works too." },
      { q: "How do I reduce contrast?", a: "Use a negative amount. −20 gives a softer, matte look, and −100 turns the whole image flat grey." },
      { q: "Will it reduce quality?", a: "The pixels are recalculated, and strong settings can clip shadows to black and highlights to white. Save as PNG to avoid any extra compression loss." },
      { q: "How do I fix a faded scan?", a: "Try +40 to +70 contrast. For pure black text on white, Black & White (1-bit) with a threshold works even better." },
      { q: "What's the difference between contrast and brightness?", a: "Brightness shifts every pixel lighter or darker by the same amount. Contrast pushes darks darker and lights lighter, around mid-grey." },
      { q: "Are my images uploaded?", a: "No. The adjustment runs in your browser." },
    ],
  },

  "image-saturation": {
    title: "Image Saturation Adjuster: More or Less Vivid",
    description: "Make photo colours more vivid or more muted with a −100 to +100 saturation slider. −100 gives grayscale. Luminance-preserving, batch, free and in your browser.",
    intro: [
      "Saturation is the intensity of colour. Dull, overcast photos and flat product shots benefit from a boost; garish phone photos or busy backgrounds look calmer when muted.",
      "Drop images and set the amount: positive values make colours more vivid, negative ones mute them, and −100 removes colour entirely. Brightness is preserved, because each pixel is pushed away from (or towards) its own luminance grey, so the light and dark structure of the photo stays the same.",
    ],
    steps: [
      "Drop one or more images.",
      "Set the amount from −100 to +100 (default +30).",
      "Choose the output format and download.",
    ],
    sections: [
      {
        h: "How much to use",
        body: [
          {
            table: {
              columns: ["Amount", "Effect"],
              rows: [
                ["+10 to +30", "Livelier, still natural"],
                ["+50 to +100", "Bold, poster-like; skin tones can turn orange"],
                ["−20 to −50", "Muted, faded, editorial look"],
                ["−100", "Grayscale (no colour)"],
              ],
            },
          },
          "Saturation affects all colours equally. If skin looks too orange after a boost, use a smaller amount. Strongly saturated colours can also clip, flattening detail in red flowers or blue skies.",
        ],
      },
      {
        h: "Saturation vs vibrance vs hue",
        body: [
          {
            list: [
              "**Saturation** (this tool) scales all colour intensity evenly.",
              "**Vibrance** (Lightroom, Photoshop) boosts muted colours more than already-strong ones and protects skin tones. Use a gentle saturation amount for a similar effect.",
              "**Hue** shifts colours around the colour wheel. Use the Hue Shifter.",
            ],
          },
          "Pair it with the Contrast Adjuster and the Brightness Adjuster, or do it all with a preview in the Photo Editor. For a clean black-and-white photo, Grayscale Image is the direct route.",
        ],
      },
    ],
    faq: [
      { q: "How do I make colours more vivid?", a: "Drop the photo here and set a positive saturation amount: +20 to +30 for natural, more for bold. Download the result." },
      { q: "How do I desaturate an image?", a: "Use a negative amount for muted colours, or −100 for full grayscale." },
      { q: "What is saturation in photography?", a: "The intensity or purity of colour. 0% saturation is grey; high saturation is vivid. It's separate from brightness (how light) and hue (which colour)." },
      { q: "Why did skin tones turn orange?", a: "Warm tones are the first to look unnatural when saturation is pushed hard. Use a smaller boost, or a vibrance tool that protects skin tones." },
      { q: "Does it change brightness?", a: "No. Each pixel is scaled around its own luminance, so the brightness structure of the image stays the same." },
      { q: "Are my images uploaded?", a: "No. Everything runs in your browser." },
    ],
  },

  "image-aspect-ratio-converter": {
    title: "Change Image Aspect Ratio Without Cropping",
    description: "Fit any image into 1:1, 4:5, 16:9, 9:16 or any ratio by adding padding instead of cropping. White, any colour or transparent background. Free.",
    intro: [
      "Instagram wants 1:1 or 4:5, Stories and TikTok want 9:16, YouTube and slides want 16:9, and your photo is none of those. Cropping cuts off heads, text and product edges. Padding keeps the whole image and adds space to reach the shape you need.",
      "Type the target ratio (1:1, 4:5, 16:9, 9:16, 3:2 or any other) and choose a background: white, any colour, or transparent. Each image is centred on a canvas of the new shape, at full resolution, without being scaled down.",
    ],
    steps: [
      "Drop one or more images.",
      "Type the Ratio, such as 1:1, 4:5, 16:9 or 9:16 (also accepts 4/5 or 16x9).",
      "Pick the background colour, or tick Transparent (saved as PNG).",
      "Download the padded images.",
    ],
    sections: [
      {
        h: "Popular ratios",
        body: [
          {
            table: {
              columns: ["Ratio", "Where it's used"],
              rows: [
                ["1:1", "Instagram square, profile pictures, marketplace listings"],
                ["4:5", "Instagram portrait (takes up the most feed space)"],
                ["9:16", "Stories, Reels, TikTok, Shorts"],
                ["16:9", "YouTube, presentations, desktop wallpapers, TVs"],
                ["3:2 / 2:3", "Photo prints (4×6 in), Pinterest-style pins (2:3)"],
                ["1.91:1", "Link previews (Open Graph)"],
              ],
            },
          },
          "Only the short side gets padding: a 3000×2000 photo padded to 1:1 becomes 3000×3000, with 500 px bars above and below.",
        ],
      },
      {
        h: "Pad, crop or resize?",
        body: [
          {
            list: [
              "**Pad (this tool):** keeps everything and adds bars. Best for products, screenshots, text and artwork.",
              "**Crop:** fills the frame by cutting edges. Best for photos with a central subject. Use the Image Cropper.",
              "**Fixed sizes:** for exact platform dimensions (1080×1350 and so on) with fill or fit, use the Social Media Image Resizer.",
              "**Equal padding on all sides,** not a ratio: use Add Padding to Image.",
            ],
          },
          "Tip: pick a background colour taken from the image's edge, or the brand colour, so the bars look intentional. For a blurred-background look, place the photo over a blurred copy in the Photo Editor or Screenshot Studio.",
        ],
      },
      {
        h: "Changing aspect ratio of video",
        body: [
          "This tool is for images. For videos, Crop Video to Aspect Ratio converts to 9:16, 1:1 or 16:9 in the browser. Editors such as CapCut, Premiere Pro (Sequence settings), DaVinci Resolve (Timeline resolution) and iMovie (project aspect) have their own settings.",
        ],
      },
    ],
    faq: [
      { q: "How do I change an image's aspect ratio without cropping?", a: "Drop the image here, type the ratio (such as 1:1 or 9:16), choose a background, and download. Space is added to the short side so the whole image is kept." },
      { q: "How do I make a photo square for Instagram without cropping?", a: "Use ratio 1:1 with a white or colour background. The photo is centred on a square canvas with bars on two sides, with nothing cut off." },
      { q: "Can the background be transparent?", a: "Yes. Tick Transparent and the result is saved as a PNG with see-through padding." },
      { q: "Does it reduce resolution?", a: "No. The canvas grows to the new ratio around the original pixels, so nothing is scaled down." },
      { q: "What ratio is 1080×1920?", a: "9:16, the vertical full-screen format for Stories, Reels, TikTok and Shorts. 1920×1080 is 16:9." },
      { q: "How do I change the aspect ratio of a video?", a: "Use Crop Video to Aspect Ratio for quick conversions, or the project or sequence settings in CapCut, Premiere Pro, DaVinci Resolve or iMovie." },
    ],
  },

  "dominant-color-extractor": {
    title: "Dominant Color Finder: Main & Average Colour",
    description: "Find an image's dominant colour (the largest colour group) and its average colour as HEX, with the share of the image it covers. For themes and design.",
    intro: [
      "What's the main colour of this photo? Designers use it to match a background to an image, build a theme from album art or a product shot, tint a card behind a thumbnail, or check brand consistency across photos.",
      "Choose an image and get two answers. The dominant colour is the biggest group of similar colours, with the percentage of the image it covers. The average colour is the mean of every pixel. Both come as HEX codes with swatches.",
    ],
    steps: [
      "Choose an image.",
      "Read the dominant colour, its coverage percentage, and the average colour.",
      "Copy the HEX codes into your design or CSS.",
    ],
    sections: [
      {
        h: "Dominant vs average: which do you want?",
        body: [
          {
            table: {
              columns: ["", "Dominant colour", "Average colour"],
              rows: [
                ["What it is", "The largest cluster of similar colours", "The mean of all pixels"],
                ["Looks like", "A real colour from the image", "Often a muddy blend (a red and green image averages to brown)"],
                ["Use for", "Theme and accent colours, matching backgrounds", "Placeholder backgrounds while the image loads, ambient tints"],
              ],
            },
          },
          "How it works: the image is scaled down to 160 px, fully transparent pixels are ignored, and colours are grouped with k-means clustering into 5 groups. The group covering the most pixels is the dominant colour. The clustering is deterministic, so the same image always gives the same answer.",
        ],
      },
      {
        h: "Using the colours",
        body: [
          {
            list: [
              "**Card backgrounds and placeholders:** set the average colour as a background behind lazy-loading images so the page doesn't flash white.",
              "**Text on top:** check readability with the Color Contrast Checker before placing text on the dominant colour.",
              "**Full palette:** for the top 2–16 colours with percentages and CSS variables, use the Color Palette Extractor.",
              "**Tints and shades:** open the colour in Color Studio for harmonies and a 50–950 scale.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "How do I find the dominant colour of an image?", a: "Choose the image here. The tool groups similar colours and reports the biggest group as the dominant colour, with its HEX code and the share of the image it covers." },
      { q: "What's the difference between dominant and average colour?", a: "The dominant colour is the most common colour group, a real colour you can see in the image. The average colour mixes every pixel together and can be a muddy blend that doesn't appear anywhere in the image." },
      { q: "Why is the dominant colour the background, not the subject?", a: "Backgrounds often cover the most pixels. Crop to the subject first with the Image Cropper, or use the Color Palette Extractor to see the subject's colours as well." },
      { q: "Are transparent areas counted?", a: "No. Fully transparent pixels are ignored when finding the dominant colour, so logos on transparent PNGs give their real colour." },
      { q: "Can I get more than one colour?", a: "Yes. Use the Color Palette Extractor for up to 16 colours with percentages, plus CSS variables and an SVG swatch file." },
      { q: "Is my image uploaded?", a: "No. Colours are analysed in your browser." },
    ],
  },
};
