import type { ReactNode } from "react";
import clsx from "clsx";
import type { AppIcon } from "@/components/ui/icons";

/** A heading's text with a cyan icon before it, sized to the text. */
export function IconTitle({ icon: Icon, children, mirror = false }: { icon: AppIcon; children: ReactNode; mirror?: boolean }) {
  return (
    <>
      <Icon
        aria-hidden="true"
        size="0.85em"
        className={clsx(
          "me-[0.3em] inline-block align-[-0.05em] text-[var(--color-cyan)]",
          mirror && "rtl:-scale-x-100",
        )}
      />
      {children}
    </>
  );
}
