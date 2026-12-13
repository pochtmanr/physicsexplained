"use client";

import { useEffect, useMemo, useState } from "react";
import { clsx } from "clsx";
import { ChevronsLeft, ChevronsRight, MessageCircleQuestion, Plus, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ConversationRow } from "@/components/ask/conversation-row";
import { EmptyState } from "@/components/dashboard/dash-page";
import { Button, buttonVariants } from "@/components/ui/button";
import { CONTROL } from "@/components/ui/field";
import surface from "@/components/sections/surface.module.css";
import styles from "./app-shell.module.css";

const STORAGE_KEY = "app.chatsCollapsed";
// Under this many chats the whole list is in view, and a search box is clutter.
const SEARCH_FROM = 8;
const DAY_MS = 86_400_000;

export interface ShellConversation {
  id: string;
  title: string | null;
  updated_at: string;
  starred: boolean;
}

const GROUPS = ["starred", "today", "week", "earlier"] as const;
type Group = (typeof GROUPS)[number];

/** Starred first, then by how long ago the chat was last touched. */
export function groupOf(conv: ShellConversation, now: number): Group {
  if (conv.starred) return "starred";
  const midnight = new Date(now).setHours(0, 0, 0, 0);
  const at = new Date(conv.updated_at).getTime();
  if (at >= midnight) return "today";
  if (at >= midnight - 6 * DAY_MS) return "week";
  return "earlier";
}

/**
 * Ask's chat list, a pane between the side menu and the conversation (1024px
 * and up; narrower screens get the drawer in `mobile-chat-rail`). Collapses to
 * a strip that still starts a new chat.
 */
export function ChatsPane({ conversations }: { conversations: readonly ShellConversation[] }) {
  const t = useTranslations("dashboard.chatList");
  const locale = useLocale();
  const pathname = usePathname() ?? "";
  const [collapsed, setCollapsed] = useState(false);
  const [query, setQuery] = useState("");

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

  const activeChat = /^\/ask\/([^/]+)/.exec(pathname)?.[1];
  const searchable = conversations.length > SEARCH_FROM;

  const groups = useMemo(() => {
    const needle = searchable ? query.trim().toLowerCase() : "";
    const now = Date.now();
    const byGroup = new Map<Group, ShellConversation[]>();
    for (const conv of conversations) {
      if (needle && !(conv.title ?? "").toLowerCase().includes(needle)) continue;
      const group = groupOf(conv, now);
      byGroup.set(group, [...(byGroup.get(group) ?? []), conv]);
    }
    return GROUPS.flatMap((id) => {
      const items = byGroup.get(id);
      return items ? [{ id, items }] : [];
    });
  }, [conversations, query, searchable]);

  const toggleButton = (
    <Button
      variant="icon"
      size="icon"
      onClick={toggle}
      aria-label={collapsed ? t("show") : t("hide")}
      title={collapsed ? t("show") : t("hide")}
      aria-expanded={!collapsed}
      className="shrink-0"
    >
      <span aria-hidden="true" className="inline-flex rtl:-scale-x-100">
        {collapsed ? <ChevronsRight size={15} strokeWidth={1.8} /> : <ChevronsLeft size={15} strokeWidth={1.8} />}
      </span>
    </Button>
  );

  if (collapsed) {
    return (
      <aside
        data-collapsed="true"
        aria-label={t("title")}
        className={clsx(surface.shell, styles.chats, "items-center gap-2 !py-3")}
      >
        {toggleButton}
        <Link
          href="/ask"
          aria-label={t("new")}
          title={t("new")}
          className={buttonVariants({ variant: "primary", size: "icon-lg", className: "nav-link" })}
        >
          <Plus size={16} strokeWidth={2.2} aria-hidden="true" />
        </Link>
      </aside>
    );
  }

  return (
    <aside data-collapsed="false" aria-label={t("title")} className={clsx(surface.shell, styles.chats)}>
      <div className="flex h-10 shrink-0 items-center justify-between gap-2 ps-3 pe-1">
        <h2 className="flex items-baseline gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {t("title")}
          {conversations.length > 0 ? (
            <span className="text-[10px] tabular-nums text-[var(--color-fg-3)]">{conversations.length}</span>
          ) : null}
        </h2>
        {toggleButton}
      </div>

      <div className="mt-1 shrink-0 px-1">
        <Link
          href="/ask"
          className={buttonVariants({ variant: "primary", size: "hero", className: "nav-link !w-full" })}
        >
          <Plus size={15} strokeWidth={2.2} aria-hidden="true" />
          <span>{t("new")}</span>
        </Link>
      </div>

      {searchable ? (
        <label className="relative mt-2 block shrink-0 px-1">
          <span className="sr-only">{t("search")}</span>
          <Search
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-[var(--color-fg-3)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className={clsx(CONTROL, "!h-9 !py-0 !ps-9 !text-sm")}
          />
        </label>
      ) : null}

      <div className={styles.rule} />

      <nav
        aria-label={t("history")}
        className="flex min-h-0 flex-1 flex-col overflow-y-auto px-0.5 pb-1 [scrollbar-width:thin]"
      >
        {conversations.length === 0 ? (
          <EmptyState
            icon={<MessageCircleQuestion size={18} strokeWidth={1.6} />}
            title={t("emptyTitle")}
            text={t("emptyText")}
          />
        ) : groups.length === 0 ? (
          <p className="px-3 py-4 text-sm text-[var(--color-fg-3)]">{t("noMatch")}</p>
        ) : (
          groups.map(({ id, items }) => (
            <section key={id} aria-label={t(`group.${id}`)}>
              <h3 className={styles.groupLabel}>{t(`group.${id}`)}</h3>
              <ul className="flex flex-col gap-1">
                {items.map((c) => (
                  <li key={c.id}>
                    <ConversationRow conv={c} locale={locale} active={c.id === activeChat} />
                  </li>
                ))}
              </ul>
            </section>
          ))
        )}
      </nav>
    </aside>
  );
}
