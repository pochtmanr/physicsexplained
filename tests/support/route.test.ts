// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({ getServiceClient: vi.fn(), getRequestClient: vi.fn() }));
vi.mock("@/lib/rate-limit", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/lib/rate-limit")>()),
  enforceIpRateLimit: vi.fn(async () => ({ ok: true, count: 1, retryAfterSeconds: 3600 })),
}));
vi.mock("@/lib/turnstile", () => ({ verifyTurnstile: vi.fn(async () => ({ ok: true })) }));

import { getRequestClient, getServiceClient } from "@/lib/supabase-server";
import { enforceIpRateLimit } from "@/lib/rate-limit";
import { verifyTurnstile } from "@/lib/turnstile";
import { POST } from "@/app/api/support/route";

const REQUEST_ID = "3f2504e0-4f89-41d3-9a0c-0305e82c3301";
const body = { category: "billing", email: "ada@example.com", message: "I was charged twice this month.", source: "web", turnstile_token: "tok" };

const post = (payload: unknown, headers: Record<string, string> = {}) =>
  new Request("https://physics.test/api/support", {
    method: "POST",
    headers: { "content-type": "application/json", host: "physics.test", "x-real-ip": "203.0.113.9", "user-agent": "vitest", ...headers },
    body: typeof payload === "string" ? payload : JSON.stringify(payload),
  });

/** A service client whose insert answers `submit` and whose lookup by request id answers `existing`. */
function fakeDb(opts: { submit?: { data: unknown; error: unknown }; existing?: { data: unknown; error: unknown } } = {}) {
  const rpc = vi.fn(async (_name: string, _args?: unknown) => opts.submit ?? { data: 123, error: null });
  const maybeSingle = vi.fn(async () => opts.existing ?? { data: null, error: null });
  const eq = vi.fn((_column: string, _value: string) => ({ maybeSingle }));
  const from = vi.fn((_table: string) => ({ select: () => ({ eq }) }));
  vi.mocked(getServiceClient).mockReturnValue({ rpc, from } as never);
  return { rpc, from, eq };
}

function caller(user: { id: string; email?: string } | null) {
  vi.mocked(getRequestClient).mockResolvedValue({ db: {}, user } as never);
}

beforeEach(() => {
  vi.stubEnv("IP_PEPPER", "pepper");
  vi.spyOn(console, "error").mockImplementation(() => {});
  caller(null);
});
afterEach(() => {
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
  vi.mocked(getServiceClient).mockReset();
  vi.mocked(getRequestClient).mockReset();
  vi.mocked(verifyTurnstile).mockClear();
  vi.mocked(enforceIpRateLimit).mockClear();
});

describe("POST /api/support, no session", () => {
  it("stores the ticket and answers with its number", async () => {
    const { rpc } = fakeDb();
    const res = await POST(post({ ...body, name: "Ada", locale: "he", page_url: "https://physics.test/he/support" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, number: "PX-000123" });
    expect(verifyTurnstile).toHaveBeenCalledWith("tok", "203.0.113.9");
    expect(enforceIpRateLimit).toHaveBeenCalledWith(expect.objectContaining({ routeKey: "support", max: 5, windowMs: 3_600_000 }));
    const [name, args] = rpc.mock.calls[0] as [string, Record<string, unknown>];
    expect(name).toBe("support_ticket_submit");
    expect(args).toMatchObject({
      p_user_id: null,
      p_email: "ada@example.com",
      p_name: "Ada",
      p_category: "billing",
      p_message: body.message,
      p_locale: "he",
      p_source: "web",
      p_page_url: "https://physics.test/he/support",
      p_app_version: null,
      p_user_agent: "vitest",
      p_client_request_id: null,
    });
    expect(args.p_ip_hash).toMatch(/^[0-9a-f]{64}$/);
  });

  it("answers 403 CAPTCHA when Turnstile fails, and stores nothing", async () => {
    const { rpc } = fakeDb();
    vi.mocked(verifyTurnstile).mockResolvedValueOnce({ ok: false, reason: "missing-token" });
    const res = await POST(post({ ...body, turnstile_token: undefined }));
    expect(res.status).toBe(403);
    expect(await res.json()).toEqual({ ok: false, error: "CAPTCHA" });
    expect(verifyTurnstile).toHaveBeenCalledWith("", "203.0.113.9");
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answers 400 BAD_REQUEST for a bad body, before the rate limit and the captcha", async () => {
    fakeDb();
    for (const bad of ["not json", { ...body, category: "sales" }, { ...body, message: "short" }, { ...body, email: "" }, { ...body, source: "android" }]) {
      const res = await POST(post(bad));
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ ok: false, error: "BAD_REQUEST" });
    }
    expect(enforceIpRateLimit).not.toHaveBeenCalled();
    expect(verifyTurnstile).not.toHaveBeenCalled();
  });

  it("answers 400 to a form on another site", async () => {
    const { rpc } = fakeDb();
    const res = await POST(post(body, { origin: "https://evil.test" }));
    expect(res.status).toBe(400);
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answers 429 RATE_LIMITED past the limit", async () => {
    const { rpc } = fakeDb();
    vi.mocked(enforceIpRateLimit).mockResolvedValueOnce({ ok: false, count: 5, retryAfterSeconds: 3600 });
    const res = await POST(post(body));
    expect(res.status).toBe(429);
    expect(await res.json()).toEqual({ ok: false, error: "RATE_LIMITED" });
    expect(rpc).not.toHaveBeenCalled();
  });

  it("answers 500 DB_ERR and hides the database message", async () => {
    fakeDb({ submit: { data: null, error: { message: 'relation "support_tickets" does not exist' } } });
    const res = await POST(post(body));
    expect(res.status).toBe(500);
    const text = await res.text();
    expect(JSON.parse(text)).toEqual({ ok: false, error: "DB_ERR" });
    expect(text).not.toContain("support_tickets");
  });

  it("answers 500 DB_ERR when the IP pepper is missing", async () => {
    fakeDb();
    vi.stubEnv("IP_PEPPER", "");
    vi.stubEnv("CONTACT_IP_PEPPER", "");
    expect((await POST(post(body))).status).toBe(500);
  });

  it("gives a bot that fills the hidden field a fake success", async () => {
    const { rpc, from } = fakeDb();
    const res = await POST(post({ ...body, website: "https://spam.test" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, number: "PX-000000" });
    expect(rpc).not.toHaveBeenCalled();
    expect(from).not.toHaveBeenCalled();
    expect(enforceIpRateLimit).not.toHaveBeenCalled();
  });
});

describe("POST /api/support, signed in", () => {
  const bearer = { authorization: "Bearer jwt" };

  it("skips the captcha for a bearer caller and uses the account email", async () => {
    caller({ id: "user-1", email: "account@example.com" });
    const { rpc } = fakeDb({ submit: { data: 7, error: null } });
    const res = await POST(
      post(
        { category: "app_problem", message: "The figure does not load on my phone.", source: "ios", app_version: "1.2 (45)", os_version: "iOS 26.2", device: "iPhone18,1" },
        bearer,
      ),
    );
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, number: "PX-000007" });
    expect(verifyTurnstile).not.toHaveBeenCalled();
    expect(rpc.mock.calls[0][1]).toMatchObject({
      p_user_id: "user-1",
      p_email: "account@example.com",
      p_source: "ios",
      p_app_version: "1.2 (45)",
      p_os_version: "iOS 26.2",
      p_device: "iPhone18,1",
    });
  });

  it("keeps an email the caller typed", async () => {
    caller({ id: "user-1", email: "account@example.com" });
    const { rpc } = fakeDb();
    await POST(post({ ...body, email: "other@example.com" }, bearer));
    expect(rpc.mock.calls[0][1]).toMatchObject({ p_user_id: "user-1", p_email: "other@example.com" });
  });

  it("asks a caller whose token did not resolve for the captcha", async () => {
    caller(null);
    fakeDb();
    vi.mocked(verifyTurnstile).mockResolvedValueOnce({ ok: false, reason: "missing-token" });
    const res = await POST(post({ ...body, turnstile_token: undefined }, bearer));
    expect(res.status).toBe(403);
  });
});

describe("POST /api/support, client_request_id", () => {
  it("returns the first ticket's number for a repeat, without a second ticket or a captcha", async () => {
    const { rpc, from, eq } = fakeDb({ existing: { data: { number: 42 }, error: null } });
    const res = await POST(post({ ...body, client_request_id: REQUEST_ID.toUpperCase() }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, number: "PX-000042" });
    expect(from).toHaveBeenCalledWith("support_tickets");
    expect(eq).toHaveBeenCalledWith("client_request_id", REQUEST_ID);
    expect(rpc).not.toHaveBeenCalled();
    expect(verifyTurnstile).not.toHaveBeenCalled();
  });

  it("passes a new id to the insert", async () => {
    const { rpc } = fakeDb();
    const res = await POST(post({ ...body, client_request_id: REQUEST_ID }));
    expect(res.status).toBe(200);
    expect(rpc.mock.calls[0][1]).toMatchObject({ p_client_request_id: REQUEST_ID });
  });

  it("answers 500 DB_ERR when the lookup fails", async () => {
    const { rpc } = fakeDb({ existing: { data: null, error: { message: "timeout" } } });
    const res = await POST(post({ ...body, client_request_id: REQUEST_ID }));
    expect(res.status).toBe(500);
    expect(await res.json()).toEqual({ ok: false, error: "DB_ERR" });
    expect(rpc).not.toHaveBeenCalled();
  });
});
