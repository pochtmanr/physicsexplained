"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { clsx } from "clsx";
import { PanelLeft, Plus, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Button, buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { useKeyboardInset } from "@/lib/use-keyboard-inset";
import { ChatList, type ShellConversation } from "./chat-list";
import styles from "./ask-card.module.css";

const STORAGE_KEY = "app.chatsCollapsed";
// From this card width up the chat list is a column; under it, a panel over
// the conversation. Same number as the container query in ask-card.module.css.
const WIDE_PX = 880;

interface Props {
  conversations: readonly ShellConversation[];
  /** Shown above the conversation (the "Ask is off" notice). */
  banner?: ReactNode;
  children: ReactNode;
}

/**
 * The Ask tab: one card holding the chat list, the open conversation and the
 * message box. It fills the page area of the signed-in frame, so only the
 * transcript and the chat list scroll.
 */
export function AskCard({ conversations, banner, children }: Props) {
  const t = useTranslations("dashboard.chatList");
  const pathname = usePathname() ?? "";
  const cardRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  // Column mode: hidden by choice, remembered. Panel mode: open until dismissed.
  const [collapsed, setCollapsed] = useState(false);
  const [open, setOpen] = useState(false);
  const [wide, setWide] = useState(true);

  useKeyboardInset();

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "1") setCollapsed(true);
    } catch {
      /* storage unavailable: stay open */
    }
  }, []);

  useEffect(() => {
    const card = cardRef.current;
    if (!card || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => setWide(card.clientWidth >= WIDE_PX));
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  const close = useCallback(() => setOpen(false), []);

  // The panel is for picking a chat: picking one (or anything else) closes it.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const panelOpen = open && !wide;

  useEffect(() => {
    if (!panelOpen) return;
    const toggle = toggleRef.current;
    listRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      toggle?.focus();
    };
  }, [panelOpen]);

  const toggle = () => {
    if (!wide) {
      setOpen((prev) => !prev);
      return;
    }
    setCollapsed((prev) => {
      try {
        window.localStorage.setItem(STORAGE_KEY, prev ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !prev;
    });
  };

  const listShown = wide ? !collapsed : open;
  const activeId = /^\/ask\/([^/]+)/.exec(pathname)?.[1];
  const active = activeId ? conversations.find((c) => c.id === activeId) : undefined;

  return (
    <main className={styles.page}>
      <div ref={cardRef} data-collapsed={collapsed} className={clsx(surface.shell, styles.card, "@container")}>
        <button
          type="button"
          tabIndex={-1}
          aria-hidden="true"
          data-open={panelOpen}
          onClick={close}
          className={styles.scrim}
        />
        <aside
          ref={listRef}
          id="ask-chat-list"
          tabIndex={-1}
          aria-label={t("title")}
          data-open={open}
          className={clsx(styles.list, "outline-none")}
        >
          <ChatList
            conversations={conversations}
            headerEnd={
              <Button
                variant="icon"
                size="icon"
                onClick={close}
                aria-label={t("hide")}
                title={t("hide")}
                className={clsx(styles.closeList, "shrink-0")}
              >
                <X size={14} strokeWidth={1.8} aria-hidden="true" />
              </Button>
            }
          />
        </aside>

        <section className={styles.body}>
          <header className={styles.head}>
            <Button
              ref={toggleRef}
              variant="icon"
              size="icon"
              onClick={toggle}
              aria-label={listShown ? t("hide") : t("show")}
              title={listShown ? t("hide") : t("show")}
              aria-expanded={listShown}
              aria-controls="ask-chat-list"
              className="shrink-0"
            >
              <PanelLeft size={15} strokeWidth={1.8} aria-hidden="true" className="rtl:-scale-x-100" />
            </Button>
            {/* The landing's greeting is that page's heading; this is one only in a chat. */}
            {active ? (
              <h1 className={styles.title}>{active.title ?? t("row.untitled")}</h1>
            ) : (
              <div className={styles.title} data-brand="true">
                Physics.Ask
              </div>
            )}
            <Link
              href="/ask"
              aria-label={t("new")}
              title={t("new")}
              className={buttonVariants({
                variant: "primary",
                size: "sm",
                className: clsx("nav-link shrink-0", styles.headNew),
              })}
            >
              <Plus size={14} strokeWidth={2.2} aria-hidden="true" />
              <span className={styles.newLabel}>{t("new")}</span>
            </Link>
          </header>
          {banner}
          {children}
        </section>
      </div>
    </main>
  );
}
