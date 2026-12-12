import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { Catalog } from "@/components/catalog/Catalog";
import { ToolIndex } from "@/components/catalog/ToolIndex";
import { YourTools } from "@/components/catalog/YourTools";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import Link from "next/link";
import { I } from "@/components/icons";
import { SponsorWall } from "@/components/v2/SponsorWall";
import { MOST_NEEDED } from "@/config/sponsors";
import "../v2/catalog.css";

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
  const catShort = Object.fromEntries(ACTIVE_CATEGORIES.map((c) => [c.id, c.nav])) as Record<string, string>;
  const studios = TOOLS.filter((t) => t.layout === "studio" || SHOT[t.id]).filter((t) => SHOT[t.id]);
  const groups = ACTIVE_CATEGORIES.map((c) => ({ id: c.id, name: c.nav, tools: toolsByCategory(c.id) }));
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
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">Dashboard</li></ol>}>
      <main id="main" className="cpage">
        <JsonLd data={jsonLd} />
        <header className="cpage__head dash__head">
          <h1 className="cpage__h1">
            <span className="num">{TOOLS.length}</span> tools. <span className="dash__z">Zero uploads.</span>
          </h1>
          <p className="cpage__lede">Edit PDFs, shrink images, cut audio, convert video and clean up code, right here in your browser. No sign-up, no paywall, no daily limit.</p>
        </header>
        <Catalog
          total={TOOLS.length}
          cats={groups.map((g) => ({ id: g.id, name: g.name, count: g.tools.length }))}
          intro={
            <>
              <YourTools />
              <section className="dsec" aria-labelledby="start-h">
                <div className="dsec__head">
                  <h2 className="dsec__h" id="start-h">
                    Start with these
                  </h2>
                  <p className="dsec__note">The everyday jobs, one click each.</p>
                </div>
                <ul className="launch">
                  {most.map((id) => {
                    const t = TOOL_MAP[id];
                    return (
                      <li key={id}>
                        <Link href={`/tools/${id}`} prefetch={false} className="launch__a">
                          <span className="launch__name">{t.name}</span>
                          <span className="launch__cat label">{catShort[t.category]}</span>
                          <I.arrow size={18} className="launch__go" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </section>
              <SponsorWall total={TOOLS.length} />
              <section className="dsec" aria-labelledby="studios-h">
                <div className="dsec__head">
                  <h2 className="dsec__h" id="studios-h">
                    Studios
                  </h2>
                  <p className="dsec__note">Full editors, not one-click converters: layers, undo, shortcuts and real export settings. Still entirely on your device.</p>
                </div>
                <ul className="shelf">
                  {studios.map((t) => (
                    <li key={t.id}>
                      <Link href={`/tools/${t.id}`} className="shelf__a" prefetch={false}>
                        <span className="shelf__img">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={`/showcase/${SHOT[t.id]}.webp`} alt="" width={1280} height={786} loading="lazy" decoding="async" />
                        </span>
                        <span className="shelf__name">{t.name}</span>
                        <span className="shelf__desc">{t.description}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
              <h2 className="dsec__h dsec__h--all">Every tool</h2>
            </>
          }
        >
          <ToolIndex groups={groups} />
        </Catalog>
      </main>
    </AppShell>
  );
}
