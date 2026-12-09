import type { Guide } from "./types";

const ENGINE = "Video is processed by FFmpeg compiled to WebAssembly, running in your browser. The first video tool you use downloads the engine once (about 31 MB) and your browser caches it. Your video itself is never uploaded.";
const SPEED = "In-browser FFmpeg runs on a single thread, so expect roughly real-time or slower for HD video. A 2-minute 1080p clip takes a couple of minutes on a typical laptop. Keep the tab open while it works.";

export const VIDEO_GUIDES_2: Record<string, Guide> = {
  "video-trimmer": {
    title: "Video Trimmer: Cut MP4 to Start and End Time",
    description: "Cut a video to just the part you need by start and end time. Instant lossless cut, or frame-precise re-encode. No upload, no watermark, no length limit.",
    intro: [
      "Type a start and an end time (minutes:seconds, like 1:05) and download only that part. There are two modes. Fast copies the original streams without re-encoding: it's nearly instant with zero quality loss, but cuts snap to the nearest keyframe. Precise re-encodes, so the cut lands exactly where you asked.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Enter the start time and, optionally, the end time.", "Pick Fast or Precise.", "Download the clip."],
    sections: [
      {
        h: "Fast or Precise?",
        body: [
          {
            table: {
              columns: ["", "Fast", "Precise"],
              rows: [
                ["Speed", "Seconds, even for long videos", "About real-time or slower"],
                ["Quality", "Identical to the original", "Re-encoded; very close at default settings"],
                ["Cut accuracy", "Snaps to a keyframe, often 1–5 s off", "Frame-accurate"],
                ["Best for", "Trimming long recordings roughly", "Clips for social media, exact moments"],
              ],
            },
          },
          "Why keyframes? Compressed video stores a full picture only every few seconds (a keyframe) and the changes in between. A cut without re-encoding can only start cleanly on one of those full pictures.",
        ],
      },
      {
        h: "Time format",
        body: [
          "Use `m:ss` or `h:mm:ss`: `0:30`, `12:05` or `1:02:15`. Leave the end empty to keep everything to the end. For several clips from one video, trim each separately, then join them with the Video Merger.",
        ],
      },
    ],
    faq: [
      { q: "Is there a length limit?", a: "No fixed limit; very large files (around 2 GB+) can exceed browser memory." },
      { q: "Does it add a watermark?", a: "No, never." },
      { q: "Can I make the clip smaller too?", a: "Run it through the Video Compressor afterwards, or turn a short clip into a GIF with Video to GIF." },
      { q: "How long will it take?", a: SPEED },
    ],
  },

  "video-to-gif": {
    title: "Video to GIF: High-Quality GIF From MP4",
    description: "Turn a video clip into an animated GIF with your own start, length, width, frame rate and colours. Two-pass palette for great quality, plus size tips.",
    intro: [
      "Choose where the clip starts, how long it is (up to 60 seconds), its width, the frame rate and the colour settings, then download the GIF. It uses FFmpeg's two-pass palette method: the first pass picks the 256 colours that best fit your clip, and the second uses them with smooth dithering. That's why results look far better than converters that use a fixed palette.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Set the start time and length.", "Set width, frame rate and colours.", "Download the GIF."],
    sections: [
      {
        h: "Keeping GIFs small",
        body: [
          "GIF is an old format with no modern compression, so files grow fast. Size scales with width × height × frames.",
          {
            table: {
              columns: ["Setting", "Smaller file", "Better quality"],
              rows: [
                ["Width", "320–480 px", "640–800 px"],
                ["Frame rate", "8–12 fps", "15–24 fps"],
                ["Length", "2–4 seconds", "Longer"],
                ["Colours", "64 with no dithering", "256 with smooth dithering"],
              ],
            },
          },
          "For a reaction GIF or a UI demo, 480 px at 12 fps for 3–5 seconds is a sweet spot. Slack, Discord and GitHub READMEs all show GIFs inline.",
        ],
      },
      {
        h: "When not to use GIF",
        body: [
          "GIFs have no sound and only 256 colours per frame. For long or colourful clips on a website, a short muted MP4 is often 5–10× smaller at better quality. Use the Video Compressor and Mute Video instead.",
        ],
      },
    ],
    faq: [
      { q: "What's the maximum length?", a: "60 seconds, though most good GIFs are under 6." },
      { q: "Can I make a GIF from photos?", a: "Yes, use Images to GIF." },
      { q: "Can I cut the video first?", a: "Use the start and length fields, or the Video Trimmer for more control." },
    ],
  },

  "mute-video": {
    title: "Mute Video: Remove Audio Instantly, No Re-encode",
    description: "Remove the sound from any video in seconds. The video stream is copied untouched, so there's no quality loss. For social posts, demos and privacy.",
    intro: [
      "Drop a video and download it without its audio track. The picture is copied exactly as it was, with no re-encoding, so it's fast even for long videos and there's zero quality loss. The file also gets a little smaller.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Download the silent version."],
    sections: [
      {
        h: "Why people mute videos",
        body: [
          {
            list: [
              "Removing background chatter, traffic or private conversations before sharing.",
              "Silent autoplay loops for websites and presentations.",
              "Clearing copyrighted music before posting, then adding new sound with Add Audio to Video.",
              "Screen recordings where system sounds or notifications were captured.",
            ],
          },
        ],
      },
      {
        h: "Want the audio instead?",
        body: [
          "To keep only the sound as an MP3, use Extract Audio from Video, or Video to MP3 for formats like MKV and AVI that browsers can't open on their own.",
        ],
      },
    ],
    faq: [
      { q: "Does muting reduce video quality?", a: "No. The video stream isn't re-encoded." },
      { q: "Can I lower the volume instead of removing it?", a: "Not here. Extract the audio, adjust it with the Volume Booster, then add it back with Add Audio to Video." },
      { q: "Is there a size limit?", a: "No fixed limit, but files above about 2 GB may exceed browser memory." },
    ],
  },

  "video-resizer": {
    title: "Video Resizer: Change Resolution to 1080p, 720p",
    description: "Resize a video to 1080p, 720p, 480p or exact pixels, and choose to keep the aspect ratio, add bars or crop to fill. Lanczos scaling, no upload.",
    intro: [
      "Pick a preset height (2160p down to 360p) or type exact pixel dimensions, then choose how to fit: keep the aspect ratio, pad with bars (letterbox), or fill by cropping the edges. Scaling uses the Lanczos filter, which keeps downscaled video sharp.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Pick a preset, or Custom and enter width and/or height.", "Choose the fit mode.", "Download."],
    sections: [
      {
        h: "Common target sizes",
        body: [
          {
            table: {
              columns: ["Name", "Landscape", "Vertical", "Use"],
              rows: [
                ["1080p", "1920 × 1080", "1080 × 1920", "YouTube, Reels, Shorts"],
                ["720p", "1280 × 720", "720 × 1280", "Email, WhatsApp, smaller uploads"],
                ["480p", "854 × 480", "480 × 854", "Very small files, previews"],
                ["Square", "1080 × 1080", "", "Instagram feed"],
              ],
            },
          },
          "Downscaling 4K to 1080p is the single biggest size saver for phone videos. For a hard size limit, the Video Compressor can also target a size in MB.",
        ],
      },
      {
        h: "Fit modes",
        body: [
          {
            list: [
              "Keep aspect: set only width or only height and the other is calculated.",
              "Fit inside (pad): the whole picture fits with bars in your chosen colour.",
              "Fill (crop): the frame is filled and the edges are cut. To crop to a social ratio without resizing, Crop Video to Aspect Ratio is simpler.",
            ],
          },
        ],
      },
    ],
    faq: [
      { q: "Can I upscale 720p to 1080p?", a: "Yes, but it adds no real detail; the picture just gets bigger." },
      { q: "Does resizing change the frame rate?", a: "No, only the dimensions." },
      { q: "How long does it take?", a: SPEED },
    ],
  },

  "rotate-video": {
    title: "Rotate & Flip Video: Fix Sideways MP4s",
    description: "Rotate a video 90°, 180° or 270°, or mirror it horizontally or vertically. Frames are physically rotated so it plays right everywhere. No upload.",
    intro: [
      "Choose a rotation or flip and download the corrected video. The frames themselves are rotated, not just a metadata flag, so the result is right way up in every player, editor and upload site, including ones that ignore phone orientation data.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Choose 90° clockwise, 90° counter-clockwise, 180°, or a flip.", "Download."],
    sections: [
      {
        h: "Which option fixes what",
        body: [
          {
            table: {
              columns: ["Problem", "Choose"],
              rows: [
                ["Video plays turned to the left", "90° clockwise"],
                ["Video plays turned to the right", "90° counter-clockwise"],
                ["Video is upside down", "180°"],
                ["Selfie video is mirrored, text reads backwards", "Flip horizontal"],
              ],
            },
          },
          "Why does this happen? Phones record in the sensor's orientation and store a rotation hint. Some players and editors ignore the hint, so the video appears sideways. Video Info shows a file's rotation value.",
        ],
      },
    ],
    faq: [
      { q: "Does rotating reduce quality?", a: "The video is re-encoded at a high-quality setting; differences are hard to see." },
      { q: "Can I turn a landscape video into a vertical one?", a: "Rotating makes it sideways. To get a proper vertical video, use Crop Video to Aspect Ratio with 9:16." },
      { q: "How long will it take?", a: SPEED },
    ],
  },

  "video-speed-changer": {
    title: "Video Speed Changer: Speed Up or Slow Motion",
    description: "Speed up a video up to 8× or slow it down to 0.25×, with pitch-corrected audio so voices sound natural. Time-lapses, tutorials and slow motion, no upload.",
    intro: [
      "Set a speed between 0.25× and 8× and download the retimed video. Audio is kept and pitch-corrected with FFmpeg's atempo filter, so a 2× tutorial sounds faster but not like chipmunks. You can also choose to drop the audio.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Set the speed.", "Keep or remove the audio.", "Download."],
    sections: [
      {
        h: "Popular speeds",
        body: [
          {
            table: {
              columns: ["Speed", "Effect", "Use"],
              rows: [
                ["0.25× – 0.5×", "Slow motion", "Sports, splashes, dance moves"],
                ["1.25× – 1.5×", "Snappier", "Tutorials, screen recordings, talks"],
                ["2×", "Fast", "Long demos, cooking clips"],
                ["4× – 8×", "Time-lapse feel", "Sunsets, builds, drawing sessions"],
              ],
            },
          },
          "Slowing down doesn't invent new frames. A 30 fps clip at 0.25× plays at an effective 7.5 fps and looks choppy. Real smooth slow motion needs footage shot at 60, 120 or 240 fps.",
        ],
      },
    ],
    faq: [
      { q: "Will the audio sound weird?", a: "Pitch is corrected, so voices stay natural. At extreme speeds, consider removing the audio." },
      { q: "Can I play it backwards?", a: "Use Reverse Video." },
      { q: "Can I speed up just one part?", a: "Cut that part with the Video Trimmer, speed it up, then join the pieces with the Video Merger." },
    ],
  },

  "video-to-frames": {
    title: "Video to Images: Extract Frames as JPG or PNG",
    description: "Extract frames from a video as JPG or PNG images, one every N seconds or several per second, downloaded as a ZIP. For thumbnails, datasets and analysis.",
    intro: [
      "Set how many frames to save per second, pick JPG or PNG and an optional width, and download the images as a ZIP. One per second (the default) gives a contact sheet of the whole video; 0.1 saves one every 10 seconds; 10 captures fast motion.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Set frames per second.", "Choose JPG or PNG and an optional width.", "Download the ZIP."],
    sections: [
      {
        h: "How many images will I get?",
        body: [
          { code: "images ≈ video length in seconds × frames per second" },
          {
            table: {
              columns: ["Video", "Setting", "Images"],
              rows: [
                ["2-minute clip", "1 per second", "120"],
                ["10-minute lecture", "0.1 per second (every 10 s)", "60"],
                ["5-second clip", "10 per second", "50"],
              ],
            },
          },
          "JPG keeps the ZIP small; PNG is lossless and better for frames with text or UI you'll analyse.",
        ],
      },
      {
        h: "Uses",
        body: [
          {
            list: [
              "Finding the perfect still for a YouTube thumbnail.",
              "Building image datasets for machine learning.",
              "Pulling slides out of a recorded presentation.",
              "Checking a sports technique frame by frame.",
            ],
          },
          "To turn frames back into motion, use Images to GIF, or Video to GIF directly.",
        ],
      },
    ],
    faq: [
      { q: "Can I extract every single frame?", a: "Set fps to the video's frame rate (shown in Video Info), but expect thousands of images." },
      { q: "Will images be full resolution?", a: "Yes, with width 0. Set a width to make them smaller." },
      { q: "How long does it take?", a: SPEED },
    ],
  },

  "add-audio-to-video": {
    title: "Add Audio to Video: Music or Voice-Over",
    description: "Replace a video's soundtrack with any audio file (music, narration or a cleaned-up recording). The video isn't re-encoded, so it's fast. No upload.",
    intro: [
      "Drop one video and one audio file (MP3, WAV, M4A, AAC, OGG or FLAC) and download the video with the new soundtrack. The original audio is replaced. The picture is copied unchanged and the sound is encoded to AAC, so it's quick and plays everywhere.",
      "By default the output stops at whichever is shorter. Untick that to keep the full video, with silence after the music ends. " + ENGINE,
    ],
    steps: ["Drop the video and the audio file together.", "Choose whether to stop at the shorter one.", "Download."],
    sections: [
      {
        h: "Getting the timing right",
        body: [
          {
            list: [
              "Music longer than the video: keep \"stop at the shorter\" on and it's cut to fit.",
              "Music too short: loop or extend it first in the Audio Editor, or join tracks with the Audio Joiner.",
              "Need the music to start later: add silence at the start of the audio in the Audio Editor.",
              "Want a fade-out at the end: apply Audio Fade to the music before adding it.",
            ],
          },
        ],
      },
      {
        h: "About music rights",
        body: [
          "Platforms like YouTube and Instagram detect copyrighted songs automatically and may mute or block the video. Use music you've licensed, royalty-free libraries, or the platform's own music library inside its app.",
        ],
      },
    ],
    faq: [
      { q: "Can I keep the original sound and add music on top?", a: "No, this replaces the soundtrack. Mixing two tracks needs the Audio Editor first, then add the mix here." },
      { q: "Does it reduce video quality?", a: "No. The video stream is copied untouched." },
      { q: "How do I remove the sound entirely?", a: "Use Mute Video." },
    ],
  },

  "video-merger": {
    title: "Video Merger: Join Videos Into One MP4",
    description: "Combine several videos into one MP4 in your chosen order. Different sizes are scaled and letterboxed to match, and silent clips get a silent track.",
    intro: [
      "Drop two or more videos, arrange the order and download one joined MP4. Clips don't need to match: every clip is scaled and letterboxed to the first video's size, converted to 30 fps, and joined with its sound. Clips without audio get a silent track, so the sound stays in sync.",
      ENGINE,
    ],
    steps: ["Drop the videos.", "Arrange them in order (the first clip sets the output size).", "Pick a quality.", "Download the merged MP4."],
    sections: [
      {
        h: "Tips for clean results",
        body: [
          {
            list: [
              "Put the clip with the shape you want first. A vertical phone clip first means a vertical output, and landscape clips get bars.",
              "Mixed vertical and landscape footage? Make them all one shape first with Crop Video to Aspect Ratio.",
              "Trim unwanted starts and ends beforehand with the Video Trimmer.",
              "Long merges take time: everything is re-encoded. See the speed note below.",
            ],
          },
        ],
      },
      {
        h: "After merging",
        body: [
          "To shrink the result for sharing, run it through the Video Compressor. To replace the soundtrack with music across the whole merged video, use Add Audio to Video.",
        ],
      },
    ],
    faq: [
      { q: "Why is the output 30 fps?", a: "Joining clips needs one shared frame rate; 30 fps works for nearly everything." },
      { q: "Can I add transitions?", a: "No, clips are joined with straight cuts." },
      { q: "How long will it take?", a: SPEED },
    ],
  },

  "crop-video": {
    title: "Crop Video to 9:16, 1:1 or 4:5 for Social Media",
    description: "Centre-crop any video to vertical 9:16 for Reels, Shorts and TikTok, square 1:1, portrait 4:5 or widescreen. No bars, no watermark, no upload.",
    intro: [
      "Choose an aspect ratio and download a video cropped to the largest centred area of that shape. Landscape footage becomes a vertical story without black bars, a square feed post, or a cinematic 21:9 strip.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Pick the ratio.", "Download."],
    sections: [
      {
        h: "Which ratio for which platform",
        body: [
          {
            table: {
              columns: ["Ratio", "Platforms"],
              rows: [
                ["9:16", "Instagram Reels and Stories, YouTube Shorts, TikTok, WhatsApp Status"],
                ["4:5", "Instagram and Facebook feed (takes the most screen space)"],
                ["1:1", "Instagram feed, LinkedIn, ads"],
                ["16:9", "YouTube, presentations, websites"],
                ["21:9", "Cinematic banners and website headers"],
              ],
            },
          },
          "The crop keeps the centre. If your subject is off to one side, a 9:16 crop from landscape footage may cut them out; preview a short trim first with the Video Trimmer.",
        ],
      },
      {
        h: "Crop or pad?",
        body: [
          "Cropping removes the sides. To keep the whole frame and add bars instead, use the Video Resizer with \"Fit inside\".",
        ],
      },
    ],
    faq: [
      { q: "Can I choose which part to keep?", a: "Not yet, the crop is centred." },
      { q: "Will the resolution change?", a: "The output is the cropped area at its original pixel size. Use the Video Resizer to set an exact size like 1080 × 1920." },
      { q: "How long does it take?", a: SPEED },
    ],
  },

  "reverse-video": {
    title: "Reverse Video: Play a Clip Backwards",
    description: "Reverse a video and its sound to play backwards, for rewind effects, loops and fun reels. Clips up to 60 seconds; audio can be reversed or removed.",
    intro: [
      "Drop a clip and download it playing backwards, picture and sound. Choose to reverse the audio too (spoken words sound alien, which can be the point) or remove it. Reversing holds every frame in memory, so clips are limited to 60 seconds.",
      ENGINE,
    ],
    steps: ["Drop the clip (60 seconds or less).", "Choose to reverse or remove the audio.", "Download."],
    sections: [
      {
        h: "Ideas",
        body: [
          {
            list: [
              "Rewind effects: water jumping back into a glass, a jump in reverse.",
              "Perfect loops: join the forward and reversed clips with the Video Merger for a boomerang.",
              "Reveal shots: a slow zoom-out reversed becomes a dramatic zoom-in.",
            ],
          },
          "Longer video? Cut the part you need first with the Video Trimmer.",
        ],
      },
    ],
    faq: [
      { q: "Why the 60-second limit?", a: "Every frame must be held in memory to reverse it, and browsers have limited memory." },
      { q: "Can I reverse audio only?", a: "Use Reverse Audio for sound files." },
      { q: "Can I also change the speed?", a: "Yes, run the result through the Video Speed Changer." },
    ],
  },

  "video-info": {
    title: "Video Info: Resolution, FPS, Codec, Bitrate",
    description: "See a video's duration, resolution, frame rate, video and audio codecs, sample rate, bitrate and rotation, read with FFmpeg. Like MediaInfo, in your browser.",
    intro: [
      "Drop any video to read its technical details: duration, width and height, frame rate, video codec, audio codec, sample rate and channels, overall bitrate and rotation. FFmpeg reads only the file's headers, so it's quick and nothing is re-encoded.",
      ENGINE,
    ],
    steps: ["Drop the video.", "Read the details."],
    sections: [
      {
        h: "What the numbers tell you",
        body: [
          {
            table: {
              columns: ["Field", "Why it matters"],
              rows: [
                ["Codec (H.264, HEVC, VP9, AV1)", "HEVC and AV1 don't play everywhere; convert to H.264 MP4 for compatibility"],
                ["Resolution", "Check it matches upload requirements (e.g. 1080 × 1920 for Reels)"],
                ["Frame rate", "Needed for smooth slow motion (60+ fps) or for matching clips before editing"],
                ["Bitrate", "The main driver of file size; lower it with the Video Compressor"],
                ["Rotation", "A non-zero value explains sideways playback in some apps; fix with Rotate & Flip Video"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Why won't my video play on some devices?", a: "Often it's HEVC (H.265) from an iPhone. Convert to H.264 with the Video Converter." },
      { q: "Is the video uploaded?", a: "No, it's read inside your browser." },
      { q: "Can I see audio details for music files?", a: "Use Audio Info for audio files." },
    ],
  },

  "mkv-to-mp4": {
    title: "MKV to MP4 Converter: Play MKV Anywhere",
    description: "Convert MKV videos to MP4 (H.264 + AAC) so they play on phones, TVs, iPhones and editors. Quality and resolution options, no upload, no watermark.",
    intro: [
      "MKV is a flexible container, popular for downloads and screen recorders like OBS, but iPhones, many smart TVs and editors like Premiere don't open it. Drop an MKV here to get an MP4 with H.264 video and AAC audio, the most compatible combination there is.",
      ENGINE,
    ],
    steps: ["Drop one or more MKV files.", "Choose quality and an optional max resolution.", "Download the MP4s."],
    sections: [
      {
        h: "Settings",
        body: [
          {
            table: {
              columns: ["Quality", "Result"],
              rows: [
                ["High", "Visually identical, bigger file"],
                ["Balanced (default)", "Great quality, sensible size"],
                ["Small / Smallest", "For sharing and uploads with size limits"],
              ],
            },
          },
          "Recording in OBS? Its setting to record as MKV protects recordings from crashes. Convert afterwards here, or use OBS's own \"Remux Recordings\" for an instant conversion without re-encoding.",
        ],
      },
    ],
    faq: [
      { q: "Will I lose quality?", a: "The video is re-encoded; at High or Balanced the difference is hard to see." },
      { q: "Are alternate audio languages kept?", a: "Only the main audio track is converted. Keep the original MKV if you need other languages or subtitle tracks." },
      { q: "How long does it take?", a: SPEED },
      { q: "Can I get just the audio?", a: "Use Video to MP3, which reads MKV directly." },
      { q: "The MP4 is too big to share. What now?", a: "Choose Small in the quality setting, or run the MP4 through the Video Compressor, which can target an exact size in MB." },
    ],
  },

  "avi-to-mp4": {
    title: "AVI to MP4 Converter: Modernise Old Videos",
    description: "Convert old AVI videos (DivX, Xvid, camera clips) to MP4 with H.264 and AAC that plays on every phone and TV. Smaller files, no upload, no watermark.",
    intro: [
      "AVI files from old cameras, DVDs and downloads often use codecs like DivX, Xvid or MJPEG that modern phones and TVs won't play. Converting to MP4 with H.264 and AAC makes them play everywhere, and the files are often much smaller.",
      ENGINE,
    ],
    steps: ["Drop the AVI files.", "Pick quality and an optional max resolution.", "Download the MP4s."],
    sections: [
      {
        h: "Good to know",
        body: [
          {
            list: [
              "Old camera clips in MJPEG shrink dramatically, often to a tenth of the size.",
              "Low-resolution videos stay low resolution. Upscaling won't add detail, so keep \"Keep original\".",
              "Interlaced footage from old camcorders may show comb lines on motion; that's in the source.",
            ],
          },
          "Converting a family archive? Do one file first to check the quality setting, then batch the rest.",
        ],
      },
    ],
    faq: [
      { q: "Why won't my AVI play on my phone?", a: "AVI is a container; the video inside often uses old codecs phones don't support. MP4 with H.264 plays everywhere." },
      { q: "Can I convert many files?", a: "Yes, drop several at once." },
      { q: "Can I check the codec first?", a: "Video Info shows the codecs inside the AVI." },
      { q: "Can I cut out the boring parts?", a: "Convert first, then use the Video Trimmer, and join the good parts with the Video Merger." },
    ],
  },

  "mp4-to-webm": {
    title: "MP4 to WebM Converter: Open Web Video",
    description: "Convert MP4 to WebM (VP8 video, Vorbis audio) for websites, HTML5 video and open-format workflows. When WebM helps, and when MP4 is still the better choice.",
    intro: [
      "Drop MP4 files and download WebM versions encoded with VP8 video and Vorbis audio, open and royalty-free formats that every modern browser plays in an HTML5 `<video>` tag.",
      ENGINE,
    ],
    steps: ["Drop the MP4 files.", "Choose quality and an optional max resolution.", "Download the WebM files."],
    sections: [
      {
        h: "Should you use WebM?",
        body: [
          {
            table: {
              columns: ["Use", "Best format"],
              rows: [
                ["Website background or product video", "Offer both WebM and MP4 sources"],
                ["Sharing with people, WhatsApp, email", "MP4"],
                ["iPhone and older Safari", "MP4 is the safest choice"],
                ["Open-source projects avoiding patented codecs", "WebM"],
              ],
            },
          },
          "For websites, list a WebM source and an MP4 fallback in your `<video>` tag; browsers pick the first they support.",
        ],
      },
    ],
    faq: [
      { q: "Is WebM smaller than MP4?", a: "It depends on settings. Choose a lower quality to make it smaller; the Video Compressor can also target a size." },
      { q: "How do I convert back?", a: "Use WebM to MP4." },
      { q: "How long does it take?", a: SPEED },
    ],
  },
};
