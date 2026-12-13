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
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[color-mix(in_srgb,var(--color-surface-1)_82%,transparent)] p-1.5 shadow-[0_10px_30px_-18px_rgb(0_0_0/0.55)] backdrop-blur-[16px] backdrop-saturate-[1.4]"
      >
        {children}
      </div>
    </nav>
  );
});

/** Class string for one chip in a ChipBar. */
export function chipClass(active: boolean): string {
  return clsx(
    "nav-link group inline-flex h-8 shrink-0 items-center gap-2 rounded-full border px-3.5 font-mono text-[11px] uppercase tracking-wider whitespace-nowrap",
    "transition-[border-color,background-color,color] duration-[var(--duration-fast)] ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]",
    active
      ? "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint,14%),transparent)] text-[var(--color-cyan)]"
      : "border-transparent text-[var(--color-fg-2)] hover:border-[var(--color-fg-4)] hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] hover:text-[var(--color-fg-0)]",
  );
}

/** Class for the count/index span inside a chip. */
export function chipCountClass(active: boolean): string {
  return clsx(
    "font-semibold tabular-nums",
    active ? "text-[var(--color-cyan)] opacity-70" : "text-[var(--color-fg-3)]",
  );
}
