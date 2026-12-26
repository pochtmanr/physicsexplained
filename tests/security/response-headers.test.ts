import { createHash } from "node:crypto";
import { describe, expect, it } from "vitest";
// The matcher Next itself compiles `headers()` sources with. It ships no types.
// @ts-expect-error untyped module inside next
import { pathToRegexp as compile } from "next/dist/compiled/path-to-regexp";
import {
  EMBED_SOURCES,
  MCP_SERVER_URL,
  embedFrameAncestors,
  parseExtraAncestors,
  siteHeaderRules,
} from "@/lib/security/response-headers.mjs";
import { isEmbedPath } from "@/lib/embed/paths";

const pathToRegexp = compile as (source: string) => RegExp;

/** The headers a path ends up with: every matching rule in order, later values replacing earlier ones. */
function headersFor(path: string, env: Record<string, string | undefined> = {}): Map<string, string> {
  const out = new Map<string, string>();
  for (const rule of siteHeaderRules(env)) {
    if (!pathToRegexp(rule.source).test(path)) continue;
    for (const { key, value } of rule.headers) out.set(key, value);
  }
  return out;
}

const HASH = createHash("sha256").update("https://physics.it.com/api/mcp").digest("hex").slice(0, 32);

const ALLOW_LIST = [
  `https://${HASH}.claudemcpcontent.com`,
  "https://claude.ai",
  `https://mcp-endpoint-${HASH}.web-sandbox.oaiusercontent.com`,
  "https://physics-it-com.web-sandbox.oaiusercontent.com",
  "https://chatgpt.com",
].join(" ");

const EMBED_PATHS = [
  "/embed/figure/DampedPendulumScene",
  "/he/embed/figure/DampedPendulumScene",
  "/embed/play/orbital-mechanics",
  "/he/embed/play/orbital-mechanics",
  "/en/embed/play/orbital-mechanics",
];

const OTHER_PATHS = [
  "/",
  "/he",
  "/classical-mechanics/kepler",
  "/he/classical-mechanics/kepler",
  "/play/orbital-mechanics",
  "/account",
  "/sign-in",
  "/api/mcp",
  "/api/ask",
  "/mcp-assets/katex/fonts/KaTeX_Main-Regular.woff2",
  // Near misses of the embed pattern.
  "/embed",
  "/embed/figure",
  "/embed/figure/DampedPendulumScene/extra",
  "/embed/other/thing",
  "/embedded/figure/x",
  "/fr/embed/figure/x",
  "/x/embed/figure/DampedPendulumScene",
  "/api/embed/figure/x",
];

describe("framing headers", () => {
  it("hashes the connector's real address", () => {
    expect(MCP_SERVER_URL).toBe("https://physics.it.com/api/mcp");
    expect(HASH).toBe("1b5a92c4bb4f4bee3b92bcc05c78536c");
  });

  it.each(EMBED_PATHS)("%s may be framed by the two assistants only", (path) => {
    const headers = headersFor(path);
    expect(headers.get("Content-Security-Policy")).toBe(`frame-ancestors ${ALLOW_LIST}`);
    // DENY here would win in a browser that ignores frame-ancestors, and Claude's docs name it as a failure.
    expect(headers.has("X-Frame-Options")).toBe(false);
    expect(headers.get("Content-Security-Policy-Report-Only")).toContain(`frame-ancestors ${ALLOW_LIST};`);
    expect(headers.get("Content-Security-Policy-Report-Only")).not.toContain("frame-ancestors 'none'");
  });

  it.each(OTHER_PATHS)("%s still refuses every frame", (path) => {
    const headers = headersFor(path);
    expect(headers.get("X-Frame-Options")).toBe("DENY");
    expect(headers.get("Content-Security-Policy-Report-Only")).toContain("frame-ancestors 'none';");
    expect(headers.has("Content-Security-Policy")).toBe(false);
  });

  it.each([...EMBED_PATHS, ...OTHER_PATHS])("%s keeps the other security headers", (path) => {
    const headers = headersFor(path);
    expect(headers.get("Strict-Transport-Security")).toContain("max-age=63072000");
    expect(headers.get("X-Content-Type-Options")).toBe("nosniff");
    expect(headers.get("Referrer-Policy")).toBe("strict-origin-when-cross-origin");
    expect(headers.get("Permissions-Policy")).toContain("camera=()");
  });

  it("lists exact sandbox hosts, never a wildcard over a shared sandbox domain", () => {
    for (const origin of embedFrameAncestors()) {
      expect(origin).toMatch(/^https:\/\/[a-z0-9.-]+$/);
      expect(origin).not.toContain("*");
    }
  });

  it("every allowed path is one the app treats as an embed page", () => {
    for (const path of EMBED_PATHS) expect(isEmbedPath(path)).toBe(true);
    expect(EMBED_SOURCES).toHaveLength(2);
  });

  it("adds origins from EMBED_EXTRA_FRAME_ANCESTORS and drops anything that is not an https origin", () => {
    expect(
      parseExtraAncestors(
        " https://abc.claudemcpcontent.com  http://plain.example.com 'none' * https://x.example.com/path https://ok.example.com:8443",
      ),
    ).toEqual(["https://abc.claudemcpcontent.com", "https://ok.example.com:8443"]);
    const csp = headersFor("/embed/figure/X", {
      EMBED_EXTRA_FRAME_ANCESTORS: "https://abc.claudemcpcontent.com; script-src *",
    }).get("Content-Security-Policy");
    expect(csp).toBe(`frame-ancestors ${ALLOW_LIST}`);
    expect(
      headersFor("/embed/figure/X", { EMBED_EXTRA_FRAME_ANCESTORS: "https://abc.claudemcpcontent.com" }).get(
        "Content-Security-Policy",
      ),
    ).toBe(`frame-ancestors ${ALLOW_LIST} https://abc.claudemcpcontent.com`);
  });
});

describe("isEmbedPath", () => {
  it("is true only under /embed, with or without a locale", () => {
    expect(isEmbedPath("/embed/figure/X")).toBe(true);
    expect(isEmbedPath("/he/embed/play/x")).toBe(true);
    expect(isEmbedPath("/")).toBe(false);
    expect(isEmbedPath("/he")).toBe(false);
    expect(isEmbedPath("/play/embed")).toBe(false);
    expect(isEmbedPath("/embedded")).toBe(false);
    expect(isEmbedPath("/fr/embed/figure/x")).toBe(false);
  });
});
