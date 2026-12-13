"use client";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight, X } from "lucide-react";
import { ProfileChip } from "@/components/auth/profile-chip";
import { Button, buttonVariants } from "@/components/ui/button";
import clsx from "clsx";
import styles from "@/components/sections/surface.module.css";
import { ConversationRow } from "./conversation-row";
import { RAIL_PROFILE } from "./conversation-rail";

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
  return (
    <Button
      variant="icon"
      size="icon-lg"
      onClick={() => setOpen(true)}
      aria-label="Show chat list"
      className="md:hidden shrink-0"
    >
      <ChevronRight size={16} strokeWidth={2} aria-hidden="true" className="rtl:-scale-x-100" />
    </Button>
  );
}

interface RailProps {
  locale: string;
  conversations: Array<{ id: string; title: string | null; updated_at: string; starred: boolean }>;
  activeId?: string;
  user: { fullName: string | null; email: string | null; avatarUrl: string | null };
  planLabel: string;
  percentUsed: number;
}

export function MobileChatRail({
  locale,
  conversations,
  activeId,
  user,
  planLabel,
  percentUsed,
}: RailProps) {
  const { open, setOpen } = useMobileChatRail();
  const pathname = usePathname();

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
      className={clsx("md:hidden fixed inset-0 z-50", open ? "pointer-events-auto" : "pointer-events-none")}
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
        aria-label="Chat history"
        className={clsx(
          styles.shell,
          "absolute inset-y-2 start-2 flex w-[82vw] max-w-[320px] flex-col overflow-hidden p-2",
          "shadow-[0_40px_90px_-40px_rgb(0_0_0/0.6)]",
          "transition-transform duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
          open ? "translate-x-0" : "-translate-x-[calc(100%+1rem)] rtl:translate-x-[calc(100%+1rem)]",
        )}
      >
        <div className="flex h-11 shrink-0 items-center gap-2 px-1">
          <Link
            href={`/${locale}/ask`}
            onClick={close}
            className={buttonVariants({
              variant: "primary",
              size: "sm",
              className: "nav-link min-w-0 flex-1 gap-1.5 !h-9 px-3",
            })}
          >
            <PlusIcon size={14} />
            <span>New Chat</span>
          </Link>
          <Button
            variant="icon"
            size="icon-lg"
            onClick={close}
            aria-label="Close chat list"
            className="shrink-0"
          >
            <X size={14} strokeWidth={1.75} aria-hidden="true" />
          </Button>
        </div>

        <ul className="mt-2 flex flex-1 flex-col gap-1 overflow-y-auto px-0.5 py-1">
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
          />
        </div>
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
