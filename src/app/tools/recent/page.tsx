import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { AppShell } from "@/components/shell/AppShell";
import { YourTools } from "@/components/catalog/YourTools";
import "../../v2/catalog.css";

export const metadata: Metadata = pageMeta({ title: "Recently used tools", description: "The tools you used lately, remembered only in this browser. Nothing is stored on a server.", path: "/tools/recent", noindex: true });

export default function Page() {
  return (
    <AppShell crumb={<ol className="crumbs"><li aria-current="page">Recent</li></ol>}>
      <main id="main" className="cpage">
        <header className="cpage__head">
          <h1 className="cpage__h1">Recent</h1>
          <p className="cpage__lede">Tools you opened lately. They are remembered only in this browser; clear them any time on the privacy page.</p>
        </header>
        <YourTools mode="recent" />
      </main>
    </AppShell>
  );
}
