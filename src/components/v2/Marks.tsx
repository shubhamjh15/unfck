/**
 * Workspace frame wrapper. V2 drew four L-shaped crop marks here; V3 (DESIGN-PLAN §16) removed them as
 * decoration. It keeps the `data-live` / `data-over` states so each surface styles them itself.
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
      {children}
    </Tag>
  );
}
