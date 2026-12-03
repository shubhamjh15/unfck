/** Side-effect module: registers every custom tool UI (each lazy-loaded). */
import { registerCustom } from "./index";

registerCustom("screenshot-studio", () => import("@/components/studio/screenshot/ScreenshotStudio"));
registerCustom("photo-editor", () => import("@/components/studio/photo/PhotoEditor"));
registerCustom("pdf-organizer", () => import("@/components/studio/pdf/PdfOrganizer"));
registerCustom("pdf-editor", () => import("@/components/studio/pdf/PdfEditor"));
registerCustom("code-to-image", () => import("@/components/studio/code/CodeImage"));
registerCustom("meme-generator", () => import("@/components/studio/meme/MemeStudio"));
registerCustom("invoice-generator", () => import("@/components/studio/invoice/InvoiceStudio"));
