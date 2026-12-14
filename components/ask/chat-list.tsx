"use client";

import { useMemo, useState, type ReactNode } from "react";
import { clsx } from "clsx";
import { MessageCircleQuestion, Plus, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { ConversationRow } from "./conversation-row";
import { EmptyState } from "@/components/dashboard/dash-page";
import { buttonVariants } from "@/components/ui/button";
import { CONTROL } from "@/components/ui/field";
import shell from "@/components/app-shell/app-shell.module.css";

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
 * Ask's chat list: New chat, a search once the list is long, then the chats
 * grouped by when they were last touched. `ask-card` shows it as a column of
 * the card or as a panel over the conversation.
 */
export function ChatList({
  conversations,
  headerEnd,
}: {
  conversations: readonly ShellConversation[];
  /** A control at the end of the title row (the panel's close button). */
  headerEnd?: ReactNode;
}) {
  const t = useTranslations("dashboard.chatList");
  const locale = useLocale();
  const pathname = usePathname() ?? "";
  const [query, setQuery] = useState("");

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

  return (
    <>
      <div className="flex h-8 shrink-0 items-center justify-between gap-2 ps-3">
        <h2 className="flex items-baseline gap-2 font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {t("title")}
          {conversations.length > 0 ? (
            <span className="text-[10px] tabular-nums text-[var(--color-fg-3)]">{conversations.length}</span>
          ) : null}
        </h2>
        {headerEnd}
      </div>

      <Link
        href="/ask"
        className={buttonVariants({
          variant: "primary",
          size: "sm",
          className: "nav-link mt-2 !h-9 w-full shrink-0",
        })}
      >
        <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
        <span>{t("new")}</span>
      </Link>

      {searchable ? (
        <label className="relative mt-2 block shrink-0">
          <span className="sr-only">{t("search")}</span>
          <Search
            size={14}
            strokeWidth={1.6}
            aria-hidden="true"
            className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-[var(--color-fg-3)]"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("search")}
            className={clsx(CONTROL, "!h-9 !bg-[var(--color-surface-3)] !py-0 !ps-9 !pe-3 !text-sm")}
          />
        </label>
      ) : null}

      <nav
        aria-label={t("history")}
        className="mt-1 flex min-h-0 flex-1 flex-col overflow-y-auto [scrollbar-width:thin]"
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
              <h3 className={shell.groupLabel}>{t(`group.${id}`)}</h3>
              <ul className="flex flex-col gap-0.5">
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
    </>
  );
}
