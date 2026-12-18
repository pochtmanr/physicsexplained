// components/problems/problem-page.tsx — the page of one practice problem.
// Each branch's route (app/[locale]/(topics)/<branch>/[topic]/problems/[problemId]/page.tsx)
// re-exports what `problemRoute(branch)` returns.
import { notFound } from "next/navigation";
import clsx from "clsx";
import { ArrowRight } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import {
  getProblem,
  getProblemsForTopic,
  PROBLEMS,
  problemBranch,
  problemPath,
} from "@/lib/content/problems";
import { getProblemStringsOrEnglish } from "@/lib/problems/strings";
import {
  deriveProblemTitle,
  deriveTopicTitle,
} from "@/lib/content/problem-title";
import { getTranslations } from "next-intl/server";
import { compareByDifficulty } from "@/lib/content/difficulty";
import { buttonVariants } from "@/components/ui/button";
import { defaultLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { truncateDescription } from "@/lib/seo/description";
import { TopicPageLayout } from "@/components/layout/topic-page-layout";
import { TopicHeader } from "@/components/layout/topic-header";
import { Section } from "@/components/layout/section";
import { StepPad } from "@/components/problems/step-pad";
import { EquationRail } from "@/components/problems/equation-rail";
import { ProblemNav } from "@/components/problems/problem-nav";
import { Tex, symbolTex } from "@/components/problems/math-text";
import { toClientProblem } from "@/lib/problems/answer";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";

function staticParams(branch: string) {
  return async function generateStaticParams() {
    return PROBLEMS.filter((p) => p.primaryTopicSlug && problemBranch(p) === branch).map((p) => ({
      topic: p.primaryTopicSlug,
      problemId: p.id,
    }));
  };
}

interface PageProps {
  params: Promise<{ locale: string; topic: string; problemId: string }>;
}

async function problemMetadata(branch: string, { params }: PageProps) {
  const { locale, topic, problemId } = await params;
  const problem = getProblem(problemId);
  if (!problem || problemBranch(problem) !== branch) return {};
  const strings = (await getProblemStringsOrEnglish(problemId, locale))?.strings;
  const title = deriveProblemTitle(problemId, topic, problem.difficulty);
  const topicTitle = deriveTopicTitle(topic);
  // Problem sets are English-only, so other locales canonicalise here.
  return buildPageMetadata({
    path: problemPath(problem),
    locale: defaultLocale,
    title: `${title} — ${topicTitle} Problem`,
    description: truncateDescription(strings?.statement ?? ""),
    realLocales: [defaultLocale],
    ogType: "article",
  });
}

async function ProblemPage(branch: string, { params }: PageProps) {
  const { locale, topic, problemId } = await params;
  const problem = getProblem(problemId);
  if (!problem || problem.primaryTopicSlug !== topic || problemBranch(problem) !== branch) notFound();

  // A problem not yet written in the reader's language is shown in English.
  const found = await getProblemStringsOrEnglish(problemId, locale);
  if (!found) notFound();
  const { strings, inEnglish } = found;

  const title = deriveProblemTitle(problemId, topic, problem.difficulty);
  const topicTitle = deriveTopicTitle(topic);
  const t = await getTranslations({ locale, namespace: "common.problems" });
  const eyebrow = `${t(`difficulty.${problem.difficulty}`)} · ${topicTitle}`;

  // Neighbours in this topic, easiest first. The first problem goes back to the topic.
  const ordered = [...getProblemsForTopic(topic)].sort(compareByDifficulty);
  const currentIndex = ordered.findIndex((p) => p.id === problemId);
  const linkTo = (p: (typeof ordered)[number], label: string) => ({
    href: problemPath(p),
    label: `${label} · ${t(`difficulty.${p.difficulty}`)}`,
    title: deriveProblemTitle(p.id, p.primaryTopicSlug, p.difficulty),
  });
  const prev = currentIndex > 0
    ? linkTo(ordered[currentIndex - 1], t("nav.previous"))
    : { href: `/${branch}/${topic}`, label: t("nav.backTo"), title: topicTitle };
  const next = currentIndex >= 0 && currentIndex < ordered.length - 1
    ? linkTo(ordered[currentIndex + 1], t("nextProblem"))
    : undefined;

  // The browser gets the steps without their answers, and the options without
  // the lines that say why each wrong one is wrong.
  const clientStrings = {
    walkthrough: strings.walkthrough,
    steps: Object.fromEntries(
      Object.entries(strings.steps).map(([id, s]) => [
        id,
        { prompt: s.prompt, hint: s.hint, choices: s.choices?.map(({ id: choiceId, text }) => ({ id: choiceId, text })) },
      ]),
    ),
  };
  const givens = Object.entries(problem.inputs);
  const askPrompt = `${t("sections.aiPrompt")}\n\n${strings.statement}`;

  return (
    <TopicPageLayout aside={[]} nav={<ProblemNav label={t("nav.label")} prev={prev} next={next} />}>
      <TopicHeader eyebrow={eyebrow} title={title} subtitle="" />
      {inEnglish ? (
        <p className="mt-2 font-mono text-xs opacity-60">{t("translationPending")}</p>
      ) : null}

      {/* The statement leads the page as a card, with the given values set out under it. */}
      <div className={clsx(surface.card, "mt-2 p-4 md:mt-3 md:p-6")}>
        <p className="m-0 max-w-[72ch] whitespace-pre-line text-base leading-relaxed text-[var(--color-fg-0)] md:text-lg">
          {strings.statement}
        </p>
        {givens.length > 0 && (
          <div className="mt-4 border-t border-[color-mix(in_srgb,var(--color-fg-4)_60%,transparent)] pt-4">
            <div className={SECTION_TAG}>{t("givens")}</div>
            <dl className="m-0 mt-3 flex flex-wrap gap-2">
              {givens.map(([name, input]) => (
                <div
                  key={name}
                  dir="ltr"
                  className="flex items-baseline gap-1.5 rounded-full border border-[color-mix(in_srgb,var(--color-fg-4)_70%,transparent)] bg-[var(--color-surface-2)] px-3 py-1.5 text-sm"
                >
                  <dt className="m-0"><Tex tex={`${symbolTex(name)} =`} /></dt>
                  <dd className="m-0 font-mono text-[var(--color-fg-0)]">
                    {input.value}
                    {input.units ? <span className="ms-1 text-[var(--color-fg-2)]">{input.units}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      <EquationRail locale={locale} equationSlugs={problem.equationSlugs} />

      <div className="mt-10 md:mt-14">
        <Section index={1} title={t("sections.solveTitle")}>
          <p className="mb-5 text-sm text-[var(--color-fg-1)] md:text-base">{t("sections.solveIntro")}</p>
          <StepPad problem={toClientProblem(problem)} strings={clientStrings} />
        </Section>

        <Section index={2} title={t("sections.aiTitle")} className="mb-0 md:mb-0">
          <p className="mb-4 text-sm text-[var(--color-fg-1)] md:text-base">{t("sections.aiIntro")}</p>
          <Link
            href={`/ask?prompt=${encodeURIComponent(askPrompt)}`}
            className={buttonVariants({ variant: "ghost", size: "hero", className: "nav-link not-prose" })}
          >
            {t("sections.aiAction")}
            <ArrowRight size={14} aria-hidden="true" className="rtl:-scale-x-100" />
          </Link>
        </Section>
      </div>
    </TopicPageLayout>
  );
}

/** Static params, metadata and page for one branch's problem route. */
export function problemRoute(branch: string) {
  return {
    generateStaticParams: staticParams(branch),
    generateMetadata: (props: PageProps) => problemMetadata(branch, props),
    Page: (props: PageProps) => ProblemPage(branch, props),
  };
}
