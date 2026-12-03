/**
 * Display type printed in two plates: solid red over an off-register bone
 * outline. As the line scrolls into view the plates slide into register.
 * Styles live in brand.css (.mp).
 */
export function Misprint({ text, className = "" }: { text: string; className?: string }) {
  return (
    <span className={`mp ${className}`.trim()}>
      <span className="mp__plate" aria-hidden="true">
        {text}
      </span>
      <span className="mp__ink">{text}</span>
    </span>
  );
}
