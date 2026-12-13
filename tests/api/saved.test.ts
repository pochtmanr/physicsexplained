import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getRequestClient: vi.fn() }));

import { DELETE, GET, POST } from "@/app/api/saved/route";
import { getRequestClient } from "@/lib/supabase-server";

interface Call {
  table: string;
  op: string;
  args: unknown[];
}

/** A chainable stand-in for the Supabase client that records what was asked. */
function fakeDb(rows: Record<string, unknown[]> = {}) {
  const calls: Call[] = [];
  const from = (table: string) => {
    const builder: Record<string, unknown> = {};
    const record = (op: string) => (...args: unknown[]) => {
      calls.push({ table, op, args });
      return builder;
    };
    for (const m of ["select", "eq", "order", "limit", "upsert", "delete"]) builder[m] = record(m);
    builder.then = (resolve: (v: unknown) => void) => resolve({ data: rows[table] ?? [], error: null });
    return builder;
  };
  return { db: { from }, calls };
}

function req(method: string, body?: object): Request {
  return new Request("http://localhost/api/saved", {
    method,
    headers: { "content-type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  });
}

function signIn(db: unknown) {
  vi.mocked(getRequestClient).mockResolvedValue({ db, user: { id: "alice" } } as never);
}

describe("/api/saved", () => {
  beforeEach(() => vi.mocked(getRequestClient).mockReset());

  it("answers 401 to a signed-out caller on every verb", async () => {
    vi.mocked(getRequestClient).mockResolvedValue({ db: {}, user: null } as never);
    for (const res of [
      await GET(req("GET")),
      await POST(req("POST", { key: "dictionary:pendulum-clock" })),
      await DELETE(req("DELETE", { key: "dictionary:pendulum-clock" })),
    ]) {
      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "UNAUTHENTICATED" });
    }
  });

  it("refuses a key that names nothing on the site, without touching the database", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    for (const key of ["dictionary:no-such-term-anywhere", "playlist:x", "topic:quantum/nothing"]) {
      const res = await POST(req("POST", { key }));
      expect(res.status).toBe(400);
      expect((await res.json()).error).toBe("BAD_REQUEST");
    }
    expect(calls).toEqual([]);
  });

  it("saves a topic into topic_favorites, where the iOS app reads it", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    const res = await POST(req("POST", { key: "topic:classical-mechanics/the-simple-pendulum" }));
    expect(await res.json()).toEqual({ ok: true });
    expect(calls).toHaveLength(1);
    expect(calls[0].table).toBe("topic_favorites");
    expect(calls[0].args[0]).toEqual({
      user_id: "alice",
      branch_slug: "classical-mechanics",
      slug: "the-simple-pendulum",
    });
  });

  it("saves a figure into saved_items", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    await POST(req("POST", { key: "figure:classical-mechanics/the-simple-pendulum#02" }));
    expect(calls[0].table).toBe("saved_items");
    expect(calls[0].args[0]).toEqual({
      user_id: "alice",
      kind: "figure",
      item_key: "classical-mechanics/the-simple-pendulum#02",
    });
  });

  it("removes a saved problem by its own row only", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    const id = "motion-in-a-straight-line-easy-distance-from-velocity-time";
    const res = await DELETE(req("DELETE", { key: `problem:${id}` }));
    expect(await res.json()).toEqual({ ok: true });
    expect(calls.map((c) => [c.table, c.op, ...c.args])).toEqual([
      ["saved_items", "delete"],
      ["saved_items", "eq", "user_id", "alice"],
      ["saved_items", "eq", "kind", "problem"],
      ["saved_items", "eq", "item_key", id],
    ]);
  });

  it("lists both tables as one list of keys, newest first", async () => {
    const { db } = fakeDb({
      topic_favorites: [
        { branch_slug: "classical-mechanics", slug: "kepler", created_at: "2026-12-01T10:00:00Z" },
      ],
      saved_items: [
        { kind: "dictionary", item_key: "pendulum-clock", created_at: "2026-12-05T10:00:00Z" },
        { kind: "figure", item_key: "not a key", created_at: "2026-12-06T10:00:00Z" },
      ],
    });
    signIn(db);
    const res = await GET(req("GET"));
    expect(await res.json()).toEqual({
      items: [
        { key: "dictionary:pendulum-clock", created_at: "2026-12-05T10:00:00Z" },
        { key: "topic:classical-mechanics/kepler", created_at: "2026-12-01T10:00:00Z" },
      ],
    });
  });
});
