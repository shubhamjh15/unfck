import { llmsFull, textHeaders } from "@/config/llms";

export const dynamic = "force-static";

/** Every tool, one line each, generated from the registry. */
export function GET() {
  return new Response(llmsFull(), { headers: textHeaders });
}
