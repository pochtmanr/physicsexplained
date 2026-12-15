import type { BillingSnapshot } from "@/lib/billing/snapshot";

/**
 * The line under the plan's name in the profile card: when a paid plan renews
 * or ends. Null on the free plan, or when no date is known.
 */
export function planNoteOf(
  snapshot: BillingSnapshot | null,
  t: (key: "renews" | "ends", values: { date: string }) => string,
  formatDate: (iso: string) => string,
): string | null {
  if (!snapshot || snapshot.plan.id === "free") return null;
  if (snapshot.status === "canceled") return t("ends", { date: formatDate(snapshot.cycleEnd) });
  const next = snapshot.nextChargeAt ?? snapshot.appleExpiresAt;
  return snapshot.status === "active" && next ? t("renews", { date: formatDate(next) }) : null;
}
