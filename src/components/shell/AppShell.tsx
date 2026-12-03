import { navData } from "./nav-data";
import { Shell } from "./Shell";
import "@/app/app.css";
import "@/app/shell.css";
import "@/app/dash.css";

/** Server wrapper: computes the small nav model once and hands it to the client shell. */
export function AppShell({ children, crumb }: { children: React.ReactNode; crumb?: React.ReactNode }) {
  const { cats, total } = navData();
  return (
    <Shell cats={cats} total={total} crumb={crumb}>
      {children}
    </Shell>
  );
}
