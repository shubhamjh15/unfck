import { Reveal } from "./Reveal";

/**
 * Display type printed in two plates: solid red over an off-register bone
 * outline. When the line comes into view the plates slide into register.
 * Styles live in brand.css (.mp).
 */
export function Misprint({ text, className = "" }: { text: string; className?: string }) {
  return (
    <Reveal as="span" className={`mp ${className}`.trim()} threshold={0.5}>
      <span className="mp__plate" aria-hidden="true">
        {text}
      </span>
      <span className="mp__ink">{text}</span>
    </Reveal>
  );
}
