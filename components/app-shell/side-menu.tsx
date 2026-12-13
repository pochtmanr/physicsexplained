"use client";

import { useEffect, useState } from "react";
import { clsx } from "clsx";
import { ChevronsLeft, ChevronsRight, Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ConversationRow } from "@/components/ask/conversation-row";
import { Button, buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { useSaved } from "@/lib/saved/client-store";
import { isActiveItem, isAskPath, MENU_ITEMS, type MenuItem } from "./menu-items";
import styles from "./app-shell.module.css";

const STORAGE_KEY = "app.menuCollapsed";

export interface ShellConversation {
  id: string;
  title: string | null;
  updated_at: string;
  starred: boolean;
}

export interface SideMenuProps {
  user: { name: string | null; email: string | null; avatarUrl: string | null };
  planLabel: string;
  percentUsed: number;
  conversations: readonly ShellConversation[];
  /** Counts as the server saw them; the saved count then follows the browser. */
  savedCount: number;
  solvedCount: number;
  problemTotal: number;
}

/**
 * The signed-in area's side menu (768px and up): sections on top, the chat
 * list while in Ask, account at the foot. Collapses to a strip of icons.
 */
export function SideMenu({
  user,
  planLabel,
  percentUsed,
  conversations,
  savedCount,
  solvedCount,
  problemTotal,
}: SideMenuProps) {
  const t = useTranslations("dashboard.menu");
  const locale = useLocale();
  const pathname = usePathname() ?? "";
  const saved = useSaved();
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "1") setCollapsed(true);
    } catch {
      /* storage unavailable: stay open */
    }
  }, []);

  const toggle = () =>
    setCollapsed((prev) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, prev ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !prev;
    });

  const inAsk = isAskPath(pathname);
  const activeChat = /^\/ask\/([^/]+)/.exec(pathname)?.[1];
  const liveSaved = saved.status === "ready" ? saved.keys.size : savedCount;

  const badge = (item: MenuItem): string | null => {
    if (item.id === "saved") return liveSaved > 0 ? String(liveSaved) : null;
    if (item.id === "train") return `${solvedCount}/${problemTotal}`;
    return null;
  };

  const row = (item: MenuItem) => {
    const Icon = item.icon;
    const label = t(item.id);
    const count = badge(item);
    return (
      <li key={item.id}>
        <Link
          href={item.href}
          aria-current={isActiveItem(item, pathname) ? "page" : undefined}
          title={collapsed ? label : undefined}
          aria-label={collapsed ? label : undefined}
          className={clsx("nav-link", styles.item)}
        >
          <Icon size={16} strokeWidth={1.6} aria-hidden="true" className={styles.icon} />
          <span className={styles.label}>{label}</span>
          {count ? <span className={styles.badge}>{count}</span> : null}
        </Link>
      </li>
    );
  };

  const display = user.name ?? user.email ?? t("account");
  const initial = display.slice(0, 1).toUpperCase();

  return (
    <aside data-collapsed={collapsed} className={clsx(surface.shell, styles.menu)}>
      <nav aria-label={t("label")} className="flex min-h-0 flex-1 flex-col">
        <ul className="flex flex-col gap-0.5">
          {MENU_ITEMS.filter((i) => i.group === "main").map(row)}
        </ul>

        {inAsk ? (
          <div className={clsx(styles.whenOpen, "mt-1 flex min-h-0 flex-1 flex-col")}>
            <div className={styles.rule} />
            <div className="flex items-center justify-between gap-2 pe-1">
              <div className={styles.groupLabel}>{t("chats")}</div>
              <Link
                href="/ask"
                className={buttonVariants({
                  variant: "primary",
                  size: "sm",
                  className: "nav-link !h-7 gap-1 px-2.5",
                })}
              >
                <Plus size={13} strokeWidth={2.2} aria-hidden="true" />
                <span>{t("newChat")}</span>
              </Link>
            </div>
            <ul className="mt-1 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-0.5 py-1 [scrollbar-width:thin]">
              {conversations.length === 0 ? (
                <li className="px-3 py-2 text-sm text-[var(--color-fg-3)]">{t("noChats")}</li>
              ) : (
                conversations.map((c) => (
                  <li key={c.id}>
                    <ConversationRow conv={c} locale={locale} active={c.id === activeChat} />
                  </li>
                ))
              )}
            </ul>
          </div>
        ) : (
          <div className="flex-1" />
        )}

        <div className={styles.rule} />
        <ul className="flex flex-col gap-0.5">
          {MENU_ITEMS.filter((i) => i.group === "account").map(row)}
        </ul>
      </nav>

      <div
        className={clsx(
          "mt-2 flex shrink-0 items-center gap-2 rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] p-1.5",
          collapsed && "flex-col",
        )}
      >
        <Link
          href="/dashboard/account"
          title={collapsed ? display : undefined}
          aria-label={collapsed ? display : undefined}
          className="nav-link flex min-w-0 flex-1 items-center gap-2.5 rounded-[calc(var(--radius-tile)-4px)] p-1 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          {user.avatarUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={user.avatarUrl}
              alt=""
              width={28}
              height={28}
              referrerPolicy="no-referrer"
              className="size-7 shrink-0 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] object-cover"
            />
          ) : (
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] font-mono text-xs text-[var(--color-fg-1)]">
              {initial}
            </span>
          )}
          <span className={clsx(styles.whenOpen, "min-w-0 flex-1")}>
            <span className="block truncate text-sm text-[var(--color-fg-0)]">{display}</span>
            <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
              {t("planUsage", { plan: planLabel, percent: percentUsed })}
            </span>
          </span>
        </Link>
        <Button
          variant="icon"
          size="icon"
          onClick={toggle}
          aria-label={collapsed ? t("expand") : t("collapse")}
          title={collapsed ? t("expand") : t("collapse")}
          aria-expanded={!collapsed}
          className="shrink-0"
        >
          <span aria-hidden="true" className="inline-flex rtl:-scale-x-100">
            {collapsed ? <ChevronsRight size={15} strokeWidth={1.8} /> : <ChevronsLeft size={15} strokeWidth={1.8} />}
          </span>
        </Button>
      </div>
    </aside>
  );
}
