import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import Link from "next/link";
import { CategoryRail } from "@/components/app/CategoryRail";
import { Footer } from "@/components/app/Footer";
import { Topbar } from "@/components/app/Topbar";
import { CAT_ICON } from "@/components/icons";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, collectionPage, graph } from "@/config/schema";
import { ACTIVE_CATEGORIES, TOOLS, toolsByCategory } from "@/registry";
import "../app.css";

export const metadata: Metadata = pageMeta({ title: `All tool categories: ${TOOLS.length} free browser tools`, description: `Browse ${TOOLS.length} free tools in ${ACTIVE_CATEGORIES.length} categories: PDF, images, video, audio, text, developer, data and more. No account, nothing uploaded.`, path: "/categories" });

export default function CategoriesPage() {
  const jsonLd = graph(
    collectionPage({ name: "Tool categories", description: `${TOOLS.length} free browser tools in ${ACTIVE_CATEGORIES.length} categories.`, path: "/categories", items: ACTIVE_CATEGORIES.map((c) => ({ name: c.name, path: `/categories/${c.id}` })) }),
    breadcrumb([["Home", "/"], ["Categories", "/categories"]]),
  );
  return (
    <>
      <JsonLd data={jsonLd} />
      <Topbar current="tools" />
      <div className="dash" style={{ gridTemplateColumns: "232px minmax(0,1fr)" }}>
        <CategoryRail />
        <main id="main" className="dash__main">
          <header className="dash__head">
            <h1>Categories</h1>
            <p>{ACTIVE_CATEGORIES.length} categories · {TOOLS.length} tools</p>
          </header>
          <div className="grid section" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}>
            {ACTIVE_CATEGORIES.map((c) => {
              const Icon = CAT_ICON[c.id];
              const list = toolsByCategory(c.id);
              return (
                <Link key={c.id} className="card" href={`/categories/${c.id}`} style={{ minHeight: 120 }}>
                  <span style={{ color: "var(--bone-3)" }}>
                    <Icon size={22} />
                  </span>
                  <span className="card__name" style={{ fontSize: "1.05rem", marginTop: 6 }}>
                    {c.name} <span style={{ color: "var(--bone-3)", fontWeight: 500 }}>· {list.length}</span>
                  </span>
                  <span className="card__desc">{c.description}</span>
                </Link>
              );
            })}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}
