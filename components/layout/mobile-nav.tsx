"use client";

import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  ChevronRight,
  Dumbbell,
  Gamepad2,
  GitBranch,
  LogIn,
  Moon,
  Search,
  Sparkles,
  Sun,
  User,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ACCOUNT_LINKS } from "@/components/app-shell/menu-items";
import type { NavAccountInfo } from "@/lib/auth/use-nav-session";
import { useFocusTrap } from "@/lib/hooks/use-focus-trap";
import type { NavBranch, NavLocation } from "@/lib/nav/tree";
import { applyTheme, useTheme } from "@/lib/theme";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { Logo } from "./logo";
import styles from "./nav.module.css";

/** One step of the drill-down. The stack always starts at "root". */
type Level =
  | { kind: "root" }
  | { kind: "branch"; branch: string }
  | { kind: "module"; branch: string; module: string };

const levelKey = (level: Level) =>
  [level.kind, "branch" in level ? level.branch : "", "module" in level ? level.module : ""].join("/");

const pad = (n: number) => String(n).padStart(2, "0");

const ROUND_BTN =
  "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[var(--color-fg-1)] " +
  "transition-colors duration-[var(--duration-fast)] ease-out hover:text-[var(--color-cyan)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]";

const SECTION_LABEL = clsx(styles.paneLabel, "mt-5");

interface Props {
  /** From `useNavSession`: undefined until known, null when signed out. */
  account: NavAccountInfo | null | undefined;
  open: boolean;
  onClose: () => void;
  tree: readonly NavBranch[];
  location: NavLocation | null;
  recent: readonly NavLocation[];
  next: NavLocation | null;
}

/**
 * The menu for phones and small tablets (below 900px): a rounded sheet over
 * the page that drills down one level at a time, branch → module → topics,
 * with a back step at each level.
 */
export function MobileSheet({ open, onClose, tree, location, recent, next, account }: Props) {
  const t = useTranslations("common.nav");
  const tBranches = useTranslations("home.branches");
  const tSearch = useTranslations("common.search");
  const tTheme = useTranslations("common.theme");
  const theme = useTheme();

  const [stack, setStack] = useState<Level[]>([{ kind: "root" }]);
  const [dir, setDir] = useState<"forward" | "back">("forward");

  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const levelRef = useRef<HTMLDivElement>(null);

  useFocusTrap(panelRef, open, closeRef);

  const level = stack[stack.length - 1];

  // Each opening starts where the reader is: on a topic page, at its module.
  useEffect(() => {
    if (!open) return;
    setDir("forward");
    setStack(
      location
        ? [
            { kind: "root" },
            { kind: "branch", branch: location.branch.slug },
            { kind: "module", branch: location.branch.slug, module: location.module.slug },
          ]
        : [{ kind: "root" }],
    );
    // Only when it opens; navigation while open closes it anyway.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  // Lock the page behind the sheet, and let Escape step back, then close.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (stack.length > 1) back();
      else onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, stack.length, onClose]);

  // Widening past the sheet's breakpoint while it is open must not leave the
  // page scroll-locked behind a sheet that CSS has just hidden.
  useEffect(() => {
    if (!open) return;
    const wide = window.matchMedia("(min-width: 900px)");
    const onChange = () => wide.matches && onClose();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, [open, onClose]);

  // The row that was pressed is gone after a step, so move focus into the
  // new level instead of letting it fall back to the page.
  const stepped = useRef(false);
  useEffect(() => {
    if (!stepped.current) return;
    stepped.current = false;
    levelRef.current?.scrollTo({ top: 0 });
    levelRef.current?.querySelector<HTMLElement>("a[href], button")?.focus();
  }, [stack]);

  const push = (next: Level) => {
    stepped.current = true;
    setDir("forward");
    setStack((s) => [...s, next]);
  };
  function back() {
    stepped.current = true;
    setDir("back");
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }

  const openSearch = () => {
    onClose();
    // Wait for the sheet to close and hand focus back before the search
    // dialog takes it.
    setTimeout(() => {
      document.dispatchEvent(
        new KeyboardEvent("keydown", { key: "k", metaKey: true, bubbles: true }),
      );
    }, 120);
  };

  const branch = "branch" in level ? tree.find((b) => b.slug === level.branch) : undefined;
  const mod = level.kind === "module" ? branch?.modules.find((m) => m.slug === level.module) : undefined;

  const title =
    level.kind === "branch" ? branch?.title : level.kind === "module" ? mod?.title : null;

  const row = clsx(styles.row, "min-h-12");
  const linkRow = clsx("nav-link", row);
  const chevron = (
    <ChevronRight aria-hidden="true" size={16} strokeWidth={1.5} className="shrink-0 text-[var(--color-fg-3)] rtl:-scale-x-100" />
  );
  const arrow = (
    <ArrowRight aria-hidden="true" size={14} strokeWidth={1.5} className="shrink-0 rtl:-scale-x-100" />
  );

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
        {/* Top bar: back or the logo, the level's title, close. */}
        <div className="flex h-14 shrink-0 items-center gap-1 px-2">
          {stack.length > 1 ? (
            <button type="button" onClick={back} aria-label={t("back")} className={ROUND_BTN}>
              <ArrowLeft aria-hidden="true" size={20} strokeWidth={1.5} className="rtl:-scale-x-100" />
            </button>
          ) : (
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
          )}
          <div className="min-w-0 flex-1 truncate font-mono text-xs uppercase tracking-wider text-[var(--color-fg-0)]">
            {title}
          </div>
          <button ref={closeRef} type="button" onClick={onClose} aria-label={t("closeMenu")} className={ROUND_BTN}>
            <X aria-hidden="true" size={22} strokeWidth={1.5} />
          </button>
        </div>

        <div ref={levelRef} className={clsx(surface.tray, "mx-2 mb-2 min-h-0 flex-1 overflow-y-auto overscroll-contain p-2")}>
          <div key={levelKey(level)} data-dir={dir} className={clsx(styles.level, "flex flex-col gap-0.5")}>
            {level.kind === "root" ? (
              <>
                {/* One accent button: "Sign in" when signed out, Ask once in. */}
                {account === null ? (
                  <Link
                    href="/sign-in"
                    onClick={onClose}
                    className={buttonVariants({
                      variant: "primary",
                      size: "cta-row",
                      className: "nav-link !rounded-full",
                    })}
                  >
                    <LogIn aria-hidden="true" size={16} strokeWidth={1.5} className="rtl:-scale-x-100" />
                    {t("signIn")}
                  </Link>
                ) : (
                  <Link
                    href="/ask"
                    onClick={onClose}
                    className={buttonVariants({
                      variant: "primary",
                      size: "cta-row",
                      className: "nav-link !rounded-full",
                    })}
                  >
                    <Sparkles aria-hidden="true" size={16} strokeWidth={1.5} />
                    {t("ask")}
                  </Link>
                )}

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
                      return (
                        <Link key={item.id} href={item.href} onClick={onClose} className={linkRow}>
                          <Icon aria-hidden="true" size={16} strokeWidth={1.5} />
                          <span className={styles.rowTitle}>{t(navKey)}</span>
                        </Link>
                      );
                    })}
                  </>
                ) : null}

                {recent.length > 0 ? (
                  <>
                    <div className={SECTION_LABEL}>{t("continueReading")}</div>
                    {next ? (
                      <Link href={next.topic.href} onClick={onClose} className={linkRow} data-active="true">
                        <span className={styles.rowIndex}>{t("next")}</span>
                        <span className={styles.rowTitle}>{next.topic.title}</span>
                        {arrow}
                      </Link>
                    ) : null}
                    {recent.slice(0, 3).map((r) => (
                      <Link key={r.topic.href} href={r.topic.href} onClick={onClose} className={linkRow}>
                        <span className={styles.rowTitle}>{r.topic.title}</span>
                        <span className={styles.rowMeta}>{r.branch.eyebrow}</span>
                      </Link>
                    ))}
                  </>
                ) : null}

                <div className={SECTION_LABEL}>{t("branches")}</div>
                {tree.map((b) =>
                  b.modules.length > 0 ? (
                    <button key={b.slug} type="button" className={row} onClick={() => push({ kind: "branch", branch: b.slug })}>
                      <span className={styles.rowIndex}>{b.eyebrow}</span>
                      <span className={styles.rowTitle}>{b.title}</span>
                      <span className={styles.rowMeta}>{b.liveCount}</span>
                      {chevron}
                    </button>
                  ) : (
                    <Link key={b.slug} href={b.href} onClick={onClose} className={linkRow} data-muted>
                      <span className={styles.rowIndex}>{b.eyebrow}</span>
                      <span className={styles.rowTitle}>{b.title}</span>
                      <span className={clsx(styles.chip, styles.chipSoon)}>{tBranches("comingSoon")}</span>
                    </Link>
                  ),
                )}

                <div className={SECTION_LABEL}>{t("explore")}</div>
                <Link href="/physicists" onClick={onClose} className={linkRow}>
                  <User aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{t("physicists")}</span>
                </Link>
                <Link href="/dictionary" onClick={onClose} className={linkRow}>
                  <BookOpen aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{t("dictionary")}</span>
                </Link>
                <Link href="/train" onClick={onClose} className={linkRow}>
                  <Dumbbell aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{t("train")}</span>
                </Link>
                <Link href="/play" onClick={onClose} className={linkRow}>
                  <Gamepad2 aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{t("play")}</span>
                </Link>
                <button type="button" className={row} onClick={openSearch}>
                  <Search aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{tSearch("triggerText")}</span>
                </button>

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
              </>
            ) : null}

            {level.kind === "branch" && branch ? (
              <>
                <Link href={branch.href} onClick={onClose} className={linkRow} data-active="true">
                  <GitBranch aria-hidden="true" size={16} strokeWidth={1.5} />
                  <span className={styles.rowTitle}>{t("allOfBranch", { branch: branch.title })}</span>
                  {arrow}
                </Link>
                <div className={SECTION_LABEL}>{t("modules")}</div>
                {branch.modules.map((m) => (
                  <button
                    key={m.slug}
                    type="button"
                    className={row}
                    data-current={location?.module.slug === m.slug || undefined}
                    data-muted={!m.href || undefined}
                    onClick={() => push({ kind: "module", branch: branch.slug, module: m.slug })}
                  >
                    <span className={styles.rowIndex}>{pad(m.index)}</span>
                    <span className={styles.rowTitle}>{m.title}</span>
                    <span className={styles.rowMeta}>{m.href ? m.liveCount : tBranches("comingSoon")}</span>
                    {chevron}
                  </button>
                ))}
              </>
            ) : null}

            {level.kind === "module" && mod ? (
              <>
                <div className={styles.paneLabel}>{t("topics")}</div>
                {mod.topics.map((topic) =>
                  topic.live ? (
                    <Link
                      key={topic.slug}
                      href={topic.href}
                      onClick={onClose}
                      className={linkRow}
                      data-current={location?.topic.slug === topic.slug || undefined}
                      aria-current={location?.topic.slug === topic.slug ? "page" : undefined}
                    >
                      <span className={styles.rowIndex}>{topic.fig === null ? "·" : pad(topic.fig)}</span>
                      <span className={styles.rowTitle}>{topic.title}</span>
                      <span className={styles.rowMeta}>{t("minutes", { count: topic.minutes })}</span>
                    </Link>
                  ) : (
                    <div key={topic.slug} className={row} data-muted>
                      <span className={styles.rowIndex}>{topic.fig === null ? "·" : pad(topic.fig)}</span>
                      <span className={styles.rowTitle}>{topic.title}</span>
                      <span className={styles.rowMeta}>{tBranches("comingSoon")}</span>
                    </div>
                  ),
                )}
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
