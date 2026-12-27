import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({ cookies: vi.fn() }));
vi.mock("@/lib/supabase-server", () => ({ getRequestClient: vi.fn(), getSsrClient: vi.fn() }));

import { GET, PUT } from "@/app/api/profile/route";
import { EMPTY_SURVEY } from "@/lib/profile/survey";
import { BRANCH_SLUGS } from "@/lib/profile/survey-branches";
import { getRequestClient } from "@/lib/supabase-server";

interface Call {
  op: string;
  args: unknown[];
}

/** A chainable stand-in for the Supabase client that records what was asked of user_profiles. */
function fakeDb(result: { data?: unknown; error?: { message: string } | null } = {}) {
  const calls: Call[] = [];
  const from = (table: string) => {
    expect(table).toBe("user_profiles");
    const builder: Record<string, unknown> = {};
    const record = (op: string) => (...args: unknown[]) => {
      calls.push({ op, args });
      return builder;
    };
    for (const m of ["select", "eq", "maybeSingle", "upsert"]) builder[m] = record(m);
    builder.then = (resolve: (v: unknown) => void) =>
      resolve({ data: result.data ?? null, error: result.error ?? null });
    return builder;
  };
  return { db: { from }, calls };
}

function req(method: string, body?: unknown): Request {
  return new Request("http://localhost/api/profile", {
    method,
    headers: { "content-type": "application/json", authorization: "Bearer token" },
    body: body === undefined ? undefined : typeof body === "string" ? body : JSON.stringify(body),
  });
}

function signIn(db: unknown) {
  vi.mocked(getRequestClient).mockResolvedValue({ db, user: { id: "alice" } } as never);
}

const upserted = (calls: Call[]) => calls.find((c) => c.op === "upsert")?.args[0] as Record<string, unknown>;

describe("/api/profile", () => {
  beforeEach(() => {
    vi.mocked(getRequestClient).mockReset();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("answers 401 to a signed-out caller on both verbs", async () => {
    vi.mocked(getRequestClient).mockResolvedValue({ db: {}, user: null } as never);
    for (const res of [await GET(req("GET")), await PUT(req("PUT", { role: "teacher" }))]) {
      expect(res.status).toBe(401);
      expect(await res.json()).toEqual({ error: "UNAUTHENTICATED" });
    }
  });

  it("returns the caller's answers, the welcomed flag and the branch list", async () => {
    const { db, calls } = fakeDb({
      data: {
        role: "teacher",
        level: "advanced",
        field: "Physics",
        branches: ["quantum", "a-branch-that-left"],
        goals: ["exam_prep"],
        exam: "Bagrut",
        country: "IL",
        heard_from: "search",
        welcomed_at: "2026-12-26T10:00:00Z",
      },
    });
    signIn(db);
    const res = await GET(req("GET"));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({
      survey: {
        role: "teacher",
        level: "advanced",
        field: "Physics",
        branches: ["quantum"],
        goals: ["exam_prep"],
        exam: "Bagrut",
        country: "IL",
        heardFrom: "search",
      },
      welcomed: true,
      branches: [...BRANCH_SLUGS],
    });
    // Scoped to the session's user, on top of row level security.
    expect(calls.find((c) => c.op === "eq")?.args).toEqual(["user_id", "alice"]);
  });

  it("returns the empty survey, not yet welcomed, for a reader with no row", async () => {
    const { db } = fakeDb({ data: null });
    signIn(db);
    const body = await (await GET(req("GET"))).json();
    expect(body.survey).toEqual(EMPTY_SURVEY);
    expect(body.welcomed).toBe(false);
  });

  it("answers DB_ERR when the read fails, with no database text", async () => {
    const { db } = fakeDb({ error: { message: "relation user_profiles does not exist" } });
    signIn(db);
    const res = await GET(req("GET"));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "DB_ERR" });
  });

  it("writes only the keys sent, under the session's user id", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    const res = await PUT(req("PUT", { role: "teacher", level: "advanced", user_id: "mallory" }));
    expect(await res.json()).toEqual({ ok: true });
    const row = upserted(calls);
    expect(row.user_id).toBe("alice");
    expect(row.role).toBe("teacher");
    expect(row.level).toBe("advanced");
    for (const key of ["field", "branches", "goals", "exam", "country", "heard_from", "welcomed_at"]) {
      expect(row).not.toHaveProperty(key);
    }
  });

  it("sets welcomed_at only when asked", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    await PUT(req("PUT", { welcomed: true }));
    expect(typeof upserted(calls).welcomed_at).toBe("string");

    const second = fakeDb();
    signIn(second.db);
    await PUT(req("PUT", { goals: ["curiosity"], welcomed: false }));
    expect(upserted(second.calls)).not.toHaveProperty("welcomed_at");
  });

  it("drops the exam when exam preparation is not among the goals", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    await PUT(req("PUT", { goals: ["homework"], exam: "A-level" }));
    expect(upserted(calls).exam).toBeNull();
  });

  it("clears every answer with the empty survey", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    await PUT(req("PUT", EMPTY_SURVEY));
    const row = upserted(calls);
    expect(row).toMatchObject({
      role: null,
      level: null,
      field: null,
      branches: [],
      goals: [],
      exam: null,
      country: null,
      heard_from: null,
    });
    expect(row).not.toHaveProperty("welcomed_at");
  });

  it("refuses what the form could not have sent, without touching the database", async () => {
    const { db, calls } = fakeDb();
    signIn(db);
    for (const body of [
      { role: "admin" },
      { branches: ["no-such-branch"] },
      { goals: "exam_prep" },
      { country: "il" },
      { field: "x".repeat(81) },
      { welcomed: "yes" },
      { role: "teacher", welcomed: 1 },
      ["teacher"],
      "not json",
    ]) {
      const res = await PUT(req("PUT", body));
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "BAD_REQUEST" });
    }
    expect(calls).toEqual([]);
  });

  it("answers DB_ERR when the write fails", async () => {
    const { db } = fakeDb({ error: { message: "new row violates row-level security policy" } });
    signIn(db);
    const res = await PUT(req("PUT", { role: "teacher" }));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ error: "DB_ERR" });
  });
});
