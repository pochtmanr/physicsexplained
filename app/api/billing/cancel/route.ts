import { isForeignOrigin } from "@/lib/auth/same-origin";
import { NextResponse } from "next/server";
import { getSsrClient, getServiceClient } from "@/lib/supabase-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  if (isForeignOrigin(req)) return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  const ssr = await getSsrClient();
  const { data: { user } } = await ssr.auth.getUser();
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const svc = getServiceClient();
  // M5: Null out revolut_token on cancel as defense-in-depth — even if a
  // future regression in billing-renew's status filter lets a canceled
  // user through, there is no stored token to charge against.
  // Only an active, paid, web-billed plan can be canceled here. An Apple
  // subscription is canceled in iOS Settings; a past_due row must not become
  // "canceled" (that would lift its block); a free row has nothing to cancel.
  const { data, error } = await svc.from("user_billing").update({
    status: "canceled",
    canceled_at: new Date().toISOString(),
    next_charge_at: null,
    revolut_token: null,
  }).eq("user_id", user.id).eq("provider", "revolut").eq("status", "active").neq("plan", "free")
    .select("user_id");
  if (error) {
    console.error("[billing/cancel] update failed:", error.message);
    return NextResponse.json({ error: "DB_ERR" }, { status: 500 });
  }
  if (!data || data.length === 0) {
    return NextResponse.json({ error: "NOTHING_TO_CANCEL" }, { status: 409 });
  }
  return NextResponse.json({ ok: true });
}
