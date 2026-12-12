import clsx from "clsx";
import styles from "@/components/sections/section-frame.module.css";

interface Props {
  /** Optional eyebrow label rendered above the top-left of the frame, e.g. "FIG.01 · THE EPICYCLE". */
  figLabel?: string;
  /** Short call to action revealed after the label on hover/focus. Needs `interactive` and a `group` ancestor. */
  figHint?: string;
  /** "muted" drops the label to light gray so it does not compete with the page's main copy. */
  captionTone?: "accent" | "muted";
  /** "rounded" is the home page's soft well: rounded corners, darker fill, no corner squares. */
  shape?: "square" | "rounded";
  /** Marks the frame as a click target: hairline, corners and label light up when a `group` ancestor is hovered or focused. */
  interactive?: boolean;
  /** Extra classes for the outer shell (positioning, width). */
  className?: string;
  /** Extra classes for the inner content container (padding overrides, etc). */
  innerClassName?: string;
  children: React.ReactNode;
}

/**
 * Reusable hairline shell with four corner-square accents — the framed-figure
 * chrome used across the site. Pass `figLabel` to render a small mono eyebrow
 * above the top-left corner (the "FIG.XX" treatment used on scene cards).
 */
export function FramedCard({
  figLabel,
  figHint,
  captionTone = "accent",
  shape = "square",
  interactive = false,
  className,
  innerClassName,
  children,
}: Props) {
  return (
    <div
      className={clsx(
        styles.shell,
        shape === "rounded" && styles.rounded,
        interactive && styles.interactive,
        "relative",
        className,
      )}
    >
      <span className={`${styles.shellCorner} ${styles.scTl}`} aria-hidden="true" />
      <span className={`${styles.shellCorner} ${styles.scTr}`} aria-hidden="true" />
      <span className={`${styles.shellCorner} ${styles.scBl}`} aria-hidden="true" />
      <span className={`${styles.shellCorner} ${styles.scBr}`} aria-hidden="true" />
      {figLabel ? (
        <div
          className={clsx(
            "pointer-events-none absolute start-0 flex items-baseline gap-2 px-2 font-mono text-xs uppercase tracking-[0.2em] transition-colors duration-[var(--duration-fast)]",
            shape === "rounded" ? "-top-6 ps-3" : "-top-4",
            captionTone === "muted" ? "text-[var(--color-fg-3)]" : "text-[var(--color-cyan-dim)]",
            interactive && "group-hover:text-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)]",
          )}
        >
          <span>{figLabel}</span>
          {interactive && figHint ? (
            <span
              aria-hidden="true"
              className="opacity-0 transition-opacity duration-[var(--duration-fast)] group-hover:opacity-100 group-focus-visible:opacity-100"
            >
              · {figHint} <span className="inline-block rtl:-scale-x-100">→</span>
            </span>
          ) : null}
        </div>
      ) : null}
      <div className={clsx(styles.shellInner, "p-4 md:p-6", innerClassName)}>
        {children}
      </div>
    </div>
  );
}
