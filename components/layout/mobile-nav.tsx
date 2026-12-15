"use client";

import { useEffect, useRef } from "react";
import { clsx } from "clsx";
import {
  ArrowRight,
  BookOpen,
  Dumbbell,
  Gamepad2,
  GitBranch,
  LogIn,
  Moon,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ACCOUNT_LINKS, isActiveItem } from "@/components/app-shell/menu-items";
import type { NavAccountInfo } from "@/lib/auth/use-nav-session";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";
import type { NavLocation } from "@/lib/nav/tree";
import { applyTheme, useTheme } from "@/lib/theme";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { Logo } from "./logo";
import styles from "./nav.module.css";

const ROUND_BTN =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-fg-1)] " +
  "transition-colors duration-[var(--duration-fast)] ease-out hover:text-[var(--color-cyan)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

const SECTION_LABEL = clsx(styles.paneLabel, "mt-5");

/** How many recently read topics the sheet lists under "Next". */
const RECENT_SHOWN = 2;

interface Props {
  /** From `useNavSession`: undefined until known, null when signed out. */
  account: NavAccountInfo | null | undefined;
  open: boolean;
  onClose: () => void;
  recent: readonly NavLocation[];
  next: NavLocation | null;
}

/**
 * The menu for phones and small tablets (below 900px): a rounded sheet over
 * the page with one flat list. Every branch, module and topic lives on the
 * branches page, so the sheet links there instead of listing them.
 */
export function MobileSheet({ open, onClose, recent, next, account }: Props) {
  const t = useTranslations("common.nav");
  const tTheme = useTranslations("common.theme");
  const theme = useTheme();
  const pathname = usePathname() ?? "";

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  useFocusTrap(panelRef, open, closeRef);

  // Each opening starts at the top of the list.
  useEffect(() => {
    if (open) listRef.current?.scrollTo({ top: 0 });
  }, [open]);

  // Lock the page behind the sheet, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  // Widening past the sheet's breakpoint while it is open must not leave the
  // page scroll-locked behind a sheet that CSS has just hidden.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => wide.matches && onClose();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open, onClose]);

  const linkRow = clsx("nav-link", styles.row, "min-h-12");
  const arrow = (
    <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} className="shrink-0 rtl:-scale-x-100" />
  );

  /** A plain destination row: icon and label, marked when it is the page being read. */
  const place = (href: string, label: string, Icon: typeof User) => {
    const here = pathname === href || pathname.startsWith(`${href}/`);
    return (
      <Link
        href={href}
        onClick={onClose}
        className={linkRow}
        data-current={here || undefined}
        aria-current={here ? "page" : undefined}
      >
        <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
        <span className={styles.rowTitle}>{label}</span>
      </Link>
    );
  };

  return (
    // The sheet uses display:none when closed (not opacity:0) so iOS 26
    // Safari's Liquid Glass tinting cannot sample its background and paint the
    // bottom toolbar on every page. The entrance animation replays each time
    // `hidden` comes off.
    <div
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label={t("menu")}
      hidden={!open}
      className="pointer-events-auto fixed inset-0 z-50 bg-[var(--color-bg-0)]/80 pt-[max(0.5rem,env(safe-area-inset-top))] pr-[max(0.5rem,env(safe-area-inset-right))] pb-[max(0.5rem,env(safe-area-inset-bottom))] pl-[max(0.5rem,env(safe-area-inset-left))] backdrop-blur-sm min-[900px]:hidden"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={clsx(
          surface.shell,
          styles.sheet,
          "mx-auto flex h-full w-full max-w-[640px] flex-col overflow-hidden",
        )}
      >
        {/* Top bar: the logo and close. */}
        <div className="flex h-14 shrink-0 items-center justify-between gap-1 px-2">
          <Link
            href="/"
            onClick={onClose}
            aria-label={t("homeAriaLabel")}
            className="nav-link inline-flex items-center gap-1 ps-3 font-display text-base leading-none tracking-tight whitespace-nowrap"
          >
            <Logo className="h-4 w-auto" />
            <span>
              <span className="text-[var(--color-fg-0)]">Physics.</span>
              <span className="text-[var(--color-cyan)]">explained</span>
            </span>
          </Link>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t("closeMenu")} className={ROUND_BTN}>
            <X aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div ref={listRef} className={clsx(surface.tray, "mx-2 mb-2 min-h-0 flex-1 overflow-y-auto overscroll-contain p-2")}>
          <div className="flex flex-col gap-0.5">
            {/* One accent button: "Sign in" when signed out, Ask once in. */}
            <Link
              href={account === null ? "/sign-in" : "/ask"}
              onClick={onClose}
              className={buttonVariants({
                variant: "primary",
                size: "cta-row",
                className: "nav-link !rounded-full",
              })}
            >
              {account === null ? (
                <LogIn aria-hidden="true" size={16} strokeWidth={1.5} className="rtl:-scale-x-100" />
              ) : (
                <Sparkles aria-hidden="true" size={16} strokeWidth={1.5} />
              )}
              {account === null ? t("signIn") : t("ask")}
            </Link>

            {/* The reader's own area. */}
            {account ? (
              <>
                <div className={SECTION_LABEL}>{t("yourSpace")}</div>
                <div className="flex items-center gap-3 px-3 pb-2">
                  <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-3)] font-mono text-xs text-[var(--color-fg-0)]">
                    {account.avatarUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={account.avatarUrl} alt="" width={36} height={36} referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                    ) : (
                      (account.name || "?").slice(0, 1).toUpperCase()
                    )}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-sm text-[var(--color-fg-0)]">{account.name}</span>
                    {account.email && account.email !== account.name ? (
                      <span dir="ltr" className="block truncate font-mono text-[11px] text-[var(--color-fg-3)] rtl:text-right">
                        {account.email}
                      </span>
                    ) : null}
                  </span>
                </div>
                {ACCOUNT_LINKS.map(({ item, navKey }) => {
                  const Icon = item.icon;
                  const here = isActiveItem(item, pathname);
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      onClick={onClose}
                      className={linkRow}
                      data-current={here || undefined}
                      aria-current={here ? "page" : undefined}
                    >
                      <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                      <span className={styles.rowTitle}>{t(navKey)}</span>
                    </Link>
                  );
                })}
              </>
            ) : null}

            {recent.length > 0 || next ? (
              <>
                <div className={SECTION_LABEL}>{t("continueReading")}</div>
                {next ? (
                  <Link href={next.topic.href} onClick={onClose} className={linkRow} data-active="true">
                    <span className={styles.rowIndex}>{t("next")}</span>
                    <span className={styles.rowTitle}>{next.topic.title}</span>
                    {arrow}
                  </Link>
                ) : null}
                {recent.slice(0, RECENT_SHOWN).map((r) => (
                  <Link key={r.topic.href} href={r.topic.href} onClick={onClose} className={linkRow}>
                    <span className={styles.rowTitle}>{r.topic.title}</span>
                    <span className={styles.rowMeta}>{r.branch.eyebrow}</span>
                  </Link>
                ))}
              </>
            ) : null}

            <div className={SECTION_LABEL}>{t("explore")}</div>
            {place("/branches", t("branches"), GitBranch)}
            {place("/physicists", t("physicists"), User)}
            {place("/dictionary", t("dictionary"), BookOpen)}
            {place("/train", t("problems"), Dumbbell)}
            {place("/play", t("play"), Gamepad2)}

            <div className={SECTION_LABEL}>{tTheme("initial")}</div>
            <div className="grid grid-cols-2 gap-2 px-1 pb-2">
              {(
                [
                  { value: "light", label: tTheme("light"), Icon: Sun },
                  { value: "dark", label: tTheme("dark"), Icon: Moon },
                ] as const
              ).map(({ value, label, Icon }) => (
                <button
                  key={value}
                  type="button"
                  aria-pressed={theme === value}
                  onClick={() => applyTheme(value)}
                  className={clsx(styles.chip, "min-h-11 justify-center")}
                >
                  <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
