"use client";

import { clsx } from "clsx";
import { Bookmark } from "lucide-react";
import { useTranslations } from "next-intl";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_ON, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";
import { useSaveToggle } from "./use-save-toggle";
import styles from "./save-button.module.css";

export interface SaveButtonProps {
  /** What to save. Left out: the page being read, worked out from its path. */
  itemKey?: string | null;
  /**
   * `chip`: a small round icon, for a figure's button row or a list card.
   * `labelled`: icon and word, for a page header.
   */
  variant?: "chip" | "labelled";
  className?: string;
}

/**
 * The bookmark: saves a page, a term or a figure to the reader's dashboard.
 * Signed out, it sends them to sign in and finishes the save when they return.
 */
export function SaveButton({ itemKey, variant = "chip", className }: SaveButtonProps) {
  const t = useTranslations("common.save");
  const { key, saved, label, failed, justSaved, toggle } = useSaveToggle(itemKey);
  if (!key) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      data-saved={saved}
      className={clsx(
        ICON_CHIP,
        saved ? ICON_CHIP_ON : ICON_CHIP_OFF,
        variant === "chip" ? ICON_CHIP_SIZE : "h-8 px-3",
        failed && "!border-[var(--color-magenta)] !text-[var(--color-magenta)]",
        className,
      )}
    >
      <Bookmark
        size={14}
        strokeWidth={1.6}
        aria-hidden="true"
        fill={saved ? "currentColor" : "none"}
        className={clsx(justSaved && styles.pop)}
      />
      {variant === "labelled" ? <span>{saved ? t("saved") : t("save")}</span> : null}
    </button>
  );
}
