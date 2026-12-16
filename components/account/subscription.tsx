"use client";
import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useFormatter, useTranslations } from "next-intl";
import clsx from "clsx";
import { ArrowRight } from "@/components/ui/icons";
import { Button } from "@/components/ui/button";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Dialog } from "@/components/ui/dialog";
import surface from "@/components/sections/surface.module.css";
import { ACCOUNT_LABEL } from "./account-ui";
import { Notice } from "./notice";
import { UsageMeter } from "./usage-meter";
import type { Checkout, PaidPlan } from "./use-checkout";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { isSellable, PLANS, type PlanId } from "@/lib/billing/plans";

interface Props {
  snapshot: BillingSnapshot;
  checkout: Checkout;
  /** A link shown beside the plan's own actions. */
  more?: ReactNode;
}

// One paid plan is on sale, so only a free reader has somewhere to go.
const NEXT_UP: Record<PlanId, PaidPlan | null> = { free: "starter", starter: null, pro: null };
/** What a lapsed reader pays for again: always the plan on sale. */
const REBUY: PaidPlan = "starter";

/**
 * The plan the reader is on: what needs attention, what they have used, and
 * the way to upgrade or cancel. On the account page and the billing page.
 */
export function Subscription({ snapshot, checkout, more }: Props) {
  const router = useRouter();
  const [confirming, setConfirming] = useState(false);
  const [cancelling, startCancel] = useTransition();
  const [cancelError, setCancelError] = useState<string | null>(null);
  const [justCanceled, setJustCanceled] = useState(false);
  const t = useTranslations("dashboard.billing");
  const format = useFormatter();

  const date = (iso: string) => format.dateTime(new Date(iso), { dateStyle: "long" });
  const { plan, status } = snapshot;
  const paid = plan.id !== "free";
  // Apple/RevenueCat subscriptions are managed on-device — the web can only
  // display them read-only (no checkout, no cancel, no Revolut order history).
  const isApple = snapshot.provider === "apple";
  // A plan granted by us (provider 'manual') has an end date and nothing to cancel.
  const isGranted = snapshot.provider === "manual";
  const nextUp = NEXT_UP[plan.id];
  // A plan that is no longer sold cannot be paid for again; its reader is
  // offered the plan on sale instead, and told so.
  const legacy = paid && !isSellable(plan.id);
  const rebuyLabel = PLANS[REBUY].label;
  const canChange = !isApple && status === "active";
  const price =
    plan.priceCents === 0
      ? t("free")
      : t("perMonth", {
          price: format.number(plan.priceCents / 100, {
            style: "currency",
            currency: plan.currency,
            maximumFractionDigits: 0,
          }),
        });

  const cancel = () =>
    startCancel(async () => {
      setCancelError(null);
      try {
        const res = await fetch("/api/billing/cancel", { method: "POST" });
        if (!res.ok) {
          setCancelError(t("cancelFailed", { status: res.status }));
          return;
        }
        setConfirming(false);
        setJustCanceled(true);
        router.refresh();
      } catch {
        setCancelError(t("cancelFailed", { status: 0 }));
      }
    });

  const cycleLine = !paid
    ? t("freeResets", { date: date(snapshot.cycleEnd) })
    : status === "canceled" || isGranted
      ? t("accessUntil", { date: date(snapshot.cycleEnd) })
      : status === "active" && snapshot.nextChargeAt
        ? t("renews", { date: date(snapshot.nextChargeAt) })
        : null;

  return (
    <div className="flex h-full flex-col gap-2">
      {/* What needs attention */}
      {checkout.error ? <Notice tone="red">{checkout.error}</Notice> : null}
      {paid && !isApple && status === "past_due" ? (
        <Notice
          tone="amber"
          title={t("pastDue.title")}
          action={
            <Button
              variant="primary"
              size="hero"
              disabled={checkout.busy != null}
              onClick={() => checkout.start(REBUY)}
            >
              {checkout.busy === REBUY
                ? t("opening")
                : legacy
                  ? t("subscribeTo", { plan: rebuyLabel })
                  : t("pastDue.action")}
            </Button>
          }
        >
          {legacy
            ? t("pastDue.textLegacy", { plan: plan.label, next: rebuyLabel })
            : t("pastDue.text", { plan: plan.label })}
        </Notice>
      ) : null}
      {paid && !isApple && status === "canceled" ? (
        <Notice
          tone={justCanceled ? "mint" : "neutral"}
          title={justCanceled ? t("canceled.done") : t("canceled.title")}
          action={
            <Button
              variant="secondary"
              size="hero"
              disabled={checkout.busy != null}
              onClick={() => checkout.start(REBUY)}
            >
              {checkout.busy === REBUY
                ? t("opening")
                : legacy
                  ? t("subscribeTo", { plan: rebuyLabel })
                  : t("canceled.action")}
            </Button>
          }
        >
          {legacy
            ? t("canceled.textLegacy", { plan: plan.label, date: date(snapshot.cycleEnd), next: rebuyLabel })
            : t("canceled.text", { plan: plan.label, date: date(snapshot.cycleEnd) })}
        </Notice>
      ) : null}

      {/* The plan */}
      <section className={clsx(surface.card, "flex flex-1 flex-col p-4 md:p-6")}>
        <div className="flex items-center justify-between gap-3">
          <h3 className={ACCOUNT_LABEL}>{t("currentPlan")}</h3>
          {paid ? (
            <Badge tone={STATUS_TONE[status]} dot={status === "active"}>{t(`status.${status}`)}</Badge>
          ) : null}
        </div>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="text-4xl leading-none tracking-tight text-[var(--color-fg-0)] md:text-5xl">{plan.label}</span>
          <span className="text-lg tabular-nums text-[var(--color-fg-2)]">{price}</span>
        </div>
        {cycleLine ? <p className="mt-2 text-sm text-[var(--color-fg-2)]">{cycleLine}</p> : null}

        <div className="mt-5 pb-5">
          <UsageMeter snapshot={snapshot} />
        </div>

        {canChange || more ? (
          <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] pt-4">
            {canChange && nextUp ? (
              <Button
                variant="primary"
                size="hero"
                disabled={checkout.busy != null}
                onClick={() => checkout.start(nextUp)}
              >
                {checkout.busy === nextUp ? t("opening") : t("upgradeTo", { plan: PLANS[nextUp].label })}
                <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
              </Button>
            ) : null}
            {more}
            {canChange && paid && !isGranted ? (
              <button
                type="button"
                onClick={() => { setCancelError(null); setConfirming(true); }}
                aria-haspopup="dialog"
                className="ms-auto rounded-full px-2 py-2 ui-label text-xs text-[var(--color-fg-3)] underline-offset-4 outline-none transition-colors hover:text-[var(--color-magenta)] hover:underline focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
              >
                {t("cancel")}
              </button>
            ) : null}
          </div>
        ) : null}
      </section>

      {isApple ? <Notice title={t("appleTitle")}>{t("apple")}</Notice> : null}

      <Dialog
        open={confirming}
        onClose={() => setConfirming(false)}
        tone="danger"
        size="md"
        title={t("cancelDialog.title", { plan: plan.label })}
        description={t("cancelDialog.text", { date: date(snapshot.cycleEnd) })}
        footer={
          <>
            <Button variant="danger" size="hero" onClick={cancel} disabled={cancelling}>
              {cancelling ? t("cancelling") : t("cancel")}
            </Button>
            <Button variant="primary" size="hero" data-autofocus onClick={() => setConfirming(false)} disabled={cancelling}>
              {t("cancelDialog.keep")}
            </Button>
          </>
        }
      >
        <ul className="list-disc space-y-1.5 ps-5 text-sm leading-relaxed text-[var(--color-fg-1)] marker:text-[var(--color-fg-3)]">
          <li>{t("cancelDialog.points.access", { date: date(snapshot.cycleEnd) })}</li>
          <li>{t("cancelDialog.points.card")}</li>
          <li>{t("cancelDialog.points.data")}</li>
        </ul>
        {cancelError ? <Notice tone="red" className="mt-4">{cancelError}</Notice> : null}
      </Dialog>
    </div>
  );
}

const STATUS_TONE: Record<"active" | "past_due" | "canceled", BadgeTone> = {
  active: "mint",
  past_due: "amber",
  canceled: "neutral",
};
