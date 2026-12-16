"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { getBranch, getTopic } from "@/lib/content/branches";
import { toTitleCase } from "@/lib/seo/title";
import { ArrowLeft } from "@/components/ui/icons";

function uppercaseSlug(slug: string): string {
  return slug.replace(/-/g, " ").toUpperCase();
}

export function TopicBreadcrumb() {
  const pathname = usePathname();
  const tBranches = useTranslations("home.branches");
  const tTopics = useTranslations("home.topics");
  const tProblems = useTranslations("common.problems");
  const tNav = useTranslations("common.nav");

  if (!pathname || pathname === "/") return null;

  const segments = pathname.split("/").filter(Boolean);
  if (segments.length < 2) return null;

  const [branchSlug, topicSlug] = segments;
  // On a problem page the topic is one level up, so it becomes a link.
  const isProblemPage = segments[2] === "problems" && segments.length > 3;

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

  // "Back" goes one level up: from a problem to its topic, from a topic to its branch.
  const backHref = isProblemPage ? `/${branchSlug}/${topicSlug}` : `/${branchSlug}`;
  const backTo = isProblemPage ? topicLabel : branchLabel;

  return (
    <nav
      aria-label="Breadcrumb"
      data-article-slot="breadcrumb"
      className="flex min-w-0 items-center gap-3 px-1 pb-2 md:pb-3"
    >
      <Link
        href={backHref}
        aria-label={`${tNav("back")}: ${backTo}`}
        className="nav-link inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] px-3.5 text-[13px] font-medium text-[var(--color-fg-1)] transition-[border-color,color] duration-[var(--duration-fast)] ease-out hover:border-[var(--color-cyan)] hover:text-[var(--color-cyan)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none"
      >
        <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
        {tNav("back")}
      </Link>

      {/* The path, as plain links. */}
      <ol className="m-0 flex min-w-0 list-none items-center gap-1.5 p-0 text-[13px] text-[var(--color-fg-2)]">
        <li className="shrink-0">
          <Link href={`/${branchSlug}`} className={CRUMB}>
            {toTitleCase(branchLabel)}
          </Link>
        </li>
        <li aria-hidden="true" className="shrink-0 text-[var(--color-fg-4)]">/</li>
        {isProblemPage ? (
          <>
            <li className="min-w-0 truncate">
              <Link href={`/${branchSlug}/${topicSlug}`} className={CRUMB}>
                {toTitleCase(topicLabel)}
              </Link>
            </li>
            <li aria-hidden="true" className="shrink-0 text-[var(--color-fg-4)]">/</li>
            <li aria-current="page" className="shrink-0 text-[var(--color-fg-1)]">
              {tProblems("eyebrow")}
            </li>
          </>
        ) : (
          <li aria-current="page" className="min-w-0 truncate text-[var(--color-fg-1)]">
            {toTitleCase(topicLabel)}
          </li>
        )}
      </ol>
    </nav>
  );
}

const CRUMB =
  "nav-link rounded-sm underline-offset-4 transition-colors hover:text-[var(--color-cyan)] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)] motion-reduce:transition-none";
