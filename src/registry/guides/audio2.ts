import type { Guide } from "./types";

const LOCAL = "Audio is decoded by your browser and encoded in this tab (LAME for MP3), so recordings are never uploaded.";
const FORMATS = "Input formats depend on your browser: MP3, WAV, AAC/M4A, OGG/Opus and FLAC work in current Chrome, Edge and Firefox.";

export const AUDIO_GUIDES_2: Record<string, Guide> = {
  "audio-cutter": {
    title: "Audio Cutter: Trim Audio by Start and End Time",
    description: "Cut any audio file (MP3, WAV, M4A, OGG, FLAC) to a start and end time, add fades, and save as MP3 or WAV. Precise to the millisecond, no upload.",
    intro: [
      "Type a start and an end time (like 0:45 and 1:30) and download only that part, as MP3 or WAV. Add a fade in or fade out of a few seconds so the clip doesn't start or stop abruptly. Times accept decimals, so `1:02.5` is 1 minute 2.5 seconds.",
      LOCAL,
    ],
    steps: ["Drop the audio file.", "Enter start and end times (empty end means to the end).", "Optional: add fades and choose MP3 or WAV.", "Download."],
    sections: [
      {
        h: "Finding the right times",
        body: [
          {
            list: [
              "Play the file in any player and note the times where you want to cut.",
              "If you'd rather see the waveform and drag handles, the Audio Editor lets you cut visually.",
              "Cutting a song for a ringtone or status? 0.5 s fade in and 1–2 s fade out sounds natural.",
            ],
          },
        ],
      },
      {
        h: "MP3 or WAV?",
        body: [
          {
            table: {
              columns: ["", "MP3", "WAV"],
              rows: [
                ["Size per minute", "≈1.4 MB at 192 kbps", "≈10 MB (CD quality)"],
                ["Quality", "Lossy, transparent at 192 kbps+", "Lossless"],
                ["Use for", "Sharing, phones, ringtones", "Further editing, podcasts, music production"],
              ],
            },
          },
          "If you'll edit the clip again later, save as WAV so quality isn't lost twice.",
        ],
      },
    ],
    faq: [
      { q: "Can I cut out the middle and keep both ends?", a: "Cut the two parts separately, then join them with the Audio Joiner." },
      { q: "Can I cut audio from a video?", a: "Extract it first with Extract Audio from Video, or cut the video itself with the Video Trimmer." },
      { q: "Is there a size limit?", a: "No fixed limit, but very long WAV files can use a lot of browser memory." },
    ],
  },

  "audio-joiner": {
    title: "Audio Joiner: Merge MP3, WAV and M4A Into One",
    description: "Join several audio files into one MP3 or WAV in your chosen order, with optional silence or fades between tracks. Mixed sample rates and mono/stereo handled.",
    intro: [
      "Drop two or more audio files, arrange them with the arrows, and download one combined file. Different formats, sample rates and mono or stereo files are matched automatically, so a phone voice memo, a WAV intro and an MP3 song join without trouble.",
      "Add seconds of silence between tracks, or a fade: each track fades out and the next fades in. The tracks play one after another rather than overlapping, so it's a smooth handover, not a DJ-style overlap. " + LOCAL,
    ],
    steps: ["Drop the files.", "Put them in order.", "Optional: set a gap or fade.", "Download the joined file."],
    sections: [
      {
        h: "Gap or fade?",
        body: [
          {
            table: {
              columns: ["Content", "Setting"],
              rows: [
                ["Podcast segments, voice notes", "0.5–1 s gap"],
                ["Music mix, party playlist", "2–4 s fade"],
                ["Audiobook chapters", "1–2 s gap"],
                ["Gapless album tracks", "No gap, no fade"],
              ],
            },
          },
          "Tracks recorded at different volumes will jump in loudness. Even them out first with the Audio Normalizer.",
        ],
      },
    ],
    faq: [
      { q: "Can I join WhatsApp voice notes?", a: "Yes, WhatsApp's Opus files work in Chrome, Edge and Firefox. Convert with OGG to MP3 first if one won't open." },
      { q: "How many files can I join?", a: "As many as your device's memory allows; dozens are fine." },
      { q: "Can I trim them first?", a: "Use the Audio Cutter on each, then join." },
    ],
  },

  "volume-booster": {
    title: "Volume Booster: Make Audio Louder (or Quieter)",
    description: "Increase or decrease audio volume by decibels, or normalize the peak so it's as loud as possible without clipping. What dB means, and how not to distort.",
    intro: [
      "Two ways to change the volume. Change by dB raises or lowers everything by a fixed amount. Normalize peak scales the file so its loudest moment lands exactly at your target, such as −1 dBFS, which makes it as loud as it can be without distortion.",
      LOCAL,
    ],
    steps: ["Drop the audio.", "Choose \"Change by dB\" or \"Normalize peak\".", "Set the amount or target.", "Download MP3 or WAV."],
    sections: [
      {
        h: "What decibels mean in practice",
        body: [
          {
            table: {
              columns: ["Change", "Effect"],
              rows: [
                ["+3 dB", "Noticeably louder"],
                ["+6 dB", "Double the signal level"],
                ["+10 dB", "Roughly twice as loud to your ear"],
                ["−6 dB", "Half the signal level"],
              ],
            },
          },
          "0 dBFS is the digital ceiling. Push a signal past it and the waveform is chopped flat (clipping), which sounds harsh and crackly. Normalize mode can never clip, which is why it's the safer way to make a quiet recording louder.",
        ],
      },
      {
        h: "When boosting isn't enough",
        body: [
          "If a recording has a few loud spikes (a laugh, a cough) and everything else is quiet, peak normalization can only raise it until the spike hits the ceiling. Trim or lower the spikes in the Audio Editor first. Check the peak and RMS levels before and after with Audio Info & Loudness.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a quiet voice recording louder?", a: "Use Normalize peak at −1 dB. If it's still quiet, a spike is limiting it; edit that part out first." },
      { q: "Can I make video louder?", a: "Extract the audio, boost it here, then put it back with Add Audio to Video." },
      { q: "What's the difference from the Audio Normalizer?", a: "The Audio Normalizer only does peak normalization; this tool also changes volume by a fixed amount." },
    ],
  },

  "audio-normalizer": {
    title: "Audio Normalizer: Peak Normalize Without Clipping",
    description: "Normalize audio so its loudest peak hits a target like −1 dBFS: louder recordings with no distortion and natural dynamics. Peak vs loudness (LUFS) explained.",
    intro: [
      "Drop audio files and each is scaled so its loudest sample sits exactly at the target level (−1 dBFS by default). Quiet recordings become usable, and since everything is scaled by the same amount, the natural difference between soft and loud parts stays.",
      LOCAL,
    ],
    steps: ["Drop one or more files.", "Set the target peak (−1 dB is a safe default).", "Download."],
    sections: [
      {
        h: "Peak normalization vs loudness normalization",
        body: [
          {
            table: {
              columns: ["", "Peak (this tool)", "Loudness (LUFS)"],
              rows: [
                ["Matches", "The single loudest sample", "Average perceived loudness"],
                ["Changes dynamics?", "No", "No, but may need limiting"],
                ["Used by", "Editors, quick fixes", "Spotify, YouTube and broadcasters"],
              ],
            },
          },
          "Two files peak-normalized to −1 dB can still sound different in loudness, because one may be dense and the other sparse. Streaming services turn tracks up or down to a loudness target instead; Spotify's default is around −14 LUFS.",
        ],
      },
      {
        h: "Why −1 dB and not 0?",
        body: [
          "Converting to MP3 or AAC can push peaks slightly above where they were (so-called inter-sample peaks). A 1 dB margin keeps encoded files from clipping.",
        ],
      },
    ],
    faq: [
      { q: "Will normalizing fix a distorted recording?", a: "No. If it already clipped when recorded, normalizing just makes the distortion louder." },
      { q: "Can I check levels first?", a: "Audio Info & Loudness shows the peak, RMS and clipped samples." },
      { q: "Can I make it louder than normalizing allows?", a: "That needs compression or limiting. The Volume Booster can raise it further, but peaks will clip." },
    ],
  },

  "audio-speed-changer": {
    title: "Audio Speed Changer: Nightcore & Slowed Edits",
    description: "Speed up or slow down audio from 0.25× to 4×, pitch rising and falling like tape. The effect behind nightcore and slowed edits, with exact semitone figures.",
    intro: [
      "Set a speed and download the audio played faster or slower. Pitch changes with speed, the way a record or tape behaves. At 1.25× everything is shorter and higher; at 0.8× it's longer and deeper. That's exactly the sound of nightcore and \"slowed\" edits.",
      LOCAL,
    ],
    steps: ["Drop the audio.", "Set the speed.", "Download MP3 or WAV."],
    sections: [
      {
        h: "Speed and pitch",
        body: [
          {
            table: {
              columns: ["Speed", "Pitch change", "Typical use"],
              rows: [
                ["0.8×", "≈ 3.9 semitones lower", "Slowed edits"],
                ["0.85×", "≈ 2.8 semitones lower", "Mellow, dreamy versions"],
                ["1.25×", "≈ 3.9 semitones higher", "Nightcore"],
                ["2×", "One octave higher", "Chipmunk effect"],
                ["0.5×", "One octave lower", "Deep, slow voice"],
              ],
            },
          },
          "Pitch shift in semitones = 12 × log₂(speed).",
        ],
      },
      {
        h: "Need the pitch to stay the same?",
        body: [
          "This tool doesn't time-stretch. To speed up a lecture or podcast without the chipmunk effect, use your player's playback-speed setting, or, if it's a video, the Video Speed Changer, which keeps pitch natural.",
        ],
      },
    ],
    faq: [
      { q: "How do I make a slowed + reverb edit?", a: "Slow it to about 0.8× here, then add reverb in a dedicated audio app." },
      { q: "Can I reverse it too?", a: "Use Reverse Audio." },
      { q: "Will the length change?", a: "Yes. At 2× a 4-minute song becomes 2 minutes." },
    ],
  },

  "reverse-audio": {
    title: "Reverse Audio: Play Any Sound Backwards",
    description: "Reverse an audio file sample by sample and save as MP3 or WAV. For voice fun, reverse-reverb effects, backmasking checks and sound design.",
    intro: [
      "Drop audio and download it played end to start, sample by sample. Speech turns into an eerie alien language, cymbals swell instead of decay, and pianos breathe in.",
      LOCAL,
    ],
    steps: ["Drop the audio.", "Choose MP3 or WAV.", "Download."],
    sections: [
      {
        h: "Things to try",
        body: [
          {
            list: [
              "Reverse reverb: reverse a sound, add reverb in an editor, reverse it back. You get a ghostly swell into the note, a classic production trick.",
              "Backmasking checks: listen for hidden messages in songs (spoiler: usually there are none).",
              "Games and riddles: record a word with the Voice Recorder, reverse it, and have friends guess it.",
            ],
          },
          "To reverse a video and its sound together, use Reverse Video.",
        ],
      },
    ],
    faq: [
      { q: "Does reversing reduce quality?", a: "Not as WAV. As MP3 it's re-encoded at the bitrate you choose." },
      { q: "Can I reverse only part of a song?", a: "Cut the part with the Audio Cutter first." },
      { q: "Can I change the speed too?", a: "Use the Audio Speed Changer afterwards." },
    ],
  },

  "remove-silence-from-audio": {
    title: "Remove Silence From Audio: Trim Dead Air",
    description: "Automatically trim silent parts at the start and end of recordings, with an adjustable threshold. Clean up voice memos, podcast clips and samples.",
    intro: [
      "Drop recordings and the silence at the beginning and end is cut automatically. Anything quieter than the threshold (−50 dB by default) counts as silence, and 50 ms is left on each side so the first and last syllables aren't clipped.",
      "Pauses in the middle are kept, so speech still sounds natural. " + LOCAL,
    ],
    steps: ["Drop the recordings.", "Adjust the threshold if needed.", "Download."],
    sections: [
      {
        h: "Setting the threshold",
        body: [
          {
            table: {
              columns: ["Recording", "Threshold"],
              rows: [
                ["Quiet room, good mic", "−50 to −60 dB"],
                ["Phone recording with background hiss", "−40 to −45 dB"],
                ["Noisy environment", "−30 to −35 dB"],
              ],
            },
          },
          "If too little is trimmed, raise the threshold (towards −30). If the start of speech gets cut, lower it (towards −60). Hiss and hum keep the level above \"silence\"; Remove Hum & Rumble cleans low-frequency noise first.",
        ],
      },
    ],
    faq: [
      { q: "Does it remove pauses inside the recording?", a: "No, only at the start and end. Cut internal pauses with the Audio Editor." },
      { q: "Can I process many files at once?", a: "Yes, drop them together." },
      { q: "Will it change the volume?", a: "No. To even out volume, use the Audio Normalizer." },
    ],
  },

  "audio-fade": {
    title: "Fade In / Fade Out Audio: Smooth Starts and Ends",
    description: "Add a fade in and fade out to any song or recording, in seconds. Equal-power curves sound smoother than linear ramps. MP3 or WAV, no upload.",
    intro: [
      "Set fade-in and fade-out lengths in seconds and download the audio with smooth edges. The fades use equal-power curves, which sound more natural to the ear than a straight volume ramp.",
      LOCAL,
    ],
    steps: ["Drop the audio.", "Set the fade-in and fade-out seconds (0 to skip one).", "Download."],
    sections: [
      {
        h: "Good fade lengths",
        body: [
          {
            table: {
              columns: ["Use", "Fade in", "Fade out"],
              rows: [
                ["Ringtone or status clip", "0.5 s", "1–2 s"],
                ["Background music for a video", "1–2 s", "3–5 s"],
                ["Song ending for a playlist", "0", "5–8 s"],
                ["Podcast intro music", "0–1 s", "2–3 s under the voice"],
              ],
            },
          },
          "To cut and fade in one step, the Audio Cutter and MP3 Cutter have fade options too.",
        ],
      },
    ],
    faq: [
      { q: "Can I fade only the end?", a: "Yes, set fade in to 0." },
      { q: "Can I add a fade to video audio?", a: "Extract the audio, fade it here, then use Add Audio to Video." },
      { q: "Can I blend two songs together?", a: "The Audio Joiner can fade one song out and the next in. Overlapping two songs so they play at the same time (a DJ-style crossfade) needs a multitrack editor such as Audacity." },
    ],
  },

  "remove-hum-from-audio": {
    title: "Remove Hum & Rumble: High-Pass Filter Online",
    description: "Clean mains hum, wind, handling noise and AC rumble from recordings with a 12 dB/octave high-pass filter. Which cutoff to use for voice and music.",
    intro: [
      "Set a cutoff frequency and everything below it is filtered out with a 12 dB-per-octave high-pass filter. That removes low rumble most recordings don't need: mains hum, wind buffeting, desk bumps, traffic and air-conditioning drone.",
      LOCAL,
    ],
    steps: ["Drop the recording.", "Set the cutoff (80 Hz is safe for voice).", "Download and listen."],
    sections: [
      {
        h: "Choosing the cutoff",
        body: [
          {
            table: {
              columns: ["Material", "Cutoff"],
              rows: [
                ["Speech, podcasts, voice notes", "80–100 Hz"],
                ["Female or higher voices", "up to 120 Hz"],
                ["Music with bass", "30–50 Hz (rumble only)"],
                ["Outdoor recordings with wind", "100–150 Hz"],
              ],
            },
          },
          "Mains hum sits at 50 Hz in India, Europe and most of Asia, and 60 Hz in the Americas. An 80 Hz cutoff removes the fundamental well.",
        ],
      },
      {
        h: "Limits",
        body: [
          "Hum often has harmonics at 100, 150 and 200 Hz and above, which a high-pass filter can't remove without thinning the voice. If a buzz remains, it's those harmonics. Fixing them needs notch filtering in a full editor. After filtering, bring the level back up with the Audio Normalizer.",
        ],
      },
    ],
    faq: [
      { q: "Will this remove background hiss?", a: "No. Hiss is high-frequency; this removes low frequencies." },
      { q: "Will my voice sound thin?", a: "Not below about 100 Hz. Push the cutoff higher and voices lose warmth." },
      { q: "Can I check the result's level?", a: "Use Audio Info & Loudness." },
    ],
  },

  "audio-info": {
    title: "Audio Info & Loudness: Peak, RMS, Clipping",
    description: "Check an audio file's duration, sample rate, channels, bitrate, peak and RMS loudness in dBFS, and how many samples clip. Measured from the decoded audio.",
    intro: [
      "Drop an audio file to measure it: exact duration, sample rate, channels, average bitrate, peak level, RMS loudness and the number of samples that hit full scale. The file is decoded and measured locally, so the numbers reflect the actual audio, not just what the file's tags claim.",
      LOCAL + " " + FORMATS,
    ],
    steps: ["Drop the audio file.", "Read the measurements."],
    sections: [
      {
        h: "Reading the numbers",
        body: [
          {
            table: {
              columns: ["Measure", "What's normal", "If not"],
              rows: [
                ["Peak", "−1 to −3 dBFS for finished audio", "Too low: Audio Normalizer"],
                ["RMS", "−20 to −12 dBFS for speech and music", "Very low: boost; very high: likely over-compressed"],
                ["Clipped samples", "0", "Distortion is baked in; re-record if possible"],
                ["Sample rate", "44.1 kHz (music) or 48 kHz (video)", "Match before editing to avoid drift"],
                ["Bitrate (MP3)", "128–320 kbps", "Below 96 kbps sounds thin for music"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Is RMS the same as LUFS?", a: "No. RMS is a raw average; LUFS weights frequencies to match hearing. RMS is a good rough guide." },
      { q: "Can I see video file details?", a: "Use Video Info for codecs, resolution and frame rate." },
      { q: "How do I fix a low level?", a: "Use the Volume Booster or Audio Normalizer." },
    ],
  },

  "mp3-to-wav": {
    title: "MP3 to WAV Converter: 16, 24 or 32-bit",
    description: "Convert MP3 to uncompressed WAV for editors, DJ software, phone systems and samplers. Bit depth, sample rate and mono options, and why WAV won't add quality.",
    intro: [
      "Drop MP3s and download WAV files, uncompressed PCM audio that every editor, DAW, sampler and phone system accepts. Choose 16-bit (CD), 24-bit or 32-bit float, plus mono or stereo and the sample rate.",
      LOCAL,
    ],
    steps: ["Drop the MP3 files.", "Pick bit depth, channels and sample rate.", "Download the WAVs."],
    sections: [
      {
        h: "WAV won't restore lost quality",
        body: [
          "MP3 discards audio data when it's created. Converting to WAV stores what's left without further loss, but it can't bring back what's gone. The point is compatibility and avoiding a second lossy step while you edit.",
          {
            table: {
              columns: ["Need", "Settings"],
              rows: [
                ["Editing in Audacity, GarageBand, a DAW", "24-bit, keep sample rate"],
                ["Phone systems, IVR, intercoms", "16-bit, mono, 8 or 16 kHz (check the system's spec)"],
                ["CD burning", "16-bit, 44.1 kHz, stereo"],
              ],
            },
          },
          "WAV files are about 10 MB per minute at CD quality, versus about 1.4 MB for a 192 kbps MP3.",
        ],
      },
    ],
    faq: [
      { q: "Does 24-bit sound better than 16-bit here?", a: "Not from an MP3 source. It just gives editing headroom." },
      { q: "How do I convert back to MP3?", a: "Use WAV to MP3." },
      { q: "Can I trim the audio while converting?", a: "Cut it first with the Audio Cutter, which can also save straight to WAV." },
      { q: "Are tags kept?", a: "No, title, artist and cover art aren't copied." },
    ],
  },

  "aac-to-mp3": {
    title: "AAC / M4A to MP3 Converter: iPhone Audio",
    description: "Convert AAC and M4A audio, like iPhone voice memos and iTunes files, to MP3 that plays on every device and uploads anywhere. Bitrate tips, no upload.",
    intro: [
      "Drop .aac or .m4a files and download MP3s. AAC is what iPhones, iTunes and many Android recorders produce; MP3 is still the format some car stereos, old players, websites and upload forms insist on.",
      LOCAL,
    ],
    steps: ["Drop the AAC or M4A files.", "Choose the MP3 bitrate.", "Download."],
    sections: [
      {
        h: "Choosing a bitrate",
        body: [
          {
            table: {
              columns: ["Source", "MP3 bitrate"],
              rows: [
                ["Voice memo, lecture, call recording", "96–128 kbps, mono"],
                ["Music from iTunes (256 kbps AAC)", "192–256 kbps"],
                ["Podcast for upload", "128 kbps"],
              ],
            },
          },
          "Going from AAC to MP3 is lossy-to-lossy, so a little quality is lost. A bitrate at or slightly above the source's keeps it inaudible. Check the source bitrate with Audio Info & Loudness.",
        ],
      },
      {
        h: "Music bought from iTunes",
        body: [
          "Tracks bought from the iTunes Store since 2009 are DRM-free AAC and convert fine. Old protected files (.m4p) and Apple Music downloads are DRM-protected and can't be converted.",
        ],
      },
    ],
    faq: [
      { q: "Is M4A the same as AAC?", a: "M4A is a container that usually holds AAC audio. Both work here; see also M4A to MP3." },
      { q: "Can I convert many voice memos at once?", a: "Yes, drop them all and download a ZIP." },
      { q: "Are tags copied?", a: "No, titles and artwork aren't carried over." },
    ],
  },

  "opus-to-mp3": {
    title: "Opus to MP3 Converter: WhatsApp Voice Notes",
    description: "Convert Opus audio, including WhatsApp and Telegram voice notes, to MP3 that plays anywhere. Batch convert, mono for voice, no upload.",
    intro: [
      "Drop .opus or .ogg files with Opus audio and download MP3s. Opus is the efficient codec behind WhatsApp and Telegram voice notes and many web recorders. It sounds great at tiny sizes, but plenty of players, editors and upload forms don't open it.",
      LOCAL + " " + FORMATS,
    ],
    steps: ["Drop the Opus files.", "Choose bitrate (96 kbps mono suits voice).", "Download the MP3s."],
    sections: [
      {
        h: "Getting voice notes out of WhatsApp",
        body: [
          {
            list: [
              "Android: voice notes live in WhatsApp's Media → WhatsApp Voice Notes folder (in Android/media/com.whatsapp on newer phones).",
              "Any phone: long-press the voice note, tap Share or Forward, and send it to yourself by email or save it to Files.",
              "Then drop the .opus file here.",
            ],
          },
          "For evidence or records, convert to WAV instead with the Audio Converter to avoid a second lossy step.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my .opus file open?", a: "Safari's Opus support is limited. Use Chrome, Edge or Firefox." },
      { q: "Can I join several voice notes?", a: "Yes, convert them or drop them straight into the Audio Joiner." },
      { q: "What about .ogg files?", a: "OGG to MP3 handles both Opus and Vorbis OGG files." },
    ],
  },

  "webm-to-mp3": {
    title: "WebM to MP3 Converter: Audio From WebM Files",
    description: "Extract and convert the audio from WebM files (browser recordings, YouTube-style downloads, screen captures) to MP3. Batch convert, no upload.",
    intro: [
      "Drop .webm or .weba files and download MP3s. WebM audio (usually Opus) comes from browser-based recorders, screen recording extensions and many video downloads. Converting gives you an MP3 that any app or device plays.",
      LOCAL,
    ],
    steps: ["Drop the WebM files.", "Choose bitrate, channels and sample rate.", "Download the MP3s."],
    sections: [
      {
        h: "Video WebM or audio WebM?",
        body: [
          "A WebM can hold video and audio. This tool keeps just the sound. To keep the video but make it play on iPhones and editors, use WebM to MP4 instead.",
          {
            table: {
              columns: ["Content", "Bitrate"],
              rows: [
                ["Meeting or lecture recording", "96–128 kbps"],
                ["Music", "192 kbps"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Why won't Safari open my WebM?", a: "Safari's WebM support varies. Use Chrome, Edge or Firefox." },
      { q: "Can I trim the result?", a: "Yes, with the Audio Cutter." },
      { q: "Can I convert to WAV instead?", a: "Use the Audio Converter and choose WAV." },
    ],
  },
};
