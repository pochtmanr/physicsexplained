"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Bookmark, MoreHorizontal, Pencil, Trash2 } from "@/components/ui/icons";
import clsx from "clsx";
import { useFormatter, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import navStyles from "@/components/layout/nav.module.css";

interface Conv {
  id: string;
  title: string | null;
  updated_at: string;
  starred: boolean;
}

interface Props {
  conv: Conv;
  locale: string;
  active: boolean;
}

export function ConversationRow({ conv, locale, active }: Props) {
  const router = useRouter();
  const t = useTranslations("dashboard.chatList.row");
  const format = useFormatter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [renaming, setRenaming] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [draft, setDraft] = useState(conv.title ?? "");
  const [, startTransition] = useTransition();
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) setMenuOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("mousedown", onClick);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("mousedown", onClick);
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (renaming) {
      setDraft(conv.title ?? "");
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [renaming, conv.title]);

  const patch = async (body: { title?: string; starred?: boolean }) => {
    const res = await fetch(`/api/ask/conversations/${conv.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    if (!res.ok) {
      console.error("PATCH conversation failed", await res.text());
      return;
    }
    startTransition(() => router.refresh());
  };

  const remove = async () => {
    const res = await fetch(`/api/ask/conversations/${conv.id}`, { method: "DELETE" });
    if (!res.ok) {
      console.error("DELETE conversation failed", await res.text());
      return;
    }
    setConfirmDelete(false);
    setMenuOpen(false);
    startTransition(() => {
      if (active) router.push(`/${locale}/ask`);
      else router.refresh();
    });
  };

  const submitRename = () => {
    const next = draft.trim();
    setRenaming(false);
    setMenuOpen(false);
    if (!next || next === conv.title) return;
    void patch({ title: next });
  };

  const title = conv.title ?? t("untitled");
  // Recent chats read as "2 hours ago"; older ones as a date.
  const updated = new Date(conv.updated_at);
  const when =
    Date.now() - updated.getTime() < 7 * 86_400_000
      ? format.relativeTime(updated, new Date())
      : format.dateTime(updated, { month: "short", day: "numeric" });

  const toggleStar = () => {
    setMenuOpen(false);
    void patch({ starred: !conv.starred });
  };

  // One line, the height of an app-menu item. The date is in the tooltip: the
  // group the row sits under already says roughly when.
  return (
    <div
      ref={containerRef}
      className={clsx(
        "group relative flex h-9 items-center rounded-[var(--radius-tile)] border",
        "transition-[border-color,background-color] duration-[var(--duration-fast)] ease-out",
        renaming
          ? "border-[var(--color-cyan)] bg-[var(--color-surface-3)]"
          : active
            ? "border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)]"
            : "border-transparent hover:bg-[color-mix(in_srgb,var(--color-fg-4)_35%,transparent)]",
        menuOpen && !active && "bg-[color-mix(in_srgb,var(--color-fg-4)_35%,transparent)]",
      )}
    >
      {renaming ? (
        <input
          ref={inputRef}
          type="text"
          value={draft}
          aria-label={t("rename")}
          onChange={(e) => setDraft(e.target.value)}
          onBlur={submitRename}
          onKeyDown={(e) => {
            if (e.key === "Enter") { e.preventDefault(); submitRename(); }
            else if (e.key === "Escape") { e.preventDefault(); setRenaming(false); }
          }}
          maxLength={120}
          className="h-full w-full min-w-0 rounded-[inherit] bg-transparent px-3 text-base text-[var(--color-fg-0)] outline-none md:text-[14px]"
        />
      ) : (
        <Link
          href={`/${locale}/ask/${conv.id}`}
          aria-current={active ? "page" : undefined}
          title={`${title} · ${when}`}
          suppressHydrationWarning
          className={clsx(
            "flex h-full min-w-0 flex-1 items-center gap-2 rounded-[inherit] ps-3 text-[14px] outline-none",
            // Room for the actions button, and for the bookmark beside it
            // while the row is pointed at (always, for a saved chat on touch).
            menuOpen ? "pe-[4.25rem]" : "pe-9 group-hover:pe-[4.25rem] group-focus-within:pe-[4.25rem]",
            conv.starred ? "pointer-coarse:pe-[4.25rem]" : "pointer-coarse:!pe-9",
            "focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-cyan)]",
            active
              ? "text-[var(--color-fg-0)]"
              : "text-[var(--color-fg-1)] group-hover:text-[var(--color-fg-0)]",
          )}
        >
          <span className="truncate">{title}</span>
        </Link>
      )}

      {/* Save or unsave in one click, without the menu. A saved chat always
          shows its mark: at the row's end, and one place in while the row is
          pointed at, when the actions button takes the end. A chat that is not
          saved shows a grey outline only while pointed at. On touch screens the
          mark is a sign, not a button; saving is in the menu there. */}
      {!renaming && (
        <button
          type="button"
          aria-label={conv.starred ? t("unstar") : t("star")}
          title={conv.starred ? t("unstar") : t("star")}
          aria-pressed={conv.starred}
          onClick={toggleStar}
          className={clsx(
            "absolute top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full outline-none",
            "transition-[opacity,inset-inline-end,background-color,color] duration-[var(--duration-fast)] ease-out",
            "hover:bg-[color-mix(in_srgb,var(--color-fg-4)_55%,transparent)]",
            "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
            conv.starred
              ? [
                  "text-[var(--color-cyan)] pointer-coarse:pointer-events-none pointer-coarse:!end-8",
                  menuOpen ? "end-8" : "end-1 group-hover:end-8 group-focus-within:end-8",
                ]
              : [
                  "end-8 text-[var(--color-fg-3)] hover:text-[var(--color-fg-1)] pointer-coarse:hidden",
                  menuOpen
                    ? "opacity-100"
                    : "opacity-0 group-hover:opacity-100 group-focus-within:opacity-100",
                ],
          )}
        >
          <Bookmark size={14} aria-hidden="true" filled={conv.starred} />
        </button>
      )}

      {!renaming && (
        <span className="absolute inset-y-0 end-1 flex items-center">
          <Button
            variant="icon"
            size="icon"
            aria-label={t("actions")}
            aria-haspopup="menu"
            aria-expanded={menuOpen}
            onClick={(e) => { e.preventDefault(); e.stopPropagation(); setMenuOpen((v) => !v); }}
            className={clsx(
              "!h-7 !w-7 !border-transparent !bg-transparent !shadow-none hover:!bg-[color-mix(in_srgb,var(--color-fg-4)_55%,transparent)]",
              menuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
            )}
          >
            <MoreHorizontal size={15} aria-hidden="true" />
          </Button>
        </span>
      )}

      {menuOpen && (
        <div
          role="menu"
          className={clsx(navStyles.popover, "!top-[calc(100%+0.25rem)] !z-20 !min-w-[11rem]")}
        >
          <button
            type="button"
            role="menuitem"
            onClick={() => { setMenuOpen(false); setRenaming(true); }}
            className={navStyles.row}
          >
            <Pencil size={13} aria-hidden="true" className="shrink-0" />
            <span className={navStyles.rowTitle}>{t("rename")}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={toggleStar}
            className={navStyles.row}
          >
            <Bookmark
              size={13}
              aria-hidden="true"
              filled={conv.starred}
              swap={!conv.starred}
              className={clsx("shrink-0", conv.starred && "text-[var(--color-cyan)]")}
            />
            <span className={navStyles.rowTitle}>{conv.starred ? t("unstar") : t("star")}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={() => { setConfirmDelete(true); setMenuOpen(false); }}
            className={clsx(
              navStyles.row,
              "!text-[var(--color-magenta)] hover:!border-[color-mix(in_srgb,var(--color-magenta)_40%,transparent)] hover:!bg-[color-mix(in_srgb,var(--color-magenta)_10%,transparent)]",
            )}
          >
            <Trash2 size={13} aria-hidden="true" className="shrink-0" />
            <span className={navStyles.rowTitle}>{t("delete")}</span>
          </button>
        </div>
      )}

      <Dialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        tone="danger"
        size="sm"
        title={t("deleteTitle")}
        description={t("deleteText", { title })}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setConfirmDelete(false)}>
              {t("cancel")}
            </Button>
            <Button variant="danger-solid" size="sm" onClick={remove}>
              {t("delete")}
            </Button>
          </>
        }
      />
    </div>
  );
}
