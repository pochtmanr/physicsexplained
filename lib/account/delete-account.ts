// The one implementation of permanent account deletion, used by the API route
// (iOS, bearer) and the web server action (cookies).
import "server-only";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { rememberFreeUsage } from "@/lib/billing/deleted-usage";

export type DeleteAccountResult =
  | { ok: true; hadActivePlan: boolean }
  | { ok: false; error: "AUTH_DELETE_FAILED" };

/** Tables with a `user_id` column, children before parents. */
const USER_TABLES = [
  "user_profiles",
  "playground_ratings",
  "problem_attempts",
  "ask_conversations",
  "ask_usage_daily",
  "saved_items",
  "topic_favorites",
  "billing_orders",
  "user_billing",
] as const;

/**
 * Delete a user and everything they own. `svc` must be the service-role client.
 *
 * The auth user goes first. Every table below cascades from `auth.users`, so
 * that single call clears them, and if it fails nothing has been destroyed:
 * the account is intact and the caller can retry. (The old order deleted the
 * rows first, so a failed auth delete left a signed-in user with no billing
 * row.) The explicit deletes that follow are a safety net for a table added
 * later without `on delete cascade`; a failure there is logged, not returned,
 * because the account itself is already gone.
 */
export async function deleteAccountAndData(svc: SupabaseClient, user: User): Promise<DeleteAccountResult> {
  const userId = user.id;

  // Read before destroying: the client warns that a store subscription does
  // not cancel itself, and afterwards there is no row left to ask.
  const { data: billing } = await svc
    .from("user_billing")
    .select("plan,status,free_questions_used,cycle_end")
    .eq("user_id", userId)
    .maybeSingle();
  // Free questions already used this month follow the email to a new account.
  await rememberFreeUsage(svc, user.email, billing);
  const hadActivePlan = billing?.status === "active" && billing?.plan !== "free";

  const { error: authError } = await svc.auth.admin.deleteUser(userId);
  if (authError) {
    console.error("[account/delete] auth user deletion failed:", authError.message);
    return { ok: false, error: "AUTH_DELETE_FAILED" };
  }

  for (const table of USER_TABLES) {
    const { error } = await svc.from(table).delete().eq("user_id", userId);
    if (error) console.error(`[account/delete] leftover cleanup of ${table} failed:`, error.message);
  }

  // No PII in the log line: the id is enough to correlate with a support
  // request, and the account it named no longer exists.
  console.log(`[account/delete] deleted account ${userId}`);
  return { ok: true, hadActivePlan };
}
