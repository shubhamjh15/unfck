import type { Metadata } from "next";
import Link from "next/link";
import { CAT_ICON } from "@/components/icons";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";
import { Sponsors } from "@/components/shell/Sponsors";
import { UniversalDrop } from "@/components/shell/UniversalDrop";
import { MOST_NEEDED } from "@/config/sponsors";
import { ACTIVE_CATEGORIES, TOOLS, TOOL_MAP, toolsByCategory } from "@/registry";

export const metadata: Metadata = {
  title: "All tools",
  description: `${TOOLS.length} free tools for PDFs, images, text, code, data and more. No account, no uploads: everything runs in your browser.`,
  alternates: { canonical: "/tools" },
};

/** Big quick actions: the studio-class tools first, then the everyday ones. */
const QUICK = ["screenshot-studio", "photo-editor", "pdf-organizer", "pdf-editor", "merge-pdf", "compress-pdf", "image-compressor", "image-resizer", "online-ruler", "meme-generator", "code-to-image", "invoice-generator"];

export default function ToolsPage() {
  const quick = QUICK.map((id) => TOOL_MAP[id]).filter(Boolean).slice(0, 8);
  const most = [...MOST_NEEDED, ...TOOLS.filter((t) => t.isFeatured).map((t) => t.id)].filter((id, k, a) => TOOL_MAP[id] && a.indexOf(id) === k).slice(0, 12);
  const studios = TOOLS.filter((t) => t.layout === "studio");
  return (
    <AppShell crumb="Home">
      <main id="main" className="dash2">
        <header className="dhero">
          <h1>
            Every tool you need.
            <br />
            <span>None of the bullshit.</span>
          </h1>
          <p>
            {TOOLS.length} tools that run on your device. No account, no paywall, no upload. Drop a file, or press <kbd>Ctrl</kbd> <kbd>K</kbd> and type what you want to do.
          </p>
        </header>

        <UniversalDrop />

        {quick.length > 0 && (
          <section className="dsec" aria-labelledby="qa">
            <div className="dsec__head">
              <h2 id="qa">Quick actions</h2>
            </div>
            <ul className="qa">
              {quick.map((t) => {
                const Icon = CAT_ICON[t.category];
                return (
                  <li key={t.id}>
                    <Link href={`/tools/${t.id}`} className="qa__item">
                      <span className="qa__icon" data-cat={t.category}>
                        <Icon size={20} />
                      </span>
                      <b>{t.name}</b>
                      <span>{t.description}</span>
                      {t.layout === "studio" && <em>Studio</em>}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        <MyTools />

        <div className="dsplit">
          <section className="dsec" aria-labelledby="mu">
            <div className="dsec__head">
              <h2 id="mu">Most needed</h2>
            </div>
            <ol className="mlist">
              {most.map((id, k) => (
                <li key={id}>
                  <Link href={`/tools/${id}`}>
                    <span className="mlist__n">{String(k + 1).padStart(2, "0")}</span>
                    <b>{TOOL_MAP[id].name}</b>
                    <span className="mlist__d">{TOOL_MAP[id].description}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
          <Sponsors />
        </div>

        {studios.length > 0 && (
          <section className="dsec" aria-labelledby="st">
            <div className="dsec__head">
              <h2 id="st">Studios</h2>
              <span className="dsec__note">Full editors with layers, undo and export, still 100% local.</span>
            </div>
            <ul className="stgrid">
              {studios.map((t) => (
                <li key={t.id}>
                  <Link href={`/tools/${t.id}`}>
                    <b>{t.name}</b>
                    <span>{t.description}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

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
      </main>
    </AppShell>
  );
}
