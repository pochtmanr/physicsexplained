// @vitest-environment node
import { describe, it, expect, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/supabase-server", () => ({
  getSsrClient: vi.fn(),
  getServiceClient: vi.fn(),
  getRequestClient: vi.fn(),
}));

import { getRequestClient } from "@/lib/supabase-server";
import { makeDefaultDeps } from "@/app/api/problems/[id]/check/deps";

describe("check route caller", () => {
  it("resolves the app's bearer user through getRequestClient", async () => {
    vi.mocked(getRequestClient).mockResolvedValue({ db: {}, user: { id: "ios-user" } } as never);
    const req = new Request("http://localhost/api/problems/p1/check", {
      method: "POST",
      headers: { authorization: "Bearer token" },
    });
    expect(await makeDefaultDeps().getUser(req)).toEqual({ id: "ios-user" });
    expect(getRequestClient).toHaveBeenCalledWith(req);
  });

  it("is anonymous when the request carries no session", async () => {
    vi.mocked(getRequestClient).mockResolvedValue({ db: {}, user: null } as never);
    expect(await makeDefaultDeps().getUser(new Request("http://localhost/x"))).toBeNull();
  });
});
