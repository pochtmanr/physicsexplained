// @vitest-environment node
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { GET, POST } from "@/app/api/blog/comments/route";
import { getRequestClient } from "@/lib/supabase-server";
import { discussionLogin } from "@/lib/blog/discussion";
import { safeNextPath } from "@/lib/auth/safe-next";
vi.mock("@/lib/supabase-server", () => ({ getRequestClient: vi.fn() }));

const thread = { post: "29b6eb58-2a44-48c1-8c31-5ebc3cc850bc", locale: "en" };
const origin = "https://physics.it.com";
const endpoint = origin + "/api/blog/comments";
const rpc = vi.fn();
const submit = (body: object) => POST(new Request(endpoint, { method: "POST", body: JSON.stringify(body) }));
const read = () => GET(new Request(endpoint + "?" + new URLSearchParams(thread)));
function session(user: { id: string } | null) {
  vi.mocked(getRequestClient).mockResolvedValue({ user, db: { rpc } } as never);
}
beforeEach(() => {
  vi.stubEnv("BLOG_COMMENTS_ENABLED", "1");
  session({ id: "verified" });
});
afterEach(() => { vi.unstubAllEnvs(); vi.clearAllMocks(); });

it("is unavailable before opt-in", async () => {
  vi.stubEnv("BLOG_COMMENTS_ENABLED", "");
  expect((await read()).status).toBe(404);
  expect((await submit(thread)).status).toBe(404);
  expect(getRequestClient).not.toHaveBeenCalled();
});
it("requires a verified owner and accepts no identity, moderation or markup fields", async () => {
  session(null);
  expect((await submit({ ...thread, body: "hello" })).status).toBe(401);
  session({ id: "verified" });
  for (const bad of [{ user_id: "other" }, { status: "approved" }, { html: "x" }, { body: " " }, { body: "x".repeat(1501) }]) {
    expect((await submit({ ...thread, body: "hello", ...bad })).status).toBe(400);
  }
  expect(rpc).not.toHaveBeenCalled();
});
it.each([["PENDING", 202], ["DUPLICATE", 409], ["NOT_FOUND", 404], ["RATE_LIMITED", 429]] as const)(
  "returns %s without forwarding the caller's id", async (data, status) => {
    rpc.mockResolvedValue({ data });
    const res = await submit({ ...thread, body: "  hello  " });
    expect(res.status).toBe(status);
    expect(rpc).toHaveBeenCalledWith("submit_blog_comment", { p_post: thread.post, p_locale: "en", p_body: "hello" });
    expect(res.headers.get("cache-control")).toContain("no-store");
  });
it("does not leak a pending flag to a guest or expose unpublished discussions", async () => {
  session(null);
  rpc.mockResolvedValueOnce({ data: null }).mockResolvedValueOnce({ data: { pending: true, comments: [] } });
  expect((await read()).status).toBe(404);
  expect(await (await read()).json()).toEqual({ comments: [], pending: false, signedIn: false, more: false });
});
it.each(["en","he"])("returns through safeNextPath to the same %s discussion", locale => {
  const url = new URL(discussionLogin("a-swing", locale), origin);
  const prefix = locale === "he" ? "/he" : "";
  expect(url.pathname).toBe(prefix + "/sign-in");
  expect(safeNextPath(url.searchParams.get("next"), origin)).toBe(prefix + "/blog/a-swing#comments");
});
