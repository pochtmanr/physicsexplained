"use client";
import { useId, useRef, type KeyboardEvent } from "react";
import { useAccountDrawer } from "./account-drawer-context";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Dialog } from "@/components/ui/dialog";
import { chipClass } from "@/components/layout/chip-bar";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { ProfileTab } from "./profile-tab";
import { BillingTab } from "./billing-tab";

interface Props {
  user: { id: string; email: string | null; fullName: string | null; avatarUrl: string | null; provider: string; joined: string };
  snapshot: BillingSnapshot | null;
  orders: Array<{ id: string; plan: string; amount_cents: number; currency: string; state: string; created_at: string }>;
}

const TABS = ["profile", "billing"] as const;
const TAB_LABEL: Record<(typeof TABS)[number], string> = { profile: "Profile", billing: "Billing" };

export function AccountDrawer({ user, snapshot, orders }: Props) {
  const { open, tab, setTab, closeDrawer } = useAccountDrawer();
  const baseId = useId();
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  // Two tabs: either arrow key moves to the other one (same in LTR and RTL).
  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight" && e.key !== "Home" && e.key !== "End") return;
    e.preventDefault();
    const nextTab =
      e.key === "Home" ? TABS[0]
      : e.key === "End" ? TABS[TABS.length - 1]
      : tab === "profile" ? "billing" : "profile";
    setTab(nextTab);
    tabRefs.current[nextTab]?.focus();
  };

  return (
    <Dialog
      open={open}
      onClose={closeDrawer}
      title="Account"
      variant="sheet"
      size="lg"
      closeLabel="Close"
      footer={<SignOutButton />}
    >
      <div
        role="tablist"
        aria-label="Account"
        className="sticky top-0 z-10 -mx-1 mb-5 flex w-fit items-center gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] p-1.5"
      >
        {TABS.map((t) => (
          <button
            key={t}
            ref={(el) => { tabRefs.current[t] = el; }}
            type="button"
            role="tab"
            id={`${baseId}-tab-${t}`}
            aria-selected={tab === t}
            aria-controls={`${baseId}-panel`}
            tabIndex={tab === t ? 0 : -1}
            onClick={() => setTab(t)}
            onKeyDown={onTabKey}
            className={chipClass(tab === t)}
          >
            {TAB_LABEL[t]}
          </button>
        ))}
      </div>
      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${tab}`}
      >
        {tab === "profile" ? <ProfileTab user={user} snapshot={snapshot} /> : <BillingTab snapshot={snapshot} orders={orders} />}
      </div>
    </Dialog>
  );
}
