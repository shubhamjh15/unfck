/** Side-effect module: registers every custom tool UI (each lazy-loaded). */
import { registerCustom } from "./index";

registerCustom("screenshot-studio", () => import("@/components/studio/screenshot/ScreenshotStudio"));
