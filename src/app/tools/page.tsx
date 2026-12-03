import type { Metadata } from "next";
import Link from "next/link";
import { CategoryRail, MobileCategories } from "@/components/app/CategoryRail";
import { DashboardSearch } from "@/components/app/DashboardSearch";
import { Footer } from "@/components/app/Footer";
import { SponsorRail } from "@/components/app/SponsorRail";
import { ToolCard } from "@/components/app/ToolCard";
import { Topbar } from "@/components/app/Topbar";
import { CAT_ICON } from "@/components/icons";
import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, CATEGORY_MAP, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";
import "../app.css";

export const metadata: Metadata = {
  title: "All tools",
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No account, no uploads: everything runs in your browser.`,
  alternates: { canonical: "/tools" },
};

const PER_CATEGORY = 12;

export default function ToolsPage() {
  const most = MOST_NEEDED.map((id) => TOOL_MAP[id]).filter(Boolean);
  const newest = [...TOOLS].sort((a, b) => b.addedAt.localeCompare(a.addedAt) || 0).slice(0, 8);
  const newestIsMeaningful = new Set(TOOLS.map((t) => t.addedAt)).size > 1;
  return (
    <>
      <Topbar current="tools" />
      <div className="dash">
        <CategoryRail current="all" />
        <main id="main" className="dash__main">
          <header className="dash__head">
            <h1>Every tool you need.</h1>
            <p>
              <span className="dot" aria-hidden="true" />
              {TOOLS.length} tools · Runs in your browser · Nothing uploaded · No account
            </p>
          </header>
          <MobileCategories current="all" />
          <DashboardSearch categories={ACTIVE_CATEGORIES.map((c) => ({ id: c.id, short: c.short }))}>
            <section className="section" aria-labelledby="most">
              <div className="section__head">
                <h2 id="most">Most needed</h2>
              </div>
              <div className="grid">
                {most.map((t) => (
                  <ToolCard key={t.id} t={{ ...t, categoryName: CATEGORY_MAP[t.category].name }} showCategory />
                ))}
              </div>
            </section>
            {newestIsMeaningful && (
              <section className="section" aria-labelledby="new">
                <div className="section__head">
                  <h2 id="new">Recently added</h2>
                </div>
                <div className="grid">
                  {newest.map((t) => (
                    <ToolCard key={t.id} t={{ ...t, categoryName: CATEGORY_MAP[t.category].name }} showCategory />
                  ))}
                </div>
              </section>
            )}
            {ACTIVE_CATEGORIES.map((c) => {
              const list = toolsByCategory(c.id);
              const Icon = CAT_ICON[c.id];
              return (
                <section key={c.id} className="section" aria-labelledby={`c-${c.id}`}>
                  <div className="section__head">
                    <h2 id={`c-${c.id}`}>
                      <Icon size={20} /> {c.name}
                    </h2>
                    <Link href={`/categories/${c.id}`}>All {list.length} →</Link>
                  </div>
                  <div className="grid">
                    {list.slice(0, PER_CATEGORY).map((t) => (
                      <ToolCard key={t.id} t={t} />
                    ))}
                  </div>
                </section>
              );
            })}
          </DashboardSearch>
        </main>
        <SponsorRail />
      </div>
      <Footer />
    </>
  );
}
