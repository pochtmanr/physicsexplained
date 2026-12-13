import type { ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

/** Small mono heading above each block in the account sheet. */
export const ACCOUNT_LABEL = "font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]";

/** A red-tinted tile for a sign-in, checkout or cancel error. */
export function ErrorTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="alert"
      className={`flex items-start gap-3 rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--color-red)_40%,transparent)] bg-[color-mix(in_srgb,var(--color-red)_8%,var(--color-surface-2))] px-4 py-3 text-start text-sm text-[var(--color-fg-1)] ${className ?? ""}`}
    >
      <AlertTriangle size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-[var(--color-red)]" />
      <span className="min-w-0 break-words">{children}</span>
    </div>
  );
}
