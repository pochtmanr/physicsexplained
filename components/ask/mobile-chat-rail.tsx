"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { ChevronRight, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { MENU_ITEMS } from "@/components/app-shell/menu-items";
import { Button, buttonVariants } from "@/components/ui/button";
import clsx from "clsx";
import styles from "@/components/sections/surface.module.css";
import { ConversationRow } from "./conversation-row";

type Ctx = { open: boolean; setOpen: (v: boolean) => void };
const MobileChatRailCtx = createContext<Ctx | null>(null);

export function useMobileChatRail() {
  const ctx = useContext(MobileChatRailCtx);
  if (!ctx) throw new Error("useMobileChatRail must be used inside MobileChatRailProvider");
  return ctx;
}

export function MobileChatRailProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <MobileChatRailCtx.Provider value={{ open, setOpen }}>{children}</MobileChatRailCtx.Provider>
  );
}

export function MobileChatRailTrigger() {
  const { setOpen } = useMobileChatRail();
  const t = useTranslations("dashboard.menu");
  return (
    <Button
      variant="icon"
      size="icon-lg"
      onClick={() => setOpen(true)}
      aria-label={t("showChats")}
      className="lg:hidden shrink-0"
    >
      <ChevronRight size={16} strokeWidth={2} aria-hidden="true" className="rtl:-scale-x-100" />
    </Button>
  );
}

interface RailProps {
  conversations: ReadonlyArray<{ id: string; title: string | null; updated_at: string; starred: boolean }>;
}

/**
 * Ask's drawer below 1024px, where the chat list has no pane of its own: the
 * chat list and, on a phone, the way out to the rest of the signed-in area
 * (the tab bar is hidden while in a chat).
 */
export function MobileChatRail({ conversations }: RailProps) {
  const { open, setOpen } = useMobileChatRail();
  const pathname = usePathname() ?? "";
  const locale = useLocale();
  const t = useTranslations("dashboard.menu");
  const activeId = /^\/ask\/([^/]+)/.exec(pathname)?.[1];

  const close = useCallback(() => setOpen(false), [setOpen]);

  // Close on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  // Lock body scroll + ESC to close
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <div
      className={clsx("lg:hidden fixed inset-0 z-50", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
    >
      {/* Backdrop */}
      <div
        onClick={close}
        className={clsx(
          "absolute inset-0 bg-[color-mix(in_srgb,var(--color-bg-0)_62%,transparent)] backdrop-blur-[10px]",
          "transition-opacity duration-[var(--duration-base)] ease-[var(--ease-standard)] motion-reduce:transition-none",
          open ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Panel — a rounded shell set in from the edge, sliding in from the
          start (left LTR / right RTL). */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={t("chatHistory")}
        className={clsx(
          styles.shell,
          "absolute inset-y-2 start-2 flex w-[82vw] max-w-[320px] flex-col overflow-hidden p-2",
          "shadow-[0_40px_90px_-40px_rgb(0_0_0/0.6)]",
          "transition-transform duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
          open ? "translate-x-0" : "-translate-x-[calc(100%+1rem)] rtl:translate-x-[calc(100%+1rem)]",
        )}
      >
        <div className="flex shrink-0 items-center gap-2 px-1 pt-1">
          <Link
            href="/ask"
            onClick={close}
            className={buttonVariants({
              variant: "primary",
              size: "hero",
              className: "nav-link min-w-0 flex-1",
            })}
          >
            <PlusIcon size={14} />
            <span>{t("newChat")}</span>
          </Link>
          <Button
            variant="icon"
            size="icon-lg"
            onClick={close}
            aria-label={t("closeChats")}
            className="shrink-0"
          >
            <X size={14} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <ul className="mt-2 flex flex-1 flex-col gap-1 overflow-y-auto px-0.5 py-1">
          {conversations.length === 0 && (
            <li className="px-3 py-3 font-mono text-xs uppercase tracking-wider text-[var(--color-fg-3)]">
              {t("noChats")}
            </li>
          )}
          {conversations.map((c) => (
            <li key={c.id}>
              <ConversationRow conv={c} locale={locale} active={c.id === activeId} />
            </li>
          ))}
        </ul>

        <nav
          aria-label={t("label")}
          className="mt-2 grid shrink-0 grid-cols-4 gap-1 rounded-[var(--radius-tile)] bg-[var(--color-surface-2)] p-1 md:hidden"
        >
          {MENU_ITEMS.filter((item) => item.tab && item.id !== "ask").map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={close}
                className="nav-link flex h-12 min-w-0 flex-col items-center justify-center gap-1 rounded-[calc(var(--radius-tile)-4px)] font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-2)] outline-none transition-colors hover:text-[var(--color-fg-0)] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-cyan)]"
              >
                <Icon size={16} strokeWidth={1.6} aria-hidden="true" />
                <span className="max-w-full truncate px-1">{t(item.id)}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </div>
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
