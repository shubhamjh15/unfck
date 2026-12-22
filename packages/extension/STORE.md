# UNFCK browser extension: Chrome Web Store listing

Build: `npm run build` (site), then `node packages/extension/build.mjs` and `node packages/extension/shots.mjs`.
Upload `packages/extension/unfck-extension-<version>.zip`. Images are in `packages/extension/store/out/`.

## Store listing tab

**Name** (from the manifest): UNFCK: free PDF, image and video tools

**Summary** (from the manifest, max 132 chars): Search 782 free tools for PDF, image, video, audio and text. They run in your browser, so files are never uploaded.

**Category:** Tools. **Language:** English.

**Description:**

UNFCK puts 782 free tools one keystroke away: merge and compress PDFs, convert HEIC to JPG, shrink images to an exact size, remove backgrounds, compress and convert video, cut audio, format JSON, and hundreds more.

Every tool runs on unfck.site inside your browser. Your files are processed on your own device and never uploaded. There is no account, no paywall and no daily limit.

What the extension does:
• Search all 782 tools from the toolbar. Press Alt+Shift+U, type what you need, press Enter.
• Type "unfck" in the address bar, then a space and your search, for example "unfck heic to jpg".
• Right-click a PDF, image, video or audio link and choose "Find UNFCK tools for this file" to open the tools for that file type.
• Your last five tools appear first, so the ones you use most are always on top.

Privacy: the extension does not collect, store or send any data. It has no access to the pages you visit. The only thing it saves is the list of your recent tools, kept in your browser's local extension storage.

**Graphic assets:** icon 128 (`dist/icons/icon-128.png`), screenshots `search-1280x800.png`, `private-1280x800.png`, `omni-1280x800.png`, small promo tile `tile-440x280.png`.

**Official URL:** https://unfck.site (verify the domain in Search Console first if you want it shown as verified).
**Homepage URL:** https://unfck.site
**Support URL:** https://unfck.site/contact

## Privacy practices tab

**Single purpose:** Open the right UNFCK tool quickly: search UNFCK's tool list from the toolbar or the address bar, and open the tools for a file type from the right-click menu.

**Permission justifications:**
- `storage`: saves the IDs of the last five tools the user opened, so they appear first in the popup. Nothing else is stored and nothing leaves the device.
- `contextMenus`: adds one right-click item, "Find UNFCK tools for this file", on links, images, video and audio. It reads only the clicked item's URL to pick the matching tool category, then opens that unfck.site page.

**Host permissions:** none. **Remote code:** No, the extension does not use remote code. All code is in the package.

**Data usage:** tick nothing. The extension does not collect or use any of the listed data types.
Certify all three statements: no selling or transfer of data, no use unrelated to the single purpose, no use for creditworthiness or lending.

**Privacy policy URL:** https://unfck.site/privacy
