"use client";
import { useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { DeleteConfirm } from "./delete-confirm";
import { Button } from "@/components/ui/button";
import { UsageMeter } from "./usage-meter";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { deleteAllChats, deleteAccount } from "@/app/actions/account";
import { useAccountDrawer } from "./account-drawer-context";
import surface from "@/components/sections/surface.module.css";
import { ACCOUNT_LABEL } from "./account-ui";

interface Props {
  user: { id: string; email: string | null; fullName: string | null; avatarUrl: string | null; provider: string; joined: string };
  snapshot: BillingSnapshot | null;
}

const HAIRLINE = "border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

export function ProfileTab({ user, snapshot }: Props) {
  const [modal, setModal] = useState<"none" | "chats" | "account">("none");
  const { setTab } = useAccountDrawer();

  return (
    <div className="space-y-4">
      <header className={clsx(surface.card, "flex items-center gap-4 p-4")}>
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" width={48} height={48} className={clsx("shrink-0 rounded-full border", HAIRLINE)} />
        ) : (
          <div className={clsx("flex h-12 w-12 shrink-0 items-center justify-center rounded-full border bg-[var(--color-surface-2)] font-mono text-sm text-[var(--color-fg-1)]", HAIRLINE)}>
            {(user.fullName ?? user.email ?? "?").slice(0, 1).toUpperCase()}
          </div>
        )}
        <div className="min-w-0">
          <div className="truncate text-lg text-[var(--color-fg-0)]">{user.fullName ?? user.email ?? "—"}</div>
          <div className="truncate text-sm text-[var(--color-fg-3)]">{user.email ?? ""}</div>
        </div>
      </header>

      {snapshot && (
        <section className={clsx(surface.tray, "p-4")}>
          <div className="mb-3 flex items-baseline justify-between gap-3">
            <h3 className={ACCOUNT_LABEL}>Usage</h3>
            <div className="text-sm text-[var(--color-fg-3)]">
              Plan: <span className="text-[var(--color-fg-0)]">{snapshot.plan.label}</span>
            </div>
          </div>
          <UsageMeter snapshot={snapshot} />
          {snapshot.plan.id === "free" && (
            <Button
              variant="primary"
              size="cta"
              onClick={() => setTab("billing")}
              className="mt-4 w-full"
            >
              Upgrade plan
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </Button>
          )}
          {snapshot.plan.id !== "free" && (
            <Button
              variant="secondary"
              size="sm"
              onClick={() => setTab("billing")}
              className="mt-4 w-full"
            >
              Manage subscription
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </Button>
          )}
        </section>
      )}

      <section className={clsx(surface.tray, "p-4")}>
        <h3 className={ACCOUNT_LABEL}>Info</h3>
        <dl className="mt-2">
          <Row label="User ID" value={user.id} mono />
          <Row label="Provider" value={user.provider} />
          <Row label="Joined" value={user.joined} last />
        </dl>
      </section>

      <section className="grid gap-2 pt-2 sm:grid-cols-2">
        <Button
          variant="danger"
          size="sm"
          onClick={() => setModal("chats")}
          aria-expanded={modal === "chats"}
          className="w-full"
        >
          Delete all chats
        </Button>
        <Button
          variant="danger-solid"
          size="sm"
          onClick={() => setModal("account")}
          aria-expanded={modal === "account"}
          className="w-full"
        >
          Delete account
        </Button>
      </section>

      <DeleteConfirm
        open={modal === "chats"}
        onClose={() => setModal("none")}
        title="Delete all chats"
        description="This permanently removes every conversation and message. This cannot be undone."
        expected="delete chats"
        action={async (t) => deleteAllChats(t)}
      />
      <DeleteConfirm
        open={modal === "account"}
        onClose={() => setModal("none")}
        title="Delete account"
        description="This cancels your subscription, deletes all chats and data, and removes your account. This cannot be undone."
        expected={user.email ?? ""}
        action={async (t) => deleteAccount(t)}
      />
    </div>
  );
}

function Row({ label, value, mono, last }: { label: string; value: string; mono?: boolean; last?: boolean }) {
  return (
    <div className={clsx("flex items-center justify-between gap-3 py-2.5", !last && clsx("border-b", HAIRLINE))}>
      <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">{label}</dt>
      <dd className={clsx("min-w-0 truncate text-end text-sm text-[var(--color-fg-1)]", mono && "font-mono text-xs")} title={value}>
        {value}
      </dd>
    </div>
  );
}
