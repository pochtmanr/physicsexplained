import type { ReactNode } from "react";
import clsx from "clsx";
import type { AppIcon } from "@/components/ui/icons";

export type BadgeTone = "neutral" | "cyan" | "info" | "mint" | "amber" | "magenta" | "red";

const TONE: Record<BadgeTone, string> = {
  neutral: "[--badge:var(--color-fg-2)]",
  cyan: "[--badge:var(--color-cyan)]",
  info: "[--badge:var(--color-info)]",
  mint: "[--badge:var(--color-mint)]",
  amber: "[--badge:var(--color-amber)]",
  magenta: "[--badge:var(--color-magenta)]",
  red: "[--badge:var(--color-red)]",
};

/** A small pill for a status or a tag ("Beta", "Active", "Cancelled"). */
export function Badge({
  tone = "neutral",
  dot = false,
  icon: Icon,
  className,
  children,
}: {
  tone?: BadgeTone;
  /** Leading dot, for live statuses. */
  dot?: boolean;
  /** Leading icon, in the badge's colour. Takes the place of the dot. */
  icon?: AppIcon;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={clsx(
        TONE[tone],
        "inline-flex h-6 items-center gap-1.5 rounded-full border px-2.5 ui-label text-[12px] whitespace-nowrap",
        "border-[color-mix(in_srgb,var(--badge)_45%,transparent)] bg-[color-mix(in_srgb,var(--badge)_12%,transparent)] text-[var(--badge)]",
        className,
      )}
    >
      {Icon ? (
        <Icon size={12} aria-hidden="true" className="shrink-0" />
      ) : dot ? <span aria-hidden="true" className="size-1.5 rounded-full bg-[var(--badge)]" /> : null}
      {children}
    </span>
  );
}
