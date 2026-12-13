"use client";

import { useEffect, useRef, useTransition } from "react";
import { clsx } from "clsx";
import { LogIn } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { signOut } from "@/app/actions/auth";
import { ACCOUNT_LINKS } from "@/components/app-shell/menu-items";
import { buttonVariants } from "@/components/ui/button";
import type { NavAccountInfo } from "@/lib/auth/use-nav-session";
import styles from "./nav.module.css";

/**
 * A "Sign in" button, or the reader's avatar with a menu into their dashboard.
 */
export function NavAccount({
  open,
  onOpenChange: setOpen,
  account,
  recheck,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** From `useNavSession`: undefined until known, null when signed out. */
  account: NavAccountInfo | null | undefined;
  recheck: () => void;
}) {
  const t = useTranslations("common.nav");
  const pathname = usePathname();
  const [signingOut, startSignOut] = useTransition();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname, setOpen]);

  useEffect(() => {
    if (!open) return;
    const onOutside = (e: Event) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("focusin", onOutside);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("focusin", onOutside);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, setOpen]);

  // Same footprint in all three states, so the pill never shifts.
  if (account === undefined) {
    return <div aria-hidden="true" className="h-8 w-8 shrink-0" />;
  }

  // Signed out, this is the navbar's one accent button (Ask is behind it).
  if (account === null) {
    return (
      <Link
        href="/sign-in"
        className={buttonVariants({ variant: "primary", size: "sm", className: "nav-link !rounded-full" })}
      >
        <LogIn aria-hidden="true" size={14} strokeWidth={1.5} className="rtl:-scale-x-100" />
        <span>{t("signIn")}</span>
      </Link>
    );
  }

  const initial = (account.name || "?").slice(0, 1).toUpperCase();

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        ref={buttonRef}
        type="button"
        aria-label={t("openAccount")}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-3)] font-mono text-xs text-[var(--color-fg-0)] transition-colors duration-[var(--duration-fast)] hover:border-[var(--color-cyan-dim)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
      >
        {account.avatarUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={account.avatarUrl} alt="" width={32} height={32} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
        ) : (
          initial
        )}
      </button>

      {open ? (
        <div className={styles.popover}>
          <div className="px-3 pt-2 pb-2.5">
            <div className="truncate text-sm text-[var(--color-fg-0)]">{account.name}</div>
            {account.email && account.email !== account.name ? (
              <div dir="ltr" className="truncate font-mono text-[11px] text-[var(--color-fg-3)] rtl:text-right">
                {account.email}
              </div>
            ) : null}
          </div>
          {ACCOUNT_LINKS.map(({ item, navKey }) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setOpen(false)}
                className={clsx("nav-link", styles.row)}
              >
                <Icon aria-hidden="true" size={14} strokeWidth={1.5} />
                <span className={styles.rowTitle}>{t(navKey)}</span>
              </Link>
            );
          })}
          <div className="px-1.5 pt-2 pb-1.5">
            <button
              type="button"
              disabled={signingOut}
              className={buttonVariants({ variant: "danger", size: "sm", className: "w-full !rounded-full" })}
              onClick={() =>
                startSignOut(async () => {
                  try {
                    await signOut();
                  } finally {
                    // The action clears the cookie and sends the reader home;
                    // if they were already there, nothing else re-checks it.
                    setOpen(false);
                    recheck();
                  }
                })
              }
            >
              {signingOut ? t("signingOut") : t("signOut")}
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
