"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { clsx } from "clsx";
import { Bookmark, Check, Ellipsis, Share } from "lucide-react";
import { useTranslations } from "next-intl";
import { useSaveToggle } from "@/components/saved/use-save-toggle";
import { useShare } from "@/components/saved/use-share";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_ON, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";

export interface FigureMoreMenuProps {
  /** Saved-item key of the figure. */
  saveKey: string;
  /** The figure's anchor on the page, for its link. */
  anchor: string;
  /** Offered to the share sheet with the link. */
  title?: string;
  className?: string;
}

const ROW =
  "flex h-11 w-full items-center gap-2.5 rounded-[10px] px-3 text-start text-sm text-[var(--color-fg-0)] outline-none " +
  "transition-colors duration-[var(--duration-fast)] motion-reduce:transition-none " +
  "hover:bg-[color-mix(in_srgb,var(--color-fg-4)_40%,transparent)] focus-visible:bg-[color-mix(in_srgb,var(--color-fg-4)_40%,transparent)] " +
  "active:bg-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)]";

/**
 * A figure's Save and Share behind one ⋯ on a phone, where the caption needs
 * the room more than two more buttons do. The chip shows a dot while the
 * figure is saved and a tick once its link is copied, so both still read at a
 * glance.
 */
export function FigureMoreMenu({ saveKey, anchor, title, className }: FigureMoreMenuProps) {
  const tShare = useTranslations("common.share");
  const tSave = useTranslations("common.save");
  const save = useSaveToggle(saveKey);
  const { share, notice } = useShare({ anchor, title });
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const items = () => Array.from(menuRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"]') ?? []);

  const close = (refocus: boolean) => {
    setOpen(false);
    if (refocus) triggerRef.current?.focus();
  };

  // Focus the first row on open; a press anywhere else closes.
  useEffect(() => {
    if (!open) return;
    items()[0]?.focus();
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
    // `items` and `close` only read refs and set state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const onMenuKey = (e: KeyboardEvent) => {
    const rows = items();
    const at = rows.indexOf(document.activeElement as HTMLElement);
    if (e.key === "Escape") {
      e.preventDefault();
      // Only the menu, not the page's other Escape handlers.
      e.stopPropagation();
      close(true);
    } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const step = e.key === "ArrowDown" ? 1 : -1;
      rows[(at + step + rows.length) % rows.length]?.focus();
    } else if (e.key === "Tab") {
      close(false);
    }
  };

  const choose = (action: () => void) => {
    close(true);
    action();
  };

  const copied = notice === "copied";
  const shareLabel = copied ? tShare("copied") : notice === "failed" ? tShare("failed") : tShare("share");

  return (
    <div ref={rootRef} className={clsx("relative", className)}>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={tShare("more")}
        title={tShare("more")}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        className={clsx(ICON_CHIP, ICON_CHIP_SIZE, open || copied ? ICON_CHIP_ON : ICON_CHIP_OFF)}
      >
        {copied ? (
          <Check size={14} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Ellipsis size={14} strokeWidth={1.8} aria-hidden="true" />
        )}
        {save.saved ? (
          <span
            aria-hidden="true"
            className="absolute -end-0.5 -top-0.5 size-2 rounded-full border border-[var(--color-surface-3)] bg-[var(--color-cyan)]"
          />
        ) : null}
      </button>

      {open ? (
        <div
          ref={menuRef}
          id={menuId}
          role="menu"
          aria-label={tShare("more")}
          onKeyDown={onMenuKey}
          className="popup-panel-enter absolute end-0 top-full z-20 mt-1.5 min-w-[12rem] rounded-[14px] border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-3)] p-1 shadow-[0_18px_44px_-18px_rgb(0_0_0/0.55)]"
        >
          <button type="button" role="menuitem" onClick={() => choose(save.toggle)} className={ROW}>
            <Bookmark
              size={16}
              strokeWidth={1.6}
              aria-hidden="true"
              fill={save.saved ? "currentColor" : "none"}
              className="shrink-0 text-[var(--color-cyan)]"
            />
            {save.saved ? tSave("remove") : tSave("save")}
          </button>
          <button type="button" role="menuitem" onClick={() => choose(share)} className={ROW}>
            <Share size={16} strokeWidth={1.6} aria-hidden="true" className="shrink-0 text-[var(--color-cyan)]" />
            {tShare("share")}
          </button>
        </div>
      ) : null}

      <span role="status" className="sr-only">
        {notice ? shareLabel : save.failed ? save.label : ""}
      </span>
    </div>
  );
}
