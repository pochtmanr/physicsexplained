import { forwardRef } from "react";
import { clsx } from "clsx";

/**
 * Shared button styling for the whole UI. Controls read as raised panel keycaps
 * — a faint top-edge highlight + soft drop shadow at rest (--shadow-control),
 * a glow on hover (the key stays in place), and a pressed-in key on click — on the
 * oscilloscope-panel identity (cyan phosphor accent, hairline borders).
 *
 * Filled variants take their text colour from --color-on-accent / --color-on-danger
 * so the label stays AA in both themes. On touch screens every control gets an
 * invisible ::before that extends its hit area to 44px+ without changing its size.
 *
 * Exported as both a `<button>` component and a `buttonVariants()` class string,
 * so the many `<Link>`-as-button call sites can share the exact same styling:
 *   <Link className={buttonVariants({ variant: "primary", size: "cta" })} />
 */

export type ButtonVariant =
  | "primary"
  | "ink"
  | "black"
  | "secondary"
  | "ghost"
  | "icon"
  | "danger"
  | "danger-solid";
export type ButtonSize = "sm" | "icon" | "icon-lg" | "cta" | "cta-row" | "hero";

const BASE =
  "group relative inline-flex items-center justify-center gap-2 " +
  "ui-label rounded-full " +
  "transition-[box-shadow,background-color,border-color,color,transform] " +
  "duration-[var(--duration-fast)] ease-out " +
  "active:translate-y-px " +
  "motion-reduce:transition-none motion-reduce:active:translate-y-0 " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] " +
  "focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-bg-0)] " +
  "disabled:opacity-60 disabled:pointer-events-none " +
  // Touch hit area: at least 2.75rem (49.5px) tall and wide, centred on the control.
  "pointer-coarse:before:absolute pointer-coarse:before:content-[''] " +
  "pointer-coarse:before:left-1/2 pointer-coarse:before:top-1/2 " +
  "pointer-coarse:before:min-h-11 pointer-coarse:before:min-w-11 " +
  "pointer-coarse:before:h-full pointer-coarse:before:w-full " +
  "pointer-coarse:before:-translate-x-1/2 pointer-coarse:before:-translate-y-1/2";

// Inset shadow for the pressed key — replaces the raised bevel while held down.
const PRESS = "active:shadow-[var(--shadow-press)]";

const VARIANTS: Record<ButtonVariant, string> = {
  // Filled accent with a resting phosphor glow — the primary CTA. Its text is
  // always white (see --color-accent-fill in globals.css). The transparent
  // border keeps padding-sized buttons the same height as bordered variants.
  primary:
    "border border-transparent bg-[var(--color-accent-fill)] text-[var(--color-on-accent)] shadow-[var(--shadow-control-primary)] " +
    "hover:bg-[var(--color-accent-fill-hover)] " +
    "hover:shadow-[var(--shadow-control-primary-hover)]",
  // Solid neutral — the second strong CTA, for where the accent is already
  // taken. Near-black in light, near-white in dark (--color-ink-fill).
  ink:
    "border border-transparent bg-[var(--color-ink-fill)] text-[var(--color-on-ink)] shadow-[var(--shadow-control)] " +
    "hover:bg-[var(--color-ink-fill-hover)] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Pure black in both themes, like GitHub's own buttons: the GitHub CTA and
  // the final "Delete account". A faint hairline keeps it visible on the
  // dark theme's near-black surfaces.
  black:
    "border border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] bg-[#000] text-white shadow-[var(--shadow-control)] " +
    "hover:bg-[#24292f] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Cyan outline over a faint cyan surface fill — secondary actions.
  secondary:
    "border border-[var(--color-cyan)] text-[var(--color-cyan)] " +
    "bg-[var(--color-accent-soft)] shadow-[var(--shadow-control)] " +
    "hover:bg-[var(--color-accent-soft-hover)] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Hairline chrome over a faint neutral fill — nav controls.
  ghost:
    "border border-[var(--color-fg-4)] text-[var(--color-fg-1)] " +
    "bg-[color-mix(in_srgb,var(--color-fg-4)_22%,transparent)] shadow-[var(--shadow-control)] " +
    "hover:border-[var(--color-cyan-dim)] hover:text-[var(--color-cyan-dim)] " +
    "hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Same chrome as ghost, used with the square `icon` size.
  icon:
    "border border-[var(--color-fg-4)] text-[var(--color-fg-1)] " +
    "bg-[color-mix(in_srgb,var(--color-fg-4)_22%,transparent)] shadow-[var(--shadow-control)] " +
    "hover:border-[var(--color-cyan-dim)] hover:text-[var(--color-cyan-dim)] " +
    "hover:bg-[color-mix(in_srgb,var(--color-fg-4)_45%,transparent)] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Magenta outline over a faint magenta fill — destructive secondary actions
  // (sign out, delete-all-chats, cancel). Mirrors `secondary` with the warning hue.
  danger:
    "border border-[var(--color-magenta)] text-[var(--color-magenta)] " +
    "bg-[color-mix(in_srgb,var(--color-magenta)_7%,transparent)] shadow-[var(--shadow-control)] " +
    "hover:bg-[color-mix(in_srgb,var(--color-magenta)_14%,transparent)] " +
    "hover:shadow-[var(--shadow-control-hover)]",
  // Filled magenta with a resting glow — the confirm step of a destructive action.
  // Mirrors `primary` with the warning hue.
  "danger-solid":
    "border border-transparent bg-[var(--color-magenta)] text-[var(--color-on-danger)] shadow-[var(--shadow-control-danger)] " +
    "hover:bg-[color-mix(in_srgb,var(--color-magenta)_90%,var(--accent-hover-mix))] " +
    "hover:shadow-[var(--shadow-control-danger-hover)]",
};

// Pressed-in keycap for segmented toggles when selected — a cyan surface fill with
// an inset shadow (the inverse of the raised resting bevel). Inactive toggles fall
// back to the `ghost` chrome.
const ACTIVE =
  "border border-[var(--color-cyan)] text-[var(--color-cyan)] " +
  "bg-[color-mix(in_srgb,var(--color-cyan)_var(--toggle-active-tint),transparent)] " +
  "shadow-[inset_0_2px_4px_-1px_color-mix(in_srgb,var(--color-cyan)_35%,transparent)]";

const SIZES: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs",
  icon: "h-8 w-8",
  "icon-lg": "h-9 w-9",
  cta: "px-4 py-2 text-xs md:px-6 md:py-3 md:text-sm",
  // Landing-section CTA — a full-width keycap row on mobile (same px-4/py-3
  // metrics as the mobile-nav drawer rows), collapsing to the compact `sm`
  // chrome from md up.
  "cta-row": "w-full px-4 py-3 text-xs md:w-auto md:h-8 md:px-3 md:py-0",
  // Hero CTA — `cta-row` on mobile; from md up one step taller than the
  // section CTAs, so it leads without dwarfing the heading beside it.
  hero: "w-full px-4 py-3 text-xs md:w-auto md:h-9 md:px-4 md:py-0",
};

export interface ButtonVariantsOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /**
   * Toggle state for segmented controls. When set, the button renders the
   * pressed-in `ACTIVE` look while `true` and the `ghost` chrome while `false`
   * (ignoring `variant`). Leave `undefined` for normal, non-toggle buttons.
   */
  active?: boolean;
  className?: string;
}

export function buttonVariants({
  variant = "ghost",
  size = "sm",
  active,
  className,
}: ButtonVariantsOptions = {}): string {
  const look =
    active === undefined ? VARIANTS[variant] : active ? ACTIVE : VARIANTS.ghost;
  return clsx(BASE, PRESS, look, SIZES[size], className);
}

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Toggle state — renders the pressed-in look and sets `aria-pressed`. */
  active?: boolean;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant, size, active, className, type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      aria-pressed={active}
      className={buttonVariants({ variant, size, active, className })}
      {...props}
    />
  ),
);

Button.displayName = "Button";
