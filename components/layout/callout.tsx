import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";

export type CalloutVariant = "intuition" | "math" | "warning" | "info" | "note";

export interface CalloutProps {
  variant: CalloutVariant;
  children: ReactNode;
  className?: string;
}

/** Label and accent colour (a CSS variable name) per variant. */
const INTUITION_STYLE = { label: "INTUITION", tone: "--color-amber" } as const;

const VARIANT_STYLES: Record<CalloutVariant, { label: string; tone: string }> = {
  intuition: INTUITION_STYLE,
  math: { label: "MATH", tone: "--color-cyan" },
  warning: { label: "CAUTION", tone: "--color-magenta" },
  info: { label: "INFO", tone: "--color-cyan-dim" },
  note: { label: "NOTE", tone: "--color-fg-3" },
};

/**
 * An aside in an article: a rounded tile tinted by its variant, with the
 * variant named in a pill.
 */
export function Callout({ variant, children, className }: CalloutProps) {
  const style = VARIANT_STYLES[variant] ?? INTUITION_STYLE;
  return (
    <aside
      style={{ "--callout": `var(${style.tone})` } as CSSProperties}
      className={clsx(
        "my-8 rounded-[var(--radius-tile)] border px-5 py-5 md:px-6",
        "border-[color-mix(in_srgb,var(--callout)_30%,var(--color-fg-4))]",
        "bg-[linear-gradient(135deg,color-mix(in_srgb,var(--callout)_7%,var(--color-surface-3))_0%,var(--color-surface-3)_55%)]",
        className,
      )}
    >
      <div
        className={clsx(
          "mb-3 inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1",
          "font-mono text-[10px] uppercase leading-none tracking-wider",
          "border-[color-mix(in_srgb,var(--callout)_45%,transparent)]",
          "bg-[color-mix(in_srgb,var(--callout)_10%,transparent)] text-[var(--callout)]",
        )}
      >
        <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />
        {style.label}
      </div>
      <div className="text-[var(--color-fg-1)] [&>:first-child]:mt-0 [&>:last-child]:mb-0">
        {children}
      </div>
    </aside>
  );
}
