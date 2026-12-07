import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import Link from "next/link";
import { DashboardSearch } from "@/components/app/DashboardSearch";
import { CAT_ICON } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";
import { Sponsors } from "@/components/shell/Sponsors";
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
        <header className="dhero">
          <h1>
            What are we <em>unfcking</em> today?
          </h1>
          <p>
            {TOOLS.length} tools that run on your device. Drop a file below, or press <kbd>Ctrl</kbd> <kbd>K</kbd> and type what you need.
          </p>
        </header>

        <DashboardSearch placeholder={`Search ${TOOLS.length} tools: “compress pdf”, “png to webp”…`} categories={ACTIVE_CATEGORIES.map((c) => ({ id: c.id, short: c.short }))}>
        <UniversalDrop />

        <Sponsors total={TOOLS.length} />

        <MyTools hideEmpty />

        <section className="dsec" aria-labelledby="st">
          <div className="dsec__head">
            <h2 id="st">Studios</h2>
            <span className="dsec__note">Full editors with undo, shortcuts and real export settings. Still 100% on your device.</span>
          </div>
          <ul className="shelf">
            {studios.map((t) => (
              <li key={t.id}>
                <Link href={`/tools/${t.id}`} className="shelf__card">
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

        <section className="dsec" aria-labelledby="mu">
          <div className="dsec__head">
            <h2 id="mu">Everyday tools</h2>
            <Link href="/categories" className="dsec__more">
              All categories →
            </Link>
          </div>
          <ul className="daily">
            {most.map((id) => {
              const t = TOOL_MAP[id];
              const Icon = CAT_ICON[t.category];
              return (
                <li key={id}>
                  <Link href={`/tools/${id}`}>
                    <span className="daily__icon" aria-hidden="true">
                      <Icon size={18} />
                    </span>
                    <b>{t.name}</b>
                    <span className="daily__arrow" aria-hidden="true">
                      →
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>

        <section className="dsec" aria-labelledby="ba">
          <div className="dsec__head">
            <h2 id="ba">Browse all {TOOLS.length}</h2>
          </div>
          <ul className="cgrid">
            {ACTIVE_CATEGORIES.map((c) => {
              const Icon = CAT_ICON[c.id];
              const list = toolsByCategory(c.id);
              return (
                <li key={c.id}>
                  <Link href={`/categories/${c.id}`}>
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
        </DashboardSearch>
      </main>
    </AppShell>
  );
}
