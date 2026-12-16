// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn() }));

import { getServiceClient } from "@/lib/supabase-server";
import { GET as accountsGet } from "@/app/api/internal/business-os/accounts/route";
import { GET as accountGet } from "@/app/api/internal/business-os/accounts/[id]/route";
import { GET as usageGet } from "@/app/api/internal/business-os/usage/route";

const TOKEN = "test-token";
const ID = "0b9f3c3e-6f1d-4c55-9a8e-2f4b6f0d1a2b";
const auth = { authorization: `Bearer ${TOKEN}` };
const get = (path: string, headers: Record<string, string> = auth) =>
  new Request(`https://physics.test/api/internal/business-os/${path}`, { headers });

function fakeDb(results: Record<string, { data: unknown; error: unknown }>) {
  const rpc = vi.fn(async (name: string) => results[name] ?? { data: null, error: { message: "missing" } });
  vi.mocked(getServiceClient).mockReturnValue({ rpc } as never);
  return rpc;
}

const DAY = { date: "2026-12-01", ask_messages: 3, ask_cost_usd: 0.012, attempts: 4, saves: 1 };
const TOP = { topics_by_attempts: [], problems_by_attempts: [], saved: [] };

beforeEach(() => vi.stubEnv("BOS_ACCOUNTS_TOKEN", TOKEN));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.mocked(getServiceClient).mockReset();
});

describe("internal Business OS routes: bearer check", () => {
  const calls = [
    () => accountsGet(get("accounts", {})),
    () => usageGet(get("usage", {})),
    () => accountGet(get(`accounts/${ID}`, {}), { params: Promise.resolve({ id: ID }) }),
  ];

  it("answer 401 without the token", async () => {
    for (const call of calls) expect((await call()).status).toBe(401);
  });

  it("answer 401 with a wrong token", async () => {
    const res = await usageGet(get("usage", { authorization: "Bearer nope" }));
    expect(res.status).toBe(401);
  });

  it("answer 503 when the token is not configured", async () => {
    vi.stubEnv("BOS_ACCOUNTS_TOKEN", "");
    for (const call of calls) expect((await call()).status).toBe(503);
  });
});

describe("GET /usage", () => {
  it("defaults to the last 90 days", async () => {
    const rpc = fakeDb({ bos_usage_daily: { data: [DAY], error: null }, bos_usage_top: { data: TOP, error: null } });
    const res = await usageGet(get("usage"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ project: "physics", daily: [DAY], top: TOP });
    const span = (Date.parse(body.to) - Date.parse(body.from)) / 86_400_000;
    expect(span).toBe(89);
    expect(rpc).toHaveBeenCalledWith("bos_usage_daily", { p_from: body.from, p_to: body.to });
  });

  it("passes an explicit range through", async () => {
    const rpc = fakeDb({ bos_usage_daily: { data: [], error: null }, bos_usage_top: { data: TOP, error: null } });
    const res = await usageGet(get("usage?from=2026-01-01&to=2026-12-31"));
    expect(res.status).toBe(200);
    expect(rpc).toHaveBeenCalledWith("bos_usage_top", { p_from: "2026-01-01", p_to: "2026-12-31" });
  });

  it.each(["from=2026-13-01", "from=2026-02-30", "from=yesterday", "from=2026-12-02&to=2026-12-01", "from=2025-01-01&to=2026-12-31", "to="])(
    "answers 400 for %s",
    async (query) => {
      fakeDb({});
      expect((await usageGet(get(`usage?${query}`))).status).toBe(400);
    },
  );

  it("answers 500 when the database fails", async () => {
    fakeDb({ bos_usage_daily: { data: null, error: { message: "x" } }, bos_usage_top: { data: TOP, error: null } });
    expect((await usageGet(get("usage"))).status).toBe(500);
  });
});

describe("GET /accounts/[id]", () => {
  const call = (id: string) => accountGet(get(`accounts/${id}`), { params: Promise.resolve({ id }) });

  it("answers 400 for an id that is not a uuid", async () => {
    fakeDb({});
    expect((await call("not-a-uuid")).status).toBe(400);
  });

  it("answers 404 for an unknown account", async () => {
    fakeDb({ bos_account_detail: { data: null, error: null } });
    expect((await call(ID)).status).toBe(404);
  });

  it("returns the account", async () => {
    const account = { id: ID, billing: { plan: "pro" }, ask_30d: { messages: 2 }, orders: [] };
    const rpc = fakeDb({ bos_account_detail: { data: account, error: null } });
    const res = await call(ID);
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ project: "physics", account });
    expect(rpc).toHaveBeenCalledWith("bos_account_detail", { p_user_id: ID });
  });
});

describe("GET /accounts keeps its shape", () => {
  it("returns the summary", async () => {
    fakeDb({ bos_accounts_summary: { data: { registered: 1 }, error: null } });
    const body = await (await accountsGet(get("accounts"))).json();
    expect(Object.keys(body).sort()).toEqual(["generated_at", "project", "registration", "summary"]);
  });
});
