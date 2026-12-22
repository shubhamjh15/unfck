// Background script (service worker in Chrome, event page in Firefox): address-bar keyword ("unfck <query>") and the right-click menu.
// It makes no network requests. It only opens unfck.site pages in a tab.
import { search, toolUrl, categoryUrl, categoryName, shelfForUrl, SITE, TOTAL } from "./search.js";

const open = (url, disposition = "newForegroundTab") => {
  if (disposition === "currentTab") chrome.tabs.update({ url });
  else chrome.tabs.create({ url, active: disposition !== "newBackgroundTab" });
};

/* ---------- address bar: type "unfck", then a space ---------- */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

// Chrome styles suggestions with small XML tags; Firefox shows the text exactly as given.
const PLAIN = chrome.runtime.getURL("").startsWith("moz-extension:");
const describe = (t) => (PLAIN ? `${t.name} (${categoryName(t.cat)})` : `<match>${esc(t.name)}</match> <dim>${esc(categoryName(t.cat))}</dim>`);

chrome.omnibox.setDefaultSuggestion({ description: `Search ${TOTAL} free tools on UNFCK` });

chrome.omnibox.onInputChanged.addListener((text, suggest) => {
  const hits = search(text, 6);
  suggest(hits.map((t) => ({ content: toolUrl(t.id), description: describe(t) })));
});

chrome.omnibox.onInputEntered.addListener((text, disposition) => {
  if (text.startsWith(SITE)) return open(text, disposition);
  const best = search(text, 1)[0];
  open(best ? toolUrl(best.id) : `${SITE}/tools`, disposition);
});

/* ---------- right-click a PDF, image, video or audio file ---------- */

const MENU = "unfck-file-tools";

chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: MENU, title: "Find UNFCK tools for this file", contexts: ["link", "image", "video", "audio"] });
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  if (info.menuItemId !== MENU) return;
  const fallback = info.mediaType === "image" ? "image" : info.mediaType === "video" ? "video" : info.mediaType === "audio" ? "audio" : null;
  const shelf = shelfForUrl(info.srcUrl || info.linkUrl || "", fallback);
  open(shelf ? categoryUrl(shelf) : `${SITE}/tools`);
});
