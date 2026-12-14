import clsx from "clsx";
import { Info, Lightbulb, NotebookPen, Sigma, TriangleAlert, type LucideIcon } from "lucide-react";
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import surface from "@/components/sections/surface.module.css";
import styles from "./callout.module.css";

export type CalloutVariant = "intuition" | "math" | "warning" | "info" | "note";

export interface CalloutProps {
  variant: CalloutVariant;
  children: ReactNode;
  className?: string;
}

/** Icon and its colour per variant. Only a warning colours its label too. */
const VARIANTS: Record<CalloutVariant, { icon: LucideIcon; tone: string }> = {
  intuition: { icon: Lightbulb, tone: "text-[var(--color-amber)]" },
  math: { icon: Sigma, tone: "text-[var(--color-cyan-dim)]" },
  warning: { icon: TriangleAlert, tone: "text-[var(--color-magenta)]" },
  info: { icon: Info, tone: "text-[var(--color-cyan-dim)]" },
  note: { icon: NotebookPen, tone: "text-[var(--color-fg-2)]" },
};

/**
 * An aside in an article: the same neutral card as formulas and pictures,
 * told apart by its icon and label.
 */
export function Callout({ variant, children, className }: CalloutProps) {
  const t = useTranslations("common.callout");
  // The variant comes from stored content, so it can be one we do not know.
  const kind: CalloutVariant = Object.hasOwn(VARIANTS, variant) ? variant : "intuition";
  const { icon: Icon, tone } = VARIANTS[kind];
  return (
    <aside className={clsx(surface.card, "my-8 px-4 py-4 md:px-5", className)}>
      <div className="mb-2 flex items-center gap-2.5">
        <Icon size={20} strokeWidth={1.5} aria-hidden="true" className={clsx("shrink-0", tone)} />
        <span
          className={clsx(
            "text-base leading-snug font-semibold",
            kind === "warning" ? tone : "text-[var(--color-fg-0)]",
          )}
        >
          {t(kind)}
        </span>
      </div>
      <div className={clsx(styles.body, "text-[var(--color-fg-1)]")}>{children}</div>
    </aside>
  );
}
