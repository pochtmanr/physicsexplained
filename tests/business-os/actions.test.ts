// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn() }));
vi.mock("@/lib/account/delete-account", () => ({
  deleteAccountAndData: vi.fn(async () => ({ ok: true, hadActivePlan: false })),
}));

import { deleteAccountAndData } from "@/lib/account/delete-account";
import { getServiceClient } from "@/lib/supabase-server";
import { bodySha256, canonicalString, signHmac } from "@/lib/business-os/export/hmac";
import { POST } from "@/app/api/business-os/actions/route";

const SECRET = "action-secret-for-tests-only";
const KEY_ID = "bos_physics_test_actions";
const USER = "0b9f3c3e-6f1d-4c55-9a8e-2f4b6f0d1a2b";
const PATH = "/api/business-os/actions";
const NOW = new Date("2026-12-16T12:00:00.000Z");

type Row = Record<string, unknown>;

/** Just enough of the Supabase client for the action route, kept in memory. */
function fakeDb(billing: Row | null = { plan: "free", status: "active", provider: "revolut", cycle_end: "2027-01-01T00:00:00.000Z", free_questions_used: 3 }) {
  const nonces = new Set<string>();
  const log: Row[] = [];
  const state = { billing, updates: [] as Row[], forgot: 0 };
  const query = (table: string) => {
    let op: "select" | "update" | "delete" | null = null;
    let patch: Row = {};
    const filters: [string, unknown][] = [];
    const rows = () => (table === "bos_action_log" ? log : state.billing ? [state.billing] : []).filter((r) =>
      filters.every(([k, v]) => table !== "bos_action_log" || r[k] === v));
    const run = () => {
      if (op === "update") {
        const hit = rows();
        for (const r of hit) Object.assign(r, patch);
        if (table === "user_billing") state.updates.push(patch);
        return { data: hit.map(() => ({ user_id: USER })), error: null };
      }
      if (op === "delete") {
        if (table === "deleted_account_usage") state.forgot += 1;
        return { data: null, error: null };
      }
      return { data: rows(), error: null };
    };
    const q = {
      insert: async (row: Row) => {
        if (log.some((r) => r.idempotency_key === row.idempotency_key)) return { error: { code: "23505", message: "duplicate" } };
        log.push({ ...row, result: null });
        return { error: null };
      },
      select: () => { op ??= "select"; return q; },
      update: (p: Row) => { op = "update"; patch = p; return q; },
      delete: () => { op = "delete"; return q; },
      eq: (k: string, v: unknown) => { filters.push([k, v]); return q; },
      maybeSingle: async () => ({ data: run().data?.[0] ?? null, error: null }),
      then: (resolve: (v: unknown) => void) => resolve(run()),
    };
    return q;
  };
  const db = {
    from: query,
    rpc: vi.fn(async (_fn: string, args: Row) => {
      const id = `${args.p_key_id}:${args.p_nonce}`;
      if (nonces.has(id)) return { data: "replayed", error: null };
      nonces.add(id);
      return { data: "claimed", error: null };
    }),
    auth: { admin: { getUserById: vi.fn(async () => ({ data: { user: { id: USER, email: "a@b.c" } }, error: null })) } },
  };
  vi.mocked(getServiceClient).mockReturnValue(db as never);
  return { db, log, state };
}

let nonceSeq = 0;
function signed(body: Row, opts: { secret?: string; nonce?: string; timestamp?: number; headers?: Record<string, string> } = {}) {
  const raw = JSON.stringify(body);
  const timestamp = String(opts.timestamp ?? Math.floor(Date.now() / 1000));
  const nonce = opts.nonce ?? `nonce-${String(++nonceSeq).padStart(12, "0")}`;
  const signature = signHmac(opts.secret ?? SECRET, canonicalString({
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
      ...opts.headers,
    },
  });
}

let keySeq = 0;
const call = (action: string, extra: Row = {}) => ({
  action, userId: USER, actor: "owner@business-os", idempotencyKey: `idem-key-${String(++keySeq).padStart(10, "0")}`, ...extra,
});

beforeEach(() => {
  vi.useFakeTimers({ now: NOW, toFake: ["Date"] });
  vi.stubEnv("BOS_ENVIRONMENT", "test");
  vi.stubEnv("BOS_ACTION_KEYS", JSON.stringify([{ keyId: KEY_ID, secret: SECRET, projectId: "physics", environment: "test", status: "active" }]));
});
afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
  vi.mocked(getServiceClient).mockReset();
  vi.mocked(deleteAccountAndData).mockClear();
});

describe("POST /api/business-os/actions: signature", () => {
  it("answers 503 without action keys", async () => {
    vi.stubEnv("BOS_ACTION_KEYS", "");
    fakeDb();
    expect((await POST(signed(call("reset_free_quota")))).status).toBe(503);
  });

  it("answers 401 without auth headers or with a wrong signature", async () => {
    fakeDb();
    const bare = new Request(`https://physics.test${PATH}`, { method: "POST", body: JSON.stringify(call("reset_free_quota")) });
    expect((await POST(bare)).status).toBe(401);
    const wrong = await POST(signed(call("reset_free_quota"), { secret: "another-secret" }));
    expect(wrong.status).toBe(401);
    expect((await wrong.json()).error).toBe("invalid_signature");
  });

  it("rejects a key from another environment", async () => {
    vi.stubEnv("BOS_ENVIRONMENT", "staging");
    fakeDb();
    const res = await POST(signed(call("reset_free_quota")));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe("environment_mismatch");
  });

  it("rejects a replayed nonce", async () => {
    const { log } = fakeDb();
    const body = call("reset_free_quota");
    expect((await POST(signed(body, { nonce: "same-nonce-0000000001" }))).status).toBe(200);
    const again = await POST(signed(body, { nonce: "same-nonce-0000000001" }));
    expect(again.status).toBe(401);
    expect((await again.json()).error).toBe("nonce_replayed");
    expect(log).toHaveLength(1);
  });

  it("rejects a stale timestamp", async () => {
    fakeDb();
    const res = await POST(signed(call("reset_free_quota"), { timestamp: Math.floor(NOW.getTime() / 1000) - 301 }));
    expect(res.status).toBe(401);
    expect((await res.json()).error).toBe("timestamp_out_of_range");
  });

  it("answers 400 for a body it cannot use", async () => {
    fakeDb();
    expect((await POST(signed({ ...call("reset_free_quota"), userId: "nope" }))).status).toBe(400);
    expect((await POST(signed(call("wipe_everything")))).status).toBe(400);
    expect((await POST(signed(call("grant_plan", { plan: "pro", until: "2028-06-01" })))).status).toBe(400);
    expect((await POST(signed(call("grant_plan", { plan: "free", until: "2027-01-01" })))).status).toBe(400);
    expect((await POST(signed(call("grant_plan", { plan: "pro", until: "2026-12-15" })))).status).toBe(400);
  });
});

describe("POST /api/business-os/actions: idempotency", () => {
  it("returns the stored answer for a repeated key and does not act again", async () => {
    const { log, state } = fakeDb();
    const body = call("grant_plan", { plan: "starter", until: "2027-01-15" });
    const first = await POST(signed(body));
    expect(first.status).toBe(200);
    const second = await POST(signed(body));
    expect(second.status).toBe(200);
    expect(second.headers.get("x-bos-idempotent-replay")).toBe("true");
    expect(await second.json()).toEqual(await first.json());
    expect(state.updates).toHaveLength(1);
    expect(log).toHaveLength(1);
    expect(log[0]).toMatchObject({ action: "grant_plan", user_id: USER, actor: "owner@business-os", request: { plan: "starter", until: "2027-01-15" } });
  });

  it("refuses a repeated key used for another action", async () => {
    fakeDb();
    const body = call("reset_free_quota");
    await POST(signed(body));
    const res = await POST(signed({ ...body, action: "delete_account" }));
    expect(res.status).toBe(409);
  });
});

describe("POST /api/business-os/actions: actions", () => {
  it("grant_plan sets a manual plan until the end of the given day", async () => {
    const { state, log } = fakeDb();
    const res = await POST(signed(call("grant_plan", { plan: "pro", until: "2027-02-20" })));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ ok: true, plan: "pro", until: "2027-02-20T23:59:59.999Z", tokensAllowance: 2_300_000 * 3 });
    expect(state.updates[0]).toMatchObject({
      plan: "pro", status: "active", provider: "manual", tokens_used: 0,
      cycle_end: "2027-02-20T23:59:59.999Z", next_charge_at: null, revolut_token: null,
    });
    expect(log[0].result).toMatchObject({ status: 200 });
  });

  it("grant_plan does not overwrite a plan someone is paying for", async () => {
    const { state } = fakeDb({ plan: "starter", status: "active", provider: "apple", cycle_end: "2027-01-10T00:00:00.000Z" });
    const res = await POST(signed(call("grant_plan", { plan: "pro", until: "2027-03-01" })));
    expect(res.status).toBe(409);
    expect((await res.json()).error).toBe("PAID_PLAN_ACTIVE");
    expect(state.updates).toHaveLength(0);
  });

  it("grant_plan answers 404 for an account without billing", async () => {
    fakeDb(null);
    expect((await POST(signed(call("grant_plan", { plan: "pro", until: "2027-03-01" })))).status).toBe(404);
  });

  it("reset_free_quota zeroes the counter and forgets carried-over usage", async () => {
    vi.stubEnv("IP_PEPPER", "pepper");
    const { state } = fakeDb();
    const res = await POST(signed(call("reset_free_quota")));
    expect(res.status).toBe(200);
    expect(state.billing?.free_questions_used).toBe(0);
    expect(state.forgot).toBe(1);
  });

  it("delete_account reuses the shared deletion", async () => {
    fakeDb();
    const res = await POST(signed(call("delete_account")));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, hadActivePlan: false });
    expect(deleteAccountAndData).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ id: USER }));
  });

  it("delete_account reports a failed deletion", async () => {
    fakeDb();
    vi.mocked(deleteAccountAndData).mockResolvedValueOnce({ ok: false, error: "AUTH_DELETE_FAILED" });
    expect((await POST(signed(call("delete_account")))).status).toBe(500);
  });
});
