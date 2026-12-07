import type { Guide } from "./types";

export const MEDIA_GUIDES: Record<string, Guide> = {
  "audio-converter": {
    title: "Audio Converter: MP3, WAV, M4A, OGG & FLAC",
    description: "Convert M4A, OGG, FLAC, WebM, Opus and WAV to MP3 or WAV, with bitrate, mono/stereo and sample rate. Batch, free, and nothing is uploaded.",
    intro: [
      "Convert audio between the formats people actually run into: phone voice memos (M4A), WhatsApp voice notes (OGG/Opus), lossless downloads (FLAC), screen-recording audio (WebM) and studio files (WAV). The output is MP3, which plays everywhere, or WAV, which every editor opens.",
      "Your browser decodes the audio and the file is re-encoded inside this tab. MP3s are made with a JavaScript port of LAME, the encoder behind most desktop MP3 software. Nothing is uploaded, so long recordings don't wait in a queue and private calls or interviews stay private.",
    ],
    steps: [
      "Drop one or more audio files onto the box.",
      "Choose MP3 or WAV.",
      "For MP3, pick a bitrate: 192 kbps for music, 96 kbps for voice. Optionally switch to mono or change the sample rate.",
      "Press Convert and download the files, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "Choosing the right settings",
        body: [
          {
            table: {
              columns: ["Audio", "Format and bitrate", "Size per minute"],
              rows: [
                ["Music you'll listen to", "MP3 192 kbps", "About 1.4 MB"],
                ["Music, best quality", "MP3 320 kbps", "About 2.4 MB"],
                ["Speech, lectures, podcasts", "MP3 96 kbps mono", "About 0.7 MB"],
                ["Editing in a DAW or video editor", "WAV 16-bit 44.1 kHz", "About 10 MB"],
                ["Speech-to-text software", "WAV mono 16 kHz", "About 1.9 MB"],
              ],
            },
          },
          "Mono puts the whole bitrate into one channel, so speech sounds clearer at a low bitrate like 96 kbps. (For WAV, mono halves the file size.) A higher bitrate can't restore quality that a source file never had: converting a 128 kbps file at 320 kbps only makes it bigger.",
        ],
      },
      {
        h: "Which formats can you open?",
        body: [
          "Anything your browser can decode: MP3, WAV, M4A/AAC, OGG Vorbis, Opus, FLAC and WebM in Chrome, Edge and Firefox. Safari can't decode some OGG files. To take the sound out of a video file (MP4, MOV), use Extract Audio from Video.",
        ],
      },
    ],
    faq: [
      { q: "Does converting audio lose quality?", a: "Converting to WAV doesn't lose anything. Converting to MP3 is lossy, but at 192 kbps or more it isn't audible for normal listening. Converting one lossy format to another (M4A to MP3) loses a little, so use a high bitrate." },
      { q: "Can I convert YouTube or other online audio?", a: "No. The converter works on audio files on your device; it doesn't download from websites. Only convert audio you have the rights to." },
      { q: "Are song titles and cover art kept?", a: "No. Tags such as title, artist and album art aren't copied to the new file. Music apps like Apple Music or the free Mp3tag can add them back." },
      { q: "Is there a file size or length limit?", a: "No set limit. Hour-long recordings work; the ceiling is your device's memory, since the decoded audio is held in memory while converting." },
      { q: "How do I convert a WhatsApp voice note to MP3?", a: "Save the voice note (an .opus or .ogg file) to your device, drop it here and choose MP3 at 96 kbps mono. Voice notes are speech, so that's plenty." },
    ],
  },

  "wav-to-mp3": {
    title: "WAV to MP3 Converter: Up to 320 kbps, Free",
    description: "Convert WAV to MP3 at 128 to 320 kbps and cut file size by up to 90%. Batch convert, no limits, and your audio never leaves your device.",
    intro: [
      "WAV files are uncompressed: about 10 MB for every minute of CD-quality stereo. Converting to MP3 makes them small enough to email, upload or keep on a phone, while sounding the same to almost every listener.",
      "Encoding uses a JavaScript port of LAME, the reference MP3 encoder, running inside your browser. Your recordings are never uploaded, there's no queue, and there's no limit on file length or the number of files.",
    ],
    steps: [
      "Drop your WAV files onto the box. Several at once is fine.",
      "Choose a bitrate. 192 kbps is the default; 320 kbps for masters you care about; 96 kbps mono for voice.",
      "Press Convert and download the MP3s, or all of them as a ZIP.",
    ],
    sections: [
      {
        h: "How much smaller will it be?",
        body: [
          {
            table: {
              columns: ["Output", "Size per minute", "vs 16-bit stereo WAV"],
              rows: [
                ["WAV, 16-bit, 44.1 kHz stereo", "About 10.6 MB", "-"],
                ["MP3 320 kbps", "About 2.4 MB", "About 4.4× smaller"],
                ["MP3 192 kbps", "About 1.4 MB", "About 7× smaller"],
                ["MP3 128 kbps", "About 0.96 MB", "About 11× smaller"],
                ["MP3 96 kbps mono", "About 0.7 MB", "About 15× smaller"],
              ],
            },
          },
          "24-bit or 96 kHz studio WAVs shrink even more, because the MP3 is resampled to a standard rate unless you pick one.",
        ],
      },
      {
        h: "Is 320 kbps worth it?",
        body: [
          "In blind listening tests most people can't tell a well-encoded 192 kbps MP3 from the WAV on normal headphones. 320 kbps is the maximum MP3 allows and gives headroom for critical listening, DJ sets and files you'll process again. For speech, anything above 128 kbps is wasted.",
          "Keep the WAV if you'll edit the audio further: each MP3 encode loses a little, and losses add up over generations. Convert to MP3 as the last step.",
        ],
      },
      {
        h: "Other ways to convert",
        body: [
          {
            list: [
              "Apple Music (Mac) or iTunes (Windows): Settings → Files → Import Settings → MP3 Encoder, then select the songs and File → Convert → Create MP3 Version.",
              "Audacity (free, Windows/Mac/Linux): open the WAV, then File → Export → Export as MP3.",
              "iPhone and Android: there's no built-in converter. Use this page in your browser.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I convert WAV to MP3 without losing quality?", a: "MP3 is always lossy, but at 256–320 kbps the loss is inaudible to almost everyone. If you need truly lossless and smaller, FLAC is the format for that." },
      { q: "Is there a size limit?", a: "No. The file isn't uploaded, so there's no server limit; very long recordings depend on your device's memory." },
      { q: "Will my metadata be kept?", a: "WAV files rarely carry tags, and none are copied. Add title, artist and artwork afterwards in a music app such as Apple Music or the free Mp3tag." },
      { q: "Can I convert many WAV files at once?", a: "Yes. Drop them all and download the MP3s together as a ZIP." },
      { q: "Mono or stereo?", a: "Keep stereo for music. For voice recordings choose mono: both channels usually carry the same sound, so mono spends the whole bitrate on one clean channel." },
      { q: "Can I convert other formats to MP3 the same way?", a: "Yes. FLAC to MP3, M4A to MP3 and OGG to MP3 work the same way, on your device. If the result is too quiet, run it through the Audio Normalizer, which raises the loudest peak to a target level without clipping." },
    ],
  },

  "video-compressor": {
    title: "Video Compressor: Shrink MP4 to Any Size, Free",
    description: "Compress MP4, MOV and other videos by quality, or to an exact size like 10 MB for Discord or 25 MB for email. Free, no watermark, no upload.",
    intro: [
      "Compress a video in two ways: choose a quality level, or type a target size in MB and let the tool calculate the exact bitrate needed to land under it. That's what you want for Discord's 10 MB limit, a 25 MB email attachment or an upload form with a hard cap.",
      "The video is re-encoded as H.264 MP4, which plays on every phone, browser and TV, by FFmpeg running inside this tab. It never leaves your device and there's no watermark. The trade-off is speed: browsers run FFmpeg on a single thread, so expect roughly real time or slower for HD video.",
    ],
    steps: [
      "Drop your video onto the box. MP4, MOV, MKV, WebM and AVI work.",
      "Choose Quality, or choose Target file size and type the limit in MB.",
      "Optionally lower Max resolution. Going from 1080p to 720p is the single biggest saving.",
      "Press Compress, wait for the progress bar, and download the MP4.",
    ],
    sections: [
      {
        h: "Quality or target size?",
        body: [
          {
            table: {
              columns: ["Setting", "How it works", "Use it when"],
              rows: [
                ["Quality: High", "CRF 24: visually close to the original", "Archiving or re-sharing at good quality"],
                ["Quality: Balanced (default)", "CRF 28: clearly smaller, fine on phones", "Most sharing"],
                ["Quality: Small / Smallest", "CRF 32 / 36: much smaller, softer detail", "Size matters more than detail"],
                ["Target file size", "Bitrate = target size ÷ duration, minus audio", "A platform has a hard MB limit"],
              ],
            },
          },
          "As a rule of thumb for H.264, raising CRF by 6 roughly halves the file size. In target-size mode, the size you can reach depends on length: 10 MB is plenty for a 30-second clip at 720p, but not enough for a 10-minute video at any watchable quality, and the tool tells you the minimum that would work.",
        ],
      },
      {
        h: "Size limits worth knowing",
        body: [
          {
            table: {
              columns: ["Where", "Limit"],
              rows: [
                ["Discord, free account", "10 MB per file"],
                ["Gmail and Outlook.com attachments", "About 25 MB / 20 MB"],
                ["WhatsApp, sent as a video", "Large videos are compressed by WhatsApp itself; send as a document to keep quality"],
              ],
              caption: "Limits change; check the platform if you're close to the edge.",
            },
          },
        ],
      },
      {
        h: "Compressing on iPhone, Android and Mac",
        body: [
          {
            list: [
              "iPhone: there's no compressor in iOS. To record smaller videos in future, set Settings → Camera → Record Video to 1080p at 30 fps instead of 4K.",
              "Android: some gallery apps offer Resize or Export at a lower resolution. This page works in Chrome on Android too, but long videos are slow on a phone.",
              "Mac: QuickTime Player → File → Export As → 1080p or 720p is a quick, free option.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I compress a video without losing quality?", a: "Not to a smaller size in any meaningful way: compression always removes some detail. At High quality (CRF 24) the difference is hard to see on a phone or laptop screen." },
      { q: "Why is it slower than desktop apps?", a: "FFmpeg runs as WebAssembly on a single CPU thread in the browser, without your graphics card's video encoder. In exchange, your video is never uploaded." },
      { q: "Is there a file size limit?", a: "There's no upload limit, because nothing is uploaded. Videos over about 2 GB can exceed what a browser tab is allowed to hold in memory." },
      { q: "Does it add a watermark?", a: "No. There's no watermark, no sign-up and no limit on how many videos you compress." },
      { q: "How do I get a video under 10 MB for Discord?", a: "Choose Target file size, type 9.5 to leave a margin, and set Max resolution to 720p for clips longer than about a minute. Removing audio saves a little more if the clip doesn't need sound." },
      { q: "What else makes a video smaller without hurting quality?", a: "Cut what you don't need first: the Video Trimmer removes the start and end, the Video Resizer drops a 4K clip to 1080p or 720p, and Mute Video removes the audio track without re-encoding. A shorter, smaller clip needs far less compression to hit a size limit." },
    ],
  },

  "video-converter": {
    title: "Video Converter: MP4, MOV, WebM, MKV & AVI",
    description: "Convert videos to MP4, MOV, WebM, MKV or AVI in your browser, with quality and resolution settings. Free, no watermark, nothing uploaded.",
    intro: [
      "Convert a video into the format a device, editor or website needs. MP4 with H.264 is the safe choice that plays everywhere; WebM suits web pages; MOV suits Apple editing apps; MKV and AVI are there for older players and specific software.",
      "Conversion runs with FFmpeg inside your browser, so the video isn't uploaded and the result has no watermark. You can convert several files in one go; expect HD video to take about as long as it plays, or longer, because the browser uses a single CPU thread.",
    ],
    steps: [
      "Drop one or more videos onto the box.",
      "Choose the output format. If you're not sure, choose MP4.",
      "Set quality and, optionally, a lower max resolution to make files smaller.",
      "Press Convert and download.",
    ],
    sections: [
      {
        h: "Which format to choose",
        body: [
          {
            table: {
              columns: ["Format", "Inside", "Best for"],
              rows: [
                ["MP4", "H.264 video, AAC audio", "Everything: phones, TVs, browsers, social media, editors"],
                ["WebM", "VP8 video, Vorbis audio", "Embedding on web pages"],
                ["MOV", "H.264 video, AAC audio", "Final Cut Pro, iMovie and other Apple workflows"],
                ["MKV", "H.264 video, AAC audio", "Media players such as VLC and Plex"],
                ["AVI", "MPEG-4 Part 2 video", "Old players and software that need AVI"],
              ],
            },
          },
          "Converting re-encodes the video, so choose a High quality setting if you'll edit the result. To only make a file smaller in the same format, use the Video Compressor.",
        ],
      },
    ],
    faq: [
      { q: "How do I convert a video to MP3?", a: "Use Extract Audio from Video or Video to MP3. They save only the soundtrack." },
      { q: "Does converting reduce quality?", a: "Each re-encode loses a little detail. At the High setting it's hard to see; at Small it's noticeable on large screens." },
      { q: "Is there a watermark or time limit?", a: "No watermark, no sign-up and no time limit. Very large files (over about 2 GB) can run out of browser memory." },
      { q: "Can I convert videos from YouTube or other sites?", a: "No. The converter works on files on your device; it doesn't download videos from websites." },
      { q: "Why won't my video open?", a: "The video uses a codec the browser build of FFmpeg doesn't include, or the file is damaged. Try playing it in VLC; if it plays there, re-saving it from another app usually works." },
    ],
  },

  "extract-audio-from-video": {
    title: "Extract Audio From Video: MP4 to MP3 or WAV",
    description: "Save the soundtrack of an MP4, MOV or WebM video as MP3 or WAV. Choose bitrate, mono or stereo. Free, no sign-up, the video stays on your device.",
    intro: [
      "Pull the sound out of a video and save it as an MP3 or WAV: a lecture to listen to on a walk, a voice-over to re-use, the music from your own clip, or a recording to send to transcription software.",
      "Your browser decodes the video's audio track and the MP3 is encoded inside this tab. The video itself isn't uploaded, which matters for meeting recordings and personal clips, and there's no length limit beyond your device's memory.",
    ],
    steps: [
      "Drop your video onto the box. MP4, MOV, M4V, WebM and 3GP files work.",
      "Choose MP3 (small, plays everywhere) or WAV (lossless, for editing).",
      "For MP3, pick a bitrate: 192 kbps for music, 96 kbps mono for speech.",
      "Press Convert and download the audio.",
    ],
    sections: [
      {
        h: "Other ways to get audio from a video",
        body: [
          {
            list: [
              "iPhone: iOS has no built-in way to save only the audio. AirDrop the video to a Mac, or use this page in Safari with the video from Files or Photos.",
              "Android: some gallery apps can't do it either; this page works in Chrome.",
              "CapCut and Canva: both can separate audio inside a project, but exporting audio on its own is limited. This page gives you a plain MP3 or WAV file.",
              "Mac: QuickTime Player → File → Export As → Audio Only saves an M4A.",
            ],
          },
        ],
      },
      {
        h: "MP3 or WAV?",
        body: [
          "Choose MP3 to listen, share or upload: a one-hour lecture at 96 kbps mono is about 43 MB. Choose WAV to edit in Audacity, Premiere or DaVinci Resolve, or to feed speech-to-text software, which prefers uncompressed audio.",
        ],
      },
    ],
    faq: [
      { q: "Can I extract audio from a YouTube link?", a: "No. This tool works on video files on your device and doesn't download from websites. Only extract audio you have the rights to use." },
      { q: "Does extracting audio reduce quality?", a: "WAV keeps the decoded audio exactly. MP3 is re-encoded; at 192 kbps or above it sounds the same as the original for normal listening." },
      { q: "How long can the video be?", a: "There's no set limit. Hour-long recordings work on a laptop; the audio is decoded into memory, so very long videos may be slow on a phone." },
      { q: "Can I extract just part of the audio?", a: "Extract the whole track, then cut the part you want with the MP3 Cutter." },
      { q: "Why does my file fail to open?", a: "Some videos use an audio codec your browser can't decode, such as AC-3 in certain MKV and MOV files. Converting the video to MP4 first with the Video Converter usually fixes it." },
    ],
  },

  "docx-to-pdf": {
    title: "Word to PDF: Convert DOCX to PDF in Browser",
    description: "Turn a Word .docx into a PDF without Word installed. Headings, lists, tables and images are kept. Free, no sign-up, and your document stays private.",
    intro: [
      "Convert a Word document to PDF on any device, even without Microsoft Word. The document is read in your browser and laid out on A4 or US Letter pages, with headings, lists, tables, bold and italic text, links and images kept. Pages break between paragraphs and table rows, not through them.",
      "Your document is never uploaded, which matters for CVs, contracts and coursework. One honest limitation: the PDF pages are high-resolution images of the laid-out document, so text in the PDF can't be selected or searched. If you need selectable text, the free options below do that.",
    ],
    steps: [
      "Drop your .docx file onto the box.",
      "Choose A4 or US Letter and the margins.",
      "Press Convert and download the PDF. Check it before sending, especially if the document has a complex layout.",
    ],
    sections: [
      {
        h: "Best way to convert, depending on what you have",
        body: [
          {
            table: {
              columns: ["You have", "Do this", "Selectable text"],
              rows: [
                ["Microsoft Word (Windows or Mac)", "File → Save As (or Export) → PDF", "Yes, exact layout"],
                ["A Google account", "Upload to Google Drive, open in Docs, File → Download → PDF", "Yes"],
                ["LibreOffice (free)", "File → Export as PDF", "Yes"],
                ["Word on iPhone or Android", "Share or ⋯ → Export → PDF", "Yes"],
                ["None of these, or a private document", "This page", "No, pages are images"],
              ],
            },
          },
        ],
      },
      {
        h: "What's kept and what's simplified",
        body: [
          {
            list: [
              "Kept: headings, paragraphs, bold, italic, underline, bulleted and numbered lists, tables, images and links.",
              "Simplified: text boxes, multi-column layouts, headers and footers, page numbers and exact fonts. The content is reflowed with clean typography rather than copying Word's exact page layout.",
              "Not supported: old .doc files (Word 97–2003). Open them in Word, Google Docs or LibreOffice and save as .docx first.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Why can't I select text in the PDF?", a: "Browser-only conversion draws each page as an image to get consistent layout everywhere. For selectable, searchable text, use Word's Save as PDF, Google Docs or LibreOffice." },
      { q: "Will my PDF look exactly like the Word document?", a: "Simple documents look very close. Complex layouts with text boxes, columns or headers are simplified. Word itself gives an exact copy if you have it." },
      { q: "Is it safe to convert a CV or contract here?", a: "Yes. The file is read and converted in your browser and never uploaded." },
      { q: "Can I convert a PDF back to Word?", a: "Not reliably in a browser. PDF to Text extracts the text, which you can paste into a new document." },
      { q: "How do I convert Word to PDF on my phone?", a: "In the Word app, use Share or Export → PDF. Without the app, open this page in your phone's browser and choose the file." },
      { q: "What if I need the text, or need to go the other way?", a: "Word to Text pulls the plain text out of a .docx, Markdown to Word builds an editable .docx from Markdown, and Compress PDF shrinks the finished PDF if it's too large to email." },
    ],
  },
};
