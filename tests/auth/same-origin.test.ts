// @vitest-environment node
import { describe, it, expect, beforeEach, afterEach } from "vitest";
import { isForeignOrigin } from "@/lib/auth/same-origin";

function req(method: string, headers: Record<string, string>): Request {
  return new Request("http://127.0.0.1:3200/api/account/delete", { method, headers });
}

describe("isForeignOrigin", () => {
  const saved = process.env.NEXT_PUBLIC_SITE_URL;
  beforeEach(() => { process.env.NEXT_PUBLIC_SITE_URL = "https://physics.it.com"; });
  afterEach(() => { process.env.NEXT_PUBLIC_SITE_URL = saved; });

  it("accepts the site's own origin", () => {
    expect(isForeignOrigin(req("POST", { origin: "https://physics.it.com" }))).toBe(false);
  });

  it("accepts the origin that matches the forwarded host (localhost dev, previews)", () => {
    expect(isForeignOrigin(req("POST", { origin: "http://localhost:3000", host: "localhost:3000" }))).toBe(false);
    expect(isForeignOrigin(req("DELETE", { origin: "https://staging.example", "x-forwarded-host": "staging.example" }))).toBe(false);
  });

  it("rejects another site, including a sibling under the same parent domain", () => {
    expect(isForeignOrigin(req("POST", { origin: "https://evil.it.com", host: "physics.it.com" }))).toBe(true);
    expect(isForeignOrigin(req("PATCH", { origin: "https://example.com", host: "physics.it.com" }))).toBe(true);
    expect(isForeignOrigin(req("POST", { origin: "null", host: "physics.it.com" }))).toBe(true);
  });

  it("does not judge requests without an Origin (iOS app, server-to-server) or safe methods", () => {
    expect(isForeignOrigin(req("POST", { host: "physics.it.com" }))).toBe(false);
    expect(isForeignOrigin(req("GET", { origin: "https://example.com", host: "physics.it.com" }))).toBe(false);
  });
});
