import { notFound } from "next/navigation";
import Link from "next/link";
import { getEquation, EQUATIONS } from "@/lib/content/equations";
import { getEquationStringsOrEnglish, getProblemsForEquationFromDb } from "@/lib/problems/equation-strings";
import { topicPathBySlug } from "@/lib/content/branches";
import { TopicPageLayout } from "@/components/layout/topic-page-layout";
import { TopicHeader } from "@/components/layout/topic-header";
import { Section } from "@/components/layout/section";
import { EquationBlock } from "@/components/math/equation-block";
import { SITE } from "@/lib/seo/config";
import { defaultLocale } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { truncateDescription } from "@/lib/seo/description";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import { getTranslations } from "next-intl/server";
import { isProblemDifficulty } from "@/lib/content/difficulty";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
import { getProblem, problemPath } from "@/lib/content/problems";

/** A problem row from the database, linked under its own branch; null if nothing places it. */
function problemPathById(id: string, topicSlug: string): string | null {
  const problem = getProblem(id);
  if (problem) return problemPath(problem);
  const topic = topicPathBySlug(topicSlug);
  return topic ? `${topic}/problems/${id}` : null;
}

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  return EQUATIONS.map((e) => ({ slug: e.slug }));
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { locale, slug } = await params;
  const eq = getEquation(slug);
  if (!eq) return {};
  const strings = (await getEquationStringsOrEnglish(slug, locale))?.strings;
  if (!strings) return {};
  // The equation reference is English-only, so other locales canonicalise here.
  return buildPageMetadata({
    path: `/equations/${slug}`,
    locale: defaultLocale,
    title: strings.name,
    description: truncateDescription(strings.whatItSolves),
    realLocales: [defaultLocale],
    ogType: "article",
  });
}

export default async function EquationPage({ params }: PageProps) {
  const { locale, slug } = await params;
  const eq = getEquation(slug);
  if (!eq) notFound();
  // An equation not yet written in the reader's language is shown in English.
  const found = await getEquationStringsOrEnglish(slug, locale);
  if (!found) notFound();
  const { strings, inEnglish } = found;

  const problems = await getProblemsForEquationFromDb(slug, inEnglish ? defaultLocale : locale);
  const tProblems = await getTranslations({ locale, namespace: "common.problems" });

  const url = SITE.localizedUrl(`/equations/${slug}`, locale);

  return (
    <TopicPageLayout aside={[]}>
      <JsonLd
        data={buildArticleJsonLd({
          url,
          headline: strings.name,
          description: truncateDescription(strings.whatItSolves),
          locale,
          about: eq.relatedTopicSlugs.map((t) => t.replace(/-/g, " ")),
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: SITE.name, url: SITE.baseUrl },
          { name: "Equations", url: SITE.localizedUrl("/equations", locale) },
          { name: strings.name },
        ])}
      />
      <TopicHeader eyebrow="EQUATION" title={strings.name} subtitle={strings.whatItSolves.split(".")[0]} />
      {inEnglish ? (
        <p className="mt-2 font-mono text-xs opacity-60">{tProblems("translationPending")}</p>
      ) : null}

      <Section index={1} title="The equation">
        <EquationBlock>
          <span className="font-mono text-2xl">{eq.latex}</span>
        </EquationBlock>
      </Section>

      <Section index={2} title="What it solves">
        <p className="whitespace-pre-line">{strings.whatItSolves}</p>
      </Section>
      <Section index={3} title="When to use it">
        <p className="whitespace-pre-line">{strings.whenToUse}</p>
      </Section>
      <Section index={4} title="When NOT to use it">
        <p className="whitespace-pre-line">{strings.whenNotTo}</p>
      </Section>
      <Section index={5} title="Common mistakes">
        <p className="whitespace-pre-line">{strings.commonMistakes}</p>
      </Section>

      {eq.relatedTopicSlugs.length > 0 && (
        <Section index={6} title="Topics that use this equation">
          <ul className="space-y-1">
            {eq.relatedTopicSlugs.map((t) => {
              const topicPath = topicPathBySlug(t);
              return (
                <li key={t}>
                  {topicPath ? (
                    <Link href={`/${locale}${topicPath}`} className="text-[var(--color-cyan)] hover:underline">
                      {t.replace(/-/g, " ")}
                    </Link>
                  ) : (
                    t.replace(/-/g, " ")
                  )}
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {problems.length > 0 && (
        <Section index={7} title="Problems using this equation">
          <ul className="space-y-2">
            {problems.map((p) => {
              const stmt = p.problem_strings[0]?.statement ?? p.id;
              const href = problemPathById(p.id, p.primary_topic_slug);
              if (!href) return null;
              return (
                <li key={p.id}>
                  <Link href={`/${locale}${href}`}
                        className="text-[var(--color-cyan)] hover:underline">
                    {isProblemDifficulty(p.difficulty) ? (
                      <DifficultyChip
                        difficulty={p.difficulty}
                        label={tProblems(`difficulty.${p.difficulty}`)}
                        className="me-2 align-middle"
                      />
                    ) : (
                      `[${p.difficulty}] `
                    )}
                    {stmt.slice(0, 100)}…
                  </Link>
                </li>
              );
            })}
          </ul>
        </Section>
      )}
    </TopicPageLayout>
  );
}
