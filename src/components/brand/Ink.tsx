import Link from "next/link";
import type { ReactNode } from "react";

/**
 * UNFCK's button: a print slab over an off-register outline plate. Hover
 * slides the slab toward the plate; press lands it in register, like a
 * stamp. Pure SVG + CSS, same in every browser. Styles live in brand.css.
 *
 *   <Ink href="/tools">Open the toolbox</Ink>
 *   <Ink variant="ghost" size="lg" onClick={...}>Buy me a coffee</Ink>
 */
type Variant = "solid" | "ghost" | "dark";
type Size = "sm" | "md" | "lg";

// A hand-cut slab: almost a rectangle, never quite (viewBox 0 0 200 64).
const SLAB = "M3 5 197 2 199 60 1 62Z";

export function InkShape() {
  return (
    <span className="ink__shape" aria-hidden="true">
      <svg className="ink__plate" viewBox="0 0 200 64" preserveAspectRatio="none" focusable="false">
        <path d={SLAB} vectorEffect="non-scaling-stroke" />
      </svg>
      <svg className="ink__slab" viewBox="0 0 200 64" preserveAspectRatio="none" focusable="false">
        <path d={SLAB} vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}

export function Ink({
  href,
  onClick,
  children,
  variant = "solid",
  size = "md",
  external,
  type = "button",
  className = "",
  ariaLabel,
}: {
  href?: string;
  onClick?: () => void;
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  external?: boolean;
  type?: "button" | "submit";
  className?: string;
  ariaLabel?: string;
}) {
  const cls = `ink ink--${variant} ink--${size} ${className}`.trim();
  const inner = (
    <>
      <InkShape />
      <span className="ink__label">{children}</span>
    </>
  );
  if (href && (external || /^https?:|^mailto:/.test(href)))
    return (
      <a className={cls} href={href} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined} aria-label={ariaLabel}>
        {inner}
      </a>
    );
  if (href)
    return (
      <Link className={cls} href={href} aria-label={ariaLabel}>
        {inner}
      </Link>
    );
  return (
    <button className={cls} type={type} onClick={onClick} aria-label={ariaLabel}>
      {inner}
    </button>
  );
}
