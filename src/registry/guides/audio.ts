import type { Guide } from "./types";

export const AUDIO_GUIDES: Record<string, Guide> = {
  "mp3-cutter": {
    title: "MP3 Cutter Online, Free: Cut Songs & Make Ringtones",
    description: "Cut any MP3, WAV, M4A or FLAC by start and end time, add fade in and fade out, and save as MP3 up to 320 kbps. Free, and your song is never uploaded.",
    intro: [
      "Drop a song or recording, type where the clip should start and end, and download just that part. Add a fade in or fade out so it doesn't start or stop abruptly, which is what makes a ringtone or a clip for a video sound finished.",
      "The file never leaves your device: your browser decodes the audio, cuts it in memory and encodes the result with the LAME MP3 encoder inside this tab. There's no upload wait, so even a long recording is ready in seconds, and there's no file size cap beyond your device's memory.",
    ],
    steps: [
      "Drop your audio file onto the box, or choose it. MP3, WAV, M4A/AAC, FLAC, OGG, Opus and WebM all work in Chrome, Edge and Firefox.",
      "Type the start time, for example 0:45. Leave it at 0:00 to start from the beginning.",
      "Type the end time, for example 1:15, or leave it empty to keep everything to the end.",
      "Optionally set a fade in and fade out (0.5 to 3 seconds sounds natural), and choose MP3 quality or WAV.",
      "Press the button and download your clip.",
    ],
    sections: [
      {
        h: "Time formats you can type",
        body: [
          {
            table: {
              columns: ["You type", "Means"],
              rows: [
                ["90", "90 seconds (1:30)"],
                ["1:30", "1 minute 30 seconds"],
                ["1:30.5", "1 minute 30.5 seconds"],
                ["1:02:03", "1 hour 2 minutes 3 seconds"],
                ["(empty end)", "To the end of the file"],
              ],
            },
          },
          "To find the exact moment to cut, play the song in any player and note the time, or use the Audio Editor to cut by dragging on the waveform.",
        ],
      },
      {
        h: "Making a ringtone",
        body: [
          "A ringtone works best at 20 to 30 seconds, starting on the hook or chorus, with a 1 to 2 second fade out so it loops cleanly.",
          {
            list: [
              "Android: cut the clip as MP3, copy it to your phone (the Ringtones or Notifications folder, or anywhere and pick it from the file browser), then choose it in Settings → Sound → Phone ringtone.",
              "iPhone: iOS ringtones must be an .m4r file of 40 seconds or less, which this tool doesn't make. Cut your clip here, then turn it into a ringtone with GarageBand on the iPhone (Share → Ringtone), or convert it to M4R on a computer and sync it with Finder or iTunes.",
            ],
          },
        ],
      },
      {
        h: "Quality and file size",
        body: [
          "Cutting re-encodes the clip, so pick the output quality to match the source. 192 kbps is the default and indistinguishable from the original for most listeners. Choose 320 kbps for a high-quality source, or WAV for a lossless copy to edit further. Encoding a 128 kbps file at 320 kbps makes it bigger, not better.",
          {
            table: {
              columns: ["Output", "Size per minute"],
              rows: [
                ["MP3 96 kbps (voice)", "About 0.7 MB"],
                ["MP3 128 kbps", "About 0.96 MB"],
                ["MP3 192 kbps (default)", "About 1.44 MB"],
                ["MP3 320 kbps", "About 2.4 MB"],
                ["WAV, 44.1 kHz stereo", "About 10.6 MB"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Can I cut an MP3 from a YouTube link?", a: "No. The cutter works on audio files on your device; it doesn't download from YouTube or other sites. Only cut audio you have the rights to use." },
      { q: "Can I cut and join MP3 files?", a: "Cut each clip here, then combine them in order with the Audio Joiner. Both run in your browser." },
      { q: "Is the cut lossless?", a: "Not for MP3 output: the audio is decoded and encoded again, as in most online cutters. At 192 or 320 kbps the difference isn't audible for normal listening. Choose WAV output if you need a lossless clip." },
      { q: "Can I cut a song on my phone?", a: "Yes. The page works in mobile Chrome, Firefox and Safari. MP3, M4A, WAV and FLAC work everywhere; OGG support in iPhone Safari is recent and can fail, so convert OGG files to MP3 first if they won't open." },
      { q: "How do I cut out the middle of a song?", a: "This tool keeps one continuous part. To remove a section from the middle, use the Audio Editor, or cut the two parts you want to keep here and join them with the Audio Joiner." },
    ],
  },
};
