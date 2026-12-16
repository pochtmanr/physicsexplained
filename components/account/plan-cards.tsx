"use client";
import clsx from "clsx";
import { Check } from "@/components/ui/icons";
import { useFormatter, useTranslations } from "next-intl";
import { isSellable, PLANS, SELLABLE_PLANS, type PlanId } from "@/lib/billing/plans";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import surface from "@/components/sections/surface.module.css";
import type { PaidPlan } from "./use-checkout";

/** Smallest to largest, the plan that is no longer sold included. */
const ORDER: readonly PlanId[] = ["free", "starter", "pro"];

interface Props {
  currentPlan: PlanId;
  onSelect: (plan: PaidPlan) => void;
  busy?: PaidPlan | null;
  hideFree?: boolean;
}

/**
 * The plans side by side: Free and the plans on sale. One card is the
 * reader's own; the next one up, if it is on sale, is recommended and carries
 * the only filled button. A plan that is no longer sold is shown only to the
 * reader who has it.
 */
export function PlanCards({ currentPlan, onSelect, busy, hideFree }: Props) {
  const t = useTranslations("dashboard.plans");
  const format = useFormatter();
  const rank = ORDER.indexOf(currentPlan);
  const recommended = SELLABLE_PLANS.find((id) => ORDER.indexOf(id) > rank);
  const entries = ORDER.filter(
    (id) => !(hideFree && id === "free") && (id === "free" || isSellable(id) || id === currentPlan),
  ).map((id) => PLANS[id]);

  return (
    <ul
      className={clsx(
        "grid gap-2",
        entries.length === 2 && "sm:grid-cols-2",
        entries.length > 2 && "md:grid-cols-3",
      )}
    >
      {entries.map((p) => {
        const isCurrent = p.id === currentPlan;
        const isRecommended = p.id === recommended;
        const isUpgrade = ORDER.indexOf(p.id) > rank;
        const features =
          p.id === "free"
            ? [t("questions", { count: p.freeQuestions }), t("figures")]
            : isSellable(p.id)
              ? [t("allowance"), t("figures")]
              : [t("allowanceLarger"), t("figures"), t("notOffered")];
        return (
          <li
            key={p.id}
            aria-current={isCurrent ? "true" : undefined}
            className={clsx(
              surface.card,
              "flex flex-col p-4 md:p-5",
              isRecommended &&
                "!border-[var(--color-cyan)] shadow-[0_18px_44px_-22px_color-mix(in_srgb,var(--color-cyan)_45%,transparent)]",
            )}
          >
            <div className="flex min-h-6 items-center justify-between gap-2">
              <span className="ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                {p.label}
              </span>
              {isCurrent ? (
                <Badge tone="neutral">{t("current")}</Badge>
              ) : isRecommended ? (
                <Badge tone="cyan">{t("recommended")}</Badge>
              ) : null}
            </div>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="text-3xl tracking-tight tabular-nums text-[var(--color-fg-0)]">
                {format.number(p.priceCents / 100, {
                  style: "currency",
                  currency: p.currency,
                  maximumFractionDigits: 0,
                })}
              </span>
              <span className="text-sm text-[var(--color-fg-3)]">{t("perMonth")}</span>
            </div>
            <ul className="mt-4 flex-1 space-y-2">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm leading-snug text-[var(--color-fg-1)]">
                  <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-cyan)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {/* A subscriber on a plan that is no longer sold gets no one-click
                switch: it would replace the larger plan at once and it could
                not be bought back. */}
            {p.id !== "free" && !isCurrent && (currentPlan === "free" || isSellable(currentPlan)) ? (
              <Button
                variant={isRecommended ? "primary" : isUpgrade ? "secondary" : "ghost"}
                size="hero"
                disabled={busy != null}
                onClick={() => onSelect(p.id as PaidPlan)}
                className="mt-5 !w-full"
              >
                {busy === p.id
                  ? t("opening")
                  : isUpgrade
                    ? t("upgradeTo", { plan: p.label })
                    : t("switchTo", { plan: p.label })}
              </Button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
