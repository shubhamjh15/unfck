/**
 * Site-wide configuration. Edit these values; nothing else needs to change.
 */
export const SITE = {
  name: "UNFCK",
  url: "https://unfck.site",
  tagline: "The internet, unfcked.",
  description:
    "Free online tools for PDFs, images, text, code, data, audio and video. No account, no paywall, no uploads: everything runs in your browser.",
  /** Contact address shown on /contact and in the footer. */
  email: "hello@unfck.site",
  /**
   * Buy Me a Coffee (or any support page). Replace with your own link.
   * While empty, support buttons point to /support, which explains how to help.
   */
  supportUrl: "https://buymeacoffee.com/shubham115",
  supportLabel: "Buy me a coffee",
  /** Where sponsors should reach you. */
  sponsorEmail: "sponsor@unfck.site",
  /** Open sponsor slots send people here to DM you directly. */
  sponsorLinkedIn: "https://www.linkedin.com/in/shubham175/",
  /** Public source code, shown on /about. Leave empty to hide. */
  repoUrl: "https://github.com/shubhamjh15/unfck",
  /** The person behind UNFCK: credited on guides and in structured data (E-E-A-T). */
  founder: {
    name: "Shubham",
    role: "Founder of UNFCK",
    profiles: ["https://www.linkedin.com/in/shubham175/", "https://github.com/shubhamjh15"],
  },
};

export const supportHref = () => SITE.supportUrl || "/support";
export const supportExternal = () => Boolean(SITE.supportUrl);
