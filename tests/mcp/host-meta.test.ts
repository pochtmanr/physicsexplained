import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/rate-limit", () => ({
  enforceIpRateLimit: vi.fn(async () => ({ ok: true, retryAfterSeconds: 0 })),
  getClientIp: () => "203.0.113.7",
}));
// The modules that read the database; no test here reaches them.
vi.mock("@/lib/present/markdown", () => ({ contentMarkdown: vi.fn() }));
vi.mock("@/lib/present/load", () => ({ loadExportable: vi.fn() }));
vi.mock("@/lib/problems/equation-strings", () => ({
  getEquationStringsOrEnglish: vi.fn(),
  getEquationDetails: vi.fn(),
}));
vi.mock("@/lib/content/fetch", () => ({ getContentEntry: vi.fn() }));

import { POST } from "@/app/api/mcp/route";
import { WIDGET_URI } from "@/lib/mcp/widgets/generated";
import { CLAUDE_SANDBOX_HOST, widgetHostFor, widgetResourceMeta } from "@/lib/mcp/widgets/register";
import { embedFrameAncestors, MCP_SERVER_URL, sandboxHash } from "@/lib/security/response-headers.mjs";

const SITE_ORIGIN = "https://physics.it.com";

/** One `resources/read` of the widget, as a host with this User-Agent sends it: no `initialize` first. */
async function readWidgetMeta(userAgent?: string) {
  const res = await POST(
    new Request("http://localhost/api/mcp", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        accept: "application/json, text/event-stream",
        ...(userAgent ? { "user-agent": userAgent } : {}),
      },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "resources/read", params: { uri: WIDGET_URI } }),
    }),
  );
  const body = await res.json();
  return body.result.contents[0]._meta as ReturnType<typeof widgetResourceMeta>;
}

describe("the sandbox hosts, as each assistant documents them", () => {
  it("hashes the exact server URL the way both documents' example does", () => {
    // Both give this value for https://example.com/mcp.
    expect(sandboxHash("https://example.com/mcp")).toBe("c3d80a4ed901ee05b21755a88273b4a4");
    expect(sandboxHash("https://example.com/mcp/")).not.toBe("c3d80a4ed901ee05b21755a88273b4a4");
  });

  it("lets Claude's sandbox and page, and ChatGPT's sandbox (new and old) and page, frame the figures", () => {
    const hash = sandboxHash(MCP_SERVER_URL);
    expect(embedFrameAncestors()).toEqual([
      `https://${hash}.claudemcpcontent.com`,
      "https://claude.ai",
      `https://mcp-endpoint-${hash}.web-sandbox.oaiusercontent.com`,
      "https://physics-it-com.web-sandbox.oaiusercontent.com",
      "https://chatgpt.com",
    ]);
  });
});

describe("which assistant is asking", () => {
  it.each(["openai-mcp/1.0.0", "Mozilla/5.0 (compatible; ChatGPT-User/1.0)", "OpenAI-MCP/2.1 (+https://openai.com)"])(
    "%s is ChatGPT",
    (ua) => expect(widgetHostFor(ua)).toBe("chatgpt"),
  );

  it.each([undefined, null, "", "Claude-User", "python-httpx/0.27.0", "node", "curl/8.7.1", "openai-mcpx", "notchatgpt1"])(
    "%s gets the default, Claude's value",
    (ua) => expect(widgetHostFor(ua)).toBe("claude"),
  );
});

describe("the widget's _meta for each assistant", () => {
  it("Claude: ui.domain is exactly its sandbox host, which the figure pages allow", () => {
    const meta = widgetResourceMeta("claude");
    expect(meta.ui.domain).toBe(CLAUDE_SANDBOX_HOST);
    expect(meta.ui.domain).toBe(`${sandboxHash(MCP_SERVER_URL)}.claudemcpcontent.com`);
    expect(embedFrameAncestors()).toContain(`https://${meta.ui.domain}`);
  });

  it("ChatGPT: ui.domain and its alias are the site's origin, never a sandbox origin", () => {
    const meta = widgetResourceMeta("chatgpt");
    expect(meta.ui.domain).toBe(SITE_ORIGIN);
    expect(meta["openai/widgetDomain"]).toBe(SITE_ORIGIN);
    expect(meta.ui.domain).not.toMatch(/claudemcpcontent|oaiusercontent/);
    // The older ChatGPT sandbox origin is named after this domain.
    expect(embedFrameAncestors()).toContain(
      `https://${new URL(meta.ui.domain).host.replaceAll(".", "-")}.web-sandbox.oaiusercontent.com`,
    );
  });

  it("both: the same frame and font origins, one exact origin each, and the alias is always the site", () => {
    for (const host of ["claude", "chatgpt"] as const) {
      const meta = widgetResourceMeta(host);
      expect(meta.ui.csp).toEqual({ resourceDomains: [SITE_ORIGIN], frameDomains: [SITE_ORIGIN] });
      expect(meta["openai/widgetDomain"]).toBe(SITE_ORIGIN);
    }
  });
});

describe("resources/read over the stateless route", () => {
  it("answers ChatGPT's client with the site as ui.domain", async () => {
    const meta = await readWidgetMeta("openai-mcp/1.0.0");
    expect(meta.ui.domain).toBe(SITE_ORIGIN);
    expect(meta["openai/widgetDomain"]).toBe(SITE_ORIGIN);
  });

  it.each([undefined, "Claude-User", "node"])("answers %s with Claude's sandbox host", async (ua) => {
    const meta = await readWidgetMeta(ua);
    expect(meta.ui.domain).toBe(CLAUDE_SANDBOX_HOST);
    expect(meta["openai/widgetDomain"]).toBe(SITE_ORIGIN);
  });
});
