import Link from "next/link";
import { InfoPage } from "@/components/shell/InfoPage";
import type { Metadata } from "next";
import { OpenSearch } from "@/components/shell/OpenSearch";

// one robots tag on the 404 page: noindex (the layout default would otherwise be emitted next to it)
export const metadata: Metadata = { robots: { index: false, follow: true } };

export default function NotFound() {
  return (
    <InfoPage crumb="404" title="Nothing here." lede="This page doesn't exist, or the tool moved. Search for what you need instead.">
      <div className="info__acts">
        <OpenSearch />
        <Link className="btn btn--ghost btn--lg" href="/tools">
          Browse all tools
        </Link>
      </div>
      <p style={{ marginTop: 24 }}>
        Tip: <kbd>Ctrl</kbd> <kbd>K</kbd> opens the search from any page.
      </p>
    </InfoPage>
  );
}
