import { family, opt } from "../define";
import type { OptionSpec, ToolDef } from "../types";

const ANY = "image/*,.heic,.heif,.tif,.tiff,.svg,.ico,.bmp,.avif,.jfif";
const im = family("image", "image", "file", { accept: ANY, multiple: true, capabilities: ["canvas"], processingMode: "browser-api", inputFormats: ["jpg", "png", "webp", "avif", "gif", "bmp", "svg", "heic", "tiff"] });
const one = (extra: Partial<ToolDef> = {}): Partial<ToolDef> => ({ multiple: false, ...extra });

const quality = (d = 90): OptionSpec => opt.range("quality", "Quality", d, 1, 100, 1, { unit: "%" });
const PX = { id: "mode", is: "pixels" };
const format: OptionSpec = opt.select("format", "Save as", [["same", "Same as original"], ["jpg", "JPG"], ["png", "PNG"], ["webp", "WebP"], ["avif", "AVIF"]]);
/** SVG sources: render at a multiple of the SVG's own size, or an exact width. */
const svgSize: OptionSpec[] = [opt.select("scale", "Size", [["1", "1× (the SVG's own size)"], ["2", "2×"], ["3", "3×"], ["4", "4×"], ["8", "8×"]], "1"), opt.num("width", "Or exact width in px (0 = use size)", 0, { min: 0, max: 8192 })];
const reencode = "The image is re-encoded, which removes EXIF data such as camera details and GPS location.";
const EXTS: Record<string, string> = { jpg: "JPG", png: "PNG", webp: "WebP", avif: "AVIF", bmp: "BMP", gif: "GIF", ico: "ICO" };

const conv = (from: string, to: string, accept: string, extra: Partial<ToolDef> = {}) => {
  const F = from === "svg" ? "SVG" : from === "heic" ? "HEIC" : from === "tiff" ? "TIFF" : from === "jfif" ? "JFIF" : EXTS[from], T = EXTS[to];
  const lossy = ["jpg", "webp", "avif"].includes(to);
  const notes: Record<string, string> = {
    png: "PNG is lossless and keeps transparency, but files are larger than JPG for photos.",
    jpg: "JPG has no transparency: transparent areas become white. Best for photos.",
    webp: "WebP is typically 25\u201335% smaller than JPG at similar quality, and keeps transparency.",
    avif: "AVIF is usually the smallest of all. Browsers without a native encoder use a WebAssembly one, which is slower for big photos.",
    bmp: "BMP is uncompressed: big files, maximum compatibility with old software.",
    ico: "ICO bundles several sizes for Windows icons and favicons.",
  };
  return im(`${from}-to-${to}`, `${F} to ${T}`, `Convert ${F} images to ${T} in your browser. Batch convert, no upload.`, {
    processor: "convert",
    params: { to },
    accept,
    inputFormats: [from],
    outputFormats: [to],
    options: [...(lossy ? [quality(to === "avif" ? 60 : 90)] : []), ...(from === "svg" ? svgSize : [])],
    capabilities: to === "webp" ? ["canvas", "webp-encode"] : from === "avif" ? ["canvas", "avif-decode"] : ["canvas"],
    keywords: [`${from} ${to}`, `convert ${from}`, `${F} converter`, "image converter", "batch"],
    aliases: [`${from} to ${to} converter`, `change ${from} to ${to}`, `${from}2${to}`],
    about: `Converts ${F} to ${T} on your device. ${notes[to] ?? ""} Several files at once are fine; with more than one you can download them all as a ZIP.`,
    limitations: [reencode, ...(from === "heic" ? ["HEIC decoding uses a WebAssembly decoder (about 1.3 MB) that loads the first time. Some HEIC burst or depth files may not decode."] : []), ...(from === "svg" ? ["SVGs that load external images or fonts render without them, because the browser blocks outside resources."] : [])],
    related: ["image-converter", "image-compressor"],
    ...extra,
  });
};

const adj = (kind: string, name: string, desc: string, min: number, max: number, def: number, kw: string[]) =>
  im(`image-${kind}`, name, desc, { processor: "adjust", params: { kind, default: def }, options: [opt.range("amount", "Amount", def, min, max, 1, { unit: kind === "hue" ? "\u00b0" : "%" }), format], keywords: kw, related: ["image-brightness", "image-contrast", "image-saturation", "image-hue"] });

const SOCIAL: Record<string, [number, number]> = {
  "Instagram post (square)": [1080, 1080], "Instagram portrait": [1080, 1350], "Instagram story / Reel": [1080, 1920], "Facebook post": [1200, 630], "Facebook cover": [1640, 624], "X / Twitter post": [1600, 900], "X / Twitter header": [1500, 500], "LinkedIn post": [1200, 627], "LinkedIn banner": [1584, 396], "YouTube thumbnail": [1280, 720], "YouTube banner": [2560, 1440], "Pinterest pin": [1000, 1500], "TikTok video cover": [1080, 1920], "WhatsApp DP": [500, 500],
};
const presetOptions = (sizes: Record<string, [number, number]>): OptionSpec[] => [opt.select("preset", "Size", Object.entries(sizes).map(([k, [w, h]]) => [k, `${k} \u00b7 ${w}\u00d7${h}`])), opt.select("fit", "Fit", [["cover", "Fill (crop edges)"], ["pad", "Fit inside (add background)"]]), opt.color("background", "Background", "#000000"), opt.select("format", "Save as", [["jpg", "JPG"], ["png", "PNG"], ["webp", "WebP"]])];

export const imageTools: ToolDef[] = [
  // ---- conversions
  conv("jpg", "png", ".jpg,.jpeg,.jfif,image/jpeg", { isFeatured: true, related: ["png-to-jpg", "jpg-to-webp", "image-compressor"] }),
  conv("png", "jpg", ".png,image/png", { isFeatured: false }),
  conv("jpg", "webp", ".jpg,.jpeg,.jfif,image/jpeg"),
  conv("png", "webp", ".png,image/png"),
  conv("webp", "jpg", ".webp,image/webp"),
  conv("webp", "png", ".webp,image/webp"),
  conv("jpg", "avif", ".jpg,.jpeg,image/jpeg"),
  conv("png", "avif", ".png,image/png"),
  conv("webp", "avif", ".webp,image/webp"),
  conv("avif", "jpg", ".avif,image/avif"),
  conv("avif", "png", ".avif,image/avif"),
  conv("avif", "webp", ".avif,image/avif"),
  conv("bmp", "png", ".bmp,image/bmp"),
  conv("bmp", "jpg", ".bmp,image/bmp"),
  conv("png", "bmp", ".png,image/png"),
  conv("jpg", "bmp", ".jpg,.jpeg,image/jpeg"),
  conv("tiff", "png", ".tif,.tiff,image/tiff"),
  conv("tiff", "jpg", ".tif,.tiff,image/tiff"),
  conv("svg", "png", ".svg,image/svg+xml", { options: svgSize, about: "Renders the SVG at its own size or any multiple of it (up to 8192 px), and saves a PNG with transparency. Because SVG is vector, larger sizes stay perfectly sharp. Scripts inside the SVG never run: it's drawn as an image, not opened as a page." }),
  conv("svg", "jpg", ".svg,image/svg+xml"),
  conv("svg", "webp", ".svg,image/svg+xml"),
  conv("heic", "jpg", ".heic,.heif,image/heic,image/heif", { isFeatured: true, keywords: ["iphone photo", "heic jpg", "apple photo convert"], aliases: ["iphone photo to jpg", "heif to jpg"] }),
  conv("heic", "png", ".heic,.heif,image/heic,image/heif"),
  conv("jfif", "jpg", ".jfif,.jpg,image/jpeg", { about: "JFIF is just JPEG with a different extension. This re-saves it as a standard .jpg that every app recognises." }),
  conv("gif", "png", ".gif,image/gif", { name: "GIF to PNG", description: "Save the first frame of a GIF as PNG. For every frame, use GIF Frame Extractor.", related: ["gif-frame-extractor"] }),
  conv("ico", "png", ".ico,image/x-icon,image/vnd.microsoft.icon"),
  im("png-to-ico", "PNG to ICO", "Turn a PNG into a multi-size .ico icon (16\u2013256 px).", { processor: "png-to-ico", accept: ".png,.jpg,.jpeg,.webp,.svg,image/*", inputFormats: ["png", "jpg", "svg"], outputFormats: ["ico"], options: [opt.text("sizes", "Sizes (px)", "16,32,48,64,128,256")], keywords: ["ico converter", "windows icon"], aliases: ["image to ico", "icon converter"], related: ["favicon-generator", "ico-to-png"] }),
  im("image-converter", "Image Converter", "Convert any image to JPG, PNG, WebP, AVIF, GIF or BMP in bulk.", { processor: "convert", options: [opt.select("format", "Convert to", [["png", "PNG"], ["jpg", "JPG"], ["webp", "WebP"], ["avif", "AVIF"], ["gif", "GIF"], ["bmp", "BMP"]]), { ...quality(90), showIf: { id: "format", is: ["jpg", "webp", "avif"] } }], outputFormats: ["png", "jpg", "webp", "avif", "gif", "bmp"], keywords: ["convert image", "photo converter", "picture format"], aliases: ["photo converter", "picture converter", "change image format"], isFeatured: false, related: ["image-compressor", "image-resizer"] }),

  // ---- optimisation
  im("image-compressor", "Image Compressor", "Shrink JPG, PNG, WebP and AVIF files, with real before/after sizes.", {
    processor: "compress", options: [opt.select("format", "Save as", [["same", "Same format"], ["webp", "WebP (smallest, modern)"], ["jpg", "JPG"], ["avif", "AVIF"], ["png", "PNG"]]), { ...quality(75), showIf: { id: "format", is: ["same", "webp", "jpg", "avif"] } }, opt.range("colors", "PNG colours", 256, 2, 256, 1, { showIf: { id: "format", is: ["same", "png"] } }), opt.num("maxWidth", "Max width (px, optional)", "" as unknown as number, { placeholder: "e.g. 1920" })],
    keywords: ["compress image", "reduce image size", "optimize images", "shrink photo", "tinypng"], aliases: ["image size reducer", "photo compressor", "batch image compressor", "image optimizer", "image quality optimizer", "compress jpg"], isFeatured: true,
    about: "JPG, WebP and AVIF are re-encoded at the quality you choose. PNGs are compressed the way pngquant and TinyPNG do it: the colours are reduced to a palette of up to 256, often cutting size by 60\u201380% with no visible change. Every size shown is measured from the real output file.",
    limitations: [reencode, "If an image is already highly compressed, the new file may not be smaller; the tool tells you when that happens."],
    related: ["jpg-compressor", "png-compressor", "compress-image-to-size", "image-resizer"],
  }),
  im("jpg-compressor", "JPG Compressor", "Reduce JPEG file size with a quality slider.", { processor: "compress", accept: ".jpg,.jpeg,.jfif,image/jpeg", params: { format: "jpg" }, options: [quality(72)], inputFormats: ["jpg"], outputFormats: ["jpg"], keywords: ["compress jpeg", "reduce jpg size"], aliases: ["jpeg compressor", "compress jpeg"], limitations: [reencode], related: ["image-compressor", "compress-image-to-size"] }),
  im("png-compressor", "PNG Compressor", "Lossy PNG compression via colour quantisation, keeping transparency.", { processor: "compress", accept: ".png,image/png", params: { format: "png" }, options: [opt.range("colors", "Colours", 128, 2, 256)], inputFormats: ["png"], outputFormats: ["png"], keywords: ["compress png", "pngquant", "tinypng"], aliases: ["png optimizer"], related: ["image-compressor"] }),
  im("webp-compressor", "WebP Compressor", "Re-encode WebP images smaller.", { processor: "compress", accept: ".webp,image/webp", params: { format: "webp" }, options: [quality(70)], inputFormats: ["webp"], outputFormats: ["webp"], capabilities: ["canvas", "webp-encode"], keywords: ["compress webp"], related: ["image-compressor"] }),
  im("avif-compressor", "AVIF Compressor", "Re-encode images as small AVIF files.", { processor: "compress", params: { format: "avif" }, options: [quality(55)], outputFormats: ["avif"], keywords: ["compress avif"], related: ["image-compressor", "png-to-avif"] }),
  im("compress-image-to-size", "Compress Image to Exact Size", "Hit a target like 100 KB or 50 KB for forms and uploads.", { processor: "target-size", options: [opt.num("targetKb", "Target size", 100, { unit: "KB", min: 1 }), opt.select("format", "Save as", [["jpg", "JPG"], ["webp", "WebP"]])], outputFormats: ["jpg", "webp"], keywords: ["compress to 100kb", "compress to 50kb", "20kb", "exam form photo", "passport photo size"], aliases: ["target image size compressor", "reduce image to 100kb", "compress jpg to 50kb"], isFeatured: true, about: "Many application forms (exams, visas, job portals) demand a photo under a set size, like 50 KB. This finds the highest quality that fits by testing qualities in a binary search, and only shrinks the dimensions if quality alone can't get there.", related: ["image-compressor", "image-resizer"] }),

  // ---- editing
  im("image-resizer", "Image Resizer", "Resize images by pixels, percentage or longest side, in bulk.", {
    processor: "resize",
    options: [opt.select("mode", "Resize by", [["pixels", "Width / height"], ["percent", "Percentage"], ["longest", "Longest side"]]), opt.num("width", "Width (px)", 1200, { showIf: PX }), opt.num("height", "Height (px)", "" as unknown as number, { showIf: PX }), opt.check("keepAspect", "Keep aspect ratio", true, { showIf: PX }), opt.select("fit", "When both sizes are set", [["contain", "Fit inside"], ["cover", "Fill and crop"], ["pad", "Fit and pad"]], undefined, { showIf: PX }), opt.num("percent", "Percent", 50, { showIf: { id: "mode", is: "percent" } }), opt.num("longest", "Longest side (px)", 1024, { showIf: { id: "mode", is: "longest" } }), opt.color("background", "Pad colour", "#ffffff", { showIf: { id: "fit", is: "pad" } }), format, { ...quality(92), showIf: { id: "format", is: ["same", "jpg", "webp", "avif"] } }],
    keywords: ["resize image", "change image size", "scale photo", "dimensions"], aliases: ["bulk image resizer", "photo resizer", "picture resizer", "resize picture", "thumbnail resizer"], isFeatured: true,
    about: "Resizes with the browser's high-quality smoothing. Keep the aspect ratio and set just a width or height, or set both and choose whether to fit inside, fill and crop, or pad to exact dimensions.",
    limitations: [reencode, "Enlarging beyond the original size adds no detail: it only makes pixels bigger."],
    related: ["image-cropper", "image-compressor", "social-media-image-resizer"],
  }),
  im("image-cropper", "Image Cropper", "Crop to an exact area, a ratio like 16:9, or auto-trim borders.", {
    processor: "crop",
    options: [opt.select("mode", "Crop by", [["ratio", "Aspect ratio"], ["pixels", "Exact pixels"], ["trim", "Auto-trim borders"]]), opt.text("ratio", "Ratio", "16:9"), opt.select("position", "Keep", [["center", "Centre"], ["top", "Top"], ["bottom", "Bottom"], ["left", "Left"], ["right", "Right"]]), opt.num("x", "X", 0), opt.num("y", "Y", 0), opt.num("width", "Width", 800), opt.num("height", "Height", 600), opt.num("tolerance", "Trim tolerance", 10), format],
    keywords: ["crop image", "crop photo", "cut image", "trim"], aliases: ["photo cropper", "crop picture", "auto crop"], related: ["image-resizer", "profile-picture-cropper", "image-aspect-ratio-converter"],
  }),
  im("profile-picture-cropper", "Profile Picture Maker", "Crop a photo into a centred circle or square avatar.", { processor: "circle-crop", options: [opt.select("shape", "Shape", [["circle", "Circle (transparent PNG)"], ["square", "Square"]]), opt.num("size", "Size (px)", 512)], outputFormats: ["png"], keywords: ["avatar", "round profile picture", "circle crop", "dp maker"], aliases: ["circle crop image", "profile pic cropper"], related: ["image-cropper"] }),
  im("image-rotator", "Rotate Image", "Rotate by 90\u00b0, 180\u00b0, 270\u00b0 or any angle.", { processor: "rotate", options: [opt.num("angle", "Angle (\u00b0, clockwise)", 90), opt.select("background", "Corners (for odd angles)", [["transparent", "Transparent"], ["#ffffff", "White"], ["#000000", "Black"]]), format], keywords: ["rotate photo", "turn image", "straighten"], aliases: ["image rotator", "rotate picture"], related: ["image-flipper"] }),
  im("image-flipper", "Flip Image", "Mirror images horizontally or vertically.", { processor: "flip", options: [opt.select("direction", "Flip", [["horizontal", "Horizontally (mirror)"], ["vertical", "Vertically"], ["both", "Both"]]), format], keywords: ["mirror image", "flip photo"], aliases: ["image flipper", "mirror picture"], related: ["image-rotator"] }),
  im("image-grayscale", "Grayscale Image", "Convert photos to grayscale (luminance-weighted).", { processor: "grayscale", options: [format], keywords: ["black and white photo", "desaturate", "greyscale"], aliases: ["image grayscale converter", "greyscale converter"], related: ["image-black-and-white"] }),
  im("image-black-and-white", "Black & White (1-bit)", "Pure black-and-white with a threshold or dithering.", { processor: "threshold", options: [opt.range("threshold", "Threshold", 128, 0, 255), opt.check("dither", "Dither (Floyd\u2013Steinberg)"), format], keywords: ["threshold", "1 bit", "dither"], aliases: ["image black and white converter"], related: ["image-grayscale"] }),
  im("image-invert", "Invert Colors", "Make a negative of an image.", { processor: "invert", options: [format], keywords: ["negative", "invert image"], related: ["image-grayscale"] }),
  im("image-sepia", "Sepia Filter", "Give a photo a warm, old-print sepia tone.", { processor: "sepia", options: [format], keywords: ["vintage", "old photo"], related: ["image-grayscale"] }),
  adj("brightness", "Brightness Adjuster", "Brighten or darken an image.", -100, 100, 20, ["brighten photo", "darken image", "lighten"]),
  adj("contrast", "Contrast Adjuster", "Increase or decrease contrast.", -100, 100, 25, ["contrast"]),
  adj("saturation", "Saturation Adjuster", "Make colours more vivid or more muted.", -100, 100, 30, ["saturation", "vibrance", "vivid"]),
  adj("hue", "Hue Shifter", "Rotate every colour around the colour wheel.", -180, 180, 90, ["hue rotate", "change colour"]),
  im("image-blur", "Blur Image", "Blur a photo (Gaussian-style), for backgrounds or privacy.", { processor: "blur", options: [opt.range("radius", "Strength", 6, 1, 60), format], keywords: ["blur photo", "soften"], aliases: ["image blur tool"], related: ["image-pixelator", "image-sharpen"] }),
  im("image-sharpen", "Sharpen Image", "Sharpen soft or slightly blurry photos.", { processor: "sharpen", options: [opt.range("amount", "Strength", 60, 10, 200), format], keywords: ["sharpen photo", "unblur", "crisp"], aliases: ["image sharpening tool"], limitations: ["Sharpening boosts edges; it can't recover detail that was never captured."], related: ["image-blur"] }),
  im("image-pixelator", "Pixelate Image", "Pixelate a whole image into blocks.", { processor: "pixelate", options: [opt.range("block", "Block size", 12, 2, 100), format], keywords: ["pixelate", "mosaic", "8 bit"], related: ["image-blur"] }),
  im("image-border", "Add Border to Image", "Put a solid border of any colour around images.", { processor: "border", options: [opt.num("width", "Border width (px)", 20), opt.color("color", "Colour", "#ffffff"), format], keywords: ["frame", "border"], aliases: ["image border generator"], related: ["image-padding", "image-rounded-corners"] }),
  im("make-background-transparent", "Make Background Transparent", "Remove a white or solid-colour background and save a transparent PNG.", {
    processor: "transparent-bg",
    options: [
      opt.select("mode", "Remove", [["edges", "Only the background touching the edges (keeps white inside the subject)"], ["all", "Every pixel of that colour"]]),
      opt.text("color", "Background colour", "auto", { placeholder: "auto, or a hex colour like #ffffff" }),
      opt.range("tolerance", "Tolerance", 18, 0, 100, 1),
      opt.check("soft", "Smooth edges (no white halo)", true),
    ],
    outputFormats: ["png"],
    keywords: ["transparent background", "remove white background", "jpg to png transparent", "make png transparent", "remove background from logo", "transparent signature"],
    aliases: ["transparent png maker", "remove white background from image", "background to transparent", "logo background remover", "png transparent converter"],
    about: "Finds the background colour from the image's edges (or uses the colour you give), clears it, and saves a PNG with real transparency. By default it only removes background connected to the edges, so white eyes, text or highlights inside the subject stay. Edge pixels are softened and the background colour is lifted out of them, so there's no white halo on a dark page.",
    limitations: ["Made for solid or near-solid backgrounds: logos, signatures, icons, scans and product shots on white. A busy photo background (a street, a room) needs an AI cut-out tool, which this isn't."],
    related: ["jpg-to-png", "signature-maker", "image-padding", "png-compressor"],
  }),
  im("image-rounded-corners", "Round Image Corners", "Give images rounded corners with transparent edges.", { processor: "rounded-corners", options: [opt.num("radius", "Corner radius (px)", 40)], outputFormats: ["png"], keywords: ["rounded corners", "border radius"], related: ["image-border"] }),
  im("image-padding", "Add Padding to Image", "Add space around an image, coloured or transparent.", { processor: "pad", options: [opt.num("padding", "Padding (px)", 40), opt.color("color", "Colour", "#ffffff"), opt.check("transparent", "Transparent padding"), format], keywords: ["padding", "margin", "whitespace"], aliases: ["image canvas expander"], related: ["image-aspect-ratio-converter"] }),
  im("image-aspect-ratio-converter", "Change Aspect Ratio (Pad)", "Fit any image into 1:1, 4:5, 16:9 or 9:16 without cropping.", { processor: "aspect-pad", options: [opt.text("ratio", "Ratio", "1:1"), opt.color("color", "Background", "#ffffff"), opt.check("transparent", "Transparent"), format], keywords: ["square image", "no crop instagram", "aspect ratio"], aliases: ["image to square", "no crop"], related: ["image-cropper", "image-padding"] }),
  im("image-background-color", "Change Image Background Color", "Fill transparent backgrounds with a solid colour.", { processor: "background-color", options: [opt.color("color", "Background", "#ffffff"), format], keywords: ["transparent to white", "fill transparency"], aliases: ["image background color changer"], related: ["image-padding"] }),
  im("image-watermark", "Watermark Images", "Add a text watermark, tiled or in a corner, in bulk.", { processor: "watermark", options: [opt.text("text", "Text", "\u00a9 Your Name"), opt.select("position", "Position", [["tile", "Tiled diagonal"], ["bottom-right", "Bottom right"], ["bottom-left", "Bottom left"], ["top-right", "Top right"], ["top-left", "Top left"], ["center", "Centre"]]), opt.range("opacity", "Opacity", 40, 5, 100, 1, { unit: "%" }), opt.range("size", "Size", 5, 1, 20), opt.color("color", "Colour", "#ffffff"), format], keywords: ["watermark photo", "copyright", "protect images"], aliases: ["image watermark tool", "add watermark"], related: ["add-watermark-to-pdf", "image-text-overlay"] }),
  im("image-text-overlay", "Add Text to Image", "Put a caption on a photo, meme-style or on a bar.", { processor: "caption", options: [opt.text("text", "Text", "WHEN THE CODE WORKS FIRST TRY"), opt.select("position", "Style", [["bottom-bar", "Bar below"], ["top-bar", "Bar above"], ["top", "On image, top"], ["bottom", "On image, bottom"]]), opt.range("size", "Size", 6, 2, 15), opt.color("color", "Text colour", "#ffffff"), opt.color("background", "Bar colour", "#000000"), format], keywords: ["caption", "meme", "text on photo"], aliases: ["meme maker", "caption image"], related: ["image-watermark"] }),
  im("image-collage-maker", "Collage Maker", "Arrange several photos into a neat grid collage.", { processor: "collage", minFiles: 2, options: [opt.num("columns", "Columns", 3), opt.num("cell", "Cell size (px)", 600), opt.num("gap", "Gap (px)", 12), opt.color("background", "Background", "#ffffff"), opt.select("fit", "Fit", [["cover", "Fill cells"], ["contain", "Show whole photo"]]), opt.select("format", "Save as", [["jpg", "JPG"], ["png", "PNG"], ["webp", "WebP"]])], keywords: ["photo grid", "collage"], aliases: ["photo collage", "grid maker"], related: ["image-joiner"] }),
  im("image-joiner", "Join Images", "Stack images vertically or side by side into one.", { processor: "join", minFiles: 2, options: [opt.select("direction", "Direction", [["vertical", "Vertical (stack)"], ["horizontal", "Side by side"]]), opt.check("match", "Match widths/heights", true), opt.num("gap", "Gap (px)", 0), opt.color("background", "Background", "#ffffff"), opt.select("format", "Save as", [["png", "PNG"], ["jpg", "JPG"], ["webp", "WebP"]])], keywords: ["combine images", "merge photos", "stitch screenshots"], aliases: ["merge images", "combine photos", "image merger"], related: ["image-collage-maker", "image-splitter"] }),
  im("image-splitter", "Split Image into Grid", "Cut an image into tiles, like a 3\u00d73 Instagram grid.", { processor: "split", multiple: false, options: [opt.num("rows", "Rows", 3), opt.num("columns", "Columns", 3), format], keywords: ["instagram grid", "slice image", "tiles"], aliases: ["image slicer", "grid splitter"], related: ["image-joiner"] }),
  im("image-info", "Image Dimensions & Info", "See width, height, megapixels, aspect ratio, DPI and format.", { processor: "info", options: [], outputFormats: ["info"], keywords: ["image size", "resolution", "dpi", "how big is my image"], aliases: ["image dimension viewer", "image dpi information viewer", "image dimension checker", "image aspect ratio checker"], related: ["image-metadata-viewer", "image-resizer"] }),
  im("image-metadata-viewer", "EXIF Metadata Viewer", "Read EXIF, GPS, camera and IPTC data hidden in photos.", { processor: "metadata", multiple: false, options: [], outputFormats: ["info"], keywords: ["exif viewer", "photo metadata", "gps location photo", "camera info"], aliases: ["exif reader", "image metadata"], related: ["remove-exif-metadata"] }),
  im("remove-exif-metadata", "Remove EXIF Metadata", "Strip GPS, camera and personal data from photos before sharing.", { processor: "strip-metadata", options: [], keywords: ["remove gps from photo", "strip exif", "photo privacy"], aliases: ["exif remover", "metadata remover"], isFeatured: false, about: "JPEG and PNG files are cleaned without re-encoding: metadata segments are removed byte-for-byte, so quality stays identical. The ICC colour profile is kept so colours don't change.", related: ["image-metadata-viewer"] }),
  im("image-color-palette-extractor", "Color Palette Extractor", "Pull the main colours out of any image, with hex codes and CSS.", { processor: "palette", multiple: false, options: [opt.range("count", "Colours", 6, 2, 16)], outputFormats: ["svg", "css"], keywords: ["palette from image", "color scheme"], aliases: ["image palette extractor", "image color picker"], category: "color", related: ["dominant-color-extractor"] }),
  im("dominant-color-extractor", "Dominant Color Finder", "Find the main colour and the average colour of an image.", { processor: "dominant-color", multiple: false, options: [], keywords: ["dominant colour", "average colour"], aliases: ["image dominant color extractor"], category: "color", related: ["image-color-palette-extractor"] }),
  im("image-to-base64", "Image to Base64", "Encode an image as Base64, a data URL, CSS or an <img> tag.", { processor: "to-base64", multiple: false, options: [opt.select("output", "Output", [["dataurl", "Data URL"], ["raw", "Raw Base64"], ["css", "CSS background"], ["html", "HTML <img>"]])], keywords: ["data uri", "inline image", "base64 image"], aliases: ["image to data url", "image to css background generator"], category: "developer", related: ["base64-to-image"] }),
  family("developer", "image", "text")("base64-to-image", "Base64 to Image", "Turn a Base64 string or data URL back into an image file.", { processor: "from-base64", inputLabel: "Base64 or data: URL", keywords: ["decode base64 image"], outputFormats: ["png", "jpg", "gif", "webp"], related: ["image-to-base64"] }),
  im("favicon-generator", "Favicon Generator", "Make favicon.ico, Apple and Android icons plus the HTML snippet.", { processor: "favicon", multiple: false, options: [opt.text("name", "Site name", "My Site"), opt.color("background", "Background (Apple/maskable)", "#ffffff"), opt.color("theme", "Theme colour", "#ffffff")], outputFormats: ["ico", "png", "webmanifest"], keywords: ["favicon", "site icon", "apple touch icon", "manifest"], aliases: ["favicon package generator", "favicon maker"], category: "web", related: ["png-to-ico", "app-icon-generator"] }),
  im("app-icon-generator", "App Icon Generator", "Every iOS and Android app icon size from one image.", { processor: "app-icons", multiple: false, options: [opt.select("platform", "Platform", [["both", "iOS + Android"], ["ios", "iOS"], ["android", "Android"]]), opt.color("background", "iOS background", "#ffffff")], outputFormats: ["png"], keywords: ["ios icon", "android icon", "app store icon"], related: ["favicon-generator"] }),
  im("social-media-image-resizer", "Social Media Image Resizer", "Resize for Instagram, X, LinkedIn, YouTube, Facebook and more.", { processor: "preset", params: { sizes: SOCIAL }, options: presetOptions(SOCIAL), keywords: ["instagram size", "youtube thumbnail size", "linkedin banner size"], aliases: ["instagram resizer", "youtube thumbnail resizer"], related: ["open-graph-image-resizer", "image-resizer"] }),
  im("open-graph-image-resizer", "Open Graph Image Resizer", "Make a 1200\u00d7630 share image for links on social media.", { processor: "preset", params: { sizes: { "Open Graph (1.91:1)": [1200, 630], "X large card (2:1)": [1200, 600] } }, options: presetOptions({ "Open Graph (1.91:1)": [1200, 630], "X large card (2:1)": [1200, 600] }), keywords: ["og image", "link preview image"], category: "web", related: ["social-media-image-resizer", "open-graph-meta-generator"] }),
  im("image-contact-sheet", "Contact Sheet Generator", "A printable grid of thumbnails with file names.", { processor: "contact-sheet", options: [opt.num("columns", "Columns", 4)], outputFormats: ["jpg"], keywords: ["thumbnails", "proof sheet"], aliases: ["image contact sheet generator"], related: ["image-collage-maker"] }),
  im("image-sequence-to-gif", "Images to GIF", "Turn a sequence of images into an animated GIF.", { processor: "sequence-to-gif", minFiles: 2, options: [opt.num("delay", "Frame delay (ms)", 500), opt.num("width", "Width (px)", 600), opt.check("loop", "Loop forever", true)], outputFormats: ["gif"], keywords: ["make gif", "gif maker", "animated gif"], aliases: ["gif maker", "image sequence to gif", "create gif"], related: ["gif-frame-extractor", "video-to-gif"] }),
  im("gif-frame-extractor", "GIF Frame Extractor", "Save every frame of an animated GIF as PNG.", { processor: "gif-frames", multiple: false, accept: ".gif,image/gif", inputFormats: ["gif"], outputFormats: ["png"], params: { to: "png" }, keywords: ["gif to frames", "split gif"], aliases: ["gif to png frames", "gif frame splitter"], related: ["gif-to-jpg-frames", "gif-to-sprite-sheet"] }),
  im("gif-to-jpg-frames", "GIF to JPG Frames", "Save every frame of a GIF as JPG.", { processor: "gif-frames", multiple: false, accept: ".gif,image/gif", inputFormats: ["gif"], outputFormats: ["jpg"], params: { to: "jpg" }, keywords: ["gif frames jpg"], related: ["gif-frame-extractor"] }),
  im("gif-to-sprite-sheet", "GIF to Sprite Sheet", "Turn a GIF into a sprite sheet PNG plus ready-made CSS animation.", { processor: "gif-to-sprite", multiple: false, accept: ".gif,image/gif", inputFormats: ["gif"], outputFormats: ["png", "css"], options: [opt.num("columns", "Columns (blank = one row)", "" as unknown as number)], keywords: ["sprite sheet", "css animation"], related: ["gif-frame-extractor"] }),
];
