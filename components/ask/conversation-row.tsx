"use client";
import { useEffect, useRef, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MoreHorizontal, Pencil, Star, Trash2 } from "lucide-react";
import clsx from "clsx";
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
            {formatRelative(conv.updated_at)}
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
            {formatRelative(conv.updated_at)}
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
            <span className="truncate">{conv.title ?? "Untitled"}</span>
          </div>
        </Link>
      )}

      {!renaming && (
        <Button
          variant="icon"
          size="icon"
          aria-label="Conversation actions"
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
            <span className={navStyles.rowTitle}>Rename</span>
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
            <span className={navStyles.rowTitle}>{conv.starred ? "Unstar" : "Star"}</span>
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
            <span className={navStyles.rowTitle}>Delete</span>
          </button>
        </div>
      )}

      <Dialog
        open={confirmDelete}
        onClose={() => setConfirmDelete(false)}
        tone="danger"
        size="sm"
        title="Delete chat"
        description={<>Permanently delete “{conv.title ?? "Untitled"}”? This cannot be undone.</>}
        footer={
          <>
            <Button variant="secondary" size="sm" onClick={() => setConfirmDelete(false)}>
              Cancel
            </Button>
            <Button variant="danger-solid" size="sm" onClick={remove}>
              Delete
            </Button>
          </>
        }
      />
    </div>
  );
}

function formatRelative(iso: string): string {
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diff = Math.max(0, now - then);
  const m = Math.floor(diff / 60_000);
  if (m < 1) return "just now";
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  const d = Math.floor(h / 24);
  if (d < 7) return `${d}d ago`;
  return new Date(iso).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}
