"use client";
import clsx from "clsx";
import { Check } from "lucide-react";
import { PLANS, type PlanId } from "@/lib/billing/plans";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import surface from "@/components/sections/surface.module.css";

interface Props {
  currentPlan: PlanId;
  onSelect: (plan: "starter" | "pro") => void;
  busy?: "starter" | "pro" | null;
  hideFree?: boolean;
}

export function PlanCards({ currentPlan, onSelect, busy, hideFree }: Props) {
  const entries = Object.values(PLANS).filter((p) => !(hideFree && p.id === "free"));
  return (
    <ul className={clsx("grid gap-2", entries.length === 2 ? "sm:grid-cols-2" : "md:grid-cols-3")}>
      {entries.map((p) => {
        const isCurrent = p.id === currentPlan;
        const price = p.priceCents === 0 ? "$0" : `$${(p.priceCents / 100).toFixed(0)}`;
        // The blurb is a " · "-separated list: show it as features.
        const features = p.blurb.split(" · ").filter(Boolean);
        return (
          <li
            key={p.id}
            aria-current={isCurrent ? "true" : undefined}
            className={clsx(
              surface.card,
              "flex flex-col p-4",
              isCurrent &&
                "!border-[var(--color-cyan)] shadow-[0_18px_44px_-22px_color-mix(in_srgb,var(--color-cyan)_45%,transparent)]",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
                {p.label}
              </span>
              {isCurrent ? <Badge tone="cyan" dot>Current</Badge> : null}
            </div>
            <div className="mt-3 flex items-baseline gap-1">
              <span className="text-3xl tracking-tight tabular-nums text-[var(--color-fg-0)]">{price}</span>
              {p.priceCents > 0 ? <span className="text-sm text-[var(--color-fg-3)]">/mo</span> : null}
            </div>
            <ul className="mt-3 flex-1 space-y-1.5">
              {features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm leading-snug text-[var(--color-fg-1)]">
                  <Check size={14} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-cyan)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            {p.id !== "free" ? (
              <Button
                variant={isCurrent ? "ghost" : "secondary"}
                size="sm"
                disabled={isCurrent || busy === p.id}
                onClick={() => onSelect(p.id as "starter" | "pro")}
                className="mt-4 w-full"
              >
                {isCurrent ? "Current" : busy === p.id ? "Opening…" : currentPlan === "pro" ? "Downgrade" : "Upgrade"}
              </Button>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
