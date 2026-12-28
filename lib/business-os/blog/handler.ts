// The blog, as Business OS writes it. One signed endpoint (POST
// /api/business-os/blog) takes an `op` and its arguments; the request is
// signed like an account action (lib/business-os/export/hmac.ts, same nonce
// table) with BOS_BLOG_KEYS, or BOS_ACTION_KEYS when that is not set.
//
// Posts are stored one row per post and language (migration 0036). The fields
// that belong to the post (slug, category, branch, tags, author, cover
// picture, sources, related pages) are written to every row of the post on
// each save, so the rows never disagree.
//
// A post is published only if it passes lib/blog/publish-checks.ts, and a
// published post cannot be saved in a state that fails them. Publishing,
// unpublishing and editing a published post refresh the blog's pages at once
// and tell IndexNow.
import "server-only";
import { randomUUID } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import { defaultLocale, locales } from "@/i18n/config";
import { GENERATED_SCENE_META } from "@/lib/ask/scene-meta.generated";
import { BLOG_AUTHORS } from "@/lib/blog/authors";
import { blogPath } from "@/lib/blog/paths";
import { previewQuery } from "@/lib/blog/preview";
import { runPublishChecks, type PublishCheck } from "@/lib/blog/publish-checks";
import { parseCover, parseRelated, parseSources, type Row } from "@/lib/blog/rows";
import { countWords } from "@/lib/blog/text";
import { BLOG_CATEGORIES } from "@/lib/blog/types";
import { parsePostInput, type PostInput } from "@/lib/blog/validate";
import { authenticateBusinessOs, type BosKey, type NonceStore } from "@/lib/business-os/export/hmac";
import type { BosEnvironment } from "@/lib/business-os/export/keys";
import { isBlock, type Block } from "@/lib/content/blocks";
import { getLiveBranches } from "@/lib/content/branches";
import { SITE } from "@/lib/seo/config";
import { storageUrl } from "@/lib/storage-url";

export interface BlogDeps {
  db: SupabaseClient;
  keys: BosKey[];
  nonceStore: NonceStore;
  now: () => Date;
  environment: BosEnvironment;
  projectId: string;
  testTransport: boolean;
  rateLimit: number;
  /** Refreshes the cached pages of the blog (next/cache). */
  refresh: () => void;
  /** Tells search engines these addresses are new or changed. */
  announce: (urls: string[]) => Promise<void>;
}

type Outcome = { status: number; body: Record<string, unknown> };
type Args = Record<string, unknown>;

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const EDITOR_COLUMNS =
  "id, locale, slug, status, title, seo_title, seo_description, summary, blocks, cover, category, branch, tags, sources, related, author, pinned, correction, word_count, published_at, created_at, updated_at";
const LIST_COLUMNS = "id, locale, slug, status, title, category, branch, author, pinned, word_count, published_at, updated_at";

/** Uploads: what a cover or a picture in a post may be, and how large. */
const IMAGE_TYPES: Readonly<Record<string, string>> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
};
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

const ok = (body: Record<string, unknown> = {}): Outcome => ({ status: 200, body: { ok: true, ...body } });
const fail = (status: number, error: string, extra: Record<string, unknown> = {}): Outcome => ({
  status,
  body: { ok: false, error, ...extra },
});
const answer = (outcome: Outcome, headers: Record<string, string> = {}) =>
  Response.json(outcome.body, { status: outcome.status, headers: { "cache-control": "private, no-store", ...headers } });

const isLocale = (value: unknown): value is string =>
  typeof value === "string" && (locales as readonly string[]).includes(value);
const isId = (value: unknown): value is string => typeof value === "string" && UUID.test(value);

export async function handleBlogRequest(request: Request, deps: BlogDeps): Promise<Response> {
  if (deps.keys.length === 0) return answer(fail(503, "UNCONFIGURED"));
  const url = new URL(request.url);
  const raw = new Uint8Array(await request.arrayBuffer());
  const auth = await authenticateBusinessOs({
    method: request.method,
    requestTarget: `${url.pathname}${url.search}`,
    body: raw,
    headers: request.headers,
    keys: deps.keys,
    nonceStore: deps.nonceStore,
    nowMs: deps.now().getTime(),
    deploymentProjectId: deps.projectId,
    deploymentEnvironment: deps.environment,
    tls: url.protocol === "https:" || request.headers.get("x-forwarded-proto") === "https",
    testTransport: deps.testTransport,
    rateLimit: deps.rateLimit,
  });
  if (!auth.ok) {
    const headers: Record<string, string> = auth.retryAfter ? { "retry-after": String(auth.retryAfter) } : {};
    return answer(fail(auth.status === 429 ? 429 : 401, auth.code), headers);
  }

  let args: Args;
  try {
    const parsed: unknown = JSON.parse(new TextDecoder().decode(raw));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("not an object");
    args = parsed as Args;
  } catch {
    return answer(fail(400, "INVALID_BODY"));
  }

  const op = OPS[typeof args.op === "string" ? args.op : ""];
  if (!op) return answer(fail(400, "UNKNOWN_OP"));
  try {
    return answer(await op(args, deps));
  } catch (e) {
    console.error(`[bos/blog] ${String(args.op)} failed:`, (e as Error).message);
    return answer(fail(500, "DB_ERR"));
  }
}

const OPS: Readonly<Record<string, (args: Args, deps: BlogDeps) => Promise<Outcome>>> = {
  options: async () => ok(options()),
  commentQueue,
  moderateComment,
  list,
  get,
  save,
  publish,
  unpublish,
  pin,
  delete: remove,
  upload,
  preview,
};

/** What the editor offers to pick from, so its lists never drift from the site's. */
function options() {
  return {
    categories: [...BLOG_CATEGORIES],
    authors: BLOG_AUTHORS.map((a) => ({ slug: a.slug, name: a.name })),
    branches: getLiveBranches().map((b) => ({ slug: b.slug, title: b.title })),
    locales: [...locales],
    /** Prefix of a picture stored under blog/, so the editor can show it. */
    imageBase: storageUrl(""),
    site: SITE.baseUrl,
    figures: Object.entries(GENERATED_SCENE_META).map(([id, meta]) => ({
      id,
      caption: meta.caption,
      topic: meta.topicSlug,
    })),
  };
}

function check(error: { message: string } | null): void {
  if (error) throw new Error(error.message);
}

async function rowsOf(db: SupabaseClient, id: string): Promise<Row[]> {
  const { data, error } = await db.from("blog_posts").select(EDITOR_COLUMNS).eq("id", id);
  check(error);
  return (data ?? []) as unknown as Row[];
}

/** A stored row as the editor reads it, with the state of its checklist. */
function editorPost(row: Row): Record<string, unknown> {
  const post = draftOf(row);
  return {
    id: row.id,
    locale: row.locale,
    status: row.status,
    pinned: row.pinned === true,
    wordCount: Number(row.word_count) || 0,
    publishedAt: row.published_at ?? null,
    createdAt: row.created_at ?? null,
    updatedAt: row.updated_at ?? null,
    url: SITE.localizedUrl(blogPath.post(String(row.slug)), String(row.locale)),
    post,
    checks: runPublishChecks(post),
  };
}

const textOrNull = (value: unknown): string | null => (typeof value === "string" && value ? value : null);

function draftOf(row: Row): PostInput {
  return {
    slug: String(row.slug ?? ""),
    title: String(row.title ?? ""),
    seoTitle: textOrNull(row.seo_title),
    seoDescription: textOrNull(row.seo_description),
    summary: textOrNull(row.summary),
    blocks: Array.isArray(row.blocks) ? (row.blocks.filter(isBlock) as Block[]) : [],
    cover: parseCover(row.cover),
    category: String(row.category ?? ""),
    branch: textOrNull(row.branch),
    tags: Array.isArray(row.tags) ? row.tags.filter((t): t is string => typeof t === "string") : [],
    sources: parseSources(row.sources),
    related: parseRelated(row.related),
    author: String(row.author ?? ""),
    correction: textOrNull(row.correction),
  };
}

const failures = (checks: PublishCheck[]) => checks.filter((c) => !c.ok).map((c) => c.id);

/** The addresses that change when this post does. */
function addressesOf(slug: string, rows: readonly Row[]): string[] {
  return [
    ...rows.filter((r) => r.status === "published").map((r) => SITE.localizedUrl(blogPath.post(slug), String(r.locale))),
    ...locales.map((l) => SITE.localizedUrl(blogPath.page(1), l)),
  ];
}

async function changed(deps: BlogDeps, slug: string, rows: readonly Row[]): Promise<void> {
  deps.refresh();
  await deps.announce(addressesOf(slug, rows));
}

async function list(_args: Args, deps: BlogDeps): Promise<Outcome> {
  const { data, error } = await deps.db
    .from("blog_posts")
    .select(LIST_COLUMNS)
    .order("updated_at", { ascending: false })
    .limit(1000);
  check(error);
  return ok({ posts: data ?? [] });
}

async function get(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id)) return fail(400, "BAD_REQUEST");
  const rows = await rowsOf(deps.db, args.id);
  if (rows.length === 0) return fail(404, "NOT_FOUND");
  return ok({ versions: rows.map(editorPost) });
}

/**
 * Stores one language of a post. The editor makes the id (a UUID), so saving
 * the same new post twice writes one post. English comes first: a translation
 * can be saved only for a post that has its English row.
 */
async function save(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || !isLocale(args.locale)) return fail(400, "BAD_REQUEST");
  const parsed = parsePostInput(args.post);
  if (!parsed.ok) return fail(400, "INVALID_POST", { issues: parsed.issues });
  const { id, locale } = args;
  const post = parsed.post;
  const now = deps.now().toISOString();

  const rows = await rowsOf(deps.db, id);
  const own = rows.find((r) => r.locale === locale);
  if (!rows.some((r) => r.locale === defaultLocale) && locale !== defaultLocale) return fail(409, "ENGLISH_FIRST");

  const { data: taken, error: takenError } = await deps.db
    .from("blog_posts")
    .select("id")
    .eq("slug", post.slug)
    .neq("id", id)
    .limit(1);
  check(takenError);
  if ((taken ?? []).length > 0) return fail(409, "SLUG_TAKEN");

  // A save that reaches a published row changes the public site at once (the
  // shared fields go to every language). Business OS sets `confirmed` only
  // after its confirmed-browser check; a caller without it may edit drafts only.
  if (rows.some((r) => r.status === "published") && args.confirmed !== true) return fail(409, "NEEDS_CONFIRM");

  const shared = {
    slug: post.slug,
    category: post.category,
    branch: post.branch,
    tags: post.tags,
    sources: post.sources,
    related: post.related,
    author: post.author,
  };
  // A translation can still be a draft while its shared fields are live.
  // Check the exact changes to every published language before the first write.
  const others = rows.filter((r) => r.locale !== locale).map((row) => {
    const alt = parseCover(row.cover)?.alt || post.cover?.alt || "";
    return { row, patch: { ...shared, cover: post.cover ? { ...post.cover, alt } : null } };
  });
  const livePosts = others
    .filter(({ row }) => row.status === "published")
    .map(({ row, patch }) => ({ ...draftOf(row), ...patch }));
  if (own?.status === "published") livePosts.push(post);
  for (const livePost of livePosts) {
    const failed = failures(runPublishChecks(livePost));
    if (failed.length > 0) return fail(422, "CHECKS_FAILED", { failed });
  }

  const { error: writeError } = await deps.db.from("blog_posts").upsert(
    {
      id,
      locale,
      ...shared,
      title: post.title,
      seo_title: post.seoTitle,
      seo_description: post.seoDescription,
      summary: post.summary,
      blocks: post.blocks,
      cover: post.cover,
      correction: post.correction,
      word_count: countWords(post.blocks),
      updated_at: now,
    },
    { onConflict: "id,locale" },
  );
  check(writeError);

  for (const { row, patch } of others) {
    const { error } = await deps.db.from("blog_posts").update(patch).eq("id", id).eq("locale", row.locale);
    check(error);
  }

  const before = rows[0]?.slug;
  const live = rows.some((r) => r.status === "published");
  if (live && typeof before === "string" && before !== post.slug) {
    // The old address keeps working, and the new one is no longer anyone's old address.
    check((await deps.db.from("blog_redirects").upsert({ old_slug: before, post_id: id }, { onConflict: "old_slug" })).error);
    check((await deps.db.from("blog_redirects").delete().eq("old_slug", post.slug)).error);
  }

  const after = await rowsOf(deps.db, id);
  if (live) {
    console.log(`[bos/blog] live save of ${id} (${locale})`);
    await changed(deps, post.slug, after);
  }
  const saved = after.find((r) => r.locale === locale);
  return ok({ version: saved ? editorPost(saved) : null });
}

async function publish(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || !isLocale(args.locale)) return fail(400, "BAD_REQUEST");
  const { id, locale } = args;
  const rows = await rowsOf(deps.db, id);
  const own = rows.find((r) => r.locale === locale);
  if (!own) return fail(404, "NOT_FOUND");
  if (locale !== defaultLocale && rows.find((r) => r.locale === defaultLocale)?.status !== "published") {
    return fail(409, "ENGLISH_FIRST");
  }
  const failed = failures(runPublishChecks(draftOf(own)));
  if (failed.length > 0) return fail(422, "CHECKS_FAILED", { failed });

  if (own.status !== "published") {
    // A post published for the first time is not an updated post.
    const now = deps.now().toISOString();
    const publishedAt = typeof own.published_at === "string" ? own.published_at : now;
    const { error } = await deps.db
      .from("blog_posts")
      .update({ status: "published", published_at: publishedAt, ...(own.published_at ? {} : { updated_at: now }) })
      .eq("id", id)
      .eq("locale", locale);
    check(error);
  }
  const after = await rowsOf(deps.db, id);
  await changed(deps, String(own.slug), after);
  const saved = after.find((r) => r.locale === locale);
  return ok({ version: saved ? editorPost(saved) : null });
}

/** Back to a draft. Taking the English post down takes its translations down with it. */
async function unpublish(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || !isLocale(args.locale)) return fail(400, "BAD_REQUEST");
  const { id, locale } = args;
  const rows = await rowsOf(deps.db, id);
  if (!rows.some((r) => r.locale === locale)) return fail(404, "NOT_FOUND");
  let query = deps.db.from("blog_posts").update({ status: "draft", pinned: false }).eq("id", id);
  if (locale !== defaultLocale) query = query.eq("locale", locale);
  check((await query).error);
  // The pages that are gone are announced too, so search engines drop them.
  await changed(deps, String(rows[0].slug), rows);
  return ok({ versions: (await rowsOf(deps.db, id)).map(editorPost) });
}

/** Makes one post the lead story, or none. */
async function pin(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || typeof args.pinned !== "boolean") return fail(400, "BAD_REQUEST");
  const rows = await rowsOf(deps.db, args.id);
  if (rows.length === 0) return fail(404, "NOT_FOUND");
  if (args.pinned) {
    if (!rows.some((r) => r.locale === defaultLocale && r.status === "published")) return fail(409, "NOT_PUBLISHED");
    check((await deps.db.from("blog_posts").update({ pinned: false }).eq("pinned", true)).error);
  }
  check((await deps.db.from("blog_posts").update({ pinned: args.pinned }).eq("id", args.id)).error);
  deps.refresh();
  return ok();
}

/** Deletes a draft: one translation, or the whole post when no language is given. Published posts are unpublished first. */
async function remove(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || (args.locale !== undefined && !isLocale(args.locale))) return fail(400, "BAD_REQUEST");
  const locale = args.locale as string | undefined;
  const rows = await rowsOf(deps.db, args.id);
  const whole = locale === undefined || locale === defaultLocale;
  const targets = whole ? rows : rows.filter((r) => r.locale === locale);
  if (targets.length === 0) return fail(404, "NOT_FOUND");
  if (targets.some((r) => r.status === "published")) return fail(409, "PUBLISHED");
  let query = deps.db.from("blog_posts").delete().eq("id", args.id);
  if (!whole) query = query.eq("locale", locale);
  check((await query).error);
  if (whole) check((await deps.db.from("blog_redirects").delete().eq("post_id", args.id)).error);
  return ok();
}

/** Stores a picture in the images bucket under blog/ and answers with its path. */
async function upload(args: Args, deps: BlogDeps): Promise<Outcome> {
  const extension = typeof args.contentType === "string" ? IMAGE_TYPES[args.contentType] : undefined;
  const width = Number(args.width);
  const height = Number(args.height);
  if (
    !extension ||
    typeof args.data !== "string" ||
    !/^[A-Za-z0-9+/]+={0,2}$/.test(args.data) ||
    !Number.isInteger(width) || width <= 0 || width > 20000 ||
    !Number.isInteger(height) || height <= 0 || height > 20000
  ) {
    return fail(400, "BAD_REQUEST");
  }
  const bytes = Buffer.from(args.data, "base64");
  if (bytes.length === 0 || bytes.length > MAX_IMAGE_BYTES) return fail(413, "TOO_LARGE");
  const now = deps.now();
  const path = `blog/${now.getUTCFullYear()}/${String(now.getUTCMonth() + 1).padStart(2, "0")}/${randomUUID()}.${extension}`;
  const { error } = await deps.db.storage.from("images").upload(path, bytes, {
    contentType: args.contentType as string,
    cacheControl: "31536000",
    upsert: false,
  });
  check(error);
  return ok({ src: path, width, height });
}

/** A link that shows this draft on the site for half an hour. */
async function preview(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (!isId(args.id) || !isLocale(args.locale)) return fail(400, "BAD_REQUEST");
  const rows = await rowsOf(deps.db, args.id);
  if (!rows.some((r) => r.locale === args.locale)) return fail(404, "NOT_FOUND");
  const query = previewQuery(args.id, args.locale, deps.now().getTime());
  if (!query) return fail(503, "UNCONFIGURED");
  return ok({ url: `${SITE.localizedUrl(`/blog/preview/${args.id}`, args.locale)}?${query}` });
}

/** Only reached through the signed editor. Never send account data to the queue. */
async function commentQueue(_args: Args, deps: BlogDeps): Promise<Outcome> {
  if (process.env.BLOG_MODERATION_ENABLED !== "1") return fail(404, "NOT_FOUND");
  const { data, error } = await deps.db.from("blog_comments")
    .select("id,locale,body,created_at,blog_posts!inner(title,status,published_at)")
    .eq("status", "pending").eq("blog_posts.status", "published")
    .lte("blog_posts.published_at", deps.now().toISOString())
    .order("created_at").order("id").limit(50);
  check(error);
  return ok({ comments: data ?? [] });
}

async function moderateComment(args: Args, deps: BlogDeps): Promise<Outcome> {
  if (process.env.BLOG_MODERATION_ENABLED !== "1") return fail(404, "NOT_FOUND");
  if (args.confirmed !== true) return fail(409, "NEEDS_CONFIRM");
  if (!isId(args.id) || (args.decision !== "approved" && args.decision !== "rejected")) return fail(400, "BAD_REQUEST");
  const { data, error } = await deps.db.from("blog_comments")
    .update({ status: args.decision, reviewed_at: deps.now().toISOString() })
    .eq("id", args.id).eq("status", "pending").select("id").maybeSingle();
  check(error);
  return data ? ok() : fail(404, "NOT_FOUND");
}
