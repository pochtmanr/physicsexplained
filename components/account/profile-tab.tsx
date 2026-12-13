"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, Check, Copy } from "lucide-react";
import { useFormatter, useTranslations } from "next-intl";
import { deleteAllChats, deleteAccount } from "@/app/actions/account";
import { SignOutButton } from "@/components/auth/sign-out-button";
import { Badge, type BadgeTone } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import type { BillingSnapshot } from "@/lib/billing/snapshot";
import surface from "@/components/sections/surface.module.css";
import { ACCOUNT_LABEL } from "./account-ui";
import { DeleteConfirm } from "./delete-confirm";
import { Notice } from "./notice";
import { UsageMeter } from "./usage-meter";

interface Props {
  user: { id: string; email: string | null; fullName: string | null; avatarUrl: string | null; provider: string; joinedAt: string | null };
  snapshot: BillingSnapshot | null;
}

const HAIRLINE = "border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

const STATUS_TONE: Record<BillingSnapshot["status"], BadgeTone> = {
  active: "mint",
  past_due: "amber",
  canceled: "neutral",
};

/**
 * The account page, in the order a reader needs it: who is signed in, what
 * plan they are on, the account's details, and last the things that delete.
 */
export function ProfileTab({ user, snapshot }: Props) {
  const [modal, setModal] = useState<"none" | "chats" | "account">("none");
  const [chatsDeleted, setChatsDeleted] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const t = useTranslations("dashboard.account");
  const tStatus = useTranslations("dashboard.billing.status");
  const format = useFormatter();
  const joined = user.joinedAt ? format.dateTime(new Date(user.joinedAt), { dateStyle: "long" }) : null;
  const provider = user.provider.slice(0, 1).toUpperCase() + user.provider.slice(1);
  const name = user.fullName ?? user.email ?? "—";

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(user.id);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the ID is on screen to select by hand */
    }
  };

  return (
    <div className="space-y-4">
      {/* 1. Who is signed in */}
      <header className={clsx(surface.card, "flex flex-wrap items-center gap-x-5 gap-y-4 p-4 md:p-5")}>
        {user.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={user.avatarUrl} alt="" width={64} height={64} referrerPolicy="no-referrer" className={clsx("size-16 shrink-0 rounded-full border object-cover", HAIRLINE)} />
        ) : (
          <div aria-hidden="true" className={clsx("flex size-16 shrink-0 items-center justify-center rounded-full border bg-[var(--color-surface-2)] font-mono text-xl text-[var(--color-fg-1)]", HAIRLINE)}>
            {name.slice(0, 1).toUpperCase()}
          </div>
        )}
        <div className="min-w-0 flex-1 basis-56">
          <div className="truncate text-xl tracking-tight text-[var(--color-fg-0)] md:text-2xl">{name}</div>
          {user.email && user.email !== name ? (
            <div dir="ltr" className="truncate text-sm text-[var(--color-fg-2)] rtl:text-right">{user.email}</div>
          ) : null}
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <Badge tone="neutral">{t("signedInWith", { provider })}</Badge>
            {joined ? (
              <span className="font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]">
                {t("memberSince", { date: joined })}
              </span>
            ) : null}
          </div>
        </div>
        <SignOutButton variant="ghost" size="hero" />
      </header>

      {/* 2. Plan and usage, with the one next step */}
      {snapshot ? (
        <section className={clsx(surface.tray, "p-4 md:p-5")}>
          <h3 className={ACCOUNT_LABEL}>{t("planTitle")}</h3>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <span className="text-2xl tracking-tight text-[var(--color-fg-0)]">{snapshot.plan.label}</span>
              {snapshot.plan.id !== "free" ? (
                <Badge tone={STATUS_TONE[snapshot.status]} dot={snapshot.status === "active"}>
                  {tStatus(snapshot.status)}
                </Badge>
              ) : null}
            </div>
            <Link
              href="/dashboard/billing"
              className={buttonVariants({
                variant: snapshot.plan.id === "free" ? "primary" : "ghost",
                size: "hero",
                className: "nav-link",
              })}
            >
              {snapshot.plan.id === "free" ? t("upgrade") : t("manage")}
              <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
            </Link>
          </div>
          <div className="mt-4">
            <UsageMeter snapshot={snapshot} />
          </div>
        </section>
      ) : null}

      {/* 3. Details */}
      <section className={clsx(surface.tray, "p-4 md:p-5")}>
        <h3 className={ACCOUNT_LABEL}>{t("details")}</h3>
        <dl className="mt-2">
          <Row label={t("userId")}>
            <span dir="ltr" className="min-w-0 truncate font-mono text-xs" title={user.id}>{user.id}</span>
            <Button
              variant="icon"
              size="icon"
              onClick={copyId}
              aria-label={copied ? t("copied") : t("copy")}
              title={copied ? t("copied") : t("copy")}
              className="shrink-0"
            >
              {copied ? (
                <Check size={14} aria-hidden="true" className="text-[var(--color-mint)]" />
              ) : (
                <Copy size={14} strokeWidth={1.6} aria-hidden="true" />
              )}
            </Button>
          </Row>
          <Row label={t("provider")}>{provider}</Row>
          <Row label={t("joined")} last>{joined ?? "—"}</Row>
        </dl>
        <span role="status" className="sr-only">{copied ? t("copied") : ""}</span>
      </section>

      {/* 4. What deletes */}
      <section
        className={clsx(
          surface.tray,
          "!border-[color-mix(in_srgb,var(--color-magenta)_40%,transparent)] p-4 md:p-5",
        )}
      >
        <h3 className={clsx(ACCOUNT_LABEL, "!text-[var(--color-magenta)]")}>{t("danger")}</h3>
        <p className="mt-1 text-sm text-[var(--color-fg-2)]">{t("dangerText")}</p>
        {chatsDeleted !== null ? (
          <Notice tone="mint" className="mt-4">
            {t("chatsDeleted", { count: chatsDeleted })}
          </Notice>
        ) : null}
        <div className="mt-3">
          <DangerRow title={t("deleteChats")} text={t("deleteChatsHint")}>
            <Button
              variant="danger"
              size="hero"
              onClick={() => setModal("chats")}
              aria-haspopup="dialog"
            >
              {t("deleteChats")}
            </Button>
          </DangerRow>
          <DangerRow title={t("deleteAccount")} text={t("deleteAccountHint")} last>
            <Button
              variant="danger-solid"
              size="hero"
              onClick={() => setModal("account")}
              aria-haspopup="dialog"
            >
              {t("deleteAccount")}
            </Button>
          </DangerRow>
        </div>
      </section>

      <DeleteConfirm
        open={modal === "chats"}
        onClose={() => setModal("none")}
        title={t("deleteChats")}
        description={t("deleteChatsText")}
        expected="delete chats"
        confirmLabel={t("deleteChats")}
        action={(text) => deleteAllChats(text)}
        onDone={(res) => {
          setChatsDeleted(res?.deleted ?? 0);
          router.refresh();
        }}
      />
      <DeleteConfirm
        open={modal === "account"}
        onClose={() => setModal("none")}
        title={t("deleteAccount")}
        description={t("deleteAccountText")}
        points={[t("deleteAccountPoints.plan"), t("deleteAccountPoints.data"), t("deleteAccountPoints.signIn")]}
        expected={user.email ?? ""}
        confirmLabel={t("deleteAccount")}
        action={(text) => deleteAccount(text)}
      />
    </div>
  );
}

function Row({ label, children, last }: { label: string; children: ReactNode; last?: boolean }) {
  return (
    <div className={clsx("flex min-h-12 items-center justify-between gap-4 py-2", !last && clsx("border-b", HAIRLINE))}>
      <dt className="shrink-0 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">{label}</dt>
      <dd className="flex min-w-0 items-center gap-2 text-end text-sm text-[var(--color-fg-1)]">{children}</dd>
    </div>
  );
}

/** One destructive action: what it is and what it costs, then its button. */
function DangerRow({ title, text, last, children }: { title: string; text: string; last?: boolean; children: ReactNode }) {
  return (
    <div className={clsx("flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4", !last && clsx("border-b", HAIRLINE), last && "pb-0")}>
      <div className="min-w-0 flex-1 basis-64">
        <div className="text-base text-[var(--color-fg-0)]">{title}</div>
        <p className="mt-0.5 max-w-[56ch] text-sm leading-relaxed text-[var(--color-fg-2)]">{text}</p>
      </div>
      <div className="w-full shrink-0 md:w-auto">{children}</div>
    </div>
  );
}
