import { forwardRef, type ReactNode } from "react";
import clsx from "clsx";
import { PAGE_SHELL } from "@/lib/layout";

/**
 * A sticky pill bar of chips under a page hero (modules on a branch page,
 * categories on the dictionary). Same glassy pill as the nav.
 * Put `<a>`s or `<Link>`s with `chipClass(active)` inside.
 */
export const ChipBar = forwardRef<
  HTMLDivElement,
  { label: string; children: ReactNode; className?: string }
>(function ChipBar({ label, children, className }, ref) {
  return (
    <nav
      aria-label={label}
      className={clsx(
        PAGE_SHELL,
        "sticky top-[calc(var(--nav-offset)+0.5rem)] z-40 mt-2 md:mt-4",
        "transition-[top] duration-[var(--duration-base)] ease-[var(--ease-emphasized)] motion-reduce:transition-none",
        className,
      )}
    >
      <div
        ref={ref}
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[color-mix(in_srgb,var(--color-surface-raised)_82%,transparent)] p-1.5 shadow-[var(--shadow-raised)] backdrop-blur-[16px] backdrop-saturate-[1.4]"
      >
        {children}
      </div>
    </nav>
  );
});

/**
 * Class string for one chip in a ChipBar.
 *
 * `solid`: a framed chip in its own colour that fills with that colour when
 * selected. Set the colour as `--chip` on the element (defaults to cyan).
 * Selected text uses `--color-on-ink`: dark on the bright dark-theme fills,
 * white on the deep light-theme ones.
 */
export function chipClass(active: boolean, { solid = false }: { solid?: boolean } = {}): string {
  if (solid) {
    return clsx(
      "nav-link group inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border px-3 text-[13px] font-medium whitespace-nowrap",
      "transition-[border-color,background-color,color,box-shadow] duration-[var(--duration-fast)] ease-out motion-reduce:transition-none",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--chip,var(--color-cyan))] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)]",
      active
        ? "border-transparent bg-[var(--chip,var(--color-cyan))] text-[var(--color-on-ink)] shadow-[0_6px_16px_-8px_var(--chip,var(--color-cyan))]"
        : "border-[color-mix(in_srgb,var(--chip,var(--color-cyan))_45%,transparent)] text-[var(--color-fg-1)] hover:border-[var(--chip,var(--color-cyan))] hover:bg-[color-mix(in_srgb,var(--chip,var(--color-cyan))_10%,transparent)] hover:text-[var(--color-fg-0)]",
    );
  }
  return clsx(
    "nav-link group inline-flex h-8 shrink-0 items-center gap-2 rounded-full border px-3.5 ui-label text-[12px] whitespace-nowrap",
    "transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
    active
      ? "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint,14%),transparent)] text-[var(--color-cyan)]"
      : "border-transparent text-[var(--color-fg-2)] hover:border-[var(--color-fg-4)] hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-fg-0)]",
  );
}

/** Class for the count/index span inside a chip. */
export function chipCountClass(active: boolean, { solid = false }: { solid?: boolean } = {}): string {
  if (solid) {
    return clsx("font-mono text-[11px] tabular-nums", active ? "opacity-75" : "text-[var(--color-fg-3)]");
  }
  return clsx(
    "font-semibold tabular-nums",
    active ? "text-[var(--color-cyan)] opacity-70" : "text-[var(--color-fg-3)]",
  );
}

/** Class for a solid chip's icon: the chip's colour, or the text colour when filled. */
export function chipIconClass(active: boolean): string {
  return clsx("shrink-0", !active && "text-[var(--chip,var(--color-cyan))]");
}

/**
 * Class for a chip's label: cut with an ellipsis past a fixed width, so a long
 * module name does not stretch its chip. Give the chip a `title` with the
 * full text.
 */
export const CHIP_TEXT = "min-w-0 max-w-[11rem] truncate";
