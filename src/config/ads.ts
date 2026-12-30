/**
 * Network ads (Adsterra display banners). Everything ad-related hangs off this one switch.
 *
 * The ad tag never runs on unfck.site itself. It is scrambled third-party code, and this origin holds
 * people's open files, saved signatures and invoice drafts. It runs on its own host
 * (workers/ads-frame), inside a sandboxed frame that cannot read or redirect the page.
 *
 * Adsterra's publisher terms (4.7) need their written consent for a frame. Their support gave it in the
 * account chat on 30 December 2026, for these three sizes on ads.unfck.site, shown only on unfck.site.
 * Two ads per page at most: a banner below the tool (or a guide's first method) and a box deep in the
 * guide. Never inside a tool, no pop-ups, nothing that follows the reader.
 * Set `live` to false and redeploy to take every ad, and the text about them, off the site.
 */
const preview = process.env.NEXT_PUBLIC_ADS_PREVIEW ?? "";

export const ADS = {
  live: false || Boolean(preview),
  network: "Adsterra",
  networkPrivacy: "https://adsterra.com/privacy-policy/",
  /** Host that serves the ad frames. NEXT_PUBLIC_ADS_PREVIEW points it at a local stand-in for tests. */
  preview: Boolean(preview),
  frame: preview || "https://ads.unfck.site",
};

export type AdSize = "728x90" | "320x50" | "300x250";
