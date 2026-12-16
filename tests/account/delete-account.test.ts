// @vitest-environment node
import { describe, it, expect, vi } from "vitest";
import type { SupabaseClient, User } from "@supabase/supabase-js";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/billing/deleted-usage", () => ({ rememberFreeUsage: vi.fn(async () => undefined) }));

import { deleteAccountAndData } from "@/lib/account/delete-account";

const user = { id: "u1", email: "a@b.c" } as User;

function makeSvc(opts: { billing?: unknown; authError?: { message: string } | null }) {
  const calls: string[] = [];
  const svc = {
    from(table: string) {
      return {
        select: () => ({ eq: () => ({ maybeSingle: async () => ({ data: opts.billing ?? null }) }) }),
        delete: () => ({ eq: async () => { calls.push(`delete:${table}`); return { error: null }; } }),
      };
    },
    auth: { admin: { deleteUser: vi.fn(async () => { calls.push("deleteUser"); return { error: opts.authError ?? null }; }) } },
  };
  return { svc: svc as unknown as SupabaseClient, calls };
}

describe("deleteAccountAndData", () => {
  it("deletes the auth user before any row, then cleans every user table", async () => {
    const { svc, calls } = makeSvc({ billing: { plan: "free", status: "active" } });
    const out = await deleteAccountAndData(svc, user);
    expect(out).toEqual({ ok: true, hadActivePlan: false });
    expect(calls[0]).toBe("deleteUser");
    expect(calls).toContain("delete:user_billing");
    expect(calls).toContain("delete:saved_items");
  });

  // If the auth delete fails the account must still be whole, not a signed-in
  // user with no billing row.
  it("destroys nothing when the auth user cannot be deleted", async () => {
    const { svc, calls } = makeSvc({ billing: { plan: "pro", status: "active" }, authError: { message: "boom" } });
    const out = await deleteAccountAndData(svc, user);
    expect(out).toEqual({ ok: false, error: "AUTH_DELETE_FAILED" });
    expect(calls).toEqual(["deleteUser"]);
  });

  it("reports an active paid plan so the client can warn about a store subscription", async () => {
    const { svc } = makeSvc({ billing: { plan: "pro", status: "active" } });
    expect(await deleteAccountAndData(svc, user)).toEqual({ ok: true, hadActivePlan: true });
  });
});
