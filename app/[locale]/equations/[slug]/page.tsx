import { notFound } from "next/navigation";
import Link from "next/link";
import katex from "katex";
import { getEquation, EQUATIONS } from "@/lib/content/equations";
import { getEquationDetails, getEquationStringsForLocale, getEquationStringsOrEnglish, getProblemsForEquationFromDb } from "@/lib/problems/equation-strings";
import { topicPathBySlug } from "@/lib/content/branches";
import { getContentEntry } from "@/lib/content/fetch";
import { TopicPageLayout } from "@/components/layout/topic-page-layout";
import { TopicHeader } from "@/components/layout/topic-header";
import { Section } from "@/components/layout/section";
import { EquationBlock } from "@/components/math/equation-block";
import { SITE } from "@/lib/seo/config";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { buildPageMetadata } from "@/lib/seo/page-metadata";
import { truncateDescription } from "@/lib/seo/description";
import { buildEquationTitle } from "@/lib/seo/title";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/jsonld";
import { getTranslations } from "next-intl/server";
import { isProblemDifficulty } from "@/lib/content/difficulty";
import { DifficultyChip } from "@/components/problems/difficulty-chip";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";
import { getProblem, problemPath } from "@/lib/content/problems";
import { localePath } from "@/lib/i18n-path";

/** A problem row from the database, linked under its own branch; null if nothing places it. */
function problemPathById(id: string, topicSlug: string): string | null {
  const problem = getProblem(id);
  if (problem) return problemPath(problem);
  const topic = topicPathBySlug(topicSlug);
  return topic ? `${topic}/problems/${id}` : null;
}

/** KaTeX output for a formula, always left to right. */
function Tex({ tex, display = false }: { tex: string; display?: boolean }) {
  const html = katex.renderToString(tex, { throwOnError: false, displayMode: display });
  return <span dir="ltr" dangerouslySetInnerHTML={{ __html: html }} />;
}

export const dynamic = "force-static";
// No `dynamicParams = false`: an unknown slug must reach the page so that its
// notFound() shows the 404 of the locale layout, in the reader's language.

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
  const found = await getEquationStringsOrEnglish(slug, locale);
  if (!found) return {};
  const { strings, inEnglish } = found;
  // A language the equation is not written in canonicalises to the English page.
  const written = await Promise.all(
    locales.map(async (l) => ((await getEquationStringsForLocale(slug, l)) ? l : null)),
  );
  return buildPageMetadata({
    path: `/equations/${slug}`,
    locale: inEnglish ? defaultLocale : (locale as Locale),
    title: buildEquationTitle(strings.name, inEnglish ? defaultLocale : locale),
    absoluteTitle: true,
    description: truncateDescription(strings.whatItSolves),
    realLocales: written.filter((l): l is Locale => l !== null),
    ogType: "article",
    markdownUrl: `${SITE.buildUrl(`/equations/${slug}`)}.md`,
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
  const details = await getEquationDetails(slug, inEnglish ? defaultLocale : locale);
  const symbols = (eq.symbols ?? []).filter((s) => details.symbols?.[s.key]);
  const related = await Promise.all(
    (eq.relatedEquations ?? []).map(async (s) => ({
      slug: s,
      name: (await getEquationStringsOrEnglish(s, locale))?.strings.name ?? s.replace(/-/g, " "),
    })),
  );
  const topics = await Promise.all(
    eq.relatedTopicSlugs.map(async (slug) => {
      const path = topicPathBySlug(slug);
      const entry = path ? await getContentEntry("topic", path.slice(1), locale) : null;
      return { slug, path, title: entry?.title ?? slug.replace(/-/g, " ") };
    }),
  );
  const t = await getTranslations({ locale, namespace: "common.pages.equations.detail" });
  const tProblems = await getTranslations({ locale, namespace: "common.problems" });

  const url = SITE.localizedUrl(`/equations/${slug}`, locale);

  // Sections without content are left out, so they are numbered as they appear.
  let index = 0;
  const next = () => ++index;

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
      <TopicHeader eyebrow={t("eyebrow")} title={strings.name} subtitle={strings.whatItSolves.split(". ")[0].replace(/\.$/, "")} />
      {inEnglish ? (
        <p className="mt-2 font-mono text-xs opacity-60">{tProblems("translationPending")}</p>
      ) : null}

      <Section index={next()} title={t("equation")}>
        <EquationBlock>
          <Tex tex={eq.latex} display />
        </EquationBlock>
      </Section>

      {symbols.length > 0 && (
        <Section index={next()} title={t("symbols")}>
          <div className="overflow-x-auto [scrollbar-width:thin]">
            <table className="w-full">
              <thead>
                <tr>
                  <th scope="col">{t("symbol")}</th>
                  <th scope="col">{t("meaning")}</th>
                  <th scope="col">{t("unit")}</th>
                </tr>
              </thead>
              <tbody>
                {symbols.map((s) => (
                  <tr key={s.key}>
                    <td><Tex tex={s.value ? `${s.tex} = ${s.value}` : s.tex} /></td>
                    <td>{details.symbols?.[s.key]}</td>
                    <td>{s.unit === "1" ? t("pureNumber") : <bdi dir="ltr">{s.unit}</bdi>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>
      )}
      {eq.forms && eq.forms.length > 0 && (
        <Section index={next()} title={t("forms")}>
          {eq.forms.map((f) => (
            <EquationBlock key={f.tex}>
              <Tex tex={f.tex} display />
            </EquationBlock>
          ))}
        </Section>
      )}
      {details.validity ? (
        <Section index={next()} title={t("validity")}>
          <p className="whitespace-pre-line">{details.validity}</p>
        </Section>
      ) : null}
      {(["whatItSolves", "whenToUse", "whenNotTo", "commonMistakes"] as const).map((key) => (
        <Section key={key} index={next()} title={t(key)}>
          <p className="whitespace-pre-line">{strings[key]}</p>
        </Section>
      ))}

      {related.length > 0 && (
        <Section index={next()} title={t("related")}>
          <ul className="space-y-1">
            {related.map((e) => (
              <li key={e.slug}>
                <Link href={localePath(locale, `/equations/${e.slug}`)} className="text-[var(--color-cyan)] hover:underline">
                  {e.name}
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      {topics.length > 0 && (
        <Section index={next()} title={t("topics")}>
          <ul className="space-y-1">
            {topics.map((topic) => (
              <li key={topic.slug}>
                {topic.path ? (
                  <Link href={localePath(locale, topic.path)} className="text-[var(--color-cyan)] hover:underline">
                    {topic.title}
                  </Link>
                ) : (
                  topic.title
                )}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {problems.length > 0 && (
        <Section index={next()} title={t("problems")}>
          <ul className="space-y-2">
            {problems.map((p) => {
              const stmt = p.problem_strings[0]?.statement ?? p.id;
              const href = problemPathById(p.id, p.primary_topic_slug);
              if (!href) return null;
              return (
                <li key={p.id}>
                  <Link href={localePath(locale, href)}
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
