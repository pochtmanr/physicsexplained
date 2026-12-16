import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";
import type { Branch } from "@/lib/content/types";
import { PageHero } from "@/components/layout/page-hero";
import { branchIcon } from "@/components/ui/branch-icons";
import { BranchFigure } from "@/components/sections/branch-figures/branch-figure";
import { isBranchFigureKind } from "@/components/sections/branch-figures/points";
import { BranchIntroButton } from "@/components/layout/branch-intro-button";
import { ComingSoonChip } from "@/components/ui/coming-soon-chip";

interface BranchHeroProps {
  branch: Branch;
  /** Extra content inside the hero's shell, below the card. */
  children?: ReactNode;
}

/**
 * A branch page's opening block: a PageHero with the branch's icon and name as
 * the h1 (so the reader knows where they are), its one-line subtitle, a
 * topic/reading-time line (or a "Coming soon" chip) and an "Introduction"
 * button that opens the branch's short introduction in a dialog (when the
 * locale has one). The branch's dot figure heads that dialog, not the hero.
 */
/** "CLASSICAL MECHANICS" → "Classical mechanics"; text that is not all capitals is kept. */
function sentenceCase(s: string): string {
  if (s !== s.toUpperCase()) return s;
  const lower = s.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

export async function BranchHero({ branch, children }: BranchHeroProps) {
  const tBranches = await getTranslations("home.branches");
  const tMeta = await getTranslations("home.topics.meta");
  const totalMinutes = branch.topics.reduce((s, t) => s + t.readingMinutes, 0);

  const items = tBranches.raw("items") as Record<
    string,
    { title: string; subtitle: string; description?: string; intro?: string[] } | undefined
  >;
  const item = items[branch.slug];
  const title = item?.title ?? branch.title;
  const subtitle = item?.subtitle ?? branch.subtitle;
  const live = branch.status === "live";
  const intro = item?.intro ?? [];

  return (
    <PageHero
      icon={branchIcon(branch.slug)}
      title={sentenceCase(title)}
      intro={subtitle}
      meta={
        live
          ? tMeta("topicsTotal", { count: branch.topics.length, minutes: totalMinutes })
          : <ComingSoonChip label={tBranches("comingSoon")} />
      }
      actions={
        intro.length > 0 ? (
          <BranchIntroButton
            label={tBranches("introButton")}
            eyebrow={tBranches("introEyebrow")}
            closeLabel={tBranches("introClose")}
            title={sentenceCase(title)}
            paragraphs={intro}
            figure={
              isBranchFigureKind(branch.slug) ? (
                <BranchFigure
                  kind={branch.slug}
                  className={
                    live
                      ? "h-full w-full text-[var(--color-cyan-dim)]"
                      : "h-full w-full text-[var(--color-magenta)]"
                  }
                />
              ) : undefined
            }
          />
        ) : undefined
      }
    >
      {children}
    </PageHero>
  );
}
