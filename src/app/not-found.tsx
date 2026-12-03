import Link from "next/link";
import { InfoPage } from "@/components/shell/InfoPage";

export default function NotFound() {
  return (
    <InfoPage crumb="404" title="Nothing here." lede="This page doesn't exist (or the tool moved). Search for what you need instead.">
      <p>
        Press <kbd>Ctrl</kbd> <kbd>K</kbd> to search every tool, or go back to the <Link href="/tools">dashboard</Link>.
      </p>
    </InfoPage>
  );
}
