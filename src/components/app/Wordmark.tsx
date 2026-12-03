import Link from "next/link";

/** UNFCK wordmark: an acid bar strikes through the F. The censor bar, turned into a cross-out. */
export function Wordmark({ href = "/", className = "" }: { href?: string; className?: string }) {
  return (
    <Link href={href} className={`wordmark ${className}`} aria-label="UNFCK home">
      <span aria-hidden="true">
        UN
        <span className="wordmark__f">
          F<span className="wordmark__bar" />
        </span>
        CK
      </span>
    </Link>
  );
}
