import { navData } from "./nav-data";
import { Shell } from "./Shell";
import "@/app/app.css";
import "@/app/shell.css";
import "@/app/dash.css";
import "@/app/v2/parts.css";

/** Server wrapper: computes the small nav model once and hands it to the client shell. */
/** `studio`: the page hosts a full-bleed studio; render that layout from the first paint (no shift when it mounts). */
export function AppShell({ children, crumb, studio = false }: { children: React.ReactNode; crumb?: React.ReactNode; studio?: boolean }) {
  const { cats, total } = navData();
  return (
    <Shell cats={cats} total={total} crumb={crumb} studio={studio}>
      {children}
    </Shell>
  );
}
