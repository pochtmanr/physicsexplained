"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Pencil, Star, Trash2 } from "lucide-react";
import clsx from "clsx";
import { useFormatter, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Dialog } from "@/components/ui/dialog";
import { CONTROL } from "@/components/ui/field";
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

  return (
    <div
      ref={containerRef}
      className={clsx(
        "group relative rounded-[var(--radius-tile)] border",
        "transition-[border-color,background-color] duration-[var(--duration-fast)] ease-out",
        active
          ? "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint,14%),transparent)]"
          : "border-transparent hover:border-[color-mix(in_srgb,var(--color-fg-4)_80%,transparent)] hover:bg-[var(--color-surface-3)]",
        menuOpen && !active && "border-[color-mix(in_srgb,var(--color-fg-4)_80%,transparent)] bg-[var(--color-surface-3)]",
      )}
    >
      {renaming ? (
        <div className="px-3 py-2">
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
            {when}
          </div>
          <input
            ref={inputRef}
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={submitRename}
            onKeyDown={(e) => {
              if (e.key === "Enter") { e.preventDefault(); submitRename(); }
              else if (e.key === "Escape") { e.preventDefault(); setRenaming(false); }
            }}
            maxLength={120}
            className={clsx(CONTROL, "mt-1 !px-2.5 !py-1 text-sm")}
          />
        </div>
      ) : (
        <Link
          href={`/${locale}/ask/${conv.id}`}
          aria-current={active ? "page" : undefined}
          className="block rounded-[inherit] ps-3 pe-10 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          <div className="font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-3)]">
            {when}
          </div>
          <div
            className={clsx(
              "mt-0.5 flex items-center gap-1.5 text-[13px] truncate",
              active ? "text-[var(--color-fg-0)]" : "text-[var(--color-fg-1)]",
            )}
          >
            {conv.starred && (
              <Star size={11} strokeWidth={1.5} className="shrink-0 fill-[var(--color-cyan)] text-[var(--color-cyan)]" />
            )}
            <span className="truncate">{title}</span>
          </div>
        </Link>
      )}

      {!renaming && (
        <Button
          variant="icon"
          size="icon"
          aria-label={t("actions")}
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setMenuOpen((v) => !v); }}
          className={clsx(
            "absolute end-1.5 top-3 !h-7 !w-7",
            menuOpen ? "opacity-100" : "opacity-0 group-hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
          )}
        >
          <MoreHorizontal size={14} strokeWidth={1.5} aria-hidden="true" />
        </Button>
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
            <Pencil size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
            <span className={navStyles.rowTitle}>{t("rename")}</span>
          </button>
          <button
            type="button"
            role="menuitem"
            onClick={toggleStar}
            className={navStyles.row}
          >
            <Star
              size={13}
              strokeWidth={1.5}
              aria-hidden="true"
              className={clsx("shrink-0", conv.starred && "fill-[var(--color-cyan)] text-[var(--color-cyan)]")}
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
            <Trash2 size={13} strokeWidth={1.5} aria-hidden="true" className="shrink-0" />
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
