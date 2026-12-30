import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import Link from "next/link";
import { DashboardSearch } from "@/components/app/DashboardSearch";
import { CAT_ICON } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";
import { SponsorStage } from "@/components/shell/Sponsors";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { UniversalDrop } from "@/components/shell/UniversalDrop";
import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";

export const metadata: Metadata = pageMeta({
  title: `All ${TOOLS.length} free online tools, no upload`,
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No account, no uploads: everything runs in your browser.`,
  path: "/tools",
});

/** real captures of each studio (public/showcase, made by scripts/showcase.mjs) */
const SHOT: Record<string, string> = {
  "screenshot-studio": "screenshot",
  "photo-editor": "photo",
  "pdf-editor": "pdf-editor",
  "pdf-organizer": "pdf-organizer",
  "meme-generator": "meme",
  "code-to-image": "code",
  "invoice-generator": "invoice",
  "audio-editor": "audio",
  "online-whiteboard": "whiteboard",
  "color-studio": "color",
};

export default function ToolsPage() {
  const most = [...MOST_NEEDED, ...TOOLS.filter((t) => t.isFeatured).map((t) => t.id)].filter((id, k, a) => TOOL_MAP[id] && a.indexOf(id) === k).slice(0, 12);
  const CAT_NAME = Object.fromEntries(ACTIVE_CATEGORIES.map((c) => [c.id, c.short])) as Record<string, string>;
  const studios = TOOLS.filter((t) => t.layout === "studio");
  const jsonLd = graph(
    collectionPage({
      name: `All ${TOOLS.length} free online tools`,
      description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more, grouped into ${ACTIVE_CATEGORIES.length} categories. Everything runs in the browser.`,
      path: "/tools",
      items: ACTIVE_CATEGORIES.map((c) => ({ name: c.name, path: `/categories/${c.id}` })),
    }),
    breadcrumb([["Home", "/"], ["Tools", "/tools"]]),
  );
  return (
    <AppShell crumb="Home">
      <main id="main" className="dash2">
        <JsonLd data={jsonLd} />
        <DashboardSearch
          placeholder={`Search ${TOOLS.length} tools: “compress pdf”, “png to webp”…`}
          categories={ACTIVE_CATEGORIES.map((c) => ({ id: c.id, short: c.short }))}
          lead={
            <>
              <header className="dh__head">
                <h1>
                  {TOOLS.length} tools. <em>Zero uploads.</em>
                </h1>
                <p className="dh__sub">
                  Edit PDFs, shrink images, cut audio, convert video and clean up code, right here in your browser. No sign-up, no paywall, no daily limit, and your files never leave this device.
                </p>
              </header>
            </>
          }
          below={<UniversalDrop />}
        >
        <section className="dsec" aria-labelledby="mu">
          <div className="dsec__head">
            <h2 id="mu">Start with these</h2>
            <span className="dsec__note">Merge, compress, convert, count. The everyday jobs, one click each.</span>
          </div>
          <ul className="launch">
            {most.map((id) => {
              const t = TOOL_MAP[id];
              const Icon = CAT_ICON[t.category];
              return (
                <li key={id}>
                  <Link href={`/tools/${id}`} data-cat={t.category} prefetch={false}>
                    <span className="launch__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <span className="launch__txt">
                      <b>{t.name}</b>
                      <span>{CAT_NAME[t.category]}</span>
                    </span>
                    <span className="launch__go" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <MyTools hideEmpty />

        <AdSlot kind="banner" flush />

        <section className="dsec" aria-labelledby="st">
          <div className="dsec__head">
            <h2 id="st">Studios</h2>
            <span className="dsec__note">Full editors, not one-click converters: layers, undo, shortcuts and proper export settings. Still 100% on your device.</span>
          </div>
          <ul className="shelf">
            {studios.map((t) => (
              <li key={t.id}>
                <Link prefetch={false} href={`/tools/${t.id}`} className="shelf__card">
                  <span className="shelf__img">
                    {SHOT[t.id] ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={`/showcase/${SHOT[t.id]}.webp`} alt="" width={1280} height={786} loading="lazy" decoding="async" />
                    ) : (
                      <span className="shelf__ph">{t.name}</span>
                    )}
                  </span>
                  <b>{t.name}</b>
                  <span>{t.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section className="dsec" aria-labelledby="ba">
          <div className="dsec__head">
            <h2 id="ba">Every category</h2>
            <span className="dsec__note">{TOOLS.length} tools in {ACTIVE_CATEGORIES.length} shelves.</span>
          </div>
          <ul className="cgrid">
            {ACTIVE_CATEGORIES.map((c) => {
              const Icon = CAT_ICON[c.id];
              const list = toolsByCategory(c.id);
              return (
                <li key={c.id}>
                  <Link prefetch={false} href={`/categories/${c.id}`} data-cat={c.id}>
                    <span className="qa__icon" data-cat={c.id}>
                      <Icon size={20} />
                    </span>
                    <b>{c.name}</b>
                    <span className="cgrid__n">{list.length}</span>
                    <span className="cgrid__eg">{list.slice(0, 3).map((t) => t.name).join(" · ")}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        {/* after the tools: visitors come for a tool, and an open slot above them reads as an unfinished page */}
        <SponsorStage total={TOOLS.length} />
        </DashboardSearch>

        {/* the full list as plain links, in the static HTML: the search above filters on the client */}
        <section className="dsec az" aria-labelledby="az">
          <div className="dsec__head">
            <h2 id="az">Every tool, by shelf</h2>
            <span className="dsec__note">All {TOOLS.length}, in plain links.</span>
          </div>
          <div className="az__cols">
            {ACTIVE_CATEGORIES.map((c) => (
              <section key={c.id} className="az__shelf" aria-labelledby={`az-${c.id}`}>
                <h3 id={`az-${c.id}`}>
                  <Link href={`/categories/${c.id}`} prefetch={false}>
                    {c.name}
                  </Link>
                </h3>
                <ul>
                  {[...toolsByCategory(c.id)]
                    .sort((a, b) => a.name.localeCompare(b.name))
                    .map((t) => (
                      <li key={t.id}>
                        <Link href={`/tools/${t.id}`} prefetch={false}>
                          {t.name}
                        </Link>
                      </li>
                    ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
        <AdSlot kind="banner" more flush />
      </main>
      <AdPop />
    </AppShell>
  );
}
