import { z } from "zod";
import { getRequestClient } from "@/lib/supabase-server";
import { COMMENT_LIMIT, COMMENT_PAGE } from "@/lib/blog/discussion";

const thread = z.strictObject({ post: z.uuid(), locale: z.enum(["en", "he"]) });
const page = thread.extend({ offset: z.coerce.number().int().min(0).max(2147483647).default(0) });
const input = thread.extend({
  body: z.string().trim().min(1).refine(s => [...s].length <= COMMENT_LIMIT && !/[\x00-\x08\x0b\x0c\x0e-\x1f\x7f]/.test(s)),
});
const result = z.strictObject({
  pending: z.boolean(),
  comments: z.array(z.strictObject({ alias: z.string(), body: z.string(), createdAt: z.string() })),
});
const reply = (body: object, status = 200) =>
  Response.json(body, { status, headers: { "Cache-Control": "private, no-store" } });
function failed(error: unknown) {
  console.error("[blog/comments]", error instanceof Error ? error.message : error);
  return reply({ error: "DB_ERR" }, 500);
}

export async function GET(req: Request) {
  if (process.env.BLOG_COMMENTS_ENABLED !== "1") return reply({ error: "NOT_FOUND" }, 404);
  const parsed = page.safeParse(Object.fromEntries(new URL(req.url).searchParams));
  if (!parsed.success) return reply({ error: "BAD_REQUEST" }, 400);
  const { post, locale, offset } = parsed.data;
  try {
    const { db, user } = await getRequestClient(req);
    const { data, error } = await db.rpc("blog_discussion", { p_post: post, p_locale: locale, p_offset: offset });
    if (error) return failed(error);
    if (!data) return reply({ error: "NOT_FOUND" }, 404);
    const { pending, comments } = result.parse(data);
    return reply({ signedIn: !!user, pending: !!user && pending, comments: comments.slice(0, COMMENT_PAGE), more: comments.length > COMMENT_PAGE });
  } catch (error) {
    return failed(error);
  }
}

export async function POST(req: Request) {
  if (process.env.BLOG_COMMENTS_ENABLED !== "1") return reply({ error: "NOT_FOUND" }, 404);
  try {
    const { db, user } = await getRequestClient(req);
    if (!user) return reply({ error: "UNAUTHORIZED" }, 401);
    if (Number(req.headers.get("content-length")) > 16384) return reply({ error: "BAD_REQUEST" }, 413);
    const parsed = input.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return reply({ error: "BAD_REQUEST" }, 400);
    const { post, locale, body } = parsed.data;
    const { data, error } = await db.rpc("submit_blog_comment", { p_post: post, p_locale: locale, p_body: body });
    if (error) return failed(error);
    switch (data) {
      case "PENDING": return reply({ pending: true }, 202);
      case "DUPLICATE": return reply({ error: data }, 409);
      case "RATE_LIMITED": return reply({ error: data }, 429);
      case "NOT_FOUND": return reply({ error: data }, 404);
      case "BAD_REQUEST": return reply({ error: data }, 400);
      case "UNAUTHORIZED": return reply({ error: data }, 401);
      default: return failed("Unexpected submission result");
    }
  } catch (error) {
    return failed(error);
  }
}
