"use server";
import { redirect } from "next/navigation";
import { getSsrClient, getServiceClient } from "@/lib/supabase-server";
import { composeSnapshot, type BillingSnapshot, type RawBilling } from "@/lib/billing/snapshot";
import { deleteAccountAndData } from "@/lib/account/delete-account";

export async function loadBillingSnapshot(): Promise<BillingSnapshot | null> {
  const db = await getSsrClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return null;
  const { data } = await db
    .from("user_billing")
    .select("plan,status,provider,tokens_allowance,tokens_used,free_questions_used,cycle_end,next_charge_at,canceled_at,apple_expires_at")
    .eq("user_id", user.id)
    .maybeSingle();
  if (!data) return null;
  return composeSnapshot(data as RawBilling);
}

export async function deleteAllChats(confirmText: string): Promise<{ ok: boolean; deleted?: number; error?: string }> {
  if (confirmText.trim().toLowerCase() !== "delete chats") {
    return { ok: false, error: "Confirmation text did not match." };
  }
  const db = await getSsrClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated" };
  const { error, count } = await db
    .from("ask_conversations")
    .delete({ count: "exact" })
    .eq("user_id", user.id);
  if (error) {
    console.error("[account] delete chats failed:", error.message);
    return { ok: false, error: "Could not delete the chats. Try again." };
  }
  return { ok: true, deleted: count ?? 0 };
}

export async function deleteAccount(confirmEmail: string): Promise<{ ok: false; error: string } | never> {
  const db = await getSsrClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) return { ok: false, error: "Not authenticated" };
  if (confirmEmail.trim().toLowerCase() !== (user.email ?? "").toLowerCase()) {
    return { ok: false, error: "Email did not match." };
  }

  // Same code path as the iOS endpoint. Deleting the billing row removes the
  // saved card token, so no further web charge can be made.
  const result = await deleteAccountAndData(getServiceClient(), user);
  if (!result.ok) return { ok: false, error: "Could not delete the account. Try again." };

  await db.auth.signOut();
  redirect("/");
}
