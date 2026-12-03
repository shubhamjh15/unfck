# Known limitations

UNFCK runs entirely in the browser. That's the point (privacy, no limits, free), and it comes with honest trade-offs. Each tool page lists its own limitations; these are the general ones.

## Memory and file size

Everything happens in the tab's memory. Practical ceilings on a typical laptop:

- PDFs: hundreds of pages are fine; rasterising (compress, to-images) very large documents can be slow.
- Images: up to ~16,000 px per side (browser canvas limits; Safari is stricter).
- Audio: the Audio Editor keeps uncompressed audio for undo, about 10 MB per stereo minute.
- Video: FFmpeg's WebAssembly build is single-threaded; HD video encodes around real time or slower, and files over ~2 GB can exceed memory.

## Formats

- Audio decoding uses the browser's own decoders: OGG doesn't open in Safari; AC-3/DTS usually don't open anywhere (use the FFmpeg-based Video to MP3 tool).
- MP3 files include standard encoder delay/padding (a few tens of milliseconds).
- PDF standard fonts cover Latin-1; the PDF Editor embeds other scripts as images, the Invoice Generator replaces unsupported characters and warns.
- RAW camera images, PSD and AI files aren't supported.

## Device features

- Screen recording isn't available on most phones and tablets.
- Mouse polling rate and refresh rate are measured through the browser, which can cap event rates.
- The ruler needs a one-time calibration for physical accuracy; browser zoom changes its scale.

## Network

- The first video tool you use downloads the FFmpeg engine (~31 MB) from jsDelivr. After that it works offline from the browser cache.
