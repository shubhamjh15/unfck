import type { Metadata } from "next";
import { AppShell } from "@/components/shell/AppShell";
import { MyTools } from "@/components/shell/MyTools";

export const metadata: Metadata = { title: "Favorite tools", robots: { index: false }, alternates: { canonical: "/tools/favorites" } };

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
