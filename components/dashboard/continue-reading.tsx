"use client";

import { clsx } from "clsx";
import { ArrowRight, BookOpenText } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import surface from "@/components/sections/surface.module.css";
import { getBranch, getTopic } from "@/lib/content/branches";
import { useRecentTopics } from "@/lib/nav/recent";
import { EmptyState } from "./dash-page";

/**
 * The topics this browser opened last. They are remembered on the device
 * (the navbar's "Continue reading" uses the same list), not in the account.
 */
export function ContinueReading() {
  const t = useTranslations("dashboard.home");
  const tTopics = useTranslations("home.topics");
  const items = tTopics.raw("items") as Record<string, { title?: string } | undefined>;
  const recent = useRecentTopics()
    .map((r) => ({ ...r, entry: getTopic(r.branch, r.topic), branchEntry: getBranch(r.branch) }))
    .filter((r) => r.entry && r.branchEntry)
    .slice(0, 4);

  if (recent.length === 0) {
    return (
      <EmptyState
        icon={<BookOpenText size={18} strokeWidth={1.6} />}
        title={t("reading.emptyTitle")}
        text={t("reading.emptyText")}
        action={
          <Link href="/branches" className={buttonVariants({ variant: "primary", className: "nav-link" })}>
            {t("reading.browse")}
          </Link>
        }
      />
    );
  }

  return (
    <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {recent.map((r) => (
        <li key={`${r.branch}/${r.topic}`}>
          <Link
            href={`/${r.branch}/${r.topic}`}
            className={clsx(
              "nav-link",
              surface.card,
              "group flex h-full min-h-20 items-center justify-between gap-3 p-3 outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 md:p-4",
            )}
          >
            <span className="min-w-0">
              <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-[var(--color-cyan-dim)]">
                {r.branchEntry!.title}
              </span>
              <span className="mt-1 block text-sm leading-snug text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-base">
                {items[r.topic]?.title ?? r.entry!.title}
              </span>
            </span>
            <ArrowRight
              size={14}
              strokeWidth={1.6}
              aria-hidden="true"
              className="shrink-0 text-[var(--color-fg-3)] transition-[transform,color] group-hover:translate-x-0.5 group-hover:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:-translate-x-0.5"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}
