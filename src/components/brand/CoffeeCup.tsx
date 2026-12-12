/**
 * UNFCK's coffee: a takeaway cup drawn in ink line, red sleeve, three wisps
 * of steam that drift up on a loop (CSS, see brand.css .cup). Decorative.
 */
export function CoffeeCup({ className = "" }: { className?: string }) {
  return (
    <svg className={`cup ${className}`.trim()} viewBox="0 0 160 200" aria-hidden="true" focusable="false">
      <g className="cup__steam">
        <path d="M62 52c-9-9 9-15 0-24s9-15 0-24" />
        <path d="M80 48c-9-9 9-15 0-24s9-15 0-22" />
        <path d="M98 52c-9-9 9-15 0-24s9-15 0-24" />
      </g>
      <ellipse className="cup__shadow" cx="80" cy="190" rx="44" ry="6" />
      <g className="cup__body">
        {/* cup */}
        <path className="cup__paper" d="M40 74h80l-10 110a6 6 0 0 1-6 5H56a6 6 0 0 1-6-5Z" />
        {/* sleeve */}
        <path className="cup__sleeve" d="M43.6 112h72.8l-3.6 42H47.2Z" />
        <text className="cup__brand" x="80" y="139" textAnchor="middle">
          UNFCK
        </text>
        {/* highlight */}
        <path className="cup__hi" d="M52 84l6 22M60 160l2 18" />
        {/* lid */}
        <path className="cup__lid" d="M34 66c0-6 4-9 10-9h72c6 0 10 3 10 9v4a4 4 0 0 1-4 4H38a4 4 0 0 1-4-4Z" />
        <path className="cup__lidtop" d="M48 57c2-6 6-8 12-8h40c6 0 10 2 12 8" />
        <circle className="cup__sip" cx="96" cy="53" r="2.4" />
      </g>
    </svg>
  );
}
