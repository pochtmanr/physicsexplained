// @vitest-environment node
import { describe, it, expect, vi, afterEach } from "vitest";
import { assertAllowlisted, fetchAllowlistedUrl } from "@/lib/ask/web-search";

afterEach(() => vi.unstubAllGlobals());

describe("assertAllowlisted", () => {
  it("accepts https on allowlisted hosts", () => {
    expect(assertAllowlisted("https://en.wikipedia.org/wiki/Entropy").hostname).toBe("en.wikipedia.org");
    expect(assertAllowlisted("https://physics.mit.edu/x").hostname).toBe("physics.mit.edu");
  });
  it("rejects plain http, other hosts and look-alike hosts", () => {
    expect(() => assertAllowlisted("http://en.wikipedia.org/")).toThrow(/https/);
    expect(() => assertAllowlisted("https://example.com/")).toThrow(/allowlist/);
    expect(() => assertAllowlisted("https://wikipedia.org.evil.com/")).toThrow(/allowlist/);
    expect(() => assertAllowlisted("https://127.0.0.1/")).toThrow(/allowlist/);
  });
});

describe("fetchAllowlistedUrl", () => {
  it("refuses a redirect that leaves the allowlist, without requesting the target", async () => {
    const fetchMock = vi.fn(async (_url: unknown, _init?: RequestInit) =>
      new Response(null, { status: 302, headers: { location: "http://127.0.0.1:3200/api/internal" } }),
    );
    vi.stubGlobal("fetch", fetchMock);
    await expect(fetchAllowlistedUrl("https://a.edu/page")).rejects.toThrow();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0][1]).toMatchObject({ redirect: "manual" });
  });

  it("follows a redirect that stays on the allowlist and returns an excerpt", async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(new Response(null, { status: 301, headers: { location: "https://b.edu/final" } }))
      .mockResolvedValueOnce(new Response("<title>Hi</title><p>Body text</p>", { status: 200 }));
    vi.stubGlobal("fetch", fetchMock);
    const out = await fetchAllowlistedUrl("https://a.edu/page");
    expect(out.title).toBe("Hi");
    expect(out.text_excerpt).toContain("Body text");
  });

  it("stops after too many redirects", async () => {
    vi.stubGlobal("fetch", vi.fn(async () =>
      new Response(null, { status: 302, headers: { location: "https://a.edu/again" } })));
    await expect(fetchAllowlistedUrl("https://a.edu/page")).rejects.toThrow(/redirects/);
  });
});
