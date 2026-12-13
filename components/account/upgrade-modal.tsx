"use client";
import clsx from "clsx";
import { useTranslations } from "next-intl";
import { PlanCards } from "./plan-cards";
import { Notice } from "./notice";
import { useCheckout } from "./use-checkout";
import { Dialog } from "@/components/ui/dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import surface from "@/components/sections/surface.module.css";
import { PLANS, type PlanId } from "@/lib/billing/plans";

interface Props {
  open: boolean;
  onClose: () => void;
  reason: "free_quota_exhausted" | "tokens_exhausted" | "past_due";
  currentPlan: PlanId;
}

/** Shown in Ask when a question is refused for lack of allowance. */
export function UpgradeModal({ open, onClose, reason, currentPlan }: Props) {
  const t = useTranslations("dashboard.upgrade");
  const checkout = useCheckout();
  if (!open) return null;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t(`${reason}.title`, { count: PLANS.free.freeQuestions })}
      description={t(`${reason}.text`)}
      size="lg"
      tone={reason === "past_due" ? "danger" : "default"}
      footer={
        <>
          <Button variant="ghost" size="hero" onClick={onClose}>
            {t("notNow")}
          </Button>
          {/* A plan in arrears is paid for from the billing page, not swapped here. */}
          {reason === "past_due" ? (
            <Link
              href="/dashboard/billing"
              className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link" })}
            >
              {t("openBilling")}
            </Link>
          ) : null}
        </>
      }
    >
      <div className="space-y-3">
        <div className={clsx(surface.tray, "p-2 md:p-3")}>
          <PlanCards currentPlan={currentPlan} onSelect={checkout.start} busy={checkout.busy} hideFree />
        </div>
        {checkout.error ? <Notice tone="red">{checkout.error}</Notice> : null}
      </div>
    </Dialog>
  );
}
