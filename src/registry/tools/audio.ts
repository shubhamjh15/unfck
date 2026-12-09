import { family, opt } from "../define";
import type { OptionSpec, ToolDef } from "../types";

const AUDIO = "audio/*,.mp3,.wav,.m4a,.aac,.ogg,.oga,.opus,.flac,.webm,.weba,.mp4,.mov,.m4v,.3gp";
const au = family("audio", "media", "file", { accept: AUDIO, multiple: true, capabilities: ["webaudio"], processingMode: "browser-api", inputFormats: ["mp3", "wav", "m4a", "ogg", "flac", "webm", "opus", "aac"], outputFormats: ["mp3", "wav"] });

const format = (d = "mp3"): OptionSpec => opt.select("format", "Save as", [["mp3", "MP3"], ["wav", "WAV (lossless)"]], d);
const bitrate: OptionSpec = opt.select("bitrate", "MP3 quality", [["320", "320 kbps (best)"], ["256", "256 kbps"], ["192", "192 kbps (recommended)"], ["128", "128 kbps (smaller)"], ["96", "96 kbps (voice)"]], "192");
const channels: OptionSpec = opt.select("channels", "Channels", [["keep", "Keep original"], ["mono", "Mono"], ["stereo", "Stereo"]], "keep");
const rate: OptionSpec = opt.select("sampleRate", "Sample rate", [["0", "Keep original"], ["48000", "48 kHz"], ["44100", "44.1 kHz (CD)"], ["32000", "32 kHz"], ["22050", "22.05 kHz"], ["16000", "16 kHz (speech)"]], "0");
const common = [format(), bitrate, channels, rate];
const ENC = "Encoding uses the LAME MP3 encoder (compiled to JavaScript) and a WAV writer, both running in this tab.";
const DEC = "Decoding uses your browser's own audio decoders, so supported input formats depend on the browser: MP3, WAV, AAC/M4A, OGG Vorbis/Opus and FLAC work in current Chrome, Edge and Firefox. Safari's OGG support is recent and patchy, so use one of those browsers if an OGG file won't open.";

const NAMES: Record<string, string> = { mp3: "MP3", wav: "WAV", m4a: "M4A", aac: "AAC", ogg: "OGG", flac: "FLAC", webm: "WebM", opus: "Opus", mp4: "MP4", mov: "MOV" };
const conv = (from: string, to: "mp3" | "wav", accept: string, extra: Partial<ToolDef> = {}) =>
  au(`${from}-to-${to}`, `${NAMES[from]} to ${NAMES[to]}`, `Convert ${NAMES[from]} to ${NAMES[to]} in your browser. Batch convert, no upload, no limits.`, {
    processor: "convert",
    params: { to },
    accept,
    inputFormats: [from],
    outputFormats: [to],
    options: to === "mp3" ? [{ ...format("mp3"), type: "select", options: [{ value: "mp3", label: "MP3" }] }, bitrate, channels, rate] : [{ ...format("wav"), options: [{ value: "wav", label: "WAV" }] }, opt.select("bits", "Bit depth", [["16", "16-bit (CD)"], ["24", "24-bit"], ["32", "32-bit float"]], "16"), channels, rate],
    keywords: [`${from} to ${to}`, `convert ${from}`, `${from} converter`, "audio converter"],
    aliases: [`${from} to ${to} converter`, `${from}2${to}`, `change ${from} to ${to}`],
    about: `Converts ${NAMES[from]} files to ${NAMES[to]} on your device. ${to === "mp3" ? "MP3 plays everywhere; 192 kbps is transparent for most music, 96\u2013128 kbps is plenty for speech." : "WAV is uncompressed PCM: larger files, but no further quality loss and accepted by every editor."} ${DEC}`,
    limitations: [to === "mp3" && from !== "wav" ? "Converting one lossy format to another loses a little quality; pick a high bitrate to keep it inaudible." : "", "Tags (title, artist, cover art) aren't copied to the new file."].filter(Boolean),
    related: ["audio-converter", "audio-editor", "audio-cutter"],
    ...extra,
  });

const VIDEO = "video/*,.mp4,.mov,.m4v,.webm,.mkv,.3gp";

export const audioTools: ToolDef[] = [
  au("audio-converter", "Audio Converter", "Convert any audio (MP3, WAV, M4A, OGG, FLAC, WebM) to MP3 or WAV, with bitrate, channels and sample rate.", {
    processor: "convert",
    options: common,
    isFeatured: true,
    keywords: ["audio converter", "convert audio", "mp3 converter", "wav converter", "music converter", "sound converter", "m4a converter", "flac converter"],
    aliases: ["online audio converter", "convert to mp3", "audio file converter", "mp3 maker"],
    about: `Turn any audio your browser can play into MP3 (96\u2013320 kbps) or WAV (16/24/32-bit), optionally converting to mono or stereo and changing the sample rate. Several files convert in one go. ${ENC} ${DEC}`,
    how: ["Drop one or more audio files.", "Pick MP3 or WAV and the quality.", "Convert, then download each file or all as a ZIP."],
    limitations: ["Tags and cover art are not copied.", "Very long files need enough memory to hold the uncompressed audio (about 10 MB per minute of stereo)."],
    related: ["audio-editor", "mp3-cutter", "audio-joiner", "extract-audio-from-video"],
  }),
  conv("wav", "mp3", ".wav,audio/wav,audio/x-wav", { isFeatured: true }),
  conv("m4a", "mp3", ".m4a,.aac,audio/mp4,audio/aac,audio/x-m4a"),
  conv("ogg", "mp3", ".ogg,.oga,audio/ogg"),
  conv("flac", "mp3", ".flac,audio/flac,audio/x-flac"),
  conv("webm", "mp3", ".webm,.weba,audio/webm,video/webm"),
  conv("opus", "mp3", ".opus,.ogg,audio/ogg,audio/opus"),
  conv("aac", "mp3", ".aac,.m4a,audio/aac,audio/mp4"),
  conv("mp3", "wav", ".mp3,audio/mpeg"),
  conv("m4a", "wav", ".m4a,.aac,audio/mp4,audio/x-m4a"),
  conv("ogg", "wav", ".ogg,.oga,audio/ogg"),
  conv("flac", "wav", ".flac,audio/flac,audio/x-flac"),
  au("extract-audio-from-video", "Extract Audio from Video", "Pull the sound track out of an MP4, MOV or WebM video and save it as MP3 or WAV.", {
    processor: "convert",
    accept: VIDEO,
    inputFormats: ["mp4", "mov", "webm", "m4v"],
    options: common,
    isFeatured: true,
    keywords: ["extract audio", "video to mp3", "mp4 to mp3", "get audio from video", "rip audio", "video to audio"],
    aliases: ["video to audio converter", "mp4 to audio", "audio extractor", "convert video to mp3"],
    about: `Your browser decodes the video's audio track directly (no video frames are processed), then it's encoded to MP3 or WAV on your device. ${DEC}`,
    how: ["Drop a video.", "Choose MP3 or WAV.", "Convert and download the audio."],
    limitations: ["Videos without an audio track can't be converted.", "MKV and AVI containers usually can't be decoded by browsers."],
    related: ["mp4-to-mp3", "audio-converter", "audio-editor"],
  }),
  conv("mp4", "mp3", VIDEO, { inputFormats: ["mp4", "mov", "m4v"], related: ["extract-audio-from-video", "audio-converter"] }),
  conv("mov", "mp3", VIDEO, { inputFormats: ["mov"] }),
  au("mp3-cutter", "MP3 Cutter", "Cut a part out of any song or recording by start and end time, with optional fades. Great for ringtones.", {
    processor: "cut",
    multiple: false,
    options: [opt.text("start", "Start (m:ss)", "0:00", { placeholder: "0:30" }), opt.text("end", "End (m:ss, empty = to the end)", "", { placeholder: "1:00" }), opt.num("fadeIn", "Fade in (seconds)", 0, { min: 0, max: 30, step: 0.5 }), opt.num("fadeOut", "Fade out (seconds)", 0, { min: 0, max: 30, step: 0.5 }), ...common],
    keywords: ["mp3 cutter", "cut mp3", "trim audio", "audio trimmer", "ringtone maker", "cut song", "audio cutter"],
    aliases: ["audio cutter", "mp3 trimmer", "song cutter", "make ringtone"],
    about: "Type a start and end time (like 0:45 and 1:15) to keep just that part, with optional fade in and fade out so it doesn't start or stop abruptly. For cutting by eye on a waveform, use the Audio Editor.",
    how: ["Drop the audio file.", "Enter start and end times.", "Add fades if you like, and download."],
    related: ["audio-editor", "audio-fade", "audio-joiner"],
  }),
  au("audio-cutter", "Audio Cutter", "Trim any audio file to a start and end time and save it as MP3 or WAV.", {
    processor: "cut",
    multiple: false,
    options: [opt.text("start", "Start (m:ss)", "0:00"), opt.text("end", "End (m:ss, empty = to the end)", ""), opt.num("fadeIn", "Fade in (seconds)", 0, { min: 0, max: 30, step: 0.5 }), opt.num("fadeOut", "Fade out (seconds)", 0, { min: 0, max: 30, step: 0.5 }), ...common],
    keywords: ["audio cutter", "trim audio", "cut audio online", "wav cutter"],
    aliases: ["audio trimmer", "trim mp3"],
    about: "Keeps the part of the recording between the start and end you type, optionally with fades, and saves it as MP3 or WAV.",
    related: ["mp3-cutter", "audio-editor"],
  }),
  au("audio-joiner", "Audio Joiner", "Join several audio files into one, in your order, with optional gaps or fades between tracks.", {
    processor: "join",
    minFiles: 2,
    options: [opt.num("gap", "Silence between files (seconds)", 0, { min: 0, max: 10, step: 0.5 }), opt.num("crossfade", "Fade between files (seconds)", 0, { min: 0, max: 10, step: 0.5 }), ...common],
    keywords: ["audio joiner", "merge mp3", "combine audio", "join mp3", "merge audio files", "concatenate audio"],
    aliases: ["mp3 merger", "audio merger", "combine mp3 files", "join songs"],
    about: "Combines files one after another in the order you set (use the arrows). Different sample rates and mono/stereo files are matched automatically, so mixing a phone voice memo with a WAV just works. Add a gap of silence or fades between tracks.",
    how: ["Drop two or more files and put them in order.", "Set a gap or fade if you want.", "Join and download one file."],
    related: ["audio-editor", "audio-converter", "mp3-cutter"],
  }),
  au("volume-booster", "Volume Booster", "Make audio louder or quieter by a set number of decibels, or normalize it to a target peak.", {
    processor: "volume",
    options: [opt.select("mode", "Mode", [["gain", "Change by dB"], ["normalize", "Normalize peak"]]), opt.range("db", "Change (dB)", 6, -30, 30, 0.5, { unit: " dB" }), opt.range("target", "Normalize to (dBFS)", -1, -20, 0, 0.5, { unit: " dB" }), ...common],
    keywords: ["volume booster", "increase volume", "make audio louder", "amplify audio", "normalize audio", "boost mp3 volume"],
    aliases: ["audio amplifier", "mp3 volume booster", "louder audio", "normalize mp3"],
    about: "Raise or lower the volume by a fixed amount, or normalize so the loudest moment sits exactly at your target level (\u22121 dBFS is a safe default). Boosting past 0 dBFS clips; normalize avoids that automatically.",
    related: ["audio-normalizer", "audio-editor"],
  }),
  au("audio-normalizer", "Audio Normalizer", "Normalize audio so its loudest peak hits a target level without clipping.", {
    processor: "volume",
    params: {},
    options: [opt.select("mode", "Mode", [["normalize", "Normalize peak"]]), opt.range("target", "Target peak (dBFS)", -1, -20, 0, 0.5, { unit: " dB" }), ...common],
    keywords: ["normalize audio", "audio normalizer", "peak normalize", "even out volume"],
    aliases: ["mp3 normalizer", "normalize volume"],
    about: "Scales the whole file so the loudest sample reaches the target, making quiet recordings usable without distortion. This is peak normalization (not loudness compression), so the dynamics stay natural.",
    related: ["volume-booster", "audio-info"],
  }),
  au("audio-speed-changer", "Audio Speed Changer", "Speed up or slow down audio from 0.25\u00d7 to 4\u00d7 (pitch changes with speed, like a tape).", {
    processor: "speed",
    options: [opt.range("rate", "Speed", 1.25, 0.25, 4, 0.05, { unit: "\u00d7" }), ...common],
    keywords: ["speed up audio", "slow down audio", "audio speed", "change mp3 speed", "nightcore", "slowed"],
    aliases: ["audio speed changer", "mp3 speed changer", "slowed and reverb", "nightcore maker"],
    about: "Resamples the audio to play faster or slower. Like speeding up a record, pitch rises with speed and falls when slowed, which is exactly the effect behind nightcore and slowed edits.",
    limitations: ["Pitch is not preserved (no time-stretching)."],
    related: ["audio-editor", "reverse-audio"],
  }),
  au("reverse-audio", "Reverse Audio", "Play any audio backwards and save it as MP3 or WAV.", {
    processor: "reverse",
    options: common,
    keywords: ["reverse audio", "play backwards", "reverse mp3", "backwards song", "reverse voice"],
    aliases: ["audio reverser", "reverse sound", "backmasking"],
    about: "Flips the recording end to start, sample for sample. Fun for voices, useful for reverse-reverb effects and backmasking checks.",
    related: ["audio-speed-changer", "audio-editor"],
  }),
  au("remove-silence-from-audio", "Remove Silence from Audio", "Trim silent parts from the start and end of recordings automatically.", {
    processor: "trimSilence",
    options: [opt.range("threshold", "Silence threshold", -50, -80, -20, 1, { unit: " dB" }), ...common],
    keywords: ["remove silence", "trim silence", "cut silence audio", "silence remover", "dead air"],
    aliases: ["silence trimmer", "auto trim audio"],
    about: "Finds where sound actually begins and ends (anything quieter than the threshold counts as silence) and trims the dead air, leaving 50 ms so nothing is clipped.",
    limitations: ["Silence in the middle of the recording is kept."],
    related: ["audio-editor", "mp3-cutter"],
  }),
  au("audio-fade", "Fade In / Fade Out Audio", "Add a smooth fade in and fade out to the start and end of any audio.", {
    processor: "fade",
    options: [opt.num("fadeIn", "Fade in (seconds)", 2, { min: 0, max: 60, step: 0.5 }), opt.num("fadeOut", "Fade out (seconds)", 3, { min: 0, max: 60, step: 0.5 }), ...common],
    keywords: ["fade in audio", "fade out mp3", "audio fade", "fade music"],
    aliases: ["fade in fade out", "mp3 fade"],
    about: "Applies equal-power fades, which sound smoother than straight linear volume ramps, to the beginning and end.",
    related: ["mp3-cutter", "audio-editor"],
  }),
  au("remove-hum-from-audio", "Remove Hum & Rumble", "Clean low-frequency hum, wind and rumble from recordings with a high-pass filter.", {
    processor: "filter",
    params: { kind: "highpass" },
    options: [opt.range("hz", "Cut below", 80, 20, 300, 5, { unit: " Hz" }), ...common],
    keywords: ["remove hum", "remove rumble", "high pass filter", "wind noise", "low cut"],
    aliases: ["hum remover", "rumble filter", "low cut filter"],
    about: "A 12 dB/octave high-pass filter removes energy below the cutoff: mains hum (50/60 Hz), handling noise, wind and air-conditioning rumble. 80 Hz is safe for voice; use 40\u201360 Hz for music.",
    limitations: ["Hum harmonics above the cutoff remain; this isn't a notch filter."],
    related: ["audio-editor", "audio-normalizer"],
  }),
  au("audio-info", "Audio Info & Loudness", "See duration, sample rate, channels, bitrate, peak and RMS loudness and clipping of any audio file.", {
    processor: "info",
    multiple: false,
    outputFormats: [],
    options: [],
    keywords: ["audio info", "audio metadata", "check bitrate", "audio loudness", "peak level", "clipping check", "sample rate checker"],
    aliases: ["audio analyzer", "mp3 info", "wav info"],
    about: "Decodes the file locally and measures it: exact duration, sample rate, channels, average bitrate, peak level and RMS loudness in dBFS, and how many samples hit full scale (clipping).",
    related: ["audio-normalizer", "audio-editor"],
  }),
];
