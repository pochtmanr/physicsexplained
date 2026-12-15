import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/rate-limit", () => ({
  enforceIpRateLimit: vi.fn(),
  getClientIp: () => "203.0.113.7",
}));
// The two modules that read the database.
vi.mock("@/lib/present/markdown", () => ({ contentMarkdown: vi.fn() }));
vi.mock("@/lib/present/load", () => ({ loadExportable: vi.fn() }));

import { DELETE, GET, OPTIONS, POST } from "@/app/api/mcp/route";
import { loadExportable } from "@/lib/present/load";
import { contentMarkdown } from "@/lib/present/markdown";
import { enforceIpRateLimit } from "@/lib/rate-limit";

let nextId = 1;
async function rpc(method: string, params?: object) {
  const res = await POST(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: nextId++, method, params }),
    }),
  );
  return { res, body: await res.json() };
}

const call = async (name: string, args: object) =>
  (await rpc("tools/call", { name, arguments: args })).body.result as {
    isError?: boolean;
    content: { type: string; text: string }[];
  };

describe("/api/mcp", () => {
  beforeEach(() => {
    vi.mocked(enforceIpRateLimit).mockReset().mockResolvedValue({ ok: true, count: 1, retryAfterSeconds: 60 });
    vi.mocked(contentMarkdown).mockReset().mockResolvedValue(null);
    vi.mocked(loadExportable).mockReset().mockResolvedValue(null);
  });

  it("introduces itself without a session", async () => {
    const { res, body } = await rpc("initialize", {
      protocolVersion: "2025-06-18",
      capabilities: {},
      clientInfo: { name: "test", version: "1" },
    });
    expect(res.status).toBe(200);
    expect(res.headers.get("mcp-session-id")).toBeNull();
    expect(res.headers.get("access-control-allow-origin")).toBe("*");
    expect(body.result.serverInfo.name).toBe("physics-explained");
    expect(body.result.instructions).toContain("get_lesson_outline");
  });

  it("offers six read-only tools and three prompts", async () => {
    const tools = (await rpc("tools/list")).body.result.tools as {
      name: string;
      annotations: { readOnlyHint: boolean };
    }[];
    expect(tools.map((t) => t.name)).toEqual([
      "search",
      "list_topics",
      "get_article",
      "get_term",
      "get_physicist",
      "get_lesson_outline",
    ]);
    expect(tools.every((t) => t.annotations.readOnlyHint)).toBe(true);
    const prompts = (await rpc("prompts/list")).body.result.prompts as { name: string }[];
    expect(prompts.map((p) => p.name)).toEqual(["lesson_presentation", "worksheet", "quiz"]);
  });

  it("searches the registries", async () => {
    const result = await call("search", { query: "simple pendulum", kind: "topic" });
    expect(result.isError).toBeUndefined();
    expect(result.content[0].text).toContain("path: classical-mechanics/the-simple-pendulum");
  });

  it("reads an article, from a path or a pasted address, in the language asked for", async () => {
    vi.mocked(contentMarkdown).mockResolvedValue("# Time dilation\n");
    const result = await call("get_article", {
      path: "https://physics.it.com/he/relativity/time-dilation",
      locale: "he",
    });
    expect(result.content[0].text).toBe("# Time dilation\n");
    expect(contentMarkdown).toHaveBeenCalledWith(["relativity", "time-dilation"], "he");
  });

  it("reads terms and physicists by slug", async () => {
    vi.mocked(contentMarkdown).mockResolvedValue("# x\n");
    await call("get_term", { slug: "entropy" });
    expect(contentMarkdown).toHaveBeenLastCalledWith(["dictionary", "entropy"], "en");
    await call("get_physicist", { slug: "/physicists/isaac-newton" });
    expect(contentMarkdown).toHaveBeenLastCalledWith(["physicists", "isaac-newton"]);
  });

  it("answers an unknown page with an error the assistant can act on", async () => {
    const result = await call("get_term", { slug: "nope" });
    expect(result.isError).toBe(true);
    expect(result.content[0].text).toContain("search");
    expect((await call("get_article", { path: "dictionary/entropy" })).isError).toBe(true);
    expect((await call("list_topics", { branch: "alchemy" })).isError).toBe(true);
  });

  it("outlines a lesson with the class mode address", async () => {
    vi.mocked(loadExportable).mockResolvedValue({
      kind: "topic",
      slug: "relativity/time-dilation",
      pagePath: "/relativity/time-dilation",
      locale: "en",
      title: "Time dilation",
      subtitle: null,
      blocks: [{ type: "paragraph", inlines: ["Moving clocks run slow. More."] }],
      questions: [],
      localeFallback: false,
    });
    const result = await call("get_lesson_outline", { path: "relativity/time-dilation" });
    const outline = result.content[0].text;
    expect(outline).toContain("# Lesson outline: Time dilation");
    expect(outline).toContain("https://physics.it.com/present/relativity/time-dilation");
    expect(outline).toContain("- Moving clocks run slow.");
  });

  it("refuses arguments of the wrong shape", async () => {
    const { body } = await rpc("tools/call", { name: "search", arguments: { query: "" } });
    expect(body.result?.isError ?? body.error !== undefined).toBeTruthy();
  });

  it("fills a prompt", async () => {
    const { body } = await rpc("prompts/get", {
      name: "lesson_presentation",
      arguments: { topic: "entropy", minutes: "30" },
    });
    const text = body.result.messages[0].content.text as string;
    expect(text).toContain('30-minute lesson on "entropy"');
    expect(text).toContain("get_lesson_outline");
  });

  it("answers 429 past the rate limit, before doing any work", async () => {
    vi.mocked(enforceIpRateLimit).mockResolvedValue({ ok: false, count: 301, retryAfterSeconds: 60 });
    const { res, body } = await rpc("tools/list");
    expect(res.status).toBe(429);
    expect(res.headers.get("retry-after")).toBe("60");
    expect(body.error.message).toContain("Too many requests");
    expect(vi.mocked(enforceIpRateLimit).mock.calls[0][0]).toMatchObject({
      routeKey: "mcp",
      ip: "203.0.113.7",
    });
  });

  it("still serves when the limiter itself throws", async () => {
    vi.mocked(enforceIpRateLimit).mockRejectedValue(new Error("IP_PEPPER is not set"));
    const error = vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await rpc("tools/list")).res.status).toBe(200);
    error.mockRestore();
  });

  it("takes POST only, and answers a preflight", async () => {
    expect(GET().status).toBe(405);
    expect(DELETE().status).toBe(405);
    const preflight = OPTIONS();
    expect(preflight.status).toBe(204);
    expect(preflight.headers.get("access-control-allow-methods")).toContain("POST");
  });
});
