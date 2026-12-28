import { buildNewsSitemap } from "@/lib/blog/feed";
import { getBlogIndex } from "@/lib/blog/queries";

// Google's news sitemap: posts of the last 48 hours. Listed in robots.txt.
// Re-read every ten minutes, so a new post is in it soon after it is out.
export const revalidate = 600;

export async function GET(): Promise<Response> {
  const body = buildNewsSitemap(await getBlogIndex(), Date.now());
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
