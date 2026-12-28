"use client";
import { useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import clsx from "clsx";
import { ArrowRight, Check, Copy, Trash2 } from "@/components/ui/icons";
import { useFormatter, useTranslations } from "next-intl";
import { deleteAllChats, deleteAccount } from "@/app/actions/account";
import { DashSection } from "@/components/dashboard/dash-page";
import { Button, buttonVariants } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import { keepsBillingAtApple, type BillingSnapshot } from "@/lib/billing/snapshot";
import type { Survey } from "@/lib/profile/survey";
import surface from "@/components/sections/surface.module.css";
import { AboutYou } from "./about-you";
import { DeleteConfirm } from "./delete-confirm";
import { Notice } from "./notice";
import { HAIRLINE, SettingRow, SiteSettings } from "./site-settings";
import { Subscription } from "./subscription";
import { useCheckout } from "./use-checkout";

interface Props {
  user: { id: string; email: string | null; provider: string; joinedAt: string | null };
  snapshot: BillingSnapshot | null;
  /** The optional profile answers, and the branches they can name. */
  survey: Survey;
  branches: readonly string[];
}

const CARD = clsx(surface.card, "h-full px-4 py-1 md:px-5 md:py-2");

/**
 * The account page under the reader's card: subscription and settings, then
 * the account's details and the things that delete. Two columns from xl, as
 * on the dashboard.
 */
export function ProfileTab({ user, snapshot, survey, branches }: Props) {
  const [modal, setModal] = useState<"none" | "chats" | "account">("none");
  const [chatsDeleted, setChatsDeleted] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const checkout = useCheckout();
  const router = useRouter();
  const t = useTranslations("dashboard.account");
  const tBilling = useTranslations("dashboard.billing");
  const format = useFormatter();
  const joined = user.joinedAt ? format.dateTime(new Date(user.joinedAt), { dateStyle: "long" }) : null;
  const provider = user.provider.slice(0, 1).toUpperCase() + user.provider.slice(1);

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
    <div className="grid grid-cols-1 gap-2 md:gap-4 xl:grid-cols-2">
      <DashSection title={t("subscription")}>
        {snapshot ? (
          <Subscription
            snapshot={snapshot}
            checkout={checkout}
            more={
              <Link
                href="/dashboard/billing"
                className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link" })}
              >
                {t("plans")}
                <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
              </Link>
            }
          />
        ) : (
          <Notice>{tBilling("noData")}</Notice>
        )}
      </DashSection>

      <DashSection title={t("settings")}>
        <div className={CARD}>
          <SiteSettings />
        </div>
      </DashSection>

      <DashSection title={t("details")}>
        <dl className={CARD}>
          <SettingRow label={t("email")}>
            <span dir="ltr" className="min-w-0 truncate">{user.email ?? "—"}</span>
          </SettingRow>
          <SettingRow label={t("provider")}>{provider}</SettingRow>
          <SettingRow label={t("joined")}>{joined ?? "—"}</SettingRow>
          <SettingRow label={t("userId")} last>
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
                <Copy size={14} aria-hidden="true" />
              )}
            </Button>
          </SettingRow>
        </dl>
        <span role="status" className="sr-only">{copied ? t("copied") : ""}</span>
        <p className="px-2 pt-3">
          <Link href="/support?category=account#contact" className="nav-link text-sm text-[var(--color-fg-2)] underline decoration-[color-mix(in_srgb,var(--color-fg-2)_40%,transparent)] underline-offset-4 transition-colors hover:text-[var(--color-cyan)]">
            {t("support")}
          </Link>
        </p>
      </DashSection>

      <AboutYou survey={survey} branches={branches} />

      <DashSection title={<span className="text-[var(--color-magenta)]">{t("danger")}</span>}>
        <div className={clsx(CARD, "!border-[color-mix(in_srgb,var(--color-magenta)_40%,transparent)]")}>
          <p className="pt-3 text-sm text-[var(--color-fg-2)]">{t("dangerText")}</p>
          {chatsDeleted !== null ? (
            <Notice tone="mint" className="mt-3">
              {t("chatsDeleted", { count: chatsDeleted })}
            </Notice>
          ) : null}
          <DangerRow title={t("deleteChats")} text={t("deleteChatsHint")}>
            <Button variant="danger" size="hero" onClick={() => setModal("chats")} aria-haspopup="dialog">
              {t("deleteChats")}
            </Button>
          </DangerRow>
          <DangerRow title={t("deleteAccount")} text={t("deleteAccountHint")} last>
            <Button variant="black" size="hero" onClick={() => setModal("account")} aria-haspopup="dialog">
              <Trash2 size={14} aria-hidden="true" />
              {t("deleteAccount")}
            </Button>
          </DangerRow>
        </div>
      </DashSection>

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
        points={[
          // An App Store subscription outlives the account: say so here, since
          // the delete ends in a redirect and nothing can be shown after it.
          t(keepsBillingAtApple(snapshot) ? "deleteAccountPoints.applePlan" : "deleteAccountPoints.plan"),
          t("deleteAccountPoints.data"),
          t("deleteAccountPoints.signIn"),
        ]}
        expected={user.email ?? ""}
        confirmLabel={t("deleteAccount")}
        action={(text) => deleteAccount(text)}
      />
    </div>
  );
}

/** One destructive action: what it is and what it costs, then its button. */
function DangerRow({ title, text, last, children }: { title: string; text: string; last?: boolean; children: ReactNode }) {
  return (
    <div className={clsx("flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-4", !last && clsx("border-b", HAIRLINE), last && "pb-3")}>
      <div className="min-w-0 flex-1 basis-64">
        <div className="text-base text-[var(--color-fg-0)]">{title}</div>
        <p className="mt-0.5 max-w-[56ch] text-sm leading-relaxed text-[var(--color-fg-2)]">{text}</p>
      </div>
      <div className="w-full shrink-0 md:w-auto">{children}</div>
    </div>
  );
}
