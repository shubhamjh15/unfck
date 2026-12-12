import Link from "next/link";
import { Wordmark } from "@/components/app/Wordmark";
import { LocalMeter } from "@/components/v2/LocalMeter";
import { SITE, supportExternal, supportHref } from "@/config/site";
import { SPONSORS } from "@/config/sponsors";

/**
 * Footer, the final beat (DESIGN-PLAN §3a.5): the wordmark at a modest size, one row of links,
 * the two ways to fund the site as plain links, the meter again and the © line. No link farm.
 */
export function SiteFooter({ total }: { total: number }) {
  const ext = supportExternal() ? { target: "_blank", rel: "noopener" } : {};
  return (
    <footer className="foot2">
      <div className="foot2__in">
        <div className="foot2__brand">
          <Wordmark className="foot2__mark" />
          <p className="foot2__line">
            <span className="num">{total}</span> tools that run in your browser. Free, with no account.
          </p>
        </div>
        <nav className="foot2__nav" aria-label="Footer">
          <Link href="/tools">All tools</Link>
          <Link href="/categories">Categories</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/contact">Contact</Link>
        </nav>
        <div className="foot2__fund">
          {SPONSORS.map((sp) => (
            <a key={sp.url} href={sp.url} rel="sponsored noopener" target="_blank" className="foot2__sp">
              <span className="label">Sponsor</span> {sp.name}
            </a>
          ))}
          <Link href="/sponsor">Sponsor UNFCK</Link>
          <a href={supportHref()} {...ext}>
            {SITE.supportLabel}
          </a>
        </div>
        <div className="foot2__base">
          <LocalMeter variant="line" />
          <span>
            © {new Date().getFullYear()} {SITE.name}
          </span>
        </div>
      </div>
    </footer>
  );
}
