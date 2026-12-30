import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/config/seo";
import { AppShell } from "@/components/shell/AppShell";
import { CAT_ICON, I } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { AdPop, AdSlot } from "@/components/v2/AdSlot";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import "../v2/catalog.css";

export const metadata: Metadata = pageMeta({ title: `All tool categories: ${TOOLS.length} free browser tools`, description: `Browse ${TOOLS.length} free tools in ${ACTIVE_CATEGORIES.length} categories: PDF, images, video, audio, text, developer, data and more. No account, nothing uploaded.`, path: "/categories" });

export default function CategoriesPage() {
  const jsonLd = graph(
    collectionPage({ name: "Tool categories", description: `${TOOLS.length} free browser tools in ${ACTIVE_CATEGORIES.length} categories.`, path: "/categories", items: ACTIVE_CATEGORIES.map((c) => ({ name: c.name, path: `/categories/${c.id}` })) }),
    breadcrumb([["Home", "/"], ["Categories", "/categories"]]),
  );
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">Categories</li></ol>}>
      <main id="main" className="cpage">
        <JsonLd data={jsonLd} />
        <header className="cpage__head">
          <h1 className="cpage__h1">Categories</h1>
          <p className="cpage__lede">
            {ACTIVE_CATEGORIES.length} shelves, {TOOLS.length} tools. Pick a shelf, or <Link href="/tools">see every tool in one list</Link>.
          </p>
        </header>
        <ul className="cidx cidx--cats">
          {ACTIVE_CATEGORIES.map((c) => {
            const Icon = CAT_ICON[c.id];
            const list = toolsByCategory(c.id);
            return (
              <li key={c.id} className="crow">
                <Link prefetch={false} href={`/categories/${c.id}`} className="crow__link">
                  <span className="crow__name crow__name--cat">
                    {Icon ? <Icon size={20} /> : null}
                    {c.name}
                  </span>
                  <span className="crow__desc">{c.description}</span>
                  <span className="crow__fmt num">{list.length}</span>
                  <I.arrow size={18} className="crow__arrow" />
                </Link>
              </li>
            );
          })}
        </ul>
        <AdSlot kind="banner" flush />
      </main>
      <AdPop />
    </AppShell>
  );
}
