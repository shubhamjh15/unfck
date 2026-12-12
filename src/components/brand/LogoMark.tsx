import grid from "@/config/logo-grid.json";

type Grid = { cols: number; rows: number; cells: number[][]; rowColors: string[] };

/**
 * The UNFCK mark: a dot-matrix "U", red fading to grey at the base.
 * One source (src/config/logo-grid.json) feeds this component and
 * scripts/brand-assets.mjs. Small sizes use a coarser grid so the
 * dots stay readable instead of blurring together.
 */
export function LogoMark({ size = 24, detail, className }: { size?: number; detail?: "small" | "medium" | "full"; className?: string }) {
  const level = detail ?? (size < 30 ? "small" : size < 72 ? "medium" : "full");
  const g = (grid as Record<string, Grid>)[level];
  const P = 10;
  const w = (g.cols - 1) * P,
    h = (g.rows - 1) * P;
  const side = Math.max(w, h) + P;
  const ox = (side - w) / 2,
    oy = (side - h) / 2;
  const r = level === "small" ? 4.1 : level === "medium" ? 3.9 : 3.5;
  return (
    <svg className={className} width={size} height={size} viewBox={`0 0 ${side} ${side}`} aria-hidden="true" focusable="false">
      {g.cells.map(([i, j]) => (
        <circle key={`${i}-${j}`} cx={ox + i * P} cy={oy + j * P} r={r} fill={g.rowColors[j]} />
      ))}
    </svg>
  );
}
