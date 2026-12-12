import Link from "next/link";
import { InfoPage } from "@/components/shell/InfoPage";
import { OpenSearch } from "@/components/shell/OpenSearch";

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
