import type { Metadata } from "next";
import { pageMeta } from "@/config/seo";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";

export const metadata: Metadata = pageMeta({ title: "Favorite tools", description: "The tools you starred, remembered only in this browser. Nothing is stored on a server.", path: "/tools/favorites", noindex: true });

export default function FavoritesPage() {
  return (
    <AppShell crumb="Favorites">
      <main id="main" className="dash2">
        <header className="dhero dhero--sm">
          <h1>Favorites</h1>
          <p>Star any tool to keep it here. Stored only in this browser.</p>
        </header>
        <MyTools mode="favorites" />
      </main>
    </AppShell>
  );
}
