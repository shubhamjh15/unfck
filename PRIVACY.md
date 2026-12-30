# Privacy at UNFCK

Short version: your files and what you type stay on your device. We don't have a server that could receive them.

## What happens to your files

- Files are opened by your browser with the File API and processed inside the page you're on (JavaScript, WebAssembly, canvas, Web Audio).
- Nothing you drop, paste or type is uploaded, stored or logged by UNFCK.
- Results are created in memory and handed to you as downloads. Closing the tab discards everything.

You can verify this: open your browser's developer tools, go to the Network tab, and run any tool. You'll see the tool's own code load, and no request carrying your file.

## Network requests tools may make

- The site's own code, loaded the first time you open a tool.
- **Video tools only:** the FFmpeg engine (about 31 MB) from the jsDelivr CDN, the first time you use a video tool. It's cached by your browser afterwards. It's a program download; none of your data is sent with it.

## Microphone, camera and screen

Device tests and recorders ask for access only after you press start, through your browser's own permission prompt. Audio and video are analysed or recorded inside the page and stop as soon as you stop or leave. Recordings exist only in the tab's memory until you download them.

## What we store on your device

Only small preferences, in your browser's `localStorage`:

| Key | What | When |
| --- | --- | --- |
| `unfck:favorites` | ids of tools you starred | when you star a tool |
| `unfck:recent` | ids of tools you opened, with timestamps | when you open a tool |
| `unfck:sidebar` | whether the sidebar is collapsed | when you collapse it |
| `unfck:ruler:*` | ruler calibration | when you save a calibration |
| `unfck:pomodoro` | Pomodoro settings | when you change them |
| `unfck:invoice:draft`, `unfck:invoice:me` | invoice draft / your business details | only if you turn on autosave or press "Remember my details" |
| `unfck:signatures` | saved signatures | only if you turn on "Remember on this device" |

Clear them any time from your browser settings (or the Privacy page). Nothing here is sent anywhere.

## Analytics and ads

Pages carry a few labelled ads, up to five on a tool page, below the tool and never inside it. One more can open in the corner: it leaves when you start using the tool, and if you close it, it stays closed for the rest of your visit. They come from [Adsterra](https://adsterra.com/privacy-policy/). When an ad loads, Adsterra and its advertisers receive ordinary connection details such as your IP address and browser type, and may set cookies or similar identifiers.

The ads run on a separate address (ads.unfck.site) in closed-off frames. They cannot read the page, the files you open, what you type or anything saved on unfck.site. In Europe no ad loads until you allow it, and you can change that choice on the privacy page at any time. Every tool works either way. Details: [unfck.site/privacy](https://unfck.site/privacy#ads).

Sponsors shown on the site are plain links: they never receive information about you or your files.
