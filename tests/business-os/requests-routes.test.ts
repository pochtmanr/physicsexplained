// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn() }));
vi.mock("@/lib/rate-limit", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/rate-limit")>()),
  enforceIpRateLimit: vi.fn(async () => ({ ok: true, count: 1, retryAfterSeconds: 3600 })),
}));
vi.mock("@/lib/turnstile", () => ({ verifyTurnstile: vi.fn(async () => ({ ok: true })) }));

import { getServiceClient } from "@/lib/supabase-server";
import { enforceIpRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { GET as gapsGet } from "@/app/api/internal/business-os/content-gaps/route";
import { GET as inboxGet } from "@/app/api/internal/business-os/inbox/route";
import { POST as demandPost } from "@/app/api/demand/route";

const TOKEN = "test-token";
const auth = { authorization: `Bearer ${TOKEN}` };
const get = (path: string, headers: Record<string, string> = auth) =>
  new Request(`https://physics.test/api/internal/business-os/${path}`, { headers });

function fakeDb(results: Record<string, { data: unknown; error: unknown }>) {
  const rpc = vi.fn(async (name: string, _args?: unknown) => results[name] ?? { data: null, error: { message: "missing" } });
  vi.mocked(getServiceClient).mockReturnValue({ rpc } as never);
  return rpc;
}

beforeEach(() => {
  vi.stubEnv("BOS_ACCOUNTS_TOKEN", TOKEN);
  vi.stubEnv("IP_PEPPER", "pepper");
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.mocked(getServiceClient).mockReset();
});

describe("content-gaps and inbox: bearer check", () => {
  it("answer 401 without the token", async () => {
    expect((await gapsGet(get("content-gaps", {}))).status).toBe(401);
    expect((await inboxGet(get("inbox", {}))).status).toBe(401);
  });

  it("answer 401 with a wrong token", async () => {
    expect((await inboxGet(get("inbox", { authorization: "Bearer nope" }))).status).toBe(401);
  });
});

describe("GET /content-gaps", () => {
  it("joins the scan with demand and stored locales", async () => {
    const demand = [
      { target: "/dictionary/capacitance", kind: "404", events: 4, visitors: 3, with_email: 0, locales: ["en"], last_at: "2026-12-01T00:00:00Z" },
      { target: "/modern-physics", kind: "request", events: 2, visitors: 2, with_email: 1, locales: ["he"], last_at: "2026-12-02T00:00:00Z" },
    ];
    const pages = [{ kind: "glossary", slug: "ellipse", locale: "en" }];
    const rpc = fakeDb({ bos_content_demand: { data: demand, error: null }, bos_content_pages: { data: pages, error: null } });
    const res = await gapsGet(get("content-gaps"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body).toMatchObject({ project: "physics", demand });
    expect((Date.parse(body.to) - Date.parse(body.from)) / 86_400_000).toBe(89);
    expect(rpc).toHaveBeenCalledWith("bos_content_demand", { p_from: body.from, p_to: body.to });

    const find = (target: string) => body.gaps.find((g: { target: string }) => g.target === target);
    expect(find("/dictionary/capacitance")).toMatchObject({ type: "broken_link", demand: { "404": 4 } });
    expect(find("/modern-physics")).toMatchObject({ type: "planned_topic", demand: { request: 2 } });
    expect(find("/dictionary/ellipse")).toMatchObject({ type: "missing_locale", locale: "he", demand: {} });
  });

  it("answers 500 when the database fails", async () => {
    fakeDb({});
    expect((await gapsGet(get("content-gaps"))).status).toBe(500);
  });
});

describe("GET /inbox", () => {
  const counts = { contact: 1, signups: 0, newsletter_active: 2, newsletter_unsubscribed: 0, requests: 0 };

  it("returns rows, counts and no cursor on a short page", async () => {
    const rows = [{ source: "contact", id: "1", created_at: "2026-12-01T10:00:00.123456+00:00", email: "a@b.co" }];
    const rpc = fakeDb({ bos_inbox: { data: { rows, counts }, error: null } });
    const res = await inboxGet(get("inbox?after=2026-11-01T00:00:00.000001Z"));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ project: "physics", rows, counts, next: null });
    expect(rpc).toHaveBeenCalledWith("bos_inbox", { p_after: "2026-11-01T00:00:00.000001Z", p_limit: 200 });
  });

  it("returns the last time as the cursor on a full page", async () => {
    const rows = Array.from({ length: 200 }, (_, i) => ({ source: "newsletter", id: String(i), created_at: `2026-12-01T00:00:${String(i % 60).padStart(2, "0")}Z` }));
    fakeDb({ bos_inbox: { data: { rows, counts }, error: null } });
    const body = await (await inboxGet(get("inbox"))).json();
    expect(body.next).toBe(rows[199].created_at);
  });

  it("answers 400 for a bad cursor", async () => {
    fakeDb({});
    expect((await inboxGet(get("inbox?after=yesterday-ish"))).status).toBe(400);
  });
});

describe("POST /api/demand", () => {
  const post = (body: unknown, headers: Record<string, string> = {}) =>
    new Request("https://physics.test/api/demand", {
      method: "POST",
      headers: { "content-type": "application/json", host: "physics.test", "x-real-ip": "203.0.113.9", ...headers },
      body: JSON.stringify(body),
    });

  it("records a 404 with a hashed IP and the path without its locale", async () => {
    const rpc = fakeDb({ content_demand_record: { data: true, error: null } });
    const res = await demandPost(
      post({ kind: "404", path: "/he/dictionary/capacitance?x=1", locale: "he", referrer: "https://physics.test/he/electromagnetism/rc-circuits" }),
    );
    expect(res.status).toBe(200);
    const args = rpc.mock.calls[0][1] as Record<string, unknown>;
    expect(args).toMatchObject({
      p_kind: "404",
      p_path: "/dictionary/capacitance",
      p_target: "/dictionary/capacitance",
      p_locale: "he",
      p_referrer_path: "/electromagnetism/rc-circuits",
      p_email: null,
    });
    expect(args.p_ip_hash).toMatch(/^[0-9a-f]{64}$/);
    expect(verifyTurnstile).not.toHaveBeenCalled();
  });

  it("checks Turnstile and keeps the email for a request", async () => {
    const rpc = fakeDb({ content_demand_record: { data: true, error: null } });
    const res = await demandPost(post({ kind: "request", path: "/quantum", email: "a@b.co", token: "t" }));
    expect(res.status).toBe(200);
    expect(verifyTurnstile).toHaveBeenCalledWith("t", "203.0.113.9");
    expect(rpc.mock.calls[0][1]).toMatchObject({ p_kind: "request", p_target: "/quantum", p_email: "a@b.co" });
  });

  it("drops an email sent with a beacon", async () => {
    const rpc = fakeDb({ content_demand_record: { data: true, error: null } });
    await demandPost(post({ kind: "locale_fallback", path: "/he/relativity/geodesics", email: "a@b.co" }));
    expect(rpc.mock.calls[0][1]).toMatchObject({ p_email: null, p_target: "/relativity/geodesics" });
  });

  it("rejects a failed captcha, a bad body, another site and the rate limit", async () => {
    fakeDb({ content_demand_record: { data: true, error: null } });
    vi.mocked(verifyTurnstile).mockResolvedValueOnce({ ok: false });
    expect((await demandPost(post({ kind: "request", path: "/quantum" }))).status).toBe(400);
    expect((await demandPost(post({ kind: "visit", path: "/" }))).status).toBe(400);
    expect((await demandPost(post({ kind: "404", path: "https://evil.test/" }))).status).toBe(400);
    expect((await demandPost(post({ kind: "request", path: "/quantum", email: "nope" }))).status).toBe(400);
    expect((await demandPost(post({ kind: "404", path: "/x" }, { origin: "https://evil.test" }))).status).toBe(403);
    vi.mocked(enforceIpRateLimit).mockResolvedValueOnce({ ok: false, count: 60, retryAfterSeconds: 3600 });
    expect((await demandPost(post({ kind: "404", path: "/x" }))).status).toBe(429);
  });
});
