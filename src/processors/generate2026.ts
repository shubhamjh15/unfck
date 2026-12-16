/**
 * Generators added from the Dec 2026 growth plan: name generators (band, podcast, clan, fantasy), an email
 * signature generator and a business plan template (sections follow the US SBA's traditional and lean formats,
 * sba.gov/business-guide/plan-your-business/write-your-business-plan, read 2026-12-17).
 */
import { ToolError, type EngineModule } from "@/registry/types";
import { pick } from "./generate";

// title case that leaves the small joining words lower case ("The Drifters of the Alley"), except at the start
const SMALL = new Set(["of", "the", "and", "on", "in", "for", "with", "a", "an", "to", "at"]);
const cap = (s: string) => s.replace(/[\p{L}][\p{L}'-]*/gu, (w, i: number) => (i > 0 && SMALL.has(w) ? w : w[0].toUpperCase() + w.slice(1)));

const NAMES: Record<string, { patterns: string[]; lists: Record<string, string[]> }> = {
  band: {
    patterns: ["The {adj} {plural}", "{adj} {noun}", "{noun} {place}", "The {plural} of the {place}", "{color} {noun}", "{verb} the {noun}", "{adj} {color}", "{noun} & the {plural}"],
    lists: {
      adj: ["electric", "hollow", "velvet", "broken", "neon", "midnight", "silent", "wild", "golden", "paper", "static", "lucky", "slow", "lost", "glass", "rusty", "sleepless", "honest", "crooked", "faded", "burning", "quiet", "loud", "wandering"],
      noun: ["anchor", "comet", "lantern", "harbor", "machine", "orchard", "ghost", "parade", "signal", "tide", "engine", "mirror", "feather", "satellite", "riot", "canyon", "echo", "furnace", "garden", "highway", "pilot", "radio"],
      plural: ["wolves", "sparrows", "strangers", "satellites", "kings", "lovers", "thieves", "saints", "tigers", "drifters", "rivals", "ghosts", "pilots", "outlaws", "dreamers", "giants"],
      place: ["avenue", "district", "valley", "harbor", "basement", "motel", "station", "coast", "suburb", "alley", "frontier", "boulevard"],
      color: ["crimson", "indigo", "amber", "silver", "violet", "cobalt", "scarlet", "ivory", "jade", "ochre"],
      verb: ["chasing", "burning", "drowning", "waking", "breaking", "selling", "hunting", "saving"],
    },
  },
  podcast: {
    patterns: ["The {topic} {format}", "{adj} {topic}", "{topic} {after}", "Off the {thing}", "{number} {topic} Minutes", "The {adj} {format}", "{topic} Talk with {host}", "Behind the {thing}"],
    lists: {
      topic: ["money", "startup", "culture", "history", "science", "design", "fitness", "career", "parenting", "film", "travel", "food", "tech", "wellness", "music", "books", "crime", "sports"],
      format: ["show", "hour", "report", "lab", "club", "diaries", "breakdown", "room", "dispatch", "notes", "files", "hour"],
      adj: ["honest", "curious", "unfiltered", "weekly", "late-night", "deep", "everyday", "unexpected", "small", "loud", "slow", "modern"],
      after: ["unpacked", "decoded", "explained", "after dark", "on tap", "in focus", "uncut", "for beginners", "made simple"],
      thing: ["record", "mic", "map", "clock", "curtain", "script", "menu", "lens", "headlines", "numbers"],
      number: ["Ten", "Twenty", "Thirty", "Five", "Fifteen"],
      host: ["Friends", "Strangers", "Experts", "Neighbors", "Insiders"],
    },
  },
  clan: {
    patterns: ["{adj} {group}", "The {noun} {group}", "{noun}born", "{adj} {noun}", "Order of the {noun}", "{noun}s of {place}", "House {surname}", "{adj} {noun}s"],
    lists: {
      adj: ["iron", "shadow", "silent", "crimson", "frost", "storm", "ashen", "golden", "feral", "hollow", "ember", "obsidian", "savage", "wicked", "rogue", "phantom"],
      noun: ["wolf", "raven", "blade", "skull", "fang", "dragon", "serpent", "storm", "viper", "phoenix", "reaper", "titan", "hawk", "lion", "ghost", "venom"],
      group: ["legion", "syndicate", "pack", "clan", "squad", "order", "covenant", "brotherhood", "guild", "horde", "dynasty", "crew"],
      place: ["the north", "the void", "the ashes", "the deep", "the dawn", "the abyss", "the wild"],
      surname: ["Blackthorn", "Ravencrest", "Ironwood", "Stormvale", "Ashford", "Nightfall", "Frostmere", "Wolfsbane"],
    },
  },
  fantasy: {
    patterns: ["{pre}{mid}{suf}", "{pre}{suf}", "{pre}{mid}{suf} {epithet}", "{pre}{suf} of {realm}"],
    lists: {
      pre: ["Ael", "Bran", "Cael", "Dar", "Eld", "Fen", "Gal", "Hal", "Ith", "Jor", "Kael", "Lir", "Mor", "Nyx", "Or", "Per", "Quel", "Ryn", "Syl", "Thal", "Ul", "Vael", "Wyn", "Xan", "Yse", "Zor"],
      mid: ["a", "e", "i", "o", "ar", "en", "il", "or", "ae", "ith", "an", "el"],
      suf: ["dor", "wen", "ric", "thas", "riel", "mir", "gar", "lyn", "doth", "vyn", "nor", "drin", "wyn", "mar", "las", "ion", "eth", "kar"],
      epithet: ["the Bold", "the Wanderer", "Stormcaller", "the Grey", "Ironhand", "the Wise", "Shadowstep", "the Unbroken", "Oathkeeper", "Duskblade"],
      realm: ["the Vale", "Highmoor", "the Ember Coast", "Eldwood", "the Silver March", "Stonereach", "the Mistlands"],
    },
  },
};

function makeName(kind: string): string {
  const g = NAMES[kind];
  const p = pick(g.patterns);
  const name = p.replace(/\{(\w+)\}/g, (_m, k: string) => pick(g.lists[k]));
  return kind === "fantasy" ? name.replace(/^(\w)/, (c) => c.toUpperCase()) : cap(name);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export const GENERATE_2026: EngineModule = {
  "name-generator": (_i, o, ctx) => {
    const kind = String(ctx.params.kind ?? o.kind ?? "band");
    if (!NAMES[kind]) throw new ToolError("Pick a kind of name.");
    const n = Math.max(1, Math.min(100, Math.round(Number(o.count ?? 12)) || 12));
    const seen = new Set<string>();
    for (let k = 0; k < n * 20 && seen.size < n; k++) seen.add(makeName(kind));
    return { text: [...seen].join("\n"), words: true, notes: ["Names are put together on your device from word lists, so some may already be taken: search before you print merch, register a domain or file a trademark."] };
  },
  "email-signature": (_i, o) => {
    const v = (k: string) => String(o[k] ?? "").trim();
    const name = v("name");
    if (!name) throw new ToolError("Enter your name.");
    const color = /^#[0-9a-f]{6}$/i.test(v("color")) ? v("color") : "#d92a1c";
    const line = (label: string, value: string, href?: string) => (value ? `<tr><td style="padding:1px 0;font:13px/1.4 Arial,Helvetica,sans-serif;color:#555555">${label ? `<span style="color:#999999">${esc(label)}</span>&nbsp;` : ""}${href ? `<a href="${esc(href)}" style="color:#555555;text-decoration:none">${esc(value)}</a>` : esc(value)}</td></tr>` : "");
    const site = v("website");
    const siteHref = site && !/^https?:\/\//.test(site) ? `https://${site}` : site;
    const html =
      `<table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse"><tr><td style="padding:0 12px 0 0;border-right:3px solid ${color};vertical-align:top">` +
      `<table cellpadding="0" cellspacing="0" border="0"><tr><td style="font:bold 16px/1.3 Arial,Helvetica,sans-serif;color:#111111">${esc(name)}</td></tr>` +
      (v("title") || v("company") ? `<tr><td style="padding:0 0 4px;font:13px/1.4 Arial,Helvetica,sans-serif;color:${color}">${esc([v("title"), v("company")].filter(Boolean).join(", "))}</td></tr>` : "") +
      `</table></td><td style="padding:0 0 0 12px;vertical-align:top"><table cellpadding="0" cellspacing="0" border="0">` +
      line("P", v("phone"), v("phone") ? `tel:${v("phone").replace(/[^\d+]/g, "")}` : undefined) +
      line("E", v("email"), v("email") ? `mailto:${v("email")}` : undefined) +
      line("W", site.replace(/^https?:\/\//, ""), siteHref || undefined) +
      `</table></td></tr></table>`;
    return { text: html, richHtml: html, richLabel: "Copy signature", lang: "html", notes: ["Press Copy signature, then paste it into Gmail (Settings > See all settings > Signature) or Outlook (Settings > Mail > Compose and reply > Email signature). Use Copy HTML only for apps that ask for code."] };
  },
  "business-plan-template": async (_i, o) => {
    const name = String(o.business ?? "").trim() || "Your Business";
    const lean = String(o.format ?? "traditional") === "lean";
    const sections: [string, string[]][] = lean
      ? [
          ["Key partnerships", ["Which suppliers, partners or contractors do you rely on?"]],
          ["Key activities", ["What do you do every week that creates value for customers?"]],
          ["Key resources", ["Which people, money, equipment or IP do you need?"]],
          ["Value proposition", ["What problem do you solve, and why is your way better?"]],
          ["Customer relationships", ["How do customers find you, buy, and come back?"]],
          ["Customer segments", ["Who exactly are your customers? Be specific."]],
          ["Channels", ["Where do you reach customers: online, shops, partners?"]],
          ["Cost structure", ["Your main fixed and variable costs."]],
          ["Revenue streams", ["How you make money, and what you charge."]],
        ]
      : [
          ["Executive summary", ["What the company is and why it will succeed.", "Mission statement, product or service, leadership team, employees and location.", "If you're seeking funding: key financial figures and growth plans."]],
          ["Company description", ["The problem you solve and who you solve it for.", "Your competitive advantages: experts, location, technology or price."]],
          ["Market analysis", ["Industry outlook and size.", "Your target market.", "What competitors do well and where you're different."]],
          ["Organization and management", ["Legal structure (sole proprietorship, LLC, corporation...).", "Organisational chart.", "Experience of owners and key people."]],
          ["Service or product line", ["What you sell and how customers benefit.", "Product life cycle, and any patents or copyrights."]],
          ["Marketing and sales", ["How you'll attract and keep customers.", "How a sale happens, step by step."]],
          ["Funding request", ["How much you need over the next five years.", "What you'll use it for, and the type of funding (debt or equity)."]],
          ["Financial projections", ["Past income statements, balance sheets and cash flow (if you're established).", "Forecasts for the next five years, with yearly figures (quarterly or monthly for the first year)."]],
          ["Appendix", ["Resumes, permits, licences, contracts, credit history and other supporting documents."]],
        ];
    const md = `# ${name}: ${lean ? "Lean business plan" : "Business plan"}\n\nPrepared by: \n\nDate: \n\n` + sections.map(([h, ps]) => `## ${h}\n\n${ps.map((p) => `- ${p}`).join("\n")}\n\n_Write here._\n`).join("\n");
    const { markdownDocx } = await import("./doc");
    const docx = await markdownDocx(md, `${name} business plan`);
    return {
      text: md,
      lang: "markdown",
      files: [{ name: `${name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "business"}-business-plan.docx`, blob: docx }],
      notes: [lean ? "Lean format: the one-page model the US Small Business Administration describes for fast planning." : "Traditional format: the sections the US Small Business Administration lists for a full plan, the kind lenders and investors expect."],
    };
  },
};
