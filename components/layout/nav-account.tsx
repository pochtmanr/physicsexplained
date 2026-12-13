"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { clsx } from "clsx";
import { CreditCard, LogIn, UserRound } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { signOut } from "@/app/actions/auth";
import { buttonVariants } from "@/components/ui/button";
import styles from "./nav.module.css";

interface Account {
  name: string;
  email: string | null;
  avatarUrl: string | null;
}

// @supabase/ssr keeps the session in cookies named `sb-<project>-auth-token`
// (possibly chunked). No such cookie means signed out, with nothing to load.
const hasSessionCookie = () => /(?:^|;\s*)sb-[^=;]+-auth-token/.test(document.cookie);

/**
 * Sign-in link, or the reader's avatar with a small account menu.
 *
 * The session is read in the browser, not on the server: the layout this sits
 * in is statically generated, and reading cookies there would make every page
 * dynamic. The Supabase client is only downloaded when a session cookie exists.
 */
export function NavAccount({
  open,
  onOpenChange: setOpen,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const t = useTranslations("common.nav");
  const pathname = usePathname();
  // undefined: not known yet. null: signed out.
  const [account, setAccount] = useState<Account | null | undefined>(undefined);
  const [signingOut, startSignOut] = useTransition();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [hasCookie, setHasCookie] = useState<boolean | undefined>(undefined);

  // Re-checked on navigation, so signing in is picked up without a reload.
  useEffect(() => {
    setHasCookie(hasSessionCookie());
  }, [pathname]);

  useEffect(() => {
    if (hasCookie === undefined) return;
    if (!hasCookie) {
      setAccount(null);
      return;
    }
    let cancelled = false;
    let unsubscribe: (() => void) | undefined;

    import("@/lib/supabase-browser")
      .then(({ createClient }) => {
        if (cancelled) return;
        const supabase = createClient();
        const apply = (
          user:
            | { email?: string; user_metadata?: Record<string, unknown> }
            | null
            | undefined,
        ) => {
          if (cancelled) return;
          if (!user) return setAccount(null);
          const meta = user.user_metadata ?? {};
          const fullName = typeof meta.full_name === "string" ? meta.full_name : null;
          setAccount({
            name: fullName ?? user.email ?? "",
            email: user.email ?? null,
            avatarUrl: typeof meta.avatar_url === "string" ? meta.avatar_url : null,
          });
        };
        supabase.auth.getSession().then(({ data }) => apply(data.session?.user));
        const { data } = supabase.auth.onAuthStateChange((_event, session) =>
          apply(session?.user),
        );
        unsubscribe = () => data.subscription.unsubscribe();
      })
      .catch(() => {
        // Client unavailable (missing env, blocked script): show the sign-in link.
        if (!cancelled) setAccount(null);
      });

    return () => {
      cancelled = true;
      unsubscribe?.();
    };
  }, [hasCookie]);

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

  if (account === null) {
    return (
      <Link
        href="/sign-in"
        aria-label={t("signIn")}
        title={t("signIn")}
        className={clsx("nav-link", styles.link, "w-8 justify-center !px-0")}
      >
        <LogIn aria-hidden="true" size={14} strokeWidth={1.5} className="rtl:-scale-x-100" />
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
          <img src={account.avatarUrl} alt="" width={32} height={32} className="h-full w-full object-cover" />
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
          <Link href="/account" onClick={() => setOpen(false)} className={clsx("nav-link", styles.row)}>
            <UserRound aria-hidden="true" size={14} strokeWidth={1.5} />
            <span className={styles.rowTitle}>{t("account")}</span>
          </Link>
          <Link href="/billing" onClick={() => setOpen(false)} className={clsx("nav-link", styles.row)}>
            <CreditCard aria-hidden="true" size={14} strokeWidth={1.5} />
            <span className={styles.rowTitle}>{t("billing")}</span>
          </Link>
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
                    setHasCookie(hasSessionCookie());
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
