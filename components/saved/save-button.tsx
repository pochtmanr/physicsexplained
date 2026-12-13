"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { Bookmark } from "lucide-react";
import { useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { toggleSaved, useSaved } from "@/lib/saved/client-store";
import { hrefForKey, keyFromPathname } from "@/lib/saved/keys";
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

const CHROME =
  "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border font-mono text-[11px] uppercase tracking-wider outline-none " +
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] motion-reduce:transition-none " +
  "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 " +
  // Touch hit area of 44px without changing the drawn size.
  "relative pointer-coarse:before:absolute pointer-coarse:before:left-1/2 pointer-coarse:before:top-1/2 pointer-coarse:before:size-11 pointer-coarse:before:-translate-x-1/2 pointer-coarse:before:-translate-y-1/2 pointer-coarse:before:content-['']";

const OFF =
  "border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]";
const ON =
  "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_14%,var(--color-surface-2))] text-[var(--color-cyan)]";

/**
 * The bookmark: saves a page, a term or a figure to the reader's dashboard.
 * Signed out, it sends them to sign in and finishes the save when they return.
 */
export function SaveButton({ itemKey, variant = "chip", className }: SaveButtonProps) {
  const t = useTranslations("common.save");
  const pathname = usePathname();
  const router = useRouter();
  const { keys } = useSaved();
  const [justSaved, setJustSaved] = useState(false);
  const [failed, setFailed] = useState(false);

  const key = itemKey === undefined ? keyFromPathname(pathname ?? "") : itemKey;
  if (!key) return null;

  const saved = keys.has(key);
  const label = failed ? t("error") : saved ? t("remove") : t("save");

  const onClick = async () => {
    setFailed(false);
    const result = await toggleSaved(key);
    setJustSaved(result === "saved");
    if (result === "error") setFailed(true);
    if (result === "signed-out") {
      // Come back to the thing itself: for a figure, to its anchor.
      const back = hrefForKey(key) ?? pathname ?? "/";
      router.push(`/sign-in?next=${encodeURIComponent(back)}`);
    }
  };

  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={saved}
      aria-label={label}
      title={label}
      data-saved={saved}
      className={clsx(
        CHROME,
        saved ? ON : OFF,
        variant === "chip" ? "size-8" : "h-8 px-3",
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
