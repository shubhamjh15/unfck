/** Side-effect module: registers every custom tool UI (each lazy-loaded). */
import { registerCustom } from "./index";

registerCustom("screenshot-studio", () => import("@/components/studio/screenshot/ScreenshotStudio"));
registerCustom("photo-editor", () => import("@/components/studio/photo/PhotoEditor"));
registerCustom("pdf-organizer", () => import("@/components/studio/pdf/PdfOrganizer"));
registerCustom("pdf-editor", () => import("@/components/studio/pdf/PdfEditor"));
registerCustom("code-to-image", () => import("@/components/studio/code/CodeImage"));
registerCustom("meme-generator", () => import("@/components/studio/meme/MemeStudio"));
registerCustom("invoice-generator", () => import("@/components/studio/invoice/InvoiceStudio"));
registerCustom("online-ruler", () => import("@/components/tools/OnlineRuler"));
registerCustom("keyboard-tester", () => import("@/components/tools/KeyboardTester"));
registerCustom("mouse-tester", () => import("@/components/tools/MouseTester"));
registerCustom("screen-test", () => import("@/components/tools/ScreenTest"));
registerCustom("refresh-rate-test", () => import("@/components/tools/RefreshRate"));
registerCustom("mic-test", () => import("@/components/tools/MicTest"));
registerCustom("webcam-test", () => import("@/components/tools/WebcamTest"));
registerCustom("speaker-test", () => import("@/components/tools/SpeakerTest"));
registerCustom("tone-generator", () => import("@/components/tools/ToneGenerator"));
registerCustom("metronome", () => import("@/components/tools/Metronome"));
registerCustom("online-tuner", () => import("@/components/tools/Tuner"));
registerCustom("bpm-tapper", () => import("@/components/tools/BpmTapper"));
registerCustom("reaction-time-test", () => import("@/components/tools/ReactionTime"));
registerCustom("typing-test", () => import("@/components/tools/TypingTest"));
registerCustom("stopwatch", () => import("@/components/tools/Stopwatch"));
registerCustom("countdown-timer", () => import("@/components/tools/CountdownTimer"));
registerCustom("pomodoro-timer", () => import("@/components/tools/Pomodoro"));
registerCustom("audio-editor", () => import("@/components/studio/audio/AudioEditor"));
registerCustom("recorder", () => import("@/components/tools/Recorder"));
