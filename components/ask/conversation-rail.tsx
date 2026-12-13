"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ProfileChip } from "@/components/auth/profile-chip";
import clsx from "clsx";
import { Button, buttonVariants } from "@/components/ui/button";
import styles from "@/components/sections/surface.module.css";
import { ConversationRow } from "./conversation-row";

const STORAGE_KEY = "ask.railCollapsed";

/**
 * The plan/usage block at the foot of the chat list: a sunken tile around
 * ProfileChip (whose own hairline top border and square hover are reset here).
 */
export const RAIL_PROFILE =
  "shrink-0 overflow-hidden rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] " +
  // The wrapper clips, so draw ProfileChip's focus ring inside its edge.
  "[&>button:focus-visible]:ring-inset";

interface Props {
  locale: string;
  conversations: Array<{ id: string; title: string | null; updated_at: string; starred: boolean }>;
  activeId?: string;
  user: { fullName: string | null; email: string | null; avatarUrl: string | null };
  planLabel: string;
  percentUsed: number;
}

export function ConversationRail({
  locale,
  conversations,
  activeId,
  user,
  planLabel,
  percentUsed,
}: Props) {
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      const v = window.localStorage.getItem(STORAGE_KEY);
      if (v === "1") setCollapsed(true);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = () => {
    setCollapsed((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  return (
    <aside
      data-collapsed={collapsed}
      className={clsx(
        styles.shell,
        "hidden md:flex shrink-0 flex-col overflow-hidden p-2",
        "transition-[width] duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
        collapsed ? "w-16" : "w-72",
      )}
    >
      <div className={clsx("flex h-11 shrink-0 items-center gap-2 px-1", collapsed && "justify-center")}>
        {!collapsed && (
          <Link
            href={`/${locale}/ask`}
            className={buttonVariants({
              variant: "primary",
              size: "sm",
              className: "nav-link min-w-0 flex-1 gap-1.5 !h-9 px-3",
            })}
          >
            <PlusIcon size={13} />
            <span>New Chat</span>
          </Link>
        )}
        <Button
          variant="icon"
          size="icon-lg"
          onClick={toggle}
          aria-label={collapsed ? "Show chat list" : "Hide chat list"}
          title={collapsed ? "Show chat list" : "Hide chat list"}
          className="shrink-0"
        >
          <span aria-hidden="true" className="inline-flex rtl:-scale-x-100">
            {collapsed ? <ChevronRightIcon /> : <ChevronLeftIcon />}
          </span>
        </Button>
      </div>

      {collapsed && (
        <div className="flex justify-center pt-2">
          <Link
            href={`/${locale}/ask`}
            aria-label="New chat"
            title="New chat"
            className={buttonVariants({
              variant: "primary",
              size: "icon-lg",
              className: "nav-link",
            })}
          >
            <PlusIcon size={16} />
          </Link>
        </div>
      )}

      <ul
        aria-hidden={collapsed || undefined}
        className={clsx(
          "mt-2 flex flex-1 flex-col gap-1 overflow-y-auto px-0.5 py-1 transition-opacity duration-200 ease-out",
          collapsed ? "pointer-events-none opacity-0" : "opacity-100",
        )}
      >
        {conversations.length === 0 && (
          <li className="px-3 py-3 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
            No chats yet
          </li>
        )}
        {conversations.map((c) => (
          <li key={c.id}>
            <ConversationRow conv={c} locale={locale} active={c.id === activeId} />
          </li>
        ))}
      </ul>

      <div className={clsx(RAIL_PROFILE, "mt-2")}>
        <ProfileChip
          user={user}
          planLabel={planLabel}
          percentUsed={percentUsed}
          collapsed={collapsed}
        />
      </div>
    </aside>
  );
}

function ChevronLeftIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function ChevronRightIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}

function PlusIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}
