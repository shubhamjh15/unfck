import type { Guide } from "./types";

/** Highest-demand tools, batch 6: timers, tax, video audio and device tests. */
export const TOP_GUIDES_6: Record<string, Guide> = {
  "countdown-timer": {
    title: "Online Countdown Timer With Alarm, Free",
    description: "Set a countdown timer with an alarm in seconds: presets for 1, 5, 10 and 30 minutes, labels, repeat, and the time left in your tab title. Free, no app.",
    intro: [
      "Type hours, minutes and seconds or tap a preset, give the timer a label, and press Start. The time left shows on a progress ring and in the browser tab's title, so you can see it from any other tab. At zero a gentle chime plays, generated in your browser, and an optional notification reaches you even if you're working in another tab.",
      "Need longer? Add a minute while it runs. Doing the same thing again and again? Let it repeat. Space pauses and Esc resets.",
    ],
    steps: [
      "Type a time or choose a preset, and optionally add a label like \"Pasta\" or \"Exam\".",
      "Press Start. Space pauses and resumes; Esc resets.",
      "Allow notifications if you want an alert when you're in another tab.",
    ],
    sections: [
      {
        h: "Popular timers",
        body: [
          {
            table: {
              columns: ["Timer", "Typical use"],
              rows: [
                ["1 minute", "Plank, quick reset, a one-minute speech"],
                ["3–5 minutes", "Tea, soft-boiled eggs, a short break"],
                ["10 minutes", "Pasta, a quick tidy, a power nap"],
                ["15–20 minutes", "Naps, short workouts, focus sprints"],
                ["25 minutes", "One Pomodoro focus session"],
                ["30 minutes", "Homework blocks, oven bakes, laundry checks"],
                ["1 hour", "Exams, meetings, slow roasts"],
              ],
            },
          },
        ],
      },
      {
        h: "Making sure you hear the alarm",
        body: [
          {
            list: [
              "Keep the tab open: closing it stops the timer.",
              "Unmute the tab and turn your volume up. On an iPhone, flip the ring/silent switch off, because silent mode mutes browser sound.",
              "Allow notifications when asked, so you get an alert in another tab or app.",
              "The countdown is calculated from the clock, not by counting ticks, so it stays accurate even when the tab is in the background.",
            ],
          },
        ],
      },
      {
        h: "Other timers on UNFCK",
        body: [
          "To count up and record laps, use the Stopwatch. For focused work in 25-minute blocks with automatic breaks and a session log, use the Pomodoro Timer. To check a script's length before you time it, the Speaking Time Calculator estimates it from the word count.",
        ],
      },
    ],
    faq: [
      { q: "Does the timer keep running in a background tab?", a: "Yes. The time left is worked out from the clock when the tab is in the background, and the title and alarm stay in step." },
      { q: "Can I set a timer for more than an hour?", a: "Yes: enter hours, minutes and seconds for any length." },
      { q: "Can it repeat automatically?", a: "Yes. Turn on repeat and it starts again at zero, useful for intervals and reminders." },
      { q: "Can I use it full screen for a classroom?", a: "Press F11 (Windows) or Ctrl + Cmd + F (Mac) to make the browser full screen; the progress ring scales with the window." },
      { q: "Does it need an internet connection?", a: "Only to load the page. The timer and alarm then run on your device." },
    ],
  },

  "video-to-mp3": {
    title: "Video to MP3 Converter: MP4, MKV, AVI, MOV",
    description: "Extract the audio from any video to MP3 (128–320 kbps) or M4A, including MKV, AVI, WMV and FLV. Uses FFmpeg in your browser: no upload, no limits.",
    intro: [
      "Drop a video and get its soundtrack as an MP3 or M4A file. Choose MP3 quality at 128, 192 or 320 kbps. Because the conversion uses FFmpeg (compiled to WebAssembly), it opens the containers browsers can't play themselves, including MKV, AVI, WMV, FLV, MPEG and TS, as well as MP4, MOV, WebM and M4V.",
      "The work happens in a background worker inside this tab. The first time you use a video tool, the FFmpeg engine (about 31 MB) is downloaded from a public CDN and cached; your video itself is never uploaded, so there's no file-size cap from a server, only your device's memory.",
    ],
    steps: [
      "Drop your video onto the box, or choose it.",
      "Pick MP3 or M4A, and an MP3 quality (192 kbps suits most uses).",
      "Press the button and download the audio file.",
    ],
    sections: [
      {
        h: "Which quality should I choose?",
        body: [
          {
            table: {
              columns: ["Setting", "Size per minute", "Good for"],
              rows: [
                ["MP3 128 kbps", "about 0.94 MB", "Speech, podcasts, lectures, voice notes"],
                ["MP3 192 kbps", "about 1.4 MB", "Music on phones and earbuds; the default"],
                ["MP3 320 kbps", "about 2.3 MB", "Music on good headphones or speakers"],
                ["M4A (AAC 192 kbps)", "about 1.4 MB", "Apple devices; slightly better quality than MP3 at the same size"],
              ],
            },
          },
          "A higher setting can't restore quality the video's soundtrack never had. Most phone and web videos carry 128–192 kbps AAC audio, so 192 kbps captures them fully.",
        ],
      },
      {
        h: "This tool or Extract Audio from Video?",
        body: [
          "Extract Audio from Video uses the browser's own decoder: it's faster and needs no engine download, but only works with formats your browser plays (typically MP4, WebM and MOV). Use this FFmpeg version for MKV, AVI, WMV, FLV and anything else that won't open there. To keep the video but drop its sound, use Mute Video.",
        ],
      },
      {
        h: "Other ways to extract audio",
        body: [
          {
            table: {
              columns: ["Where", "How"],
              rows: [
                ["FFmpeg (command line)", "ffmpeg -i input.mkv -vn -c:a libmp3lame -b:a 192k output.mp3"],
                ["VLC", "Media → Convert/Save → add file → Profile: Audio - MP3"],
                ["Mac (QuickTime)", "File → Export As → Audio Only (saves M4A)"],
                ["iPhone", "No built-in option; use this page in Safari"],
              ],
            },
          },
        ],
      },
    ],
    faq: [
      { q: "Can I convert a YouTube link to MP3 here?", a: "No. This works on video files on your device. Downloading from YouTube is against its terms unless the video offers a download option." },
      { q: "Is there a file size limit?", a: "No server limit, because nothing is uploaded. Very large files (over about 2 GB) can exceed what a browser tab can hold in memory." },
      { q: "How long does it take?", a: "Roughly real time or a little slower for HD video, since the in-browser engine is single-threaded. Audio-only extraction is usually quicker than full video conversion." },
      { q: "Does it work on iPhone and Android?", a: "Yes in modern mobile browsers, though large videos are slower and may hit memory limits on older phones." },
      { q: "Can I cut the MP3 afterwards?", a: "Yes. Trim it with the MP3 Cutter, or make bigger edits in the Audio Editor." },
    ],
  },

  "sales-tax-calculator": {
    title: "Sales Tax Calculator: Add or Remove Tax",
    description: "Add sales tax to a price or find the pre-tax price from a total. Any rate, with the formulas, US state base rates and a reverse sales tax example.",
    intro: [
      "Enter a price and a tax rate to see the tax and the total, or switch to Remove to work backwards from a tax-inclusive total to the price before tax. $100 at 8.25% is $8.25 tax and $108.25 total; and $108.25 including 8.25% tax was $100 before tax.",
      "Use your combined rate, the state rate plus any county and city rates, for the most accurate total.",
    ],
    steps: [
      "Choose Add tax or Remove tax.",
      "Enter the amount and the tax rate as a percentage.",
      "Read the tax and the total (or the pre-tax price).",
    ],
    sections: [
      {
        h: "Sales tax formulas",
        body: [
          { code: "Tax = price × rate ÷ 100\nTotal = price × (1 + rate ÷ 100)\n\nPrice before tax = total ÷ (1 + rate ÷ 100)\nTax included = total − price before tax" },
          "Example: a $49.99 item at 7.25% costs $49.99 × 1.0725 = $53.61.",
          "Don't remove tax by subtracting the percentage from the total: $108.25 − 8.25% gives $99.32, not $100. Divide by 1.0825 instead.",
        ],
      },
      {
        h: "US state sales tax base rates",
        body: [
          {
            table: {
              columns: ["State", "State rate", "State", "State rate"],
              rows: [
                ["California", "7.25%", "New Jersey", "6.625%"],
                ["Texas", "6.25%", "Pennsylvania", "6%"],
                ["Florida", "6%", "Ohio", "5.75%"],
                ["New York", "4%", "Georgia", "4%"],
                ["Illinois", "6.25%", "Washington", "6.5%"],
              ],
            },
          },
          "Most states let counties and cities add their own rates, so your combined rate is often 1–3 points higher (New York City is 8.875%). Delaware, Montana, New Hampshire and Oregon have no statewide sales tax, and Alaska has none at state level, though some local areas charge one.",
        ],
      },
      {
        h: "VAT and GST",
        body: [
          "Outside the US, prices usually include VAT or GST. The maths is the same, but the defaults differ: use the VAT Calculator for the UK and Europe (for example 20% UK VAT) and the GST Calculator for India, Australia and other GST countries. For a discount before tax, the Discount Calculator works out the sale price first.",
        ],
      },
    ],
    faq: [
      { q: "How do I calculate sales tax?", a: "Multiply the price by the rate as a decimal. At 6%, a $250 purchase has 250 × 0.06 = $15 tax, $265 total." },
      { q: "How do I find the price before tax?", a: "Choose Remove and enter the total. It divides by 1 + rate: $53.50 including 7% tax is $50 before tax." },
      { q: "What is my local sales tax rate?", a: "Check your state revenue department's rate lookup by address, as rates can change at city and county level and are updated each quarter in some states." },
      { q: "Is sales tax charged on shipping?", a: "It depends on the state. Some tax shipping when the item is taxable; others don't. Check your state's rules." },
      { q: "Can I use it for VAT or GST?", a: "Yes, the maths is identical. Enter the VAT or GST rate, or use the dedicated calculators." },
    ],
  },

  "pomodoro-timer": {
    title: "Pomodoro Timer Online: 25/5 Focus Timer",
    description: "A free Pomodoro timer: 25-minute focus sessions, 5-minute breaks and a long break every 4, with auto-start, sound, notifications and a session log.",
    intro: [
      "Type what you're working on and press Start. The timer runs a 25-minute focus session, then a 5-minute break, and after every fourth session a longer break. Every length is adjustable. Phases can start automatically, a chime and a notification mark each change, and a session log tracks how much focused time you've done today.",
      "Your settings are remembered in this browser, so it's ready the same way next time. No account, no app.",
    ],
    steps: [
      "Type your task and press Start.",
      "Work until the chime, then take the break.",
      "Adjust session and break lengths, auto-start and sounds in the settings.",
    ],
    sections: [
      {
        h: "How the Pomodoro Technique works",
        body: [
          {
            list: [
              "Pick one task.",
              "Work on it for 25 minutes without switching: no email, no phone.",
              "Take a 5-minute break away from the screen.",
              "After four sessions, take a longer break of 15–30 minutes.",
            ],
            ordered: true,
          },
          "The method was developed by Francesco Cirillo in the late 1980s, named after his tomato-shaped kitchen timer (pomodoro is Italian for tomato). Short fixed sessions make starting easier and breaks stop focus from fading.",
        ],
      },
      {
        h: "Popular variations",
        body: [
          {
            table: {
              columns: ["Work", "Break", "Good for"],
              rows: [
                ["25 min", "5 min", "The classic; studying, admin, writing"],
                ["50 min", "10 min", "Deep work once you can hold focus longer"],
                ["90 min", "20 min", "Long creative or coding sessions"],
                ["15 min", "3 min", "Getting started on a task you're avoiding"],
              ],
            },
          },
        ],
      },
      {
        h: "Making it stick",
        body: [
          "If a distraction pops up mid-session, write it down and deal with it in the break. Use breaks to move, not to scroll. For a one-off countdown without cycles, use the Countdown Timer; to time something open-ended, the Stopwatch. Planning the day first? Sketch it on the Whiteboard. To total a week of logged sessions, paste them into the Time Duration Calculator.",
        ],
      },
    ],
    faq: [
      { q: "Why 25 minutes?", a: "It's long enough to make progress and short enough that starting feels easy. Adjust it: many people move to 45 or 50 minutes once the habit is set." },
      { q: "Does the timer work in a background tab?", a: "Yes. It keeps time from the clock and sends a notification at each change if you allow notifications." },
      { q: "Will my settings be saved?", a: "Yes, in this browser on this device. Nothing is sent to a server." },
      { q: "What should I do in a Pomodoro break?", a: "Stand up, stretch, drink water, look at something far away. Avoid starting anything you can't stop in five minutes." },
      { q: "Is this like Pomofocus?", a: "Yes, it's a similar free browser Pomodoro timer, with no account and no tracking." },
    ],
  },

  "keyboard-tester": {
    title: "Keyboard Tester: Check Every Key Online",
    description: "Test your keyboard online: every key lights up when pressed. Find dead keys, chattering switches, ghosting and rollover. Full-size, TKL and compact layouts.",
    intro: [
      "Click the page and press every key. Each key on the on-screen keyboard lights up while you hold it and turns mint once it has registered, so a dead or remapped key stands out immediately. Switch between full-size, tenkeyless and compact layouts to match your keyboard.",
      "Hold several keys together to see your keyboard's rollover and spot ghosting. The event log shows each press's key, code, location (left, right or numpad), auto-repeat and how long it was held, which is how you catch a chattering switch that types twice.",
    ],
    steps: [
      "Click the page so it has focus, then press every key.",
      "Hold many keys at once to test rollover and ghosting.",
      "Check the log for double presses or very short hold times (chatter).",
    ],
    sections: [
      {
        h: "What you can test",
        body: [
          {
            table: {
              columns: ["Problem", "What you'll see", "Likely cause"],
              rows: [
                ["Dead key", "Never lights up", "Failed switch, dirt or a broken trace"],
                ["Chattering", "Two presses logged with a tiny gap", "Worn or dirty mechanical switch"],
                ["Ghosting", "A key you didn't press lights up", "Keyboard matrix without anti-ghosting"],
                ["Low rollover", "Some held keys don't register", "Keyboard limited to 2–6 keys at once"],
                ["Wrong layout", "A different key lights up", "OS layout set to another language"],
              ],
            },
          },
        ],
      },
      {
        h: "Rollover and ghosting explained",
        body: [
          "Rollover is how many keys a keyboard registers at the same time. Cheap office keyboards may manage only 2 or 3 in some combinations; gaming keyboards advertise 6KRO or NKRO (every key). Ghosting is when a keyboard reports a key you didn't press because of how its wires are arranged. For games, test the combinations you actually use, like W + A + Shift + Space.",
        ],
      },
      {
        h: "Fixing a key that doesn't work",
        body: [
          {
            list: [
              "Try another USB port, or re-pair the Bluetooth keyboard and replace its batteries.",
              "Clean under the keycap with compressed air; on mechanical keyboards, pull the cap and clean the switch.",
              "Check your OS keyboard layout matches the printed keys.",
              "If one key chatters on a hot-swap keyboard, swap the switch; otherwise many keyboard apps offer a debounce setting.",
            ],
          },
          "Test your mouse with the Mouse Tester, and your speed with the Typing Speed Test once everything works.",
        ],
      },
    ],
    faq: [
      { q: "Why doesn't the Fn key light up?", a: "Fn is handled inside the keyboard itself and never reaches the browser. Some media keys are handled by the operating system for the same reason." },
      { q: "Why can't I test Ctrl + W or Ctrl + T?", a: "Browsers reserve some shortcuts (close tab, new tab) and don't pass them to pages." },
      { q: "Does it work for laptop keyboards?", a: "Yes. Use the compact layout to match most laptops." },
      { q: "How do I test a Mac keyboard?", a: "The same way; Command and Option show as the Meta and Alt keys." },
      { q: "Is anything I type recorded?", a: "No. Key presses are shown on screen only and aren't stored or sent." },
    ],
  },

  "webcam-test": {
    title: "Webcam Test: Is My Camera Working? Check It",
    description: "Test your webcam online: live preview, real resolution and frame rate, device picker, mirror, grid and snapshots. Private: nothing is recorded or uploaded.",
    intro: [
      "Choose a camera and resolution and press Start. You see a live preview plus the resolution your camera actually delivers, not just what the box claims, the measured frames per second, the maximum it supports and which device is in use. That's how you catch a \"1080p\" webcam that really sends 720p, or a camera dropping to 15 fps in dim light.",
      "Mirror the preview, overlay a rule-of-thirds grid to frame yourself for calls, and save snapshots as PNG. Nothing is recorded or uploaded.",
    ],
    steps: [
      "Choose a camera and a resolution, then press Start.",
      "Allow camera access when your browser asks.",
      "Check the resolution and fps; take a snapshot if you like.",
    ],
    sections: [
      {
        h: "Camera not working? Fix it step by step",
        body: [
          {
            list: [
              "Check for a physical privacy shutter or a camera kill switch (some laptops have an F-key for it).",
              "Close other apps that may be using the camera: Zoom, Teams, Skype, OBS. Only one app can use it at a time on Windows.",
              "Browser permission: click the lock icon next to the address bar and set Camera to Allow, then reload.",
              "Windows: Settings → Privacy & security → Camera, allow apps and desktop apps to access it.",
              "Mac: System Settings → Privacy & Security → Camera, turn on your browser.",
              "USB webcams: try another port, ideally directly on the computer rather than a hub.",
            ],
            ordered: true,
          },
        ],
      },
      {
        h: "Looking better on video calls",
        body: [
          {
            list: [
              "Light from the front: face a window or a lamp. Light behind you turns you into a silhouette and lowers the frame rate.",
              "Camera at eye level; raise a laptop on books.",
              "Use the grid: eyes on the top third line, a little space above your head.",
              "Check that the camera reaches 30 fps; lower fps usually means too little light.",
            ],
          },
          "Test your audio too, with the Microphone Test, and record a practice clip with the Webcam Recorder.",
        ],
      },
    ],
    faq: [
      { q: "How do I know if my webcam is working?", a: "Press Start and allow access. If you see yourself, it works. Check the reported resolution and fps to see how well." },
      { q: "Is the webcam test private?", a: "Yes. The video is shown only on your screen. Nothing is recorded, saved or uploaded unless you take a snapshot, which downloads to your device." },
      { q: "Why is my webcam image mirrored?", a: "Previews are often mirrored because that feels natural, like a mirror. Others on a call see you unmirrored. Toggle Mirror to compare." },
      { q: "Why is my camera blurry or dark?", a: "Usually low light or a dirty lens. Add light in front of you and wipe the lens; cheap webcams also drop resolution in dim rooms." },
      { q: "Does it work on phones?", a: "Yes, in mobile Safari and Chrome; choose front or back camera in the device list." },
    ],
  },
};
