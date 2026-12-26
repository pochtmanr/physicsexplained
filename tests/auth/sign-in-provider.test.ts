import { describe, it, expect, vi, beforeEach } from "vitest";

const signInWithOAuth = vi.fn();
const redirect = vi.fn((url: string) => {
  throw new Error(`REDIRECT ${url}`);
});
vi.mock("next/navigation", () => ({ redirect: (url: string) => redirect(url) }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: async () => ({ auth: { signInWithOAuth } }),
}));

import { signInWithProvider, type OAuthProvider } from "@/app/actions/auth";

describe("signInWithProvider", () => {
  beforeEach(() => {
    signInWithOAuth.mockReset();
    redirect.mockClear();
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("refuses a provider that is not on the list", async () => {
    const res = await signInWithProvider("github" as OAuthProvider, "/dashboard");
    expect(res).toEqual({ error: true });
    expect(signInWithOAuth).not.toHaveBeenCalled();
  });

  it("starts Apple sign-in with a callback on this site", async () => {
    signInWithOAuth.mockResolvedValue({ data: { url: "https://appleid.apple.com/auth" }, error: null });
    await expect(signInWithProvider("apple", "/dashboard")).rejects.toThrow("REDIRECT https://appleid.apple.com/auth");
    const arg = signInWithOAuth.mock.calls[0][0];
    expect(arg.provider).toBe("apple");
    expect(arg.options.redirectTo).toMatch(/\/auth\/callback\?next=%2Fdashboard$/);
  });

  it("returns a fixed error, not the provider's text", async () => {
    signInWithOAuth.mockResolvedValue({ data: null, error: { message: "Unsupported provider: missing OAuth secret" } });
    expect(await signInWithProvider("apple", "/dashboard")).toEqual({ error: true });
  });
});
