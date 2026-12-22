# UNFCK for Firefox: addons.mozilla.org listing

Build: `npm run build` (site), then `node packages/extension/build.mjs`.
Test: `node packages/extension/test-firefox.mjs` (real Firefox, throwaway profile) and `npx addons-linter packages/extension/unfck-extension-firefox-<version>.zip`.
Upload: `packages/extension/unfck-extension-firefox-<version>.zip` at https://addons.mozilla.org/developers/addon/submit/distribution, "On this site".

**Compatible with:** Firefox (desktop) only. Leave Firefox for Android unticked: the address-bar keyword and the right-click menu don't exist there.

**Do you use a bundler, minifier or template engine?** No. `catalog.js` is a generated list of tool names, readable as is. All code in the zip is the source.

**Name:** UNFCK: free PDF, image and video tools

**Add-on URL:** unfck

**Summary (max 250):** Search 782 free tools for PDF, image, video, audio and text from the toolbar, the address bar or a right-click. They run in your browser, so files are never uploaded. No account.

**Description:**

UNFCK puts 782 free tools one shortcut away: merge and compress PDFs, convert HEIC to JPG, shrink images to an exact size, remove backgrounds, compress and convert video, cut audio, format JSON, and hundreds more.

Every tool opens on unfck.site and runs inside Firefox. Your files are processed on your own device and never uploaded. There is no account, no paywall and no daily limit.

What the add-on does:

- Search all 782 tools from the toolbar. Press Alt+Shift+U, type what you need, press Enter.
- Type "unfck" in the address bar, then a space and your search, for example "unfck heic to jpg".
- Right-click a PDF, image, video or audio link and choose "Find UNFCK tools for this file".
- Your last five tools appear first.

Privacy: the add-on collects nothing and sends nothing. It has no access to the pages you visit. It saves only the list of your last five tools, in Firefox's local extension storage.

**Categories:** Download, Documents & Media; Other (or the nearest on offer).

**Support website:** https://unfck.site/contact  **Homepage:** https://unfck.site  **Support email:** your choice; it is public.

**License:** All Rights Reserved, unless the repo gets a licence (the bundled fonts are OFL; their licences are in the zip).

**Privacy policy:** tick "This add-on has a privacy policy" and paste: "UNFCK for Firefox does not collect, store on a server or send any data. It saves the IDs of the last five tools you opened in Firefox's local extension storage. Removing the add-on deletes them. The website it opens has its own policy at https://unfck.site/privacy."

**Notes to reviewer:** No build step is needed to read the code. The add-on makes no network requests; it only opens unfck.site pages in a tab. To test: click the toolbar button and search "merge pdf"; type "unfck compress pdf" in the address bar; right-click any image and pick "Find UNFCK tools for this file". No login is needed.

**Screenshots:** `store/out/search-1280x800.png`, `store/out/private-1280x800.png`, `store/out/omni-1280x800.png`.
