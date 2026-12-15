import type { ReactNode } from "react";
import clsx from "clsx";
import { AlertTriangle, CheckCircle2, Info } from "@/components/ui/icons";

export type NoticeTone = "neutral" | "mint" | "amber" | "red";

const TONE: Record<NoticeTone, { color: string; Icon: typeof Info }> = {
  neutral: { color: "var(--color-fg-2)", Icon: Info },
  mint: { color: "var(--color-mint)", Icon: CheckCircle2 },
  amber: { color: "var(--color-amber)", Icon: AlertTriangle },
  red: { color: "var(--color-red)", Icon: AlertTriangle },
};

/**
 * A tinted tile that tells the reader the state of something (paid, past due,
 * cancelled, failed) and, at most, offers the one action that resolves it.
 */
export function Notice({
  tone = "neutral",
  title,
  children,
  action,
  className,
}: {
  tone?: NoticeTone;
  title?: ReactNode;
  children?: ReactNode;
  /** One button or link, at the end of the tile. */
  action?: ReactNode;
  className?: string;
}) {
  const { color, Icon } = TONE[tone];
  return (
    <div
      // Problems interrupt a screen reader; the rest is read when it gets there.
      role={tone === "red" || tone === "amber" ? "alert" : "status"}
      style={{ "--notice": color } as React.CSSProperties}
      className={clsx(
        "flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[var(--radius-tile)] border px-4 py-3 text-start",
        "border-[color-mix(in_srgb,var(--notice)_40%,transparent)] bg-[color-mix(in_srgb,var(--notice)_8%,var(--color-surface-2))]",
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 basis-64 items-start gap-3">
        <Icon size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--notice)]" />
        <div className="min-w-0 break-words text-sm leading-relaxed text-[var(--color-fg-1)]">
          {title ? <p className="text-[var(--color-fg-0)]">{title}</p> : null}
          {children}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
