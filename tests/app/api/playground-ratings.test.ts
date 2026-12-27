import { beforeEach, describe, expect, it, vi } from "vitest";

const getRequestClient = vi.hoisted(() => vi.fn());
const enforceIpRateLimit = vi.hoisted(() => vi.fn());
vi.mock("server-only", () => ({}));
vi.mock("next/cache", () => ({ unstable_cache: (fn: unknown) => fn }));
vi.mock("@/lib/supabase-server", () => ({ getRequestClient }));
vi.mock("@/lib/rate-limit", () => ({ enforceIpRateLimit, getClientIp: () => "1.1.1.1" }));

import { DELETE, GET, PUT } from "@/app/api/playgrounds/ratings/route";

const URL_ = "http://localhost/api/playgrounds/ratings";
const req = (method: string, body?: unknown) =>
  new Request(URL_, { method, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });

/** The table and the summary function, with only what the route calls. */
function fakeDb(rows: { user_id: string; playground_slug: string; stars: number }[], missing = false) {
  const error = missing ? { code: "42P01", message: "secret table detail" } : null;
  return {
    rpc: async () => {
      const by = new Map<string, number[]>();
      for (const r of rows) by.set(r.playground_slug, [...(by.get(r.playground_slug) ?? []), r.stars]);
      const data = [...by].map(([playground_slug, s]) => ({
        playground_slug,
        rating_count: s.length,
        rating_average: String(s.reduce((a, b) => a + b, 0) / s.length),
      }));
      return { data, error };
    },
    from: () => ({
      select: () => ({ eq: async (_: string, id: string) => ({ data: rows.filter((r) => r.user_id === id), error }) }),
      upsert: async (row: (typeof rows)[number]) => {
        const i = rows.findIndex((r) => r.user_id === row.user_id && r.playground_slug === row.playground_slug);
        if (i >= 0) rows[i] = row;
        else rows.push(row);
        return { error };
      },
      delete: () => ({
        eq: (_: string, id: string) => ({
          eq: async (__: string, slug: string) => {
            const i = rows.findIndex((r) => r.user_id === id && r.playground_slug === slug);
            if (i >= 0) rows.splice(i, 1);
            return { error };
          },
        }),
      }),
    }),
  };
}

const others = (n: number) =>
  Array.from({ length: n }, (_, i) => ({ user_id: `u${i}`, playground_slug: "black-hole", stars: 4 }));

beforeEach(() => {
  vi.spyOn(console, "error").mockImplementation(() => {});
  enforceIpRateLimit.mockResolvedValue({ ok: true });
});

describe("/api/playgrounds/ratings", () => {
  it("shows a count but no average below five ratings, signed out", async () => {
    getRequestClient.mockResolvedValue({ db: fakeDb(others(4)), user: null });
    expect(await (await GET(req("GET"))).json()).toEqual({
      ratings: { "black-hole": { average: null, count: 4 } },
      mine: {},
    });
  });

  it("saves, changes and removes the caller's rating", async () => {
    const rows = others(4);
    getRequestClient.mockResolvedValue({ db: fakeDb(rows), user: { id: "me" } });
    const put = await PUT(req("PUT", { slug: "black-hole", stars: 5, user_id: "u0" }));
    expect(await put.json()).toEqual({ rating: { average: 4.2, count: 5 } });
    expect(rows[0].stars).toBe(4);
    await PUT(req("PUT", { slug: "black-hole", stars: 1 }));
    expect((await (await GET(req("GET"))).json()).mine).toEqual({ "black-hole": 1 });
    const del = await DELETE(req("DELETE", { slug: "black-hole" }));
    expect(await del.json()).toEqual({ rating: { average: null, count: 4 } });
  });

  it("refuses a signed-out write", async () => {
    getRequestClient.mockResolvedValue({ db: fakeDb([]), user: null });
    expect((await PUT(req("PUT", { slug: "black-hole", stars: 5 }))).status).toBe(401);
    expect((await DELETE(req("DELETE", { slug: "black-hole" }))).status).toBe(401);
  });

  it("refuses unknown playgrounds and bad stars", async () => {
    getRequestClient.mockResolvedValue({ db: fakeDb([]), user: { id: "me" } });
    for (const body of [{ slug: "nope", stars: 5 }, { slug: "black-hole", stars: 6 }, { slug: "black-hole", stars: 2.5 }, { slug: "black-hole" }]) {
      expect((await PUT(req("PUT", body))).status).toBe(400);
    }
  });

  it("limits how often one address can write", async () => {
    enforceIpRateLimit.mockResolvedValue({ ok: false });
    getRequestClient.mockResolvedValue({ db: fakeDb([]), user: { id: "me" } });
    expect((await PUT(req("PUT", { slug: "black-hole", stars: 5 }))).status).toBe(429);
  });

  it("answers with a fixed code when the table is missing", async () => {
    getRequestClient.mockResolvedValue({ db: fakeDb([], true), user: null });
    const res = await GET(req("GET"));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "DB_ERR" });
  });
});
