import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";

export const metadata: Metadata = pageMeta({ title: "Recently used tools", description: "The tools you used lately, remembered only in this browser. Nothing is stored on a server.", path: "/tools/recent", noindex: true });

export default function RecentPage() {
  return (
    <AppShell crumb="Recent">
      <main id="main" className="dash2">
        <header className="dhero dhero--sm">
          <h1>Recent</h1>
          <p>Tools you opened lately. Stored only in this browser; clear them any time in Privacy.</p>
        </header>
        <MyTools mode="recent" />
      </main>
    </AppShell>
  );
}
