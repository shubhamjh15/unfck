import { eq, eq2, err, fn, has, type Case, type Suite } from "../types";

const stat = (input: { text?: string; values?: Record<string, unknown> }, label: string, re: RegExp, opts?: Record<string, unknown>): Case =>
  fn(`${label} ~ ${re}`, input, (o) => {
    const s = o.stats?.find((x) => x.label === label);
    return s && re.test(s.value) ? undefined : `${label}: ${s?.value ?? "missing"}`;
  }, opts);

const ROBOTS = "User-agent: *\nDisallow: /admin/\nAllow: /admin/public\nDisallow: /*.pdf$\n\nUser-agent: GPTBot\nDisallow: /\n\nSitemap: https://example.com/sitemap.xml";
const verdict = (path: string, agent: string, want: "Allowed" | "Blocked"): Case =>
  fn(`${agent} ${path} = ${want}`, { text: ROBOTS, text2: path }, (o) => {
    const r = o.table?.rows.find((x) => x[0] === path && String(x[1]).startsWith(agent));
    return r?.[2] === want ? undefined : JSON.stringify(r);
  });
const PAGE = `<!doctype html><html lang="en"><head><title>Free PDF tools that run in your browser</title><meta name="description" content="Merge, split and compress PDFs without uploading them."><link rel="canonical" href="https://unfck.site/"><meta name="viewport" content="width=device-width"><meta property="og:title" content="UNFCK"><meta property="og:image" content="https://unfck.site/og.png"></head><body><h1>PDF tools</h1><img src="a.png"><img src="http://x.com/b.png" alt="b"><h3>skip</h3></body></html>`;

export const suite: Suite = {
  "utm-builder": [
    fn("builds url", { values: { url: "https://unfck.site/tools?x=1", source: "Newsletter", medium: "email", campaign: "Dec Launch", lowercase: true } }, (o) => (o.text === "https://unfck.site/tools?x=1&utm_source=newsletter&utm_medium=email&utm_campaign=dec+launch" ? undefined : o.text)),
    err({ values: { url: "https://a.com", source: "" } }, undefined, "source required"),
  ],
  "url-cleaner": [
    eq("https://example.com/p?utm_source=x&fbclid=abc&id=7#top", "https://example.com/p?id=7#top"),
    eq("https://shop.com/x?gclid=1&igshid=2", "https://shop.com/x", undefined, "all tracking removed"),
    eq("https://ex.com/a?b=1#c", "https://ex.com/a", { all: true, hash: true }, "strip everything"),
  ],
  "slug-generator": [eq("10 Tips & Tricks for Cr\u00e8me Br\u00fbl\u00e9e!", "10-tips-and-tricks-for-creme-brulee"), eq("Stra\u00dfe  --  N\u00f8rd", "strasse-nord", undefined, "ss and slashed o"), eq("Hello World", "Hello_World", { separator: "_", lowercase: false }, "underscore")],
  "keyword-density-calculator": [
    fn("counts", { text: "Privacy tools. Privacy matters. Free tools for privacy." }, (o) => (o.table?.rows[0][0] === "privacy" && o.table.rows[0][1] === 3 ? undefined : JSON.stringify(o.table?.rows[0]))),
    stat({ text: "local first tools are local first" }, '"local first"', /^2\u00d7/, { keyword: "local first" }),
  ],
  "robots-txt-validator": [
    verdict("/admin/settings", "Googlebot", "Blocked"),
    verdict("/admin/public/x", "Googlebot", "Allowed"),
    verdict("/docs/file.pdf", "Googlebot", "Blocked"),
    verdict("/docs/file.pdf?x=1", "Googlebot", "Allowed"),
    verdict("/blog", "GPTBot", "Blocked"),
    verdict("/blog", "Bingbot", "Allowed"),
    fn("flags unsupported noindex", { text: "User-agent: *\nNoindex: /x", text2: "" }, (o) => (o.warnings?.some((w) => /Noindex/.test(w)) ? undefined : "no warning")),
  ],
  "sitemap-xml-validator": [
    stat({ text: `<?xml version="1.0"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>https://a.com/</loc><lastmod>2026-12-03</lastmod></url><url><loc>https://a.com/b</loc></url></urlset>` }, "Problems", /^0$/),
    stat({ text: `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>/rel</loc><priority>2</priority></url><url><loc>https://a.com/</loc><lastmod>03/12/2026</lastmod></url><url><loc>https://a.com/</loc></url></urlset>` }, "Problems", /^[4-9]$/),
    err("<urlset><url>"),
  ],
  "seo-analyzer": [
    stat({ text: PAGE }, "Images without alt", /^1 of 2$/),
    fn("finds issues", { text: PAGE }, (o) => (/insecure http/.test(o.text ?? "") && /alt attribute/.test(o.text ?? "") ? undefined : o.text)),
    stat({ text: PAGE }, "Canonical", /unfck\.site/),
  ],
  "heading-structure-checker": [fn("outline + skip warning", { text: "<h1>A</h1><h3>B</h3>" }, (o) => (o.text === "H1  A\n    H3  B" && o.warnings?.some((w) => /H1 to H3/.test(w)) ? undefined : `${o.text} ${o.warnings}`)), err("<p>no headings</p>")],
  "link-extractor": [
    fn("resolves and labels", { text: '<a href="/about">About</a><a href="https://x.com" rel="nofollow">X</a>' }, (o) => {
      const r = o.table?.rows ?? [];
      return r[0]?.[0] === "https://example.com/about" && r[0]?.[3] === "internal" && r[1]?.[3] === "external" ? undefined : JSON.stringify(r);
    }, { base: "https://example.com/" }),
    has("see https://a.com/x, and https://b.com.", "https://b.com", { base: "" }, "plain text urls"),
  ],
  "schema-markup-generator": [
    fn("faq json-ld", { values: { type: "FAQPage", items: "Is it free? | Yes.\nUploads? | Never." } }, (o) => {
      const j = JSON.parse((o.text ?? "").replace(/<\/?script[^>]*>/g, ""));
      return j["@type"] === "FAQPage" && j.mainEntity.length === 2 ? undefined : o.text;
    }),
    fn("empty fields dropped", { values: { type: "Organization", name: "UNFCK", url: "https://unfck.site", image: "" } }, (o) => (!/logo/.test(o.text ?? "") ? undefined : o.text)),
    err({ values: { type: "FAQPage", items: "no pipe" } }),
  ],
  "redirect-generator": [
    eq("/old /new", "RewriteEngine On\nRewriteRule ^old$ /new [R=301,L]"),
    eq("/a.html -> /b", "location = /a.html { return 302 /b; }", { format: "nginx", code: "302" }, "nginx"),
    err("/only-one"),
  ],
  "hreflang-generator": [has("en https://e.com/\nde https://e.com/de/", '<link rel="alternate" hreflang="de" href="https://e.com/de/" />'), err("english https://e.com/")],
};

void eq2;
