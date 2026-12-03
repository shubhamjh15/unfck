/**
 * Product events (PRD \u00a713.1). Only safe metadata: tool ids, timings, counts.
 * NEVER file names, file contents, text, passwords or URLs entered into tools.
 *
 * No analytics provider is wired by default. To enable one (e.g. PostHog or
 * Cloudflare Web Analytics), set window.__UNFCK_ANALYTICS__ = (event, props) => \u2026
 * in a script you control. Events are dropped silently otherwise.
 */
export type EventName =
  | "homepage_viewed"
  | "tools_directory_viewed"
  | "tool_viewed"
  | "tool_search_used"
  | "tool_search_result_clicked"
  | "file_selected"
  | "processing_started"
  | "processing_completed"
  | "processing_failed"
  | "processing_cancelled"
  | "download_clicked"
  | "related_tool_clicked"
  | "support_clicked"
  | "sponsor_clicked";

type SafeProps = Record<string, string | number | boolean>;

export function track(event: EventName, props: SafeProps = {}) {
  if (typeof window === "undefined") return;
  const sink = (window as unknown as { __UNFCK_ANALYTICS__?: (e: string, p: SafeProps) => void }).__UNFCK_ANALYTICS__;
  if (typeof sink !== "function") return;
  try {
    sink(event, props);
  } catch {
    /* analytics must never break a tool */
  }
}
