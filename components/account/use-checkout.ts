"use client";
import { useCallback, useState } from "react";
import { useParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { openRevolutCheckout } from "@/lib/billing/revolut-client";

/** A plan a checkout can be started for: see SELLABLE_PLANS. */
export type PaidPlan = "starter";

/**
 * Starts a checkout for a paid plan: creates the order, opens the payment
 * popup, and on success sends the reader to the page that confirms it.
 */
export function useCheckout() {
  const [busy, setBusy] = useState<PaidPlan | null>(null);
  const [error, setError] = useState<string | null>(null);
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale ?? "en";
  const t = useTranslations("dashboard.billing");

  const start = useCallback(
    async (plan: PaidPlan) => {
      setBusy(plan);
      setError(null);
      try {
        const res = await fetch("/api/billing/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan }),
        });
        if (!res.ok) {
          const { error: code } = await res.json().catch(() => ({ error: null }));
          setError(code === "MANAGED_BY_APPLE" ? t("apple") : t("checkoutFailed"));
          setBusy(null);
          return;
        }
        const { publicId, orderId } = (await res.json()) as { publicId: string; orderId: string };
        await openRevolutCheckout({
          publicId,
          onSuccess: () => {
            window.location.href = `/${locale}/billing/thank-you?order=${encodeURIComponent(orderId)}`;
          },
          onError: (e) => {
            setError((e as Error)?.message || t("paymentError"));
            setBusy(null);
          },
          onCancel: () => setBusy(null),
        });
      } catch (e) {
        setError((e as Error).message || t("checkoutFailed"));
        setBusy(null);
      }
    },
    [locale, t],
  );

  return { busy, error, start, clearError: useCallback(() => setError(null), []) };
}

export type Checkout = ReturnType<typeof useCheckout>;
