/**
 * Registration marks (DESIGN-PLAN §6, §8.2): four L-shaped crop marks that frame "your output".
 * They replace boxes and borders around the workspace. `live` shows them brighter; `over` pulls them
 * in and turns them signal red while a file is dragged over.
 */
export function Marks({
  as: Tag = "div",
  live,
  over,
  className = "",
  children,
  ...rest
}: { as?: "div" | "section" | "figure" | "label"; live?: boolean; over?: boolean; className?: string; children?: React.ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <Tag className={`marks ${className}`} data-live={live || undefined} data-over={over || undefined} {...rest}>
      <i className="mk mk--tl" aria-hidden="true" />
      <i className="mk mk--tr" aria-hidden="true" />
      <i className="mk mk--bl" aria-hidden="true" />
      <i className="mk mk--br" aria-hidden="true" />
      {children}
    </Tag>
  );
}
