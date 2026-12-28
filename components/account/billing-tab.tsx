"use client";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { DashSection } from "@/components/dashboard/dash-page";
import { Link } from "@/i18n/navigation";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { Notice } from "./notice";
import { OrderHistory } from "./order-history";
import { PlanCards } from "./plan-cards";
import { Subscription } from "./subscription";
import { useCheckout } from "./use-checkout";

interface Props {
  snapshot: BillingSnapshot | null;
  orders: Array<{ id: string; plan: string; amount_cents: number; currency: string; state: string; created_at: string }>;
}

/** The billing page: the reader's plan beside their receipts, then every plan. */
export function BillingTab({ snapshot, orders }: Props) {
  const checkout = useCheckout();
  const t = useTranslations("dashboard.billing");

  if (!snapshot) return <Notice>{t("noData")}</Notice>;

  // Apple subscriptions are managed on the phone: no plans or receipts here.
  const isApple = snapshot.provider === "apple";

  return (
    <>
      <div className={clsx("grid grid-cols-1 gap-2 md:gap-4", !isApple && "xl:grid-cols-2")}>
        <DashSection title={t("subscription")}>
          <Subscription snapshot={snapshot} checkout={checkout} />
        </DashSection>
        {isApple ? null : (
          <DashSection title={t("payments")} flush>
            <OrderHistory orders={orders} />
          </DashSection>
        )}
      </div>
      {isApple ? null : (
        <DashSection title={t("changePlan")}>
          <PlanCards currentPlan={snapshot.plan.id} onSelect={checkout.start} busy={checkout.busy} />
          <p className="px-2 pt-3 pb-1 text-sm text-[var(--color-fg-3)]">{t("plansNote")}</p>
        </DashSection>
      )}
      <p className="px-2 pt-4">
        <Link href="/support?category=billing#contact" className="nav-link text-sm text-[var(--color-fg-2)] underline decoration-[color-mix(in_srgb,var(--color-fg-2)_40%,transparent)] underline-offset-4 transition-colors hover:text-[var(--color-cyan)]">
          {t("support")}
        </Link>
      </p>
    </>
  );
}
