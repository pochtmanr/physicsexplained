import clsx from "clsx";
import Link from "next/link";
import { ArrowRight } from "@/components/ui/icons";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/layout/reveal";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import { compareByDifficulty } from "@/lib/content/difficulty";
import { getProblemsForTopic, problemPath } from "@/lib/content/problems";
import { deriveProblemTitle } from "@/lib/content/problem-title";
import { localePath } from "@/lib/i18n-path";

interface Props {
  topicSlug: string;
  /** The page's branch. Each problem links under its own branch, which may differ. */
  branchSlug: string;
  locale: string;
}

/** Practice problems for a topic, easiest first: linked cards in a tray. */
export async function ProblemsSection({ topicSlug, locale }: Props) {
  const problems = [...getProblemsForTopic(topicSlug)].sort(compareByDifficulty);
  if (problems.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "common.problems" });

  return (
    <section className="mb-14 md:mb-20">
      <div className={SECTION_TAG}>{t("eyebrow")}</div>
      <div className="mt-3 mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2 md:mb-6">
        <h2 className="text-2xl leading-[1.15] tracking-tight text-[var(--color-fg-0)] md:text-3xl">
          {t("heading")}
        </h2>
        <Link
          href={localePath(locale, "/train")}
          className="nav-link inline-flex items-center gap-1.5 ui-label text-[12px] text-[var(--color-fg-2)] outline-none transition-colors hover:text-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          {t("allTrainings")}
          <ArrowRight size={12} aria-hidden="true" className="rtl:-scale-x-100" />
        </Link>
      </div>
      <div className={clsx(surface.tray, "p-1.5 sm:p-2 md:p-3")}>
        {/* On phones each problem is one compact row; from sm up, a card in a grid. */}
        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-2 lg:grid-cols-3 2xl:grid-cols-5">
          {problems.map((problem, i) => {
            const isCrossTopic = problem.primaryTopicSlug !== topicSlug;
            const name = deriveProblemTitle(
              problem.id,
              problem.primaryTopicSlug,
              problem.difficulty,
            );
            return (
              <Reveal key={problem.id} index={i} className="h-full">
                <Link
                  href={localePath(locale, problemPath(problem))}
                  className={clsx(
                    surface.card,
                    "group relative grid h-full grid-cols-[6.25rem_minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1 px-3 py-2.5 outline-none",
                    "sm:flex sm:flex-col sm:items-stretch sm:gap-3 sm:p-3 md:min-h-28 md:p-4",
                    "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 active:translate-y-px motion-reduce:transition-none",
                  )}
                >
                  <div className="contents sm:flex sm:items-center sm:justify-between sm:gap-2">
                    <DifficultyChip
                      difficulty={problem.difficulty}
                      label={t(`difficulty.${problem.difficulty}`)}
                      className="col-start-1 row-start-1 self-center justify-self-start"
                    />
                    <span
                      aria-hidden="true"
                      className="col-start-3 row-start-1 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] group-focus-visible:-rotate-45 group-focus-visible:border-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45 rtl:group-focus-visible:rotate-45 max-sm:size-6"
                    >
                      <ArrowRight size={14} />
                    </span>
                  </div>
                  <div
                    title={name}
                    className="col-start-2 row-start-1 min-w-0 truncate text-sm leading-snug text-[var(--color-fg-0)] md:text-base"
                  >
                    {name}
                  </div>
                  {isCrossTopic && (
                    <div className="col-start-2 row-start-2 ui-eyebrow text-[10px] text-[var(--color-fg-2)] sm:mt-auto">
                      {t("crossTopic")}
                    </div>
                  )}
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
