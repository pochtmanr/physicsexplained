import type { ReactNode } from "react";
import { Notice } from "./notice";

/** Small mono heading above each block on the account and billing pages. */
export const ACCOUNT_LABEL = "font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]";

/** A red-tinted tile for a sign-in, checkout or cancel error. */
export function ErrorTile({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <Notice tone="red" className={className}>
      {children}
    </Notice>
  );
}
