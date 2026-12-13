"use client";

import Link from "next/link";
import { useTranslations } from "next-intl";
import { usePathname } from "@/i18n/navigation";
import { getBranch, getTopic } from "@/lib/content/branches";

function uppercaseSlug(slug: string): string {
  return slug.replace(/-/g, " ").toUpperCase();
}

export function TopicBreadcrumb() {
  const pathname = usePathname();
  const tBranches = useTranslations("home.branches");
  const tTopics = useTranslations("home.topics");

  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) return null;

  const [branchSlug, topicSlug] = segments;

  const branch = getBranch(branchSlug);
  const branchItems = tBranches.raw("items") as Record<
    string,
    { title?: string; subtitle?: string } | undefined
  >;
  const branchLabel =
    branchItems[branchSlug]?.title ??
    (branch ? branch.title : uppercaseSlug(branchSlug));

  const topic = getTopic(branchSlug, topicSlug);
  const topicItems = tTopics.raw("items") as Record<
    string,
    { title?: string; subtitle?: string; eyebrow?: string } | undefined
  >;
  const topicLabel =
    topicItems[topicSlug]?.title ??
    (topic ? topic.title : uppercaseSlug(topicSlug));

  return (
    <nav
      aria-label="Breadcrumb"
      data-article-slot="breadcrumb"
      className="flex min-w-0 items-center gap-2 px-1 pb-2 font-mono text-[11px] uppercase tracking-wider md:pb-3"
    >
      <Link
        href={`/${branchSlug}`}
        className="nav-link inline-flex h-8 shrink-0 items-center gap-2 rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] px-3.5 text-[var(--color-fg-2)] transition-[border-color,color] duration-[var(--duration-fast)] ease-out hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
      >
        <span aria-hidden="true" className="rtl:-scale-x-100">
          ←
        </span>
        {branchLabel}
      </Link>
      <span aria-hidden="true" className="text-[var(--color-fg-4)]">/</span>
      <span aria-current="page" className="min-w-0 truncate text-[var(--color-fg-1)]">
        {topicLabel}
      </span>
    </nav>
  );
}
