import { buildLlmsTxt } from "@/lib/seo/llms";
import { equationNames } from "@/lib/present/equation-markdown";

export const revalidate = 86400;

export async function GET(): Promise<Response> {
  // The file is still worth serving if the database cannot be reached.
  const equations = await equationNames().catch(() => []);
  return new Response(buildLlmsTxt({ equations }), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
