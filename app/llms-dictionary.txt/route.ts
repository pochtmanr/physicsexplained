import { getContentEntriesByKind } from "@/lib/content/fetch";
import { buildLlmsDictionary } from "@/lib/seo/llms-dictionary";

export const revalidate = 86400;

export async function GET(): Promise<Response> {
  const entries = await getContentEntriesByKind("glossary", "en");
  return new Response(buildLlmsDictionary(entries), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
