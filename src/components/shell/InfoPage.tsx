import { AppShell } from "./AppShell";

/** Read-mode page inside the app shell (about, privacy, terms, contact, support). */
export function InfoPage({ title, lede, crumb, children }: { title: string; lede?: React.ReactNode; crumb: string; children: React.ReactNode }) {
  return (
    <AppShell crumb={crumb}>
      <main id="main" className="info">
        <header className="info__head">
          <h1>{title}</h1>
          {lede && <p className="info__lede">{lede}</p>}
        </header>
        <div className="info__body">{children}</div>
      </main>
    </AppShell>
  );
}
