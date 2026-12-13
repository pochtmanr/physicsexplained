"use client";
import { useState, useTransition } from "react";
import { useParams } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import clsx from "clsx";
import { Button } from "@/components/ui/button";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import surface from "@/components/sections/surface.module.css";
import { ACCOUNT_LABEL, ErrorTile } from "./account-ui";
import { UsageMeter } from "./usage-meter";
import { PlanCards } from "./plan-cards";
import { OrderHistory } from "./order-history";
import { openRevolutCheckout } from "@/lib/billing/revolut-client";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import type { PlanId } from "@/lib/billing/plans";

interface Props {
  snapshot: BillingSnapshot | null;
  orders: Array<{ id: string; plan: string; amount_cents: number; currency: string; state: string; created_at: string }>;
}

export function BillingTab({ snapshot, orders }: Props) {
  const [busy, setBusy] = useState<"starter" | "pro" | null>(null);
  const [cancelling, startCancel] = useTransition();
  const [err, setErr] = useState<string | null>(null);
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale ?? "en";
  const t = useTranslations("dashboard.billing");
  const format = useFormatter();
  const date = (iso: string) => format.dateTime(new Date(iso), { dateStyle: "medium" });

  if (!snapshot) {
    return <div className={clsx(surface.tray, "px-4 py-5 text-sm text-[var(--color-fg-3)]")}>{t("noData")}</div>;
  }

  const checkout = async (plan: "starter" | "pro") => {
    setBusy(plan); setErr(null);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (!res.ok) {
        const { message } = await res.json().catch(() => ({ message: `HTTP ${res.status}` }));
        setErr(typeof message === "string" ? message : t("checkoutFailed"));
        setBusy(null);
        return;
      }
      const { publicId, orderId } = (await res.json()) as { publicId: string; orderId: string };
      await openRevolutCheckout({
        publicId,
        onSuccess: () => {
          window.location.href = `/${locale}/billing/thank-you?order=${encodeURIComponent(orderId)}`;
        },
        onError: (e) => { setErr((e as Error)?.message ?? t("paymentError")); setBusy(null); },
        onCancel: () => setBusy(null),
      });
    } catch (e) {
      setErr((e as Error).message);
      setBusy(null);
    }
  };

  const cancel = () => startCancel(async () => {
    setErr(null);
    const res = await fetch("/api/billing/cancel", { method: "POST" });
    if (!res.ok) setErr(t("cancelFailed", { status: res.status }));
    else window.location.reload();
  });

  const status = snapshot.status;
  // Apple/RevenueCat subscriptions are managed on-device — the web can only
  // display them read-only (no checkout, no cancel, no Revolut order history).
  const isApple = snapshot.provider === "apple";
  return (
    <div className="space-y-4">
      <section className={clsx(surface.card, "space-y-4 p-4 md:p-5")}>
        <div className="flex items-center justify-between gap-3">
          <h3 className={ACCOUNT_LABEL}>{t("currentPlan")}</h3>
          <Badge tone={STATUS_TONE[status]} dot={status === "active"}>{t(`status.${status}`)}</Badge>
        </div>
        <div className="flex flex-wrap items-baseline gap-x-2">
          <span className="text-2xl tracking-tight text-[var(--color-fg-0)]">{snapshot.plan.label}</span>
          <span aria-hidden="true" className="text-[var(--color-fg-3)]">·</span>
          <span className="text-lg tabular-nums text-[var(--color-fg-1)]">
            {snapshot.plan.priceCents === 0 ? t("free") : t("perMonth", { price: `$${(snapshot.plan.priceCents / 100).toFixed(0)}` })}
          </span>
        </div>
        <UsageMeter snapshot={snapshot} />
        {snapshot.nextChargeAt && status === "active" && snapshot.plan.id !== "free" && (
          <p className="text-sm text-[var(--color-fg-3)]">
            {t("nextCharge")} <span className="text-[var(--color-fg-1)]">{date(snapshot.nextChargeAt)}</span>
          </p>
        )}
        {status === "canceled" && (
          <p className="text-sm text-[var(--color-fg-3)]">
            {t("accessUntil")} <span className="text-[var(--color-fg-1)]">{date(snapshot.cycleEnd)}</span>
          </p>
        )}
      </section>

      {isApple ? (
        <div className={clsx(surface.tray, "px-4 py-4 text-sm leading-relaxed text-[var(--color-fg-2)]")}>
          {t("apple")}
        </div>
      ) : (
        <>
          <section className={clsx(surface.tray, "p-2 md:p-3")}>
            <h3 className={clsx(ACCOUNT_LABEL, "px-2 pb-3 pt-1")}>{t("changePlan")}</h3>
            <PlanCards currentPlan={snapshot.plan.id as PlanId} onSelect={checkout} busy={busy} />
          </section>

          {err && <ErrorTile>{err}</ErrorTile>}

          {snapshot.plan.id !== "free" && status === "active" && (
            <div className="flex justify-end">
              <Button variant="danger" size="sm" onClick={cancel} disabled={cancelling}>
                {cancelling ? t("cancelling") : t("cancel")}
              </Button>
            </div>
          )}

          <section>
            <h3 className={clsx(ACCOUNT_LABEL, "mb-3 px-1")}>{t("payments")}</h3>
            <OrderHistory orders={orders} />
          </section>
        </>
      )}
    </div>
  );
}

const STATUS_TONE: Record<"active" | "past_due" | "canceled", BadgeTone> = {
  active: "mint",
  past_due: "amber",
  canceled: "neutral",
};
