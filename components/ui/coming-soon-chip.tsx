import clsx from "clsx";
import { CalendarDays } from "@/components/ui/icons";

/**
 * The magenta "Coming soon" pill with a calendar icon, for branches that are
 * not live yet: on branch cards and in their branch page hero. The light
 * theme's magenta in both themes, so white text on it passes AA
 * (--color-magenta is too bright in dark).
 */
export function ComingSoonChip({ label, className }: { label: string; className?: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full bg-[#b6219e] px-3 py-1 font-sans text-[0.7rem] font-semibold uppercase leading-[1.3] tracking-[0.1em] text-white",
        className,
      )}
    >
      <CalendarDays size={14} aria-hidden="true" />
      {label}
    </span>
  );
}
