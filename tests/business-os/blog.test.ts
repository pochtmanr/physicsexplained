// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ revalidatePath: vi.fn() }));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn() }));
vi.mock("@/lib/seo/indexnow", () => ({ submitToIndexNow: vi.fn(async () => {}) }));

import { revalidatePath } from "next/cache";
import { POST } from "@/app/api/business-os/blog/route";
import { isPreviewAllowed } from "@/lib/blog/preview";
import { bodySha256, canonicalString, signHmac } from "@/lib/business-os/export/hmac";
import { submitToIndexNow } from "@/lib/seo/indexnow";
import { getServiceClient } from "@/lib/supabase-server";
import { validPost } from "../blog/validate.test";

const SECRET = "blog-secret-for-tests-only";
const KEY_ID = "bos_physics_test_blog";
const PATH = "/api/business-os/blog";
const NOW = new Date("2026-12-28T12:00:00.000Z");
const ID = "0b9f3c3e-6f1d-4c55-9a8e-2f4b6f0d1a2b";
const OTHER = "1c9f3c3e-6f1d-4c55-9a8e-2f4b6f0d1a2c";

type Row = Record<string, unknown>;

/** Just enough of the Supabase client for the blog route, kept in memory. */
function fakeDb() {
  const tables: Record<string, Row[]> = { blog_posts: [], blog_redirects: [], blog_comments: [] };
  const uploads: { path: string; size: number; contentType: string }[] = [];
  const nonces = new Set<string>();
  const from = (table: string) => {
    let op: "select" | "update" | "delete" = "select";
    let patch: Row = {};
    let cap = Infinity;
    const tests: ((r: Row) => boolean)[] = [];
    const run = () => {
      const hit = tables[table].filter((r) => tests.every((t) => t(r)));
      if (op === "update") for (const r of hit) Object.assign(r, patch);
      if (op === "delete") tables[table] = tables[table].filter((r) => !hit.includes(r));
      return { data: hit.slice(0, cap).map((r) => ({ ...r })), error: null };
    };
    const q = {
      select: () => q,
      order: () => q,
      lte: (k: string, v: string) => { tests.push((r) => String(r[k]) <= v); return q; },
      limit: (n: number) => { cap = n; return q; },
      eq: (k: string, v: unknown) => { tests.push((r) => r[k] === v); return q; },
      neq: (k: string, v: unknown) => { tests.push((r) => r[k] !== v); return q; },
      update: (p: Row) => { op = "update"; patch = p; return q; },
      delete: () => { op = "delete"; return q; },
      upsert: async (row: Row, opts: { onConflict: string }) => {
        const keys = opts.onConflict.split(",");
        const existing = tables[table].find((r) => keys.every((k) => r[k] === row[k]));
        if (existing) Object.assign(existing, row);
        else if (table === "blog_posts") tables[table].push({ status: "draft", pinned: false, published_at: null, created_at: NOW.toISOString(), ...row });
        else tables[table].push({ ...row });
        return { error: null };
      },
      maybeSingle: async () => ({ data: run().data[0] ?? null, error: null }),
      then: (resolve: (v: unknown) => void) => resolve(run()),
    };
    return q;
  };
  const db = {
    from,
    rpc: vi.fn(async (_fn: string, args: Row) => {
      const id = `${args.p_key_id}:${args.p_nonce}`;
      if (nonces.has(id)) return { data: "replayed", error: null };
      nonces.add(id);
      return { data: "claimed", error: null };
    }),
    storage: {
      from: () => ({
        upload: async (path: string, bytes: Uint8Array, opts: { contentType: string }) => {
          uploads.push({ path, size: bytes.length, contentType: opts.contentType });
          return { error: null };
        },
      }),
    },
  };
  vi.mocked(getServiceClient).mockReturnValue(db as never);
  return { tables, uploads };
}

let nonceSeq = 0;
function signed(body: Row, secret = SECRET) {
  const raw = JSON.stringify(body);
  const timestamp = String(Math.floor(Date.now() / 1000));
  const nonce = `nonce-${String(++nonceSeq).padStart(12, "0")}`;
  const signature = signHmac(secret, canonicalString({
    method: "POST", requestTarget: PATH, timestamp, nonce, bodySha256: bodySha256(raw),
  }));
  return new Request(`https://physics.test${PATH}`, {
    method: "POST",
    body: raw,
    headers: {
      "content-type": "application/json",
      "x-bos-key-id": KEY_ID,
      "x-bos-timestamp": timestamp,
      "x-bos-nonce": nonce,
      "x-bos-signature": signature,
    },
  });
}

async function call(body: Row) {
  const res = await POST(signed(body));
  return { status: res.status, body: (await res.json()) as Row };
}
const save = (post: Row = validPost(), id = ID, locale = "en", confirmed = true) =>
  call({ op: "save", id, locale, post, confirmed });

beforeEach(() => {
  vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
  vi.stubEnv("BOS_ENVIRONMENT", "test");
  vi.stubEnv("BOS_BLOG_KEYS", JSON.stringify([{ keyId: KEY_ID, secret: SECRET, projectId: "physics", environment: "test", status: "active" }]));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.mocked(getServiceClient).mockReset();
  vi.mocked(revalidatePath).mockClear();
  vi.mocked(submitToIndexNow).mockClear();
});

describe("POST /api/business-os/blog: who may call", () => {
  it("answers 503 without keys", async () => {
    vi.stubEnv("BOS_BLOG_KEYS", "");
    vi.stubEnv("BOS_ACTION_KEYS", "");
    fakeDb();
    expect((await call({ op: "list" })).status).toBe(503);
  });

  it("answers 401 without a signature or with a wrong one, and stores nothing", async () => {
    const { tables } = fakeDb();
    const body = JSON.stringify({ op: "save", id: ID, locale: "en", post: validPost() });
    expect((await POST(new Request(`https://physics.test${PATH}`, { method: "POST", body }))).status).toBe(401);
    expect((await POST(signed(JSON.parse(body), "another-secret"))).status).toBe(401);
    expect(tables.blog_posts).toHaveLength(0);
  });

  it("refuses an unknown operation", async () => {
    fakeDb();
    expect((await call({ op: "drop" })).body.error).toBe("UNKNOWN_OP");
  });
});

describe("POST /api/business-os/blog: drafts", () => {
  it("saves a draft, counts its words and reports its checklist", async () => {
    const { tables } = fakeDb();
    const res = await save();
    expect(res.status).toBe(200);
    expect(tables.blog_posts).toHaveLength(1);
    expect(tables.blog_posts[0]).toMatchObject({ id: ID, locale: "en", status: "draft", slug: "light-bends-twice" });
    expect(tables.blog_posts[0].word_count).toBeGreaterThan(300);
    const version = res.body.version as { checks: { ok: boolean }[] };
    expect(version.checks.every((c) => c.ok)).toBe(true);
    // A draft changes no public page.
    expect(revalidatePath).not.toHaveBeenCalled();
    expect(submitToIndexNow).not.toHaveBeenCalled();
  });

  it("saving twice writes one post", async () => {
    const { tables } = fakeDb();
    await save();
    await save(validPost({ title: "A better title for the same post" }));
    expect(tables.blog_posts).toHaveLength(1);
    expect(tables.blog_posts[0].title).toBe("A better title for the same post");
  });

  it("refuses a malformed post and says where", async () => {
    const { tables } = fakeDb();
    const res = await save(validPost({ blocks: [{ type: "paragraph", inlines: [{ kind: "link", href: "javascript:1", text: "x" }] }] }));
    expect(res.status).toBe(400);
    expect(res.body).toMatchObject({ error: "INVALID_POST", issues: ["blocks.0.inlines.0.href"] });
    expect(tables.blog_posts).toHaveLength(0);
  });

  it("refuses a slug another post has", async () => {
    fakeDb();
    await save();
    expect((await save(validPost(), OTHER)).body.error).toBe("SLUG_TAKEN");
  });

  it("wants English before a translation", async () => {
    fakeDb();
    expect((await save(validPost(), ID, "he")).body.error).toBe("ENGLISH_FIRST");
    expect((await save(validPost(), ID, "fr")).status).toBe(400);
  });

  it("keeps the shared fields of a post's languages equal", async () => {
    const { tables } = fakeDb();
    await save();
    await save(validPost({ title: "אור מתעקם פעמיים", cover: { src: "blog/2026/12/a.jpg", alt: "חור שחור", width: 1600, height: 900 } }), ID, "he");
    await save(validPost({ slug: "light-bends", tags: ["gravity"], cover: { src: "blog/2026/12/c.jpg", alt: "A lens", width: 1600, height: 900 } }));
    const he = tables.blog_posts.find((r) => r.locale === "he")!;
    expect(he).toMatchObject({ slug: "light-bends", tags: ["gravity"], title: "אור מתעקם פעמיים" });
    expect(he.cover).toMatchObject({ src: "blog/2026/12/c.jpg", alt: "חור שחור" });
  });

  it("deletes a draft but not a published post", async () => {
    const { tables } = fakeDb();
    await save();
    await call({ op: "publish", id: ID, locale: "en" });
    expect((await call({ op: "delete", id: ID })).body.error).toBe("PUBLISHED");
    await call({ op: "unpublish", id: ID, locale: "en" });
    expect((await call({ op: "delete", id: ID })).status).toBe(200);
    expect(tables.blog_posts).toHaveLength(0);
  });
});

describe("POST /api/business-os/blog: publishing", () => {
  it("publishes a post that passes, refreshes the pages and tells search engines", async () => {
    const { tables } = fakeDb();
    await save();
    const res = await call({ op: "publish", id: ID, locale: "en" });
    expect(res.status).toBe(200);
    expect(tables.blog_posts[0]).toMatchObject({ status: "published", published_at: NOW.toISOString() });
    expect(revalidatePath).toHaveBeenCalledWith("/[locale]/blog", "layout");
    const urls = vi.mocked(submitToIndexNow).mock.calls[0][0];
    expect(urls.some((u) => u.endsWith("/blog/light-bends-twice"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/blog"))).toBe(true);
  });

  it("refuses to publish a thin post and names what failed", async () => {
    const { tables } = fakeDb();
    await save(validPost({ blocks: [{ type: "paragraph", inlines: ["Too short."] }], sources: [] }));
    const res = await call({ op: "publish", id: ID, locale: "en" });
    expect(res.status).toBe(422);
    expect(res.body.failed).toEqual(["sources", "internalLinks", "words"]);
    expect(tables.blog_posts[0].status).toBe("draft");
    expect(revalidatePath).not.toHaveBeenCalled();
  });

  it("changes a published post only with a confirmed save", async () => {
    const { tables } = fakeDb();
    await save(validPost(), ID, "en", false);
    await call({ op: "publish", id: ID, locale: "en" });
    vi.mocked(revalidatePath).mockClear();
    const res = await save(validPost({ title: "Changed without confirming" }), ID, "en", false);
    expect(res.status).toBe(409);
    expect(res.body.error).toBe("NEEDS_CONFIRM");
    // A draft translation shares fields with the published English row, so it needs it too.
    expect((await save(validPost({ slug: "moved" }), ID, "he", false)).body.error).toBe("NEEDS_CONFIRM");
    expect(tables.blog_posts).toHaveLength(1);
    expect(tables.blog_posts[0]).toMatchObject({ title: validPost().title, slug: "light-bends-twice" });
    expect(revalidatePath).not.toHaveBeenCalled();
    expect((await save(validPost({ title: "Changed and confirmed" }))).status).toBe(200);
  });

  it("does not let a published post be saved into a failing state", async () => {
    const { tables } = fakeDb();
    await save();
    await call({ op: "publish", id: ID, locale: "en" });
    const res = await save(validPost({ seoDescription: "Too short." }));
    expect(res.status).toBe(422);
    expect(tables.blog_posts[0].seo_description).not.toBe("Too short.");
  });

  it("checks shared fields against the live English post before saving a draft translation", async () => {
    const { tables } = fakeDb();
    await save();
    await call({ op: "publish", id: ID, locale: "en" });
    const before = structuredClone(tables.blog_posts);
    const res = await save(validPost({ cover: null, sources: [], blocks: [] }), ID, "he");
    expect(res.status).toBe(422);
    expect(res.body.failed).toEqual(["cover", "sources"]);
    expect(tables.blog_posts).toEqual(before);
    // The translation's own body need not be complete yet.
    expect((await save(validPost({ blocks: [] }), ID, "he")).status).toBe(200);
  });

  it("keeps the first publish date and leaves a redirect when the slug changes", async () => {
    const { tables } = fakeDb();
    await save();
    await call({ op: "publish", id: ID, locale: "en" });
    vi.setSystemTime(new Date("2026-12-30T12:00:00.000Z"));
    await save(validPost({ slug: "light-bends" }));
    expect(tables.blog_posts[0]).toMatchObject({
      slug: "light-bends",
      published_at: NOW.toISOString(),
      updated_at: "2026-12-30T12:00:00.000Z",
    });
    expect(tables.blog_redirects).toEqual([{ old_slug: "light-bends-twice", post_id: ID }]);
    // Renaming it back makes the first address a post again, not a redirect.
    await save();
    expect(tables.blog_redirects).toEqual([{ old_slug: "light-bends", post_id: ID }]);
  });

  it("publishes Hebrew only after English, and takes it down with English", async () => {
    const { tables } = fakeDb();
    await save();
    await save(validPost({ title: "אור מתעקם פעמיים" }), ID, "he");
    expect((await call({ op: "publish", id: ID, locale: "he" })).body.error).toBe("ENGLISH_FIRST");
    await call({ op: "publish", id: ID, locale: "en" });
    expect((await call({ op: "publish", id: ID, locale: "he" })).status).toBe(200);
    await call({ op: "unpublish", id: ID, locale: "en" });
    expect(tables.blog_posts.map((r) => r.status)).toEqual(["draft", "draft"]);
  });

  it("pins one post at a time, and only a published one", async () => {
    const { tables } = fakeDb();
    await save();
    expect((await call({ op: "pin", id: ID, pinned: true })).body.error).toBe("NOT_PUBLISHED");
    await call({ op: "publish", id: ID, locale: "en" });
    await save(validPost({ slug: "another-post" }), OTHER);
    await call({ op: "publish", id: OTHER, locale: "en" });
    await call({ op: "pin", id: ID, pinned: true });
    await call({ op: "pin", id: OTHER, pinned: true });
    expect(tables.blog_posts.map((r) => r.pinned)).toEqual([false, true]);
  });
});

describe("POST /api/business-os/blog: pictures and previews", () => {
  it("stores a picture under blog/ and refuses other files", async () => {
    const { uploads } = fakeDb();
    const data = Buffer.from("not really a jpeg").toString("base64");
    const res = await call({ op: "upload", contentType: "image/jpeg", data, width: 1600, height: 900 });
    expect(res.status).toBe(200);
    expect(res.body.src).toMatch(/^blog\/2026\/12\/[0-9a-f-]{36}\.jpg$/);
    expect(uploads).toHaveLength(1);
    expect((await call({ op: "upload", contentType: "image/svg+xml", data, width: 10, height: 10 })).status).toBe(400);
    expect((await call({ op: "upload", contentType: "image/png", data: "<svg>", width: 10, height: 10 })).status).toBe(400);
    expect(uploads).toHaveLength(1);
  });

  it("makes a preview link that works for that draft only, for half an hour", async () => {
    fakeDb();
    await save();
    const res = await call({ op: "preview", id: ID, locale: "en" });
    const url = new URL(res.body.url as string);
    expect(url.pathname).toBe(`/blog/preview/${ID}`);
    const expires = url.searchParams.get("expires")!;
    const token = url.searchParams.get("token")!;
    expect(isPreviewAllowed(ID, "en", expires, token, NOW.getTime())).toBe(true);
    expect(isPreviewAllowed(OTHER, "en", expires, token, NOW.getTime())).toBe(false);
    expect(isPreviewAllowed(ID, "he", expires, token, NOW.getTime())).toBe(false);
    expect(isPreviewAllowed(ID, "en", expires, token, NOW.getTime() + 31 * 60 * 1000)).toBe(false);
    expect(isPreviewAllowed(ID, "en", expires, "0".repeat(64), NOW.getTime())).toBe(false);
    expect((await call({ op: "preview", id: OTHER, locale: "en" })).status).toBe(404);
  });

  it("lists what the editor can pick from", async () => {
    fakeDb();
    const res = await call({ op: "options" });
    expect(res.body.categories).toContain("news");
    expect((res.body.figures as unknown[]).length).toBeGreaterThan(100);
  });
});

describe("signed moderation", () => {
  it("keeps decisions behind the feature flag, signature and confirmation, with a single winner", async () => {
    const { tables } = fakeDb();
    tables.blog_comments.push({ id: ID, status: "pending", "blog_posts.status": "published", "blog_posts.published_at": NOW.toISOString() });
    const action = { op: "moderateComment", id: ID, decision: "approved" };
    vi.stubEnv("BLOG_MODERATION_ENABLED", "");
    expect((await call({ op: "commentQueue" })).status).toBe(404);
    vi.stubEnv("BLOG_MODERATION_ENABLED", "1");
    expect((await POST(signed(action, "wrong"))).status).toBe(401);
    expect((await call(action)).body.error).toBe("NEEDS_CONFIRM");
    expect((await call({ op: "commentQueue" })).body.comments).toHaveLength(1);
    expect((await call({ ...action, decision: "other", confirmed: true })).status).toBe(400);
    expect((await call({ ...action, confirmed: true })).status).toBe(200);
    expect((await call({ ...action, decision: "rejected", confirmed: true })).status).toBe(404);
    expect(tables.blog_comments[0].status).toBe("approved");
    expect((await call({ op: "commentQueue" })).body.comments).toEqual([]);
  });
});
