import Link from "next/link";
import type { ReactNode } from "react";

/**
 * UNFCK's button: a hand-inked slab with drips that run when you hover and a
 * rubber-stamp press. Pure SVG + CSS (no filters), so it renders the same in
 * every browser. Styles live in brand.css.
 *
 *   <Ink href="/tools">Open the toolbox</Ink>
 *   <Ink variant="bone" size="lg" onClick={...}>Buy me a coffee</Ink>
 */
type Variant = "blood" | "bone" | "ghost";
type Size = "sm" | "md" | "lg";

// Wobbly slab outlines (viewBox 0 0 200 64), stretched to the button box.
const SLAB = {
  blood: "M6 9C14 3 44 5 72 3s64 2 92-1 30 4 32 13c2 10-1 22 1 31s-4 13-14 14-38-2-66 0-60-1-86 1S4 61 3 52 5 36 3 25 1 13 6 9Z",
  bone: "M5 7c12-4 40-2 70-4s60 3 90 0 30 2 31 12c1 9-2 20 0 30s-3 14-13 15-40-2-70 0-58 0-84 1S3 59 3 50 6 34 4 24 0 10 5 7Z",
  ghost: "M5 7c12-4 40-2 70-4s60 3 90 0 30 2 31 12c1 9-2 20 0 30s-3 14-13 15-40-2-70 0-58 0-84 1S3 59 3 50 6 34 4 24 0 10 5 7Z",
};

/** drips: left position (%), resting length (px), width (px), delay (s) */
const DRIPS: Record<Variant, [number, number, number, number][]> = {
  blood: [
    [17, 9, 6, 0],
    [46, 15, 8, 0.08],
    [58, 6, 5, 0.16],
    [83, 11, 6, 0.04],
  ],
  bone: [
    [24, 7, 6, 0.05],
    [71, 12, 7, 0],
  ],
  ghost: [],
};

export function InkShape({ variant }: { variant: Variant }) {
  return (
    <span className="ink__shape" aria-hidden="true">
      <svg viewBox="0 0 200 64" preserveAspectRatio="none" focusable="false">
        <path d={SLAB[variant]} vectorEffect={variant === "ghost" ? "non-scaling-stroke" : undefined} />
      </svg>
      {DRIPS[variant].map(([x, h, w, d], i) => (
        <i key={i} style={{ left: `${x}%`, ["--h" as string]: `${h}px`, ["--w" as string]: `${w}px`, ["--d" as string]: `${d}s` }} />
      ))}
    </span>
  );
}

export function Ink({
  href,
  onClick,
  children,
  variant = "blood",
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
      <InkShape variant={variant} />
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
