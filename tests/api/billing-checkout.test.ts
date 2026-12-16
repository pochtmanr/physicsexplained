import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/auth/same-origin", () => ({ isForeignOrigin: () => false }));
vi.mock("@/lib/supabase-server", () => ({ getSsrClient: vi.fn(), getServiceClient: vi.fn() }));
vi.mock("@/lib/billing/revolut", () => ({ createOrder: vi.fn() }));

import { POST } from "@/app/api/billing/checkout/route";
import { getSsrClient, getServiceClient } from "@/lib/supabase-server";
import { createOrder } from "@/lib/billing/revolut";

/** A chainable stand-in for the service client: every read finds nothing. */
function fakeService() {
  const inserts: Array<{ table: string; row: Record<string, unknown> }> = [];
  const from = (table: string) => {
    const builder: Record<string, unknown> = {};
    for (const m of ["select", "eq", "gte", "order", "limit"]) builder[m] = () => builder;
    builder.maybeSingle = async () => ({ data: null, error: null });
    builder.insert = async (row: Record<string, unknown>) => {
      inserts.push({ table, row });
      return { error: null };
    };
    return builder;
  };
  return { svc: { from }, inserts };
}

function req(body: unknown): Request {
  return new Request("http://localhost/api/billing/checkout", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("POST /api/billing/checkout", () => {
  let inserts: ReturnType<typeof fakeService>["inserts"];

  beforeEach(() => {
    vi.mocked(createOrder).mockReset();
    vi.mocked(createOrder).mockResolvedValue({ id: "ord_1", publicId: "pub_1" } as never);
    vi.mocked(getSsrClient).mockResolvedValue({
      auth: { getUser: async () => ({ data: { user: { id: "alice", email: "a@example.com", user_metadata: {} } } }) },
    } as never);
    const fake = fakeService();
    inserts = fake.inserts;
    vi.mocked(getServiceClient).mockReturnValue(fake.svc as never);
  });

  it("refuses the plan that is no longer sold, with a fixed code and no order", async () => {
    const res = await POST(req({ plan: "pro" }));
    expect(res.status).toBe(400);
    expect(await res.json()).toEqual({ error: "BAD_REQUEST" });
    expect(createOrder).not.toHaveBeenCalled();
    expect(inserts).toHaveLength(0);
  });

  it("refuses free and unknown plans the same way", async () => {
    for (const plan of ["free", "enterprise", undefined]) {
      const res = await POST(req({ plan }));
      expect(res.status).toBe(400);
      expect(await res.json()).toEqual({ error: "BAD_REQUEST" });
    }
    expect(createOrder).not.toHaveBeenCalled();
  });

  it("opens a $6 order for the plan on sale", async () => {
    const res = await POST(req({ plan: "starter" }));
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ publicId: "pub_1", orderId: "ord_1", plan: "starter", amountCents: 600 });
    expect(vi.mocked(createOrder).mock.calls[0][0]).toMatchObject({ amountCents: 600, currency: "USD" });
    expect(inserts).toEqual([
      { table: "billing_orders", row: expect.objectContaining({ user_id: "alice", plan: "starter", amount_cents: 600 }) },
    ]);
  });
});
