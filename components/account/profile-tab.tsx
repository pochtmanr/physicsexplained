"use client";
import { useState } from "react";
import clsx from "clsx";
import { ArrowRight } from "lucide-react";
import { DeleteConfirm } from "./delete-confirm";
import { Button } from "@/components/ui/button";
import { UsageMeter } from "./usage-meter";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import { useFormatter, useTranslations } from "next-intl";
import { deleteAllChats, deleteAccount } from "@/app/actions/account";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import surface from "@/components/sections/surface.module.css";
import { ACCOUNT_LABEL } from "./account-ui";

interface Props {
  user: { id: string; email: string | null; fullName: string | null; avatarUrl: string | null; provider: string; joinedAt: string | null };
  snapshot: BillingSnapshot | null;
}

const HAIRLINE = "border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

export function ProfileTab({ user, snapshot }: Props) {
  const [modal, setModal] = useState<"none" | "chats" | "account">("none");
  const t = useTranslations("dashboard.account");
  const format = useFormatter();
  const joined = user.joinedAt ? format.dateTime(new Date(user.joinedAt), { dateStyle: "medium" }) : "—";

  return (
    <div className="space-y-4">
      <header className={clsx(surface.card, "flex items-center gap-4 p-4")}>
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" width={48} height={48} referrerPolicy="no-referrer" className={clsx("shrink-0 rounded-full border", HAIRLINE)} />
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
            <h3 className={ACCOUNT_LABEL}>{t("usage")}</h3>
            <div className="text-sm text-[var(--color-fg-3)]">
              {t("plan")} <span className="text-[var(--color-fg-0)]">{snapshot.plan.label}</span>
            </div>
          </div>
          <UsageMeter snapshot={snapshot} />
          {snapshot.plan.id === "free" && (
            <Link
              href="/dashboard/billing"
              className={buttonVariants({ variant: "primary", size: "cta", className: "nav-link mt-4 w-full" })}
            >
              {t("upgrade")}
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          )}
          {snapshot.plan.id !== "free" && (
            <Link
              href="/dashboard/billing"
              className={buttonVariants({ variant: "secondary", size: "sm", className: "nav-link mt-4 w-full" })}
            >
              {t("manage")}
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          )}
        </section>
      )}

      <section className={clsx(surface.tray, "p-4")}>
        <h3 className={ACCOUNT_LABEL}>{t("info")}</h3>
        <dl className="mt-2">
          <Row label={t("userId")} value={user.id} mono />
          <Row label={t("provider")} value={user.provider} />
          <Row label={t("joined")} value={joined} last />
        </dl>
      </section>

      <section className={clsx(surface.tray, "flex flex-wrap items-center justify-between gap-3 p-4")}>
        <div>
          <h3 className={ACCOUNT_LABEL}>{t("session")}</h3>
          <p className="mt-1 text-sm text-[var(--color-fg-2)]">{t("sessionText")}</p>
        </div>
        <SignOutButton />
      </section>

      <h3 className={clsx(ACCOUNT_LABEL, "px-1 pt-3 !text-[var(--color-magenta)]")}>{t("danger")}</h3>
      <section className="grid gap-2 sm:grid-cols-2">
        <Button
          variant="danger"
          size="sm"
          onClick={() => setModal("chats")}
          aria-expanded={modal === "chats"}
          className="w-full"
        >
          {t("deleteChats")}
        </Button>
        <Button
          variant="danger-solid"
          size="sm"
          onClick={() => setModal("account")}
          aria-expanded={modal === "account"}
          className="w-full"
        >
          {t("deleteAccount")}
        </Button>
      </section>

      <DeleteConfirm
        open={modal === "chats"}
        onClose={() => setModal("none")}
        title={t("deleteChats")}
        description={t("deleteChatsText")}
        expected="delete chats"
        action={async (t) => deleteAllChats(t)}
      />
      <DeleteConfirm
        open={modal === "account"}
        onClose={() => setModal("none")}
        title={t("deleteAccount")}
        description={t("deleteAccountText")}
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
