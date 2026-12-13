"use client";
import { useState } from "react";
import { useParams } from "next/navigation";
import clsx from "clsx";
import { PlanCards } from "./plan-cards";
import { ErrorTile } from "./account-ui";
import { Dialog } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { openRevolutCheckout } from "@/lib/billing/revolut-client";
import type { PlanId } from "@/lib/billing/plans";

interface Props {
  open: boolean;
  onClose: () => void;
  reason: "free_quota_exhausted" | "tokens_exhausted" | "past_due";
  currentPlan: PlanId;
}

const TITLES: Record<Props["reason"], string> = {
  free_quota_exhausted: "You've used your 3 free questions this month",
  tokens_exhausted:     "You've used your monthly allowance",
  past_due:             "Your last payment didn't go through",
};

export function UpgradeModal({ open, onClose, reason, currentPlan }: Props) {
  const [busy, setBusy] = useState<"starter" | "pro" | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const params = useParams<{ locale?: string }>();
  const locale = params?.locale ?? "en";
  if (!open) return null;

  const checkout = async (plan: "starter" | "pro") => {
    setBusy(plan); setErr(null);
    try {
      const res = await fetch("/api/billing/checkout", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan }),
      });
      if (!res.ok) {
        const { message } = await res.json().catch(() => ({ message: `HTTP ${res.status}` }));
        setErr(typeof message === "string" ? message : "Checkout failed");
        setBusy(null);
        return;
      }
      const { publicId, orderId } = (await res.json()) as { publicId: string; orderId: string };
      await openRevolutCheckout({
        publicId,
        onSuccess: () => {
          window.location.href = `/${locale}/billing/thank-you?order=${encodeURIComponent(orderId)}`;
        },
        onError: (e) => { setErr((e as Error)?.message ?? "Payment error"); setBusy(null); },
        onCancel: () => setBusy(null),
      });
    } catch (e) {
      setErr((e as Error).message);
      setBusy(null);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={TITLES[reason]}
      description={
        reason === "past_due"
          ? "Update your payment to resume where you left off."
          : "Pick a plan to keep going."
      }
      size="lg"
      tone={reason === "past_due" ? "danger" : "default"}
      footer={
        <Button variant="ghost" size="sm" onClick={onClose}>
          Not now
        </Button>
      }
    >
      <div className="space-y-3">
        <div className={clsx(surface.tray, "p-2 md:p-3")}>
          <PlanCards currentPlan={currentPlan} onSelect={checkout} busy={busy} hideFree />
        </div>
        {err && <ErrorTile>{err}</ErrorTile>}
      </div>
    </Dialog>
  );
}
