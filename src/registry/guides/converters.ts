import type { Guide } from "./types";

/** Size of uncompressed PCM per minute, for the tables below (decimal MB). */
// 44.1 kHz × 16-bit × 2 ch = 10.6 MB/min; 48 kHz × 24-bit × 2 ch = 17.3 MB/min; MP3 192 kbps = 1.44 MB/min.

export const CONVERTER_GUIDES: Record<string, Guide> = {
  "ogg-to-mp3": {
    title: "OGG to MP3: Convert Telegram & Game Audio",
    description: "Convert OGG Vorbis and Opus files, like Telegram voice messages and game sounds, to MP3 that plays everywhere. Batch convert in your browser.",
    intro: [
      "OGG is a container most often holding Vorbis or Opus audio. You'll meet it in Telegram voice messages, game sound effects and music (Unity, Godot and many indie games use it), Linux desktop audio, and recordings from some open-source apps. It sounds good at small sizes, but plenty of players, car stereos and editors still won't open it.",
      "This converter decodes the OGG file with your browser's own decoder and re-encodes it as MP3 with the LAME encoder, entirely on your device. Drop several files to convert a batch. Chrome, Edge and Firefox decode both Vorbis and Opus reliably; Safari's OGG support is recent and can fail on some files.",
    ],
    steps: [
      "Drop one or more .ogg or .oga files.",
      "Pick the MP3 quality: 192 kbps for music, 96–128 kbps for voice messages.",
      "Optionally switch to mono for speech, or change the sample rate.",
      "Download the MP3s, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "Choosing a bitrate for OGG sources",
        body: [
          "OGG files are already lossy, so the MP3 can't be better than the original, only close to it. Match the bitrate to what the file contains:",
          {
            table: {
              columns: ["Source", "Suggested MP3 setting", "Size per minute"],
              rows: [
                ["Telegram voice message (low-bitrate Opus)", "96 kbps mono", "0.72 MB"],
                ["Podcast or audiobook in OGG", "128 kbps", "0.96 MB"],
                ["Game music or soundtrack", "192 kbps", "1.44 MB"],
                ["High-quality Vorbis (q8–q10)", "256–320 kbps", "1.9–2.4 MB"],
              ],
            },
          },
          "Going higher than the source never adds quality; it only makes the file bigger. A low-bitrate voice note converted at 320 kbps sounds exactly like one at 96 kbps.",
        ],
      },
      {
        h: "OGG, Opus and Vorbis explained",
        body: [
          "OGG is the box; Vorbis and Opus are what's inside. Vorbis is the older music codec. Opus is newer and excellent for speech and at low bitrates, which is why chat apps use it. WhatsApp voice notes are Opus too, but saved as .opus files: use Opus to MP3 for those. Both decode fine in Chrome, Edge and Firefox.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a Telegram voice message to MP3?", a: "Save the voice message from Telegram Desktop (right-click → Save As) to get the .ogg file, then drop it here and choose 96 kbps mono. On a phone, share the file to your Files app first." },
      { q: "Can I convert Spotify OGG files?", a: "No. Spotify's offline files are encrypted for its app, and no browser can decode them. This works with ordinary, unencrypted OGG files." },
      { q: "Why won't my OGG file open on iPhone?", a: "iOS added OGG support only recently and it's patchy. Convert it here in Chrome or Firefox on a computer, or try another browser on the phone." },
      { q: "Should I convert to WAV instead?", a: "Choose OGG to WAV if you'll edit the audio in a program like Audacity or a DAW: WAV avoids a second round of lossy compression while you work. For listening and sharing, MP3 is better." },
      { q: "Are the title and artist tags kept?", a: "No, tags and cover art aren't copied. Add them back with a tag editor such as Mp3tag." },
    ],
  },

  "ogg-to-wav": {
    title: "OGG to WAV Converter: For Editing & Game Audio",
    description: "Convert OGG Vorbis or Opus to uncompressed WAV for editing, game engines and samplers. 16, 24 or 32-bit float, any sample rate. Runs in your browser.",
    intro: [
      "Convert OGG files to WAV when you need to edit them. Editors, DAWs, samplers and many game-engine import pipelines prefer uncompressed PCM, and editing an OGG directly means it gets lossily compressed again on export. WAV keeps the decoded audio exactly as is.",
      "Choose 16-bit for CD-style audio, 24-bit for further production work, or 32-bit float if you'll apply heavy processing. You can also convert to mono or resample to 48 kHz for video or 44.1 kHz for music. Decoding and encoding happen in your browser; nothing is uploaded.",
    ],
    steps: [
      "Drop one or more .ogg files.",
      "Choose the bit depth: 16-bit for most uses, 24-bit or 32-bit float for production.",
      "Set the sample rate to match your project if needed, such as 48 kHz for video.",
      "Download the WAV files.",
    ],
    sections: [
      {
        h: "What changes when OGG becomes WAV",
        body: [
          "The sound doesn't change at all: WAV stores the decoded audio exactly. The file gets far bigger, because WAV is uncompressed.",
          {
            table: {
              columns: ["One minute of stereo audio", "Size"],
              rows: [
                ["OGG Vorbis (~160 kbps)", "About 1.2 MB"],
                ["WAV 16-bit, 44.1 kHz", "10.6 MB"],
                ["WAV 24-bit, 48 kHz", "17.3 MB"],
                ["WAV 32-bit float, 44.1 kHz", "21.2 MB"],
              ],
            },
          },
          "Converting to WAV can't restore detail the OGG encoder removed, so a higher bit depth won't make it sound better. It only gives you headroom for processing without adding rounding noise.",
        ],
      },
      {
        h: "Settings for common destinations",
        body: [
          {
            list: [
              "Audacity, GarageBand, Reaper and other DAWs: 24-bit at the project's sample rate.",
              "Video editing (Premiere, DaVinci Resolve, Final Cut): 48 kHz, 24-bit.",
              "Game engines: Unity and Godot import OGG directly, so convert only if your pipeline or middleware requires WAV. Use 16-bit 44.1 or 48 kHz.",
              "Hardware samplers and old software: 16-bit, 44.1 kHz, and mono for one-shot samples.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Will WAV sound better than the OGG?", a: "No. It sounds identical, because it holds the same decoded audio. WAV just avoids further loss when you edit and re-export." },
      { q: "Which bit depth should I choose?", a: "16-bit for listening or simple edits, 24-bit for production, and 32-bit float if you'll apply heavy effects or gain changes." },
      { q: "Can I convert the WAV to MP3 afterwards?", a: "Yes, with WAV to MP3. But if MP3 is all you need, convert straight from OGG to MP3 to save a step." },
      { q: "Why is the WAV file so big?", a: "WAV is uncompressed: about 10.6 MB per minute for CD-quality stereo, compared with about 1.2 MB for a typical OGG." },
      { q: "Can I trim the audio too?", a: "Use the Audio Editor to cut, fade and trim, then export WAV or MP3." },
    ],
  },

  "m4a-to-mp3": {
    title: "M4A to MP3: Convert iPhone Audio & Voice Memos",
    description: "Convert M4A files, such as iPhone Voice Memos, iTunes purchases and AAC recordings, to MP3 for any player or upload form. Batch, private, in-browser.",
    intro: [
      "M4A is Apple's usual audio file: iPhone Voice Memos, iTunes Store purchases and GarageBand exports are all M4A, usually holding AAC audio. It sounds great but isn't accepted everywhere: some car stereos, older MP3 players, web forms and podcast hosts still want MP3.",
      "This converter decodes the M4A with your browser and encodes MP3 with LAME, all on your device, so private recordings like interviews, lectures and voice memos never leave it. Drop a whole folder's worth at once.",
    ],
    steps: [
      "Drop your .m4a files (from Voice Memos, iTunes or anywhere else).",
      "Choose the MP3 quality: 128 kbps for voice, 192–256 kbps for music.",
      "Download the MP3s, individually or as a ZIP.",
    ],
    sections: [
      {
        h: "Picking the right MP3 quality",
        body: [
          {
            table: {
              columns: ["Your M4A", "Typical source quality", "MP3 setting"],
              rows: [
                ["iPhone Voice Memo", "Compressed AAC, mono", "96 kbps, mono"],
                ["Lecture or interview recording", "AAC 64–128 kbps", "128 kbps"],
                ["iTunes Store purchase", "AAC 256 kbps", "256 or 320 kbps"],
                ["GarageBand or Logic export", "AAC 256 kbps or lossless", "320 kbps"],
              ],
            },
          },
          "AAC is more efficient than MP3, so an MP3 needs a slightly higher bitrate to sound as good as the AAC it came from. That's why the table suggests 256–320 kbps for music bought at 256 kbps.",
        ],
      },
      {
        h: "Getting M4A files off an iPhone",
        body: [
          {
            list: [
              "Voice Memos: open the memo → ⋯ → Share → Save to Files (or AirDrop it to a Mac).",
              "On a Mac, Voice Memos appear in the Voice Memos app; drag one to the desktop to get the .m4a.",
              "On Windows, use iCloud for Windows, or email the memo to yourself.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I convert Apple Music songs?", a: "No. Songs downloaded through an Apple Music subscription are DRM-protected, and browsers can't decode them. iTunes Store purchases are DRM-free and convert fine." },
      { q: "Is M4A the same as MP4?", a: "Same container family. M4A is an MP4 file that holds only audio. To get the sound from an MP4 video, use MP4 to MP3." },
      { q: "Will converting lose quality?", a: "Going from one lossy format to another loses a little. At 192 kbps or higher, it's inaudible for almost everyone." },
      { q: "Do I need MP3 at all?", a: "Not always. M4A plays on every iPhone, Mac, Android phone and modern browser. Convert when a specific device, website or app rejects it." },
      { q: "Can I convert to WAV instead?", a: "Yes, use M4A to WAV if you're editing the audio or a program needs uncompressed files." },
    ],
  },

  "m4a-to-wav": {
    title: "M4A to WAV Converter: iPhone Audio for Editing",
    description: "Convert M4A (AAC) to uncompressed WAV for editors, transcription tools and DAWs. Choose bit depth, sample rate and mono. Nothing leaves your device.",
    intro: [
      "Many editors, transcription services and older programs open WAV but not M4A. Converting an iPhone recording or AAC file to WAV makes it universally editable, and avoids another round of lossy compression each time you export.",
      "Choose 16-bit for transcription and simple edits, 24-bit for music production, mono for speech, and 16 kHz if a speech-recognition tool asks for it. Everything is processed in your browser.",
    ],
    steps: [
      "Drop the .m4a files.",
      "Choose bit depth, channels and sample rate, or leave them as they are.",
      "Download the WAVs.",
    ],
    sections: [
      {
        h: "Settings for common uses",
        body: [
          {
            table: {
              columns: ["Use", "Settings"],
              rows: [
                ["Transcription and speech-to-text", "16-bit, mono, 16 kHz"],
                ["Podcast editing", "24-bit, keep sample rate"],
                ["Video editing", "24-bit, 48 kHz"],
                ["Music production / DAW", "24-bit or 32-bit float, project sample rate"],
                ["Old software and hardware", "16-bit, 44.1 kHz"],
              ],
            },
          },
          "Many speech-recognition tools are trained on 16 kHz mono audio, so converting to that format first can make files smaller to upload without hurting accuracy. Check your tool's documentation for its preferred format.",
        ],
      },
      {
        h: "Why the WAV is so much bigger",
        body: [
          "A 10-minute iPhone voice memo of a few megabytes becomes roughly 106 MB as 16-bit 44.1 kHz stereo WAV, or about 19 MB as 16-bit 16 kHz mono. WAV stores every sample uncompressed. That's the point for editing, but it's wasteful for sharing; send the M4A, or an MP3, to people who only need to listen.",
        ],
      },
    ],
    faq: [
      { q: "Does converting to WAV improve quality?", a: "No. It preserves the quality the M4A already has, so further editing doesn't add more loss." },
      { q: "Can I convert Apple Music downloads?", a: "No. Those are DRM-protected and can't be decoded outside Apple's apps. Your own recordings and iTunes Store purchases work." },
      { q: "Can I cut the recording first?", a: "Yes. The Audio Editor trims, fades and exports WAV directly." },
      { q: "What about M4A to MP3?", a: "Use M4A to MP3 when you just need a smaller, widely playable file." },
      { q: "Can I extract audio from an iPhone video instead?", a: "Yes, Extract Audio from Video takes the sound from MOV or MP4 files." },
    ],
  },

  "flac-to-mp3": {
    title: "FLAC to MP3 Converter: Shrink Lossless Music",
    description: "Convert FLAC to MP3 at up to 320 kbps to fit lossless albums on a phone or play them on any device. Batch convert whole albums in your browser.",
    intro: [
      "FLAC is lossless: it keeps every bit of a CD or studio master, which is ideal for archiving but takes a lot of space, and many car stereos, older players and some apps don't support it. Converting to MP3 cuts the size by roughly 70–85% while staying audibly transparent at high bitrates.",
      "Drop a whole album at once and download the MP3s as a ZIP. Keep your FLAC files as the master copy: you can always make new MP3s from FLAC, but never the other way round.",
    ],
    steps: [
      "Drop the .flac files, such as a whole album.",
      "Choose 320 kbps for the best quality or 192 kbps to save space.",
      "Download the MP3s as a ZIP.",
    ],
    sections: [
      {
        h: "How much space you'll save",
        body: [
          {
            table: {
              columns: ["Format", "4-minute song", "60-minute album"],
              rows: [
                ["WAV (CD quality)", "42 MB", "635 MB"],
                ["FLAC (CD quality)", "about 20–30 MB", "about 300–450 MB"],
                ["MP3 320 kbps", "9.6 MB", "144 MB"],
                ["MP3 192 kbps", "5.8 MB", "86 MB"],
              ],
            },
          },
          "FLAC size varies with the music: quiet acoustic recordings compress better than dense rock. Hi-res FLAC (24-bit/96 kHz) can be three times bigger again.",
        ],
      },
      {
        h: "320 or 192 kbps?",
        body: [
          "In blind listening tests, most people can't tell well-encoded 192 kbps MP3 from the original on most music. 320 kbps is the safe choice for good headphones and hi-fi, and it's still a fraction of the FLAC size. For a phone with limited storage, 192 kbps is a sensible default. Hi-res FLAC is converted down to MP3's sample rates; that's expected, as MP3 can't carry 24-bit/96 kHz.",
        ],
      },
    ],
    faq: [
      { q: "Will the album art and track names be kept?", a: "No, tags and cover art aren't copied yet. A tag editor like Mp3tag or MusicBrainz Picard can re-tag a whole album in a minute." },
      { q: "Should I delete the FLAC files afterwards?", a: "Keep them if you can. FLAC is your lossless master; MP3s can be recreated from it at any bitrate, but MP3 can't be turned back into lossless." },
      { q: "Can I convert to WAV instead?", a: "Yes, FLAC to WAV decodes to uncompressed audio for programs that don't read FLAC." },
      { q: "Is there a file size limit?", a: "No limit from us. Each file is decoded in memory, which needs about 10 MB per minute of CD-quality audio, so normal albums convert without trouble." },
      { q: "How do I make a ringtone or clip from a FLAC song?", a: "Open the FLAC in the MP3 Cutter, set the start and end, add a short fade, and save just that part as an MP3." },
      { q: "Does Apple Music or iTunes play FLAC?", a: "iPhones play FLAC in the Files app, but the Music app doesn't import it. Convert to MP3 to add an album to your Music library." },
    ],
  },

  "flac-to-wav": {
    title: "FLAC to WAV Converter: Lossless to PCM",
    description: "Decode FLAC to uncompressed WAV with no quality loss, for DJ software, samplers, CD burning and editors. Keep or change bit depth and sample rate.",
    intro: [
      "FLAC and WAV hold exactly the same audio. FLAC is just compressed, losslessly, like a ZIP for sound. Converting FLAC to WAV is a perfect, bit-for-bit decode when you keep the original bit depth and sample rate, so it's the right move whenever software accepts WAV but not FLAC.",
      "That's common with older DJ software, hardware samplers, CD-burning tools, some video editors and certain broadcast systems. Pick 16-bit to match CD audio, 24-bit to keep hi-res masters intact, and leave the sample rate as is unless your destination needs something specific.",
    ],
    steps: [
      "Drop the .flac files.",
      "Choose the bit depth: 16-bit for CD-quality sources, 24-bit for hi-res.",
      "Leave the sample rate on Keep original unless your software requires another.",
      "Download the WAV files.",
    ],
    sections: [
      {
        h: "Keeping it truly lossless",
        body: [
          {
            list: [
              "Match the bit depth to the source: a 16-bit CD rip → 16-bit WAV; a 24-bit hi-res file → 24-bit WAV. Choosing 16-bit for a 24-bit source reduces its resolution.",
              "Keep the original sample rate. Resampling (for example 96 kHz → 44.1 kHz) changes the data, though usually inaudibly.",
              "WAV files are 1.5–2× the FLAC size. A 400 MB album in FLAC becomes about 635 MB of WAV.",
            ],
          },
        ],
      },
      {
        h: "When you need 44.1 or 48 kHz",
        body: [
          "Audio CDs must be 16-bit, 44.1 kHz stereo, so set both when burning a CD from hi-res FLAC. Video projects normally run at 48 kHz, so set that for anything going into Premiere, Resolve or Final Cut. DJ software and samplers usually accept either; check the manual for its maximum supported rate.",
        ],
      },
    ],
    faq: [
      { q: "Is FLAC to WAV lossless?", a: "Yes, when you keep the source's bit depth and sample rate. The WAV contains exactly the same samples as the FLAC." },
      { q: "Why convert if FLAC is smaller?", a: "Only for compatibility: some software, hardware and CD-burning tools read WAV but not FLAC." },
      { q: "Are tags kept?", a: "No. WAV has limited tag support anyway, and tags and artwork aren't copied. Keep the FLAC as your tagged master copy." },
      { q: "Can I make MP3s instead?", a: "Yes, FLAC to MP3 gives files about a fifth of the size for phones and players." },
      { q: "Can I trim tracks or even out their volume before burning a CD?", a: "Yes. The Audio Editor trims and fades, and the Audio Normalizer raises each track so its loudest peak hits the same level without clipping. Whatever you use, the final files for an audio CD must be 16-bit, 44.1 kHz stereo." },
      { q: "Can I convert WAV back to FLAC?", a: "Not with this site yet. Desktop tools like the official FLAC encoder, foobar2000 or Audacity can, losslessly." },
    ],
  },

  "png-to-jpg": {
    title: "PNG to JPG Converter: Smaller Photos, No Upload",
    description: "Convert PNG to JPG to shrink photos and screenshots for email, forms and websites. Adjustable quality, batch convert; transparency becomes white.",
    intro: [
      "PNG is lossless, which makes photos saved as PNG huge. A 12-megapixel photo can easily be 15–25 MB as PNG and 3–5 MB as a high-quality JPG. Converting to JPG is the quickest way to get under an upload limit or make a page load faster, and it's the format every form, printer and photo service accepts.",
      "Quality is adjustable, with 90% as the default. Transparent areas are filled with white, since JPG can't store transparency. The image is re-encoded in your browser, which also strips EXIF data such as camera details and GPS location, a privacy win for photos you'll share.",
    ],
    steps: [
      "Drop one or more PNG files.",
      "Set the quality: 85–90% for photos, 95% for images with text.",
      "Download the JPGs, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "When JPG is the wrong choice",
        body: [
          "JPG is built for photos. It blurs sharp edges, so screenshots, diagrams, logos and text get fuzzy halos, especially at lower quality. Convert those only if you must, at 95%, or keep them as PNG and shrink them with the PNG Compressor instead.",
          {
            table: {
              columns: ["Image", "Best format"],
              rows: [
                ["Photo", "JPG (or WebP for websites)"],
                ["Screenshot with text", "PNG, or JPG at 95% if a form requires it"],
                ["Logo or icon with transparency", "PNG or SVG; JPG loses the transparency"],
                ["Image for a modern website", "WebP or AVIF: smaller than JPG at the same quality"],
              ],
            },
          },
        ],
      },
      {
        h: "Quality settings",
        body: [
          {
            list: [
              "90% (default): visually identical to the original for almost all photos.",
              "75–85%: noticeably smaller files, fine for web and email.",
              "95–100%: for text, fine detail or files that will be edited again. 100% is much bigger than 95% for very little gain.",
            ],
          },
          "To hit an exact limit, like “under 200 KB”, use Compress Image to Exact Size, which finds the right quality for you.",
        ],
      },
    ],
    faq: [
      { q: "Why did the transparent background turn white?", a: "JPG has no transparency, so transparent pixels have to become a colour, and white is the standard choice. Keep the image as PNG, or convert to WebP, if you need transparency." },
      { q: "How do I convert PNG to JPG on Windows or Mac without a website?", a: "On Windows, open it in Paint and use File → Save as → JPEG. On a Mac, open it in Preview and use File → Export → JPEG. This page is faster for many files at once." },
      { q: "Does converting reduce quality?", a: "Slightly, because JPG is lossy, but at 90% the difference is invisible in photos. Screenshots and text show it first." },
      { q: "Can I convert JPG back to PNG?", a: "Yes, with JPG to PNG, but it won't restore detail JPG removed. It only stops further loss." },
      { q: "Is there a limit on how many files I can convert?", a: "No. Files are converted one after another on your device; for very large batches, convert in groups of a few hundred." },
    ],
  },

  "png-to-webp": {
    title: "PNG to WebP Converter: Smaller, Keeps Transparency",
    description: "Convert PNG to WebP for much smaller web images that keep transparency. Adjustable quality, batch convert, nothing uploaded. Supported by every modern browser.",
    intro: [
      "WebP is the practical upgrade for PNGs on websites: it keeps transparency like PNG, while photos and gradients come out far smaller, often a fraction of the PNG size. Every current browser supports WebP, as do WordPress, Shopify and most CMSs and image CDNs.",
      "Set the quality (90% by default) and convert as many files as you like. The conversion runs in your browser, so it's safe for unreleased designs and client work.",
    ],
    steps: [
      "Drop your PNG files.",
      "Set the quality: 80–90% for photos and illustrations, higher for sharp UI and text.",
      "Download the WebP files.",
    ],
    sections: [
      {
        h: "Where WebP helps most",
        body: [
          {
            table: {
              columns: ["PNG content", "Gain from WebP"],
              rows: [
                ["Photos saved as PNG", "Huge: often 80–90% smaller"],
                ["Product shots with transparent backgrounds", "Large, and transparency is kept"],
                ["Illustrations and gradients", "Large"],
                ["Flat icons, simple logos, pixel art", "Small; an SVG or optimised PNG may be just as good"],
              ],
            },
          },
          "Smaller images load faster and improve Largest Contentful Paint, one of Google's Core Web Vitals, so converting your largest images is often the single biggest page-speed win.",
        ],
      },
      {
        h: "Using WebP on a website",
        body: [
          "Serve WebP directly; all current browsers support it. If you must support very old browsers, use a fallback:",
          { code: '<picture>\n  <source srcset="hero.webp" type="image/webp">\n  <img src="hero.png" alt="…" width="1200" height="630">\n</picture>' },
          "Keep the original PNGs as masters. Some places still don't take WebP, including some email clients, older Office versions and many print services.",
        ],
      },
    ],
    faq: [
      { q: "Does WebP keep transparency?", a: "Yes. Transparent and semi-transparent areas are preserved, unlike when converting to JPG." },
      { q: "Is WebP better than AVIF?", a: "AVIF is usually smaller still, but encodes slower. WebP is faster to create and universally supported; AVIF is the next step for maximum savings. Try PNG to AVIF and compare." },
      { q: "Can I open WebP files on Windows and Mac?", a: "Yes. Windows 10 and 11 Photos and macOS Preview open WebP. To convert back for an app that doesn't, use WebP to PNG." },
      { q: "Will it work for social media uploads?", a: "Most platforms accept WebP, but some convert or reject it. For uploads, JPG and PNG remain the safest." },
      { q: "Are EXIF data and colour profiles kept?", a: "EXIF data is removed during re-encoding, which is usually what you want for web images." },
    ],
  },

  "png-to-avif": {
    title: "PNG to AVIF Converter: The Smallest Web Images",
    description: "Convert PNG to AVIF, the most efficient image format browsers support: much smaller than PNG, JPG or WebP, with transparency kept. Batch, in your browser.",
    intro: [
      "AVIF is the most efficient image format in wide use. At similar visual quality it's typically smaller than WebP, and much smaller than JPG or PNG, while keeping transparency and handling gradients without banding. Chrome, Edge, Firefox and Safari (16.4 and later) all support it.",
      "The default quality is 60%, which looks much better than the number suggests, because AVIF's quality scale isn't comparable to JPG's. Where your browser has no built-in AVIF encoder, a WebAssembly encoder runs instead; it's slower on very large images, so give big batches a moment.",
    ],
    steps: [
      "Drop the PNG files.",
      "Start at quality 60%; raise it for sharp text or fine detail.",
      "Download the AVIF files.",
    ],
    sections: [
      {
        h: "AVIF, WebP or JPG?",
        body: [
          {
            table: {
              columns: ["", "AVIF", "WebP", "JPG"],
              rows: [
                ["File size at similar quality", "Smallest", "Small", "Largest of the three"],
                ["Transparency", "Yes", "Yes", "No"],
                ["Encoding speed", "Slow", "Fast", "Fast"],
                ["Browser support", "All current browsers", "All current browsers", "Universal"],
                ["Outside browsers (email, Office, print)", "Limited", "Partial", "Universal"],
              ],
            },
          },
          "A sensible web setup: AVIF first, WebP as a fallback, then JPG or PNG for the oldest browsers, using a <picture> element. Keep the original PNG as your master copy.",
        ],
      },
      {
        h: "Getting the quality right",
        body: [
          {
            list: [
              "50–65%: photos and hero images; the best size savings with no visible difference for most viewers.",
              "70–80%: illustrations, screenshots and anything with text.",
              "Above 85%: rarely worth it; files grow quickly.",
              "Check the result at 100% zoom on a sharp-edged area before converting a whole set.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Why is quality 60 the default when JPG uses 90?", a: "The scales aren't comparable. AVIF at 60 typically looks similar to JPG at around 85–90 while being much smaller." },
      { q: "Why is AVIF encoding slow?", a: "AVIF is computationally heavy by design: that's how it gets so small. Large photos can take several seconds each, especially with the WebAssembly encoder." },
      { q: "Can I open AVIF files on my computer?", a: "Recent macOS versions open AVIF, and Windows 11 Photos does with the free AV1 Video Extension from the Microsoft Store. To convert back for an older app, use AVIF to PNG or AVIF to JPG." },
      { q: "Does it work on WordPress?", a: "WordPress supports uploading AVIF from version 6.5 if your server's image library supports it. Otherwise serve AVIF through an image CDN or plugin." },
      { q: "Is transparency kept?", a: "Yes. AVIF supports full alpha transparency, like PNG and WebP." },
    ],
  },

  "mov-to-mp4": {
    title: "MOV to MP4: iPhone Video That Plays Anywhere",
    description: "Convert MOV (iPhone and QuickTime video) to H.264 MP4 that plays on Windows, Android, TVs and every editor. Choose quality and resolution. No upload.",
    intro: [
      "iPhones and QuickTime save video as MOV, often using the HEVC (H.265) codec. That plays fine on Apple devices, but Windows needs a paid add-on for HEVC, many Android phones and TVs struggle with it, and some upload forms reject .mov outright. Converting to MP4 with H.264 video and AAC audio gives a file that plays practically everywhere.",
      "The conversion runs in your browser with FFmpeg compiled to WebAssembly, so personal videos are never uploaded. Choose the quality and, if you like, a lower resolution such as 1080p or 720p to shrink 4K clips at the same time.",
    ],
    steps: [
      "Drop the .mov file.",
      "Choose the quality: Balanced suits most videos.",
      "Optionally set a maximum resolution, such as 1080p for sharing.",
      "Wait for the conversion, then download the MP4.",
    ],
    sections: [
      {
        h: "Why MOV files cause trouble",
        body: [
          {
            table: {
              columns: ["Where", "MOV with HEVC", "MP4 with H.264"],
              rows: [
                ["iPhone, iPad, Mac", "Plays", "Plays"],
                ["Windows 10/11", "Needs the paid HEVC Video Extensions", "Plays"],
                ["Android, smart TVs", "Varies by device", "Plays"],
                ["Web upload forms", "Often rejected", "Accepted"],
                ["Older editors", "Often can't import", "Imports"],
              ],
            },
          },
          "You can avoid the problem at the source: on iPhone, Settings → Camera → Formats → Most Compatible records H.264 instead of HEVC. Files get bigger, but they play everywhere.",
        ],
      },
      {
        h: "How long it takes",
        body: [
          "The in-browser encoder is single-threaded, so expect roughly real-time or slower for HD: a 1-minute 1080p clip can take a minute or two, and 4K much longer. For long videos, choosing 1080p or 720p speeds things up considerably. Desktop tools such as HandBrake are faster for large batches.",
          "If the MOV already contains H.264 (common for QuickTime screen recordings and older iPhones), a desktop remux with `ffmpeg -i in.mov -c copy out.mp4` changes the container in seconds without re-encoding.",
        ],
      },
    ],
    faq: [
      { q: "Will I lose quality?", a: "Re-encoding always changes the video slightly, but on High or Balanced the difference isn't visible in normal viewing." },
      { q: "Can I make the file smaller too?", a: "Yes: pick Small quality or a lower resolution. To hit an exact size like 10 MB, use the Video Compressor's target-size mode." },
      { q: "Can I convert several MOV files at once?", a: "Yes, drop several; they're converted one after another." },
      { q: "How do I get just the audio?", a: "Use MOV to MP3, or Extract Audio from Video for other formats." },
      { q: "Why is the MP4 bigger than the MOV?", a: "HEVC, which iPhones use by default, is about twice as efficient as H.264. To keep the size down, choose Small quality or 1080p; the result will still play everywhere." },
    ],
  },

  "webm-to-mp4": {
    title: "WebM to MP4 Converter: Screen Recordings & Clips",
    description: "Convert WebM, from screen recorders, browser downloads and web clips, to H.264 MP4 for iPhone, editors and social media. In-browser, private, no watermark.",
    intro: [
      "WebM is the web's open video format, using VP8 or VP9 (sometimes AV1) video with Opus or Vorbis audio. It's what browser-based screen recorders, many web downloads and the MediaRecorder API produce. Plenty of tools still can't open it, including many video editors, older iPhones and some social-media uploaders.",
      "Converting to MP4 with H.264 and AAC fixes that. The conversion runs on your device with FFmpeg compiled to WebAssembly, with no upload and no watermark.",
    ],
    steps: [
      "Drop the .webm file.",
      "Choose the quality, and a maximum resolution if you want it smaller.",
      "Download the MP4 when the conversion finishes.",
    ],
    sections: [
      {
        h: "Screen recordings: settings that work",
        body: [
          {
            list: [
              "Use High quality for recordings with small text, like code, spreadsheets or UI demos. Text is the first thing to blur.",
              "Keep the original resolution for software tutorials; scaling 1440p down to 720p makes small text unreadable.",
              "Browser recordings can have a variable frame rate, which some editors dislike. Converting to MP4 usually solves import problems in Premiere and similar apps.",
            ],
          },
        ],
      },
      {
        h: "WebM or MP4?",
        body: [
          {
            table: {
              columns: ["", "WebM", "MP4 (H.264)"],
              rows: [
                ["Websites", "Good, all modern browsers", "Good, all browsers"],
                ["iPhone and Mac apps", "Limited", "Native"],
                ["Video editors", "Varies", "Universal"],
                ["Social media uploads", "Some reject it", "Accepted everywhere"],
                ["Size at same quality", "Often smaller (VP9, AV1)", "Slightly larger"],
              ],
            },
          },
          "Keep WebM for embedding on your own site if it works for you; convert to MP4 for editing, sharing and uploading.",
        ],
      },
    ],
    faq: [
      { q: "Why is the conversion slow?", a: "Video encoding is heavy, and the in-browser engine uses a single thread. Expect roughly real-time or slower for HD; lowering the resolution speeds it up." },
      { q: "Can I convert MP4 to WebM instead?", a: "Yes, with MP4 to WebM." },
      { q: "How do I turn a screen recording into a GIF?", a: "Use Video to GIF on the WebM or the converted MP4; trim it to a few seconds first for a reasonable file size." },
      { q: "How do I get only the audio?", a: "Use WebM to MP3." },
      { q: "Is there a watermark or time limit?", a: "No watermark and no time limit; only your device's memory limits very large files (roughly 2 GB and up)." },
    ],
  },

  "mov-to-mp3": {
    title: "MOV to MP3: Extract Audio from iPhone Video",
    description: "Pull the soundtrack out of a MOV video, from an iPhone or QuickTime, as an MP3. Pick 96 to 320 kbps; the video is never uploaded.",
    intro: [
      "Got a concert clip, interview, lecture or voice recording that was filmed as a video? This takes the audio track out of the MOV file and saves it as MP3, ready for a music player, podcast editor or transcription tool. The video itself is discarded, so the MP3 is a fraction of the size.",
      "The audio is decoded by your browser and encoded with LAME on your device. Your video never leaves it, which matters for interviews and private recordings.",
    ],
    steps: [
      "Drop the .mov file.",
      "Choose the MP3 quality: 128 kbps for speech, 192–256 kbps for music.",
      "Switch to mono for single-microphone speech recordings to halve the size.",
      "Download the MP3.",
    ],
    sections: [
      {
        h: "Quality for different recordings",
        body: [
          {
            table: {
              columns: ["Recording", "Setting", "1 hour of audio"],
              rows: [
                ["Lecture, interview, meeting", "96–128 kbps, mono", "43–58 MB"],
                ["Podcast-style conversation", "128 kbps", "58 MB"],
                ["Concert or music clip", "192–256 kbps, stereo", "86–115 MB"],
              ],
            },
          },
          "iPhone video audio is AAC at a modest bitrate, so settings above 256 kbps add size without adding quality.",
        ],
      },
      {
        h: "Using the MP3 for transcription",
        body: [
          "Most transcription services accept MP3. A mono 96–128 kbps file uploads quickly and transcribes just as accurately as the full video. To remove silence or cut to the part you need first, open the MP3 in the Audio Editor.",
        ],
      },
    ],
    faq: [
      { q: "Can I get WAV instead of MP3?", a: "Yes, Extract Audio from Video saves WAV as well, which is better for editing." },
      { q: "Does it work with MP4 videos too?", a: "This page is set up for MOV; use MP4 to MP3 for MP4 files. Both work the same way." },
      { q: "Why does the browser say the file can't be decoded?", a: "Very rarely, a MOV uses an audio codec the browser can't decode, such as some professional camera formats. Video to MP3 (FFmpeg) decodes with FFmpeg instead and handles more formats." },
      { q: "Is the video uploaded anywhere?", a: "No. The file is read and converted entirely in your browser." },
      { q: "Can I convert a long recording?", a: "Yes. Decoding needs about 10 MB of memory per minute of stereo audio, so hour-long files work on most computers." },
    ],
  },
};
