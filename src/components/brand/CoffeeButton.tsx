import { SITE, supportExternal, supportHref } from "@/config/site";

/**
 * UNFCK's Buy me a coffee button. A hand-drawn mug whose steam rises on hover, on the site's bone
 * paper slab (the same paper as the home buttons and the tip-jar card). Styles live in brand.css (.cbtn).
 *
 *   <CoffeeButton />                    a link to the support page
 *   <CoffeeButton size="sm" />          compact, for the top bar (label hides on phones)
 *   <CoffeeButton as="span" />          the look only, inside a card that is already a link
 */
export function CoffeeMug({ className = "" }: { className?: string }) {
  return (
    <svg className={`cbtn__mug ${className}`.trim()} viewBox="0 0 28 28" width="20" height="20" aria-hidden="true" focusable="false">
      <g className="cbtn__steam" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
        <path d="M9.5 8.5c-1.2-1.3 1.2-2.4 0-4" />
        <path d="M13.5 8.5c-1.2-1.3 1.2-2.4 0-4" />
        <path d="M17.5 8.5c-1.2-1.3 1.2-2.4 0-4" />
      </g>
      <path d="M5.5 11.5h16v6.3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" fill="currentColor" />
      <path d="M21.5 13.2h1.4a2.9 2.9 0 0 1 0 5.8h-1.7" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      <path d="M8 14.2h11" stroke="var(--cbtn-bg, #efe6d8)" strokeWidth="1.3" strokeLinecap="round" opacity=".55" />
    </svg>
  );
}

export function CoffeeButton({ size = "md", as = "a", block = false, label = SITE.supportLabel, className = "" }: { size?: "sm" | "md" | "lg"; as?: "a" | "span"; block?: boolean; label?: string; className?: string }) {
  const cls = `cbtn cbtn--${size}${block ? " cbtn--block" : ""} ${className}`.trim();
  const inner = (
    <>
      <CoffeeMug />
      <span className="cbtn__label">{label}</span>
    </>
  );
  if (as === "span") return <span className={cls}>{inner}</span>;
  return (
    <a className={cls} href={supportHref()} aria-label={label} {...(supportExternal() ? { target: "_blank", rel: "noopener" } : {})}>
      {inner}
    </a>
  );
}
