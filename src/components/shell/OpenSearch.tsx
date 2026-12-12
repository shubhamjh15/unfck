"use client";

import { openPalette } from "@/components/app/CommandPalette";
import { I } from "@/components/icons";

export function OpenSearch({ label = "Search every tool" }: { label?: string }) {
  return (
    <button type="button" className="btn btn--primary btn--lg" onClick={() => openPalette()}>
      <I.search size={18} /> {label}
    </button>
  );
}
