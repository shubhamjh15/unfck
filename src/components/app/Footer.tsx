import Link from "next/link";
import { SITE } from "@/config/site";

export function Footer() {
  return (
    <footer className="foot">
      <span>
        © {new Date().getFullYear()} {SITE.name}. Free forever. Built for everyone.
      </span>
      <nav aria-label="Footer">
        <Link href="/tools">All tools</Link>
        <Link href="/categories">Categories</Link>
        <Link href="/about">About</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
        <Link href="/contact">Contact</Link>
        <Link href="/support">Support</Link>
      </nav>
    </footer>
  );
}
