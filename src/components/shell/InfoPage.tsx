import { JsonLd } from "@/components/JsonLd";
import { breadcrumb, graph, webPage } from "@/config/schema";
import { AppShell } from "./AppShell";

type Schema = { path: string; description: string; type?: "WebPage" | "AboutPage" | "ContactPage"; name?: string };

/** Read-mode page inside the app shell (about, privacy, terms, contact, support). */
export function InfoPage({ title, lede, crumb, schema, children }: { title: string; lede?: React.ReactNode; crumb: string; schema?: Schema; children: React.ReactNode }) {
  return (
    <AppShell crumb={crumb}>
      <main id="main" className="info">
        {schema && <JsonLd data={graph(webPage({ type: schema.type, name: schema.name ?? title, description: schema.description, path: schema.path }), breadcrumb([["Home", "/"], [crumb, schema.path]]))} />}
        <header className="info__head">
          <h1>{title}</h1>
          {lede && <p className="info__lede">{lede}</p>}
        </header>
        <div className="info__body">{children}</div>
      </main>
    </AppShell>
  );
}
