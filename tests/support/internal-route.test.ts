// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn() }));

import { getServiceClient } from "@/lib/supabase-server";
import { GET } from "@/app/api/internal/business-os/support/route";

const TOKEN = "test-token";
const get = (query = "", headers: Record<string, string> = { authorization: `Bearer ${TOKEN}` }) =>
  new Request(`https://physics.test/api/internal/business-os/support${query}`, { headers });

function fakeDb(result: { data: unknown; error: unknown }) {
  const rpc = vi.fn(async (_name: string, _args?: unknown) => result);
  vi.mocked(getServiceClient).mockReturnValue({ rpc } as never);
  return rpc;
}

const ticket = (i: number) => ({
  id: `00000000-0000-4000-8000-${String(i).padStart(12, "0")}`,
  number: i + 1,
  created_at: `2026-12-28T10:${String(Math.floor(i / 60)).padStart(2, "0")}:${String(i % 60).padStart(2, "0")}.123456+00:00`,
  user_id: null,
  email: "ada@example.com",
  name: null,
  category: "billing",
  message: "I was charged twice this month.",
  locale: "en",
  source: "web",
  page_url: "https://physics.it.com/support",
  app_version: null,
  os_version: null,
  device: null,
  plan: null,
  billing_provider: null,
});

beforeEach(() => {
  vi.stubEnv("BOS_ACCOUNTS_TOKEN", TOKEN);
  vi.spyOn(console, "error").mockImplementation(() => {});
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.mocked(getServiceClient).mockReset();
});

describe("GET /api/internal/business-os/support", () => {
  it("answers 401 without the token or with a wrong one, and 503 when it is not configured", async () => {
    const rpc = fakeDb({ data: { tickets: [], count: 0 }, error: null });
    expect((await GET(get("", {}))).status).toBe(401);
    expect((await GET(get("", { authorization: "Bearer nope" }))).status).toBe(401);
    vi.stubEnv("BOS_ACCOUNTS_TOKEN", "");
    expect((await GET(get())).status).toBe(503);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("returns the tickets, the total and no cursor on a short page", async () => {
    const tickets = [ticket(0), { ...ticket(1), user_id: "user-1", plan: "starter", billing_provider: "apple" }];
    const rpc = fakeDb({ data: { tickets, count: 2 }, error: null });
    const res = await GET(get("?after=2026-12-01T00:00:00.000001Z"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ project: "physics", tickets, count: 2, next: null });
    expect(Number.isNaN(Date.parse(body.generated_at))).toBe(false);
    // The cursor goes to Postgres as sent, microseconds included.
    expect(rpc).toHaveBeenCalledWith("bos_support_tickets", { p_after: "2026-12-01T00:00:00.000001Z", p_limit: 200 });
  });

  it("returns the last ticket's time as the cursor on a full page", async () => {
    const tickets = Array.from({ length: 200 }, (_, i) => ticket(i));
    fakeDb({ data: { tickets, count: 512 }, error: null });
    const body = await (await GET(get())).json();
    expect(body.next).toBe(tickets[199].created_at);
    expect(body.count).toBe(512);
  });

  it("takes the page size from ?limit", async () => {
    const tickets = [ticket(0), ticket(1)];
    const rpc = fakeDb({ data: { tickets, count: 9 }, error: null });
    const body = await (await GET(get("?limit=2"))).json();
    expect(rpc).toHaveBeenCalledWith("bos_support_tickets", { p_after: null, p_limit: 2 });
    expect(body.next).toBe(tickets[1].created_at);
  });

  it("answers 400 for a bad cursor or a bad limit", async () => {
    const rpc = fakeDb({ data: { tickets: [], count: 0 }, error: null });
    expect((await GET(get("?after=yesterday-ish"))).status).toBe(400);
    for (const limit of ["0", "501", "ten", "1.5"]) expect((await GET(get(`?limit=${limit}`))).status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answers 500 when the database fails, without its message", async () => {
    fakeDb({ data: null, error: { message: "function bos_support_tickets does not exist" } });
    const res = await GET(get());
    expect(res.status).toBe(500);
    expect(await res.text()).not.toContain("bos_support_tickets");
  });

  it("does not hand out the hashed IP or the user agent", async () => {
    const sql = (await import("node:fs")).readFileSync("supabase/migrations/0037_support.sql", "utf8");
    const read = sql.slice(sql.indexOf("create or replace function public.bos_support_tickets"));
    const selected = read.slice(read.indexOf("select t.id"), read.indexOf("from public.support_tickets t"));
    expect(selected).toContain("t.message");
    expect(selected).not.toMatch(/ip_hash|user_agent/);
  });
});
