import type { Metadata } from "next";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";

export const metadata: Metadata = { title: "Recent tools", robots: { index: false }, alternates: { canonical: "/tools/recent" } };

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
