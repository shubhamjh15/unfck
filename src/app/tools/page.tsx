import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { Catalog } from "@/components/catalog/Catalog";
import { ToolIndex } from "@/components/catalog/ToolIndex";
import { YourTools } from "@/components/catalog/YourTools";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { AppShell } from "@/components/shell/AppShell";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import "../v2/catalog.css";

export const metadata: Metadata = pageMeta({
  title: `All ${TOOLS.length} free online tools, no upload`,
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No account, no uploads: everything runs in your browser.`,
  path: "/tools",
});

export default function ToolsPage() {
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
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">All tools</li></ol>}>
      <main id="main" className="cpage">
        <JsonLd data={jsonLd} />
        <header className="cpage__head">
          <h1 className="cpage__h1">
            All <span className="num">{TOOLS.length}</span> tools
          </h1>
          <p className="cpage__lede">Every tool on UNFCK in one list. Search, or filter by shelf. Each one runs in this tab and uploads nothing.</p>
        </header>
        <YourTools />
        <Catalog total={TOOLS.length} cats={groups.map((g) => ({ id: g.id, name: g.name, count: g.tools.length }))}>
          <ToolIndex groups={groups} />
        </Catalog>
      </main>
    </AppShell>
  );
}
