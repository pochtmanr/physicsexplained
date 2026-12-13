import clsx from "clsx";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Reveal } from "@/components/layout/reveal";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import { compareByDifficulty } from "@/lib/content/difficulty";
import { getProblemsForTopic } from "@/lib/content/problems";
import { deriveProblemTitle } from "@/lib/content/problem-title";

interface Props {
  topicSlug: string;
  branchSlug: string;
  locale: string;
}

/** Practice problems for a topic, easiest first: linked cards in a tray. */
export async function ProblemsSection({ topicSlug, branchSlug, locale }: Props) {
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
          href={`/${locale}/train`}
          className="nav-link inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-2)] outline-none transition-colors hover:text-[var(--color-cyan)] focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]"
        >
          {t("allTrainings")}
          <ArrowRight size={12} strokeWidth={1.8} aria-hidden="true" className="rtl:-scale-x-100" />
        </Link>
      </div>
      <div className={clsx(surface.tray, "p-2 md:p-3")}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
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
                  href={`/${locale}/${branchSlug}/${problem.primaryTopicSlug}/problems/${problem.id}`}
                  className={clsx(
                    surface.card,
                    "group relative flex h-full flex-col gap-3 p-3 outline-none md:min-h-28 md:p-4",
                    "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 active:translate-y-px motion-reduce:transition-none",
                  )}
                >
                  <div className="flex items-center justify-between gap-2">
                    <DifficultyChip
                      difficulty={problem.difficulty}
                      label={t(`difficulty.${problem.difficulty}`)}
                    />
                    <span
                      aria-hidden="true"
                      className="inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-[var(--color-fg-4)] bg-[var(--color-surface-2)] text-[var(--color-fg-2)] transition-[transform,color,border-color] duration-[var(--duration-fast)] ease-[var(--ease-standard)] group-hover:-rotate-45 group-hover:border-[var(--color-cyan)] group-hover:text-[var(--color-cyan)] group-focus-visible:-rotate-45 group-focus-visible:border-[var(--color-cyan)] group-focus-visible:text-[var(--color-cyan)] motion-reduce:transition-none rtl:-scale-x-100 rtl:group-hover:rotate-45 rtl:group-focus-visible:rotate-45"
                    >
                      <ArrowRight size={14} strokeWidth={1.6} />
                    </span>
                  </div>
                  <div className="text-sm leading-snug text-[var(--color-fg-0)] transition-colors group-hover:text-[var(--color-cyan)] md:text-base">
                    {name}
                  </div>
                  {isCrossTopic && (
                    <div className="mt-auto font-mono text-[10px] uppercase tracking-wider text-[var(--color-fg-2)]">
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
