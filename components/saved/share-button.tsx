"use client";

import { clsx } from "clsx";
import { Check, Share } from "lucide-react";
import { useTranslations } from "next-intl";
import { ICON_CHIP, ICON_CHIP_OFF, ICON_CHIP_ON, ICON_CHIP_SIZE } from "@/components/ui/icon-chip";
import { useShare } from "./use-share";

export interface ShareButtonProps {
  /** The element id to link to on this page (a figure's anchor). Left out: the page. */
  anchor?: string | null;
  /** Offered to the share sheet with the link. */
  title?: string;
  className?: string;
}

/**
 * Shares a link to the page, or to a place on it: the device's share sheet
 * where there is one, otherwise a copy to the clipboard, confirmed by a tick.
 */
export function ShareButton({ anchor, title, className }: ShareButtonProps) {
  const t = useTranslations("common.share");
  const { share, notice } = useShare({ anchor, title });
  const label = notice === "copied" ? t("copied") : notice === "failed" ? t("failed") : t("share");

  return (
    <>
      <button
        type="button"
        onClick={share}
        aria-label={t("share")}
        title={label}
        className={clsx(
          ICON_CHIP,
          ICON_CHIP_SIZE,
          notice === "copied" ? ICON_CHIP_ON : ICON_CHIP_OFF,
          notice === "failed" && "!border-[var(--color-magenta)] !text-[var(--color-magenta)]",
          className,
        )}
      >
        {notice === "copied" ? (
          <Check size={14} strokeWidth={1.8} aria-hidden="true" />
        ) : (
          <Share size={14} strokeWidth={1.6} aria-hidden="true" />
        )}
      </button>
      <span role="status" className="sr-only">
        {notice ? label : ""}
      </span>
    </>
  );
}
