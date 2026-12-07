import { TOOLS, TOOL_MAP } from "@/registry";
import { toolMarkdown } from "@/registry/markdown";

/**
 * Markdown twin of each tool page. Built to out/md/<id>; scripts/postbuild.mjs
 * moves it to out/tools/<id>.md, the URL linked from each page's
 * <link rel="alternate" type="text/markdown"> and from llms.txt.
 */
export const dynamic = "force-static";
export const dynamicParams = false;
export function generateStaticParams() {
  return TOOLS.map((t) => ({ slug: t.id }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return new Response(toolMarkdown(TOOL_MAP[slug]), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
