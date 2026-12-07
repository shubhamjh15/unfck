import { llmsShort, textHeaders } from "@/config/llms";

export const dynamic = "force-static";

/** llms.txt (https://llmstxt.org): a short map for AI assistants; the full list is /llms-full.txt. */
export function GET() {
  return new Response(llmsShort(), { headers: textHeaders });
}
