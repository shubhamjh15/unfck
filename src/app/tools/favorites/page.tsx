import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { AppShell } from "@/components/shell/AppShell";
import { YourTools } from "@/components/catalog/YourTools";
import "../../v2/catalog.css";

export const metadata: Metadata = pageMeta({ title: "Favorite tools", description: "The tools you starred, remembered only in this browser. Nothing is stored on a server.", path: "/tools/favorites", noindex: true });

export default function Page() {
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">Saved tools</li></ol>}>
      <main id="main" className="cpage">
        <header className="cpage__head">
          <h1 className="cpage__h1">Saved tools</h1>
          <p className="cpage__lede">Tools you saved. They are kept only in this browser.</p>
        </header>
        <YourTools mode="saved" />
      </main>
    </AppShell>
  );
}
