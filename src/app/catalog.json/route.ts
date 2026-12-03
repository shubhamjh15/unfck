import { CATALOG } from "@/registry/catalog";

export const dynamic = "force-static";

/** Slim search index, fetched lazily by the search UI (kept out of every page's HTML). */
export function GET() {
  return new Response(JSON.stringify(CATALOG), { headers: { "content-type": "application/json; charset=utf-8" } });
}
