import { revalidatePath } from "next/cache";
import { blogKeys } from "@/lib/blog/preview";
import { handleBlogRequest } from "@/lib/business-os/blog/handler";
import { PROJECT_ID } from "@/lib/business-os/export/constants";
import type { BosEnvironment } from "@/lib/business-os/export/keys";
import { SupabaseNonceStore } from "@/lib/business-os/export/nonce-store";
import { submitToIndexNow } from "@/lib/seo/indexnow";
import { getServiceClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const unavailable = () =>
  Response.json({ ok: false, error: "UNCONFIGURED" }, { status: 503, headers: { "cache-control": "private, no-store" } });

/** Every cached page that shows posts: the blog, the home page, the feeds, the sitemaps and the Markdown mirrors. */
function refreshBlog(): void {
  revalidatePath("/[locale]/blog", "layout");
  revalidatePath("/[locale]", "page");
  revalidatePath("/feeds/blog/[locale]", "page");
  revalidatePath("/md/[...path]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/news-sitemap.xml");
}

// The blog's editor in Business OS: list, read, save, publish, unpublish, pin,
// delete, upload a picture, make a preview link. Signed like an account
// action, with BOS_BLOG_KEYS (or BOS_ACTION_KEYS when that is not set) and
// BOS_ENVIRONMENT; without them the route answers 503. docs/blog.md.
export async function POST(request: Request): Promise<Response> {
  const environment = process.env.BOS_ENVIRONMENT as BosEnvironment | undefined;
  if (environment !== "production" && environment !== "staging" && environment !== "test") return unavailable();
  let keys;
  try {
    keys = blogKeys();
  } catch {
    return unavailable();
  }
  if (keys.length === 0) return unavailable();
  const db = getServiceClient();
  const limit = Number(process.env.BOS_RATE_LIMIT_PER_MINUTE ?? "60");
  try {
    return await handleBlogRequest(request, {
      db,
      keys,
      nonceStore: new SupabaseNonceStore({
        rpc: async (fn, args) => {
          const result = await db.rpc(fn, args);
          return { data: result.data, error: result.error };
        },
      }),
      now: () => new Date(),
      environment,
      projectId: PROJECT_ID,
      testTransport: false,
      rateLimit: Number.isFinite(limit) && limit > 0 ? Math.floor(limit) : 60,
      refresh: refreshBlog,
      announce: submitToIndexNow,
    });
  } catch {
    // The nonce store (database) did not answer.
    return unavailable();
  }
}
