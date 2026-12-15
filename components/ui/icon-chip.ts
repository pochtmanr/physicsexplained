/**
 * The round icon control used on figures and page headers: Save, Share,
 * Expand, More and Close all draw from here, so they look like one family.
 * 32px drawn, 44px to the touch.
 */
export const ICON_CHIP =
  "relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border font-mono text-[11px] uppercase tracking-wider outline-none " +
  "transition-colors duration-[var(--duration-fast)] ease-[var(--ease-standard)] motion-reduce:transition-none " +
  "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 " +
  "pointer-coarse:before:absolute pointer-coarse:before:left-1/2 pointer-coarse:before:top-1/2 pointer-coarse:before:size-11 pointer-coarse:before:-translate-x-1/2 pointer-coarse:before:-translate-y-1/2 pointer-coarse:before:content-['']";

/** At rest. */
export const ICON_CHIP_OFF =
  "border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)]";

/** Switched on (saved, menu open, link copied). */
export const ICON_CHIP_ON =
  "border-[var(--color-cyan)] bg-[color-mix(in_srgb,var(--color-cyan)_14%,var(--color-surface-2))] text-[var(--color-cyan)]";

/** The square size for an icon-only chip. */
export const ICON_CHIP_SIZE = "size-8";
