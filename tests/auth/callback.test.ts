import { describe, it, expect, vi, beforeEach } from "vitest";

const exchange = vi.fn();
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: async () => ({ auth: { exchangeCodeForSession: exchange } }),
}));
// Whether the reader still has to see the welcome flow (lib/profile/survey-store.ts).
const needsWelcome = vi.fn();
vi.mock("@/lib/profile/survey-store", () => ({ needsWelcome: () => needsWelcome() }));

import { GET } from "@/app/auth/callback/route";

const call = async (query: string) => {
  const res = await GET(new Request(`https://physics.it.com/auth/callback${query}`));
  return new URL(res.headers.get("location")!);
};

describe("auth callback", () => {
  beforeEach(() => {
    exchange.mockReset();
    needsWelcome.mockReset().mockResolvedValue(false);
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  it("sends a signed-in reader to next", async () => {
    exchange.mockResolvedValue({ error: null });
    const to = await call("?code=abc&next=%2Fdashboard");
    expect(exchange).toHaveBeenCalledWith("abc");
    expect(to.pathname + to.search).toBe("/dashboard");
  });

  it("returns to sign-in when the reader cancels at the provider", async () => {
    const to = await call("?error=access_denied&next=%2Fdashboard");
    expect(exchange).not.toHaveBeenCalled();
    expect(to.pathname).toBe("/sign-in");
    expect(to.searchParams.get("error")).toBe("1");
    expect(to.searchParams.get("next")).toBe("/dashboard");
  });

  it("returns to sign-in when the code is refused, without the reason", async () => {
    exchange.mockResolvedValue({ error: { message: "invalid flow state" } });
    const to = await call("?code=abc&next=%2Fhe%2Fdashboard");
    expect(to.pathname).toBe("/he/sign-in");
    expect(to.href).not.toContain("invalid");
  });

  it("keeps a hostile next on this site", async () => {
    const to = await call("?next=%2F%2Fevil.com");
    expect(to.origin).toBe("https://physics.it.com");
    expect(to.searchParams.get("next")).toBe("/");
  });

  it("sends a reader who has not seen the welcome flow there first, keeping next", async () => {
    exchange.mockResolvedValue({ error: null });
    needsWelcome.mockResolvedValue(true);
    const to = await call("?code=abc&next=%2Fhe%2Fdashboard%2Fsaved");
    expect(to.pathname).toBe("/he/welcome");
    expect(to.searchParams.get("next")).toBe("/he/dashboard/saved");
  });

  it("does not ask about the welcome flow when sign-in failed", async () => {
    exchange.mockResolvedValue({ error: { message: "nope" } });
    needsWelcome.mockResolvedValue(true);
    const to = await call("?code=abc&next=%2Fdashboard");
    expect(to.pathname).toBe("/sign-in");
    expect(needsWelcome).not.toHaveBeenCalled();
  });

  it("keeps a hostile next out of the welcome address", async () => {
    exchange.mockResolvedValue({ error: null });
    needsWelcome.mockResolvedValue(true);
    const to = await call("?code=abc&next=%2F%2Fevil.com");
    expect(to.origin).toBe("https://physics.it.com");
    expect(to.pathname).toBe("/welcome");
    expect(to.searchParams.get("next")).toBe("/");
  });
});
