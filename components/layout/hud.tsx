import clsx from "clsx";
import type { ReactNode } from "react";

export interface HUDProps {
  children: ReactNode;
  className?: string;
}

/**
 * Mono corner readout for live scene values.
 * Use inside SceneCard via the `hud` prop.
 */
export function HUD({ children, className }: HUDProps) {
  return (
    <div
      className={clsx(
        "rounded-[10px] border border-[var(--color-fg-4)] bg-[color-mix(in_srgb,var(--color-surface-1)_75%,transparent)] px-2.5 py-1",
        "font-mono text-xs text-[var(--color-fg-1)] backdrop-blur-sm",
        className,
      )}
    >
      {children}
    </div>
  );
}
