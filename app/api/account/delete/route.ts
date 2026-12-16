import { NextResponse } from "next/server";
import { getRequestClient, getServiceClient } from "@/lib/supabase-server";
import { deleteAccountAndData } from "@/lib/account/delete-account";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Permanent account deletion (App Review 5.1.1(v)).
 *
 * Authenticated as the caller (bearer from the iOS app, cookies from the web),
 * then the auth user and everything it owns are removed with the service role.
 * There is no soft-delete and no "deactivated" state; a second call 401s
 * because the user no longer exists. The work is in
 * `lib/account/delete-account.ts`, shared with the web server action.
 */
export async function POST(req: Request) {
  const { user } = await getRequestClient(req);
  if (!user) return NextResponse.json({ error: "UNAUTHENTICATED" }, { status: 401 });

  const result = await deleteAccountAndData(getServiceClient(), user);
  if (!result.ok) return NextResponse.json({ error: result.error }, { status: 500 });
  return NextResponse.json(result.hadActivePlan ? { ok: true, hadActivePlan: true } : { ok: true });
}
