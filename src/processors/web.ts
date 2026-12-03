import { ToolError, type EngineModule } from "@/registry/types";

/* ============================================================
   Web & SEO engine: everything works on text you paste.
   Nothing is fetched from the internet.
   ============================================================ */

const TRACKING = /^(utm_[a-z_]+|fbclid|gclid|gclsrc|dclid|gbraid|wbraid|msclkid|yclid|twclid|ttclid|li_fat_id|mc_cid|mc_eid|_hsenc|_hsmi|hsCtaTracking|mkt_tok|igshid|igsh|si|spm|scid|vero_id|oly_anon_id|oly_enc_id|rb_clickid|s_cid|_ga|_gl|ref_src|ref_url|cmpid|zanpid|epik|sc_campaign|sc_channel|sc_content|sc_medium|sc_outcome|sc_geo|sc_country)$/i;

function url(s: string) {
  const t = s.trim();
  try {
    return new URL(/^[a-z][a-z0-9+.-]*:/i.test(t) ? t : `https://${t}`);
  } catch {
    throw new ToolError(`\u201c${t.slice(0, 60)}\u201d isn't a valid URL.`);
  }
}
const doc = (html: string) => new DOMParser().parseFromString(html, "text/html");
const needHtml = (s: unknown) => {
  const t = String(s ?? "");
  if (!t.trim()) throw new ToolError("Paste the page's HTML (View source, then copy all).");
  return t;
};

let mctx: CanvasRenderingContext2D | null = null;
/** Width in px as Google renders it (Arial 20px titles, 14px descriptions). */
function px(text: string, size: number) {
  mctx ??= document.createElement("canvas").getContext("2d")!;
  mctx.font = `${size}px Arial, Helvetica, sans-serif`;
  return Math.round(mctx.measureText(text).width);
}

export function slugify(s: string, sep = "-", lower = true, maxLen = 0) {
  let r = s
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[\u00df\u1e9e]/g, "ss")
    .replace(/[\u00e6\u00c6]/g, "ae")
    .replace(/[\u00f8\u00d8]/g, "o")
    .replace(/[\u0142\u0141]/g, "l")
    .replace(/&/g, " and ")
    .replace(/['\u2019]/g, "")
    .replace(/[^A-Za-z0-9]+/g, sep)
    .replace(new RegExp(`\\${sep}+`, "g"), sep)
    .replace(new RegExp(`^\\${sep}|\\${sep}$`, "g"), "");
  if (lower) r = r.toLowerCase();
  if (maxLen && r.length > maxLen) r = r.slice(0, maxLen).replace(new RegExp(`\\${sep}[^\\${sep}]*$`), "") || r.slice(0, maxLen);
  return r;
}

const STOP = new Set("a an and are as at be but by for from has have he her his i if in into is it its me my no not of on or our she so that the their them then there these they this to was we were what when which who will with you your".split(" "));

/* ---------------- robots.txt ---------------- */
interface Group {
  agents: string[];
  rules: { allow: boolean; path: string; line: number }[];
}
function parseRobots(txt: string) {
  const groups: Group[] = [];
  const errors: string[] = [];
  const sitemaps: string[] = [];
  let cur: Group | null = null;
  let lastWasAgent = false;
  txt.split(/\r?\n/).forEach((raw, k) => {
    const line = raw.replace(/#.*$/, "").trim();
    if (!line) return;
    const m = /^([A-Za-z-]+)\s*:\s*(.*)$/.exec(line);
    if (!m) return void errors.push(`Line ${k + 1}: not a "field: value" line`);
    const f = m[1].toLowerCase(),
      v = m[2].trim();
    if (f === "user-agent") {
      if (!cur || !lastWasAgent) {
        cur = { agents: [], rules: [] };
        groups.push(cur);
      }
      cur.agents.push(v.toLowerCase());
      lastWasAgent = true;
      return;
    }
    lastWasAgent = false;
    if (f === "allow" || f === "disallow") {
      if (!cur) return void errors.push(`Line ${k + 1}: ${m[1]} before any User-agent`);
      if (v && !v.startsWith("/") && !v.startsWith("*")) errors.push(`Line ${k + 1}: path should start with / (got "${v}")`);
      if (f === "disallow" && !v) return; // "Disallow:" with no value allows everything
      cur.rules.push({ allow: f === "allow", path: v, line: k + 1 });
    } else if (f === "sitemap") {
      if (!/^https?:\/\//i.test(v)) errors.push(`Line ${k + 1}: Sitemap must be an absolute URL`);
      sitemaps.push(v);
    } else if (!["crawl-delay", "host", "clean-param", "noindex"].includes(f)) errors.push(`Line ${k + 1}: unknown field "${m[1]}"`);
    else if (f === "noindex") errors.push(`Line ${k + 1}: "Noindex" in robots.txt is not supported by Google (since 2019)`);
  });
  return { groups, errors, sitemaps };
}
function ruleMatch(path: string, rule: string) {
  // Google: * matches any sequence, $ anchors the end; match from the start
  const re = new RegExp("^" + rule.replace(/[.+?^{}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$|\$$/, "$"));
  return re.test(path);
}
function robotsVerdict(groups: Group[], agent: string, path: string) {
  const ua = agent.toLowerCase();
  // most specific matching group (longest agent token contained in UA); fall back to *
  let best: Group[] = [];
  let bestLen = -1;
  for (const g of groups)
    for (const a of g.agents) {
      if (a === "*") continue;
      if (ua.includes(a) && a.length > bestLen) {
        bestLen = a.length;
        best = [g];
      } else if (ua.includes(a) && a.length === bestLen) best.push(g);
    }
  if (!best.length) best = groups.filter((g) => g.agents.includes("*"));
  const rules = best.flatMap((g) => g.rules);
  let win: { allow: boolean; path: string; line: number } | null = null;
  for (const r of rules)
    if (ruleMatch(path, r.path)) {
      const spec = r.path.replace(/\*/g, "").length;
      const winSpec = win ? win.path.replace(/\*/g, "").length : -1;
      // longest match wins; on a tie, Allow wins
      if (!win || spec > winSpec || (spec === winSpec && r.allow && !win.allow)) win = r;
    }
  return { allowed: !win || win.allow, rule: win, group: best.length ? best[0].agents.join(", ") : "(none: everything allowed)" };
}

/* ---------------- schema.org ---------------- */
const lines = (s: unknown) => String(s ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

export const processors: EngineModule = {
  utm(i) {
    const v = i.values ?? {};
    const u = url(String(v.url ?? ""));
    const set = (k: string, val: unknown) => {
      const s = String(val ?? "").trim();
      if (s) u.searchParams.set(k, v.lowercase ? s.toLowerCase() : s);
    };
    if (!String(v.source ?? "").trim()) throw new ToolError("Campaign source (utm_source) is required, e.g. newsletter, google, linkedin.");
    set("utm_source", v.source);
    set("utm_medium", v.medium);
    set("utm_campaign", v.campaign);
    set("utm_term", v.term);
    set("utm_content", v.content);
    set("utm_id", v.id);
    const out = u.toString();
    return { text: out, stats: [{ label: "Length", value: `${out.length} characters` }, { label: "Parameters", value: [...u.searchParams.keys()].filter((k) => k.startsWith("utm_")).join(", ") }] };
  },
  clean(i, o) {
    const rows: (string | number)[][] = [];
    const out: string[] = [];
    for (const l of lines(i.text)) {
      let u: URL;
      try {
        u = url(l);
      } catch {
        out.push(l);
        rows.push([l, "not a URL", 0]);
        continue;
      }
      const removed: string[] = [];
      for (const k of [...u.searchParams.keys()]) if (TRACKING.test(k) || (o.all && true)) removed.push(k);
      for (const k of removed) u.searchParams.delete(k);
      if (o.hash) u.hash = "";
      // AMP and mobile redirects
      let s = u.toString().replace(/\?$/, "");
      if (o.amp) s = s.replace(/\/amp\/?(?=$|\?)/, "/").replace(/[?&]amp(=1)?(?=&|$)/, "");
      out.push(s);
      rows.push([s, removed.join(", ") || "-", removed.length]);
    }
    if (!out.length) throw new ToolError("Paste one or more URLs (one per line).");
    return { text: out.join("\n"), table: { columns: ["Clean URL", "Removed", "Count"], rows } };
  },
  slug(i, o) {
    const ls = String(i.text ?? "").split("\n");
    return { text: ls.map((l) => slugify(l, String(o.separator ?? "-"), o.lowercase !== false, Number(o.maxLength || 0))).join("\n") };
  },
  density(i, o) {
    const t = String(i.text ?? "");
    const words = (t.toLowerCase().match(/[\p{L}\p{N}][\p{L}\p{N}'-]*/gu) ?? []).map((w) => w.replace(/^'+|'+$/g, ""));
    if (!words.length) throw new ToolError("Paste some text to analyse.");
    const n = Math.max(1, Math.min(3, Number(o.ngram || 1)));
    const skip = o.stopwords !== false;
    const counts = new Map<string, number>();
    for (let k = 0; k + n <= words.length; k++) {
      const g = words.slice(k, k + n);
      if (skip && (STOP.has(g[0]) || STOP.has(g[g.length - 1]))) continue;
      if (g.some((w) => w.length < (n === 1 ? 3 : 2))) continue;
      const key = g.join(" ");
      counts.set(key, (counts.get(key) ?? 0) + 1);
    }
    const target = String(o.keyword ?? "").trim().toLowerCase();
    const rows = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 50).map(([k, c]) => [k, c, `${((c * n * 100) / words.length).toFixed(2)}%`]);
    const tc = target ? (t.toLowerCase().match(new RegExp(`\\b${target.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}\\b`, "g")) ?? []).length : 0;
    return {
      table: { columns: [n === 1 ? "Word" : "Phrase", "Count", "Density"], rows },
      stats: [{ label: "Words", value: words.length.toLocaleString() }, { label: "Unique words", value: new Set(words).size.toLocaleString() }, ...(target ? [{ label: `"${target}"`, value: `${tc}\u00d7 \u00b7 ${((tc * target.split(/\s+/).length * 100) / words.length).toFixed(2)}%` }] : [])],
      notes: target && tc && (tc * target.split(/\s+/).length * 100) / words.length > 3 ? ["Above ~3% often reads as keyword stuffing. Write for people first."] : undefined,
    };
  },
  robots(i) {
    const txt = String(i.text ?? "");
    if (!txt.trim()) throw new ToolError("Paste your robots.txt.");
    const { groups, errors, sitemaps } = parseRobots(txt);
    const tests = lines(i.text2);
    const agents = ["Googlebot", "Bingbot", "GPTBot", "*"];
    const rows: (string | number)[][] = [];
    for (const t of tests) {
      let path = t;
      try {
        if (/^https?:/i.test(t)) {
          const u = new URL(t);
          path = u.pathname + u.search;
        }
      } catch {
        /* treat as path */
      }
      if (!path.startsWith("/")) path = `/${path}`;
      for (const a of agents) {
        const v = robotsVerdict(groups, a === "*" ? "anybot" : a, path);
        rows.push([path, a === "*" ? "Other bots (*)" : a, v.allowed ? "Allowed" : "Blocked", v.rule ? `${v.rule.allow ? "Allow" : "Disallow"}: ${v.rule.path} (line ${v.rule.line})` : "no matching rule"]);
      }
    }
    return {
      table: tests.length ? { columns: ["Path", "Crawler", "Result", "Deciding rule"], rows } : undefined,
      stats: [{ label: "Groups", value: String(groups.length) }, { label: "Rules", value: String(groups.reduce((s, g) => s + g.rules.length, 0)) }, { label: "Sitemaps", value: String(sitemaps.length) }, { label: "Problems", value: String(errors.length) }],
      warnings: errors.length ? errors.slice(0, 20) : undefined,
      notes: [tests.length ? "Uses Google's rules: the most specific user-agent group applies; within it the longest matching path wins, and Allow wins ties. * and $ wildcards are supported." : "Add URLs or paths in the second box to test them."],
    };
  },
  sitemap(i) {
    const t = String(i.text ?? "").trim();
    if (!t) throw new ToolError("Paste your sitemap XML.");
    const d = new DOMParser().parseFromString(t, "application/xml");
    const pe = d.querySelector("parsererror");
    if (pe) throw new ToolError(`The XML isn't well-formed: ${(pe.textContent ?? "").split("\n")[0].slice(0, 160)}`);
    const root = d.documentElement.localName;
    const issues: string[] = [];
    if (root !== "urlset" && root !== "sitemapindex") issues.push(`Root element is <${root}>, expected <urlset> or <sitemapindex>.`);
    if (d.documentElement.namespaceURI !== "http://www.sitemaps.org/schemas/sitemap/0.9") issues.push("Missing or wrong namespace (should be http://www.sitemaps.org/schemas/sitemap/0.9).");
    const entries = [...d.documentElement.children].filter((e) => e.localName === "url" || e.localName === "sitemap");
    const seen = new Set<string>();
    const hosts = new Set<string>();
    let dup = 0;
    entries.forEach((e, k) => {
      const loc = [...e.children].find((c) => c.localName === "loc")?.textContent?.trim() ?? "";
      if (!loc) return void issues.push(`Entry ${k + 1}: missing <loc>.`);
      try {
        const u = new URL(loc);
        hosts.add(u.host);
        if (!/^https?:$/.test(u.protocol)) issues.push(`Entry ${k + 1}: ${loc} isn't http(s).`);
      } catch {
        issues.push(`Entry ${k + 1}: "${loc.slice(0, 80)}" isn't an absolute URL.`);
      }
      if (seen.has(loc)) dup++;
      seen.add(loc);
      const lm = [...e.children].find((c) => c.localName === "lastmod")?.textContent?.trim();
      if (lm && !/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2}))?$/.test(lm)) issues.push(`Entry ${k + 1}: lastmod "${lm}" isn't W3C datetime (YYYY-MM-DD).`);
      const pr = [...e.children].find((c) => c.localName === "priority")?.textContent?.trim();
      if (pr && !(+pr >= 0 && +pr <= 1)) issues.push(`Entry ${k + 1}: priority ${pr} must be between 0.0 and 1.0.`);
      const cf = [...e.children].find((c) => c.localName === "changefreq")?.textContent?.trim();
      if (cf && !/^(always|hourly|daily|weekly|monthly|yearly|never)$/.test(cf)) issues.push(`Entry ${k + 1}: changefreq "${cf}" isn't allowed.`);
    });
    if (dup) issues.push(`${dup} duplicate URL(s).`);
    if (entries.length > 50000) issues.push(`${entries.length.toLocaleString()} URLs: the limit is 50,000 per sitemap (use a sitemap index).`);
    const size = new Blob([t]).size;
    if (size > 50 * 1048576) issues.push("Over 50 MB uncompressed: the limit for one sitemap.");
    if (hosts.size > 1) issues.push(`URLs span ${hosts.size} hosts (${[...hosts].slice(0, 3).join(", ")}); a sitemap should list one site.`);
    return {
      text: issues.length ? issues.slice(0, 200).join("\n") : "No problems found. This sitemap is valid.",
      stats: [{ label: "Type", value: root === "sitemapindex" ? "Sitemap index" : "URL set" }, { label: "Entries", value: entries.length.toLocaleString() }, { label: "Unique URLs", value: seen.size.toLocaleString() }, { label: "Problems", value: String(issues.length) }, { label: "Size", value: `${(size / 1024).toFixed(1)} KB` }],
    };
  },
  seo(i) {
    const html = needHtml(i.text);
    const d = doc(html);
    const meta = (sel: string) => d.querySelector(sel)?.getAttribute("content")?.trim() ?? "";
    const title = d.querySelector("title")?.textContent?.trim() ?? "";
    const desc = meta('meta[name="description" i]');
    const canonical = d.querySelector('link[rel="canonical" i]')?.getAttribute("href") ?? "";
    const robots = meta('meta[name="robots" i]');
    const h1s = [...d.querySelectorAll("h1")].map((h) => h.textContent?.trim() ?? "");
    const imgs = [...d.querySelectorAll("img")];
    const noAlt = imgs.filter((im) => !im.hasAttribute("alt"));
    const mixed = [...d.querySelectorAll("[src],[href]")].filter((e) => /^http:\/\//i.test(e.getAttribute("src") ?? (e.localName === "link" ? (e.getAttribute("href") ?? "") : "")));
    const og = Object.fromEntries([...d.querySelectorAll('meta[property^="og:" i]')].map((m) => [m.getAttribute("property"), m.getAttribute("content")]));
    const tw = Object.fromEntries([...d.querySelectorAll('meta[name^="twitter:" i]')].map((m) => [m.getAttribute("name"), m.getAttribute("content")]));
    const lang = d.documentElement.getAttribute("lang") ?? "";
    const viewport = meta('meta[name="viewport" i]');
    const hreflang = d.querySelectorAll('link[rel="alternate" i][hreflang]').length;
    const jsonld = d.querySelectorAll('script[type="application/ld+json"]').length;
    const words = ((d.body?.textContent ?? "").match(/\S+/g) ?? []).length;
    const tpx = px(title, 20),
      dpx = px(desc, 14);
    const issues: string[] = [];
    if (!title) issues.push("Missing <title>.");
    else if (tpx > 580) issues.push(`Title is ${tpx}px wide; Google truncates around 580px.`);
    else if (title.length < 20) issues.push("Title is very short; describe the page in 50\u201360 characters.");
    if (!desc) issues.push("Missing meta description.");
    else if (dpx > 920) issues.push(`Description is ${dpx}px; Google shows roughly 920px (about 155 characters).`);
    if (!canonical) issues.push("No canonical URL (<link rel=\"canonical\">).");
    if (h1s.length === 0) issues.push("No <h1> heading.");
    if (h1s.length > 1) issues.push(`${h1s.length} <h1> headings; one main heading is clearer.`);
    if (noAlt.length) issues.push(`${noAlt.length} image(s) without an alt attribute.`);
    if (mixed.length) issues.push(`${mixed.length} resource(s) loaded over insecure http://.`);
    if (!viewport) issues.push("No viewport meta tag (bad on mobile).");
    if (!lang) issues.push("<html> has no lang attribute.");
    if (/noindex/i.test(robots)) issues.push(`Meta robots is "${robots}": this page won't be indexed.`);
    if (!og["og:title"] || !og["og:image"]) issues.push("Open Graph title/image missing: links will look plain when shared.");
    return {
      stats: [
        { label: "Title", value: title ? `${title} (${title.length} chars, ${tpx}px)` : "missing" },
        { label: "Description", value: desc ? `${desc.slice(0, 160)}${desc.length > 160 ? "\u2026" : ""} (${desc.length} chars, ${dpx}px)` : "missing" },
        { label: "Canonical", value: canonical || "missing" },
        { label: "Meta robots", value: robots || "(default: index, follow)" },
        { label: "H1", value: h1s.join(" | ") || "none" },
        { label: "Open Graph", value: Object.keys(og).length ? Object.entries(og).map(([k, v]) => `${k}=${v}`).join("; ").slice(0, 300) : "none" },
        { label: "Twitter card", value: tw["twitter:card"] ?? "none" },
        { label: "Images without alt", value: `${noAlt.length} of ${imgs.length}` },
        { label: "hreflang links", value: String(hreflang) },
        { label: "JSON-LD blocks", value: String(jsonld) },
        { label: "Words on page", value: words.toLocaleString() },
        { label: "Issues", value: String(issues.length) },
      ],
      text: issues.length ? issues.map((x) => `\u2022 ${x}`).join("\n") : "No issues found in the basics. Nice.",
    };
  },
  headings(i) {
    const d = doc(needHtml(i.text));
    const hs = [...d.querySelectorAll("h1,h2,h3,h4,h5,h6")];
    if (!hs.length) throw new ToolError("No headings (h1\u2013h6) found in this HTML.");
    const issues: string[] = [];
    let prev = 0;
    const out = hs.map((h) => {
      const lv = Number(h.tagName[1]);
      const t = (h.textContent ?? "").replace(/\s+/g, " ").trim();
      if (prev && lv > prev + 1) issues.push(`"${t.slice(0, 50)}" jumps from H${prev} to H${lv}.`);
      if (!t) issues.push(`An empty H${lv}.`);
      prev = lv;
      return `${"  ".repeat(lv - 1)}H${lv}  ${t || "(empty)"}`;
    });
    const h1 = hs.filter((h) => h.tagName === "H1").length;
    if (h1 !== 1) issues.unshift(h1 ? `${h1} H1 headings (use one).` : "No H1 heading.");
    return { text: out.join("\n"), stats: [{ label: "Headings", value: String(hs.length) }, { label: "H1", value: String(h1) }, { label: "Issues", value: String(issues.length) }], warnings: issues.length ? issues : undefined };
  },
  links(i, o) {
    const src = String(i.text ?? "");
    if (!src.trim()) throw new ToolError("Paste HTML (or text containing URLs).");
    const base = String(o.base ?? "").trim();
    let baseHost = "";
    try {
      baseHost = base ? new URL(base).host : "";
    } catch {
      throw new ToolError("The base URL isn't valid.");
    }
    const rows: (string | number)[][] = [];
    const seen = new Set<string>();
    const add = (href: string, text: string, rel: string) => {
      let abs = href;
      try {
        abs = new URL(href, base || undefined).toString();
      } catch {
        if (!/^https?:/i.test(href)) return;
      }
      if (o.unique !== false && seen.has(abs)) return;
      seen.add(abs);
      let host = "";
      try {
        host = new URL(abs).host;
      } catch {
        /* relative without base */
      }
      rows.push([abs, text.replace(/\s+/g, " ").trim().slice(0, 80), rel || "", !host ? "relative" : baseHost && host === baseHost ? "internal" : "external"]);
    };
    if (/<a\s/i.test(src)) for (const a of doc(src).querySelectorAll("a[href]")) add(a.getAttribute("href")!, a.textContent ?? "", a.getAttribute("rel") ?? "");
    else for (const m of src.matchAll(/https?:\/\/[^\s<>"')\]]+/g)) add(m[0].replace(/[.,;:!?]+$/, ""), "", "");
    if (!rows.length) throw new ToolError("No links found.");
    return { table: { columns: ["URL", "Anchor text", "rel", "Type"], rows }, text: rows.map((r) => r[0]).join("\n"), stats: [{ label: "Links", value: String(rows.length) }, { label: "nofollow", value: String(rows.filter((r) => /nofollow/.test(String(r[2]))).length) }, { label: "External", value: String(rows.filter((r) => r[3] === "external").length) }] };
  },
  schema(i) {
    const v = i.values ?? {};
    const type = String(v.type ?? "Organization");
    const nm = String(v.name ?? "").trim();
    const u = String(v.url ?? "").trim();
    const desc = String(v.description ?? "").trim();
    const img = String(v.image ?? "").trim();
    let data: Record<string, unknown>;
    switch (type) {
      case "FAQPage": {
        const qa = lines(v.items).map((l) => l.split(/\s*\|\s*/));
        if (!qa.length || qa.some((x) => x.length < 2)) throw new ToolError("Enter one question per line as: Question | Answer");
        data = { "@type": "FAQPage", mainEntity: qa.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) };
        break;
      }
      case "BreadcrumbList": {
        const it = lines(v.items).map((l) => l.split(/\s*\|\s*/));
        if (!it.length) throw new ToolError("Enter one crumb per line as: Name | URL");
        data = { "@type": "BreadcrumbList", itemListElement: it.map(([n, url2], k) => ({ "@type": "ListItem", position: k + 1, name: n, ...(url2 ? { item: url2 } : {}) })) };
        break;
      }
      case "Article":
        data = { "@type": "Article", headline: nm, description: desc || undefined, image: img || undefined, author: v.author ? { "@type": "Person", name: v.author } : undefined, datePublished: v.date || undefined, mainEntityOfPage: u || undefined, publisher: v.org ? { "@type": "Organization", name: v.org } : undefined };
        break;
      case "Product":
        data = { "@type": "Product", name: nm, description: desc || undefined, image: img || undefined, brand: v.org ? { "@type": "Brand", name: v.org } : undefined, offers: v.price ? { "@type": "Offer", price: String(v.price), priceCurrency: String(v.currency || "USD"), availability: "https://schema.org/InStock", url: u || undefined } : undefined };
        break;
      case "LocalBusiness":
        data = { "@type": "LocalBusiness", name: nm, url: u || undefined, image: img || undefined, telephone: v.phone || undefined, address: v.address ? { "@type": "PostalAddress", streetAddress: v.address } : undefined, description: desc || undefined };
        break;
      case "Person":
        data = { "@type": "Person", name: nm, url: u || undefined, image: img || undefined, jobTitle: v.author || undefined, sameAs: lines(v.items).length ? lines(v.items) : undefined };
        break;
      case "WebSite":
        data = { "@type": "WebSite", name: nm, url: u, potentialAction: u ? { "@type": "SearchAction", target: `${u.replace(/\/$/, "")}/search?q={search_term_string}`, "query-input": "required name=search_term_string" } : undefined };
        break;
      case "Event":
        data = { "@type": "Event", name: nm, startDate: v.date || undefined, description: desc || undefined, image: img || undefined, location: v.address ? { "@type": "Place", name: v.org || v.address, address: v.address } : undefined, url: u || undefined };
        break;
      default:
        data = { "@type": "Organization", name: nm, url: u || undefined, logo: img || undefined, description: desc || undefined, sameAs: lines(v.items).length ? lines(v.items) : undefined };
    }
    if (!["FAQPage", "BreadcrumbList"].includes(type) && !nm) throw new ToolError("Enter a name.");
    const json = JSON.stringify({ "@context": "https://schema.org", ...data }, (_k, val) => (val === undefined || val === "" ? undefined : val), 2);
    return { text: `<script type="application/ld+json">\n${json}\n</script>`, lang: "html" };
  },
  redirects(i, o) {
    const pairs = lines(i.text).map((l) => l.split(/\s+|\s*(?:->|=>|,)\s*/).filter(Boolean));
    if (!pairs.length) throw new ToolError("Enter one redirect per line: /old-path /new-path (or a full URL).");
    for (const [k, p] of pairs.entries()) if (p.length < 2) throw new ToolError(`Line ${k + 1} needs two paths: old and new.`);
    const code = String(o.code ?? "301");
    const fmt = String(o.format ?? "apache");
    const esc = (s: string) => s.replace(/[.^$*+?()[\]{}|\\]/g, "\\$&");
    const pathOf = (s: string) => {
      try {
        return /^https?:/i.test(s) ? new URL(s).pathname : s;
      } catch {
        return s;
      }
    };
    const out =
      fmt === "nginx"
        ? pairs.map(([a, b]) => `location = ${pathOf(a)} { return ${code} ${b}; }`).join("\n")
        : fmt === "netlify"
          ? pairs.map(([a, b]) => `${pathOf(a)}  ${b}  ${code}`).join("\n")
          : fmt === "vercel"
            ? JSON.stringify({ redirects: pairs.map(([a, b]) => ({ source: pathOf(a), destination: b, permanent: code === "301" || code === "308" })) }, null, 2)
            : fmt === "cloudflare"
              ? pairs.map(([a, b]) => `${pathOf(a)} ${b} ${code}`).join("\n")
              : ["RewriteEngine On", ...pairs.map(([a, b]) => `RewriteRule ^${esc(pathOf(a).replace(/^\//, ""))}$ ${b} [R=${code},L]`)].join("\n");
    return { text: out, lang: fmt === "vercel" ? "json" : "text", notes: [fmt === "apache" ? "Put this in .htaccess at your site root (mod_rewrite must be enabled)." : fmt === "nginx" ? "Add inside the server { } block, then reload nginx." : fmt === "vercel" ? "Merge into vercel.json." : "Save as a _redirects file in your publish directory."] };
  },
  hreflang(i, o) {
    const pairs = lines(i.text).map((l) => l.split(/\s+|\s*\|\s*/).filter(Boolean));
    if (!pairs.length) throw new ToolError("Enter one version per line: language-code URL, e.g. en-gb https://example.com/uk/");
    for (const [k, p] of pairs.entries()) {
      if (p.length < 2) throw new ToolError(`Line ${k + 1} needs a language code and a URL.`);
      if (!/^([a-z]{2,3}(-[a-z]{4})?(-([a-z]{2}|\d{3}))?|x-default)$/i.test(p[0])) throw new ToolError(`Line ${k + 1}: \u201c${p[0]}\u201d isn't a valid hreflang code (use ISO 639-1 like en, or en-GB, or x-default).`);
      url(p[1]);
    }
    const xd = String(o.xdefault ?? "").trim();
    const all = xd ? [...pairs, ["x-default", xd]] : pairs;
    const tags = all.map(([l, u]) => `<link rel="alternate" hreflang="${l.toLowerCase()}" href="${u}" />`).join("\n");
    const xml = pairs.map(([, loc]) => `  <url>\n    <loc>${loc}</loc>\n${all.map(([l, u]) => `    <xhtml:link rel="alternate" hreflang="${l.toLowerCase()}" href="${u}" />`).join("\n")}\n  </url>`).join("\n");
    return { text: `<!-- In the <head> of EVERY version -->\n${tags}\n\n<!-- Or in your sitemap (xmlns:xhtml="http://www.w3.org/1999/xhtml") -->\n${xml}`, lang: "html" };
  },
};
