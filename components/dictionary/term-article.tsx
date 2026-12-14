import { getTranslations } from "next-intl/server";
import { ContentBlocks } from "@/components/content/content-blocks";
import { ContentInline } from "@/components/content/content-inline";
import { ExhibitTable } from "@/components/content/exhibit-table";
import { FormulaCard } from "@/components/content/formula-card";
import { SourceLinks } from "@/components/content/source-links";
import { Section } from "@/components/layout/section";
import { TermCards } from "@/components/physicists/term-cards";
import { Timeline } from "@/components/physicists/works-timeline";
import type { Locale } from "@/i18n/config";
import { getContentEntriesBySlug } from "@/lib/content/fetch";
import { cellText } from "@/lib/content/physicist-exhibits";
import { termBody, type TermPart } from "@/lib/content/term-article-blocks";
import type { TermArticle as Article } from "@/lib/content/term-articles/types";
import { parseInlines } from "@/lib/content/term-markup";
import { TermPicture, type TermPictureSource } from "./term-picture";

function Parts({ parts, pictures }: { parts: readonly TermPart[]; pictures: readonly TermPictureSource[] }) {
  return parts.map((part, i) => {
    if (part.kind === "blocks") return <ContentBlocks key={i} blocks={part.blocks} />;
    const picture = pictures[part.index];
    return picture ? <TermPicture key={i} picture={picture} part={part} /> : null;
  });
}

/** The sections of a full dictionary article, under the page's header. */
export async function TermArticle({
  article,
  locale,
  pictures,
}: {
  article: Article;
  locale: Locale;
  /** The term's own pictures, in the order the article counts them. */
  pictures: readonly TermPictureSource[];
}) {
  const [t, tPeople, related] = await Promise.all([
    getTranslations("common.pages.dictionary"),
    getTranslations("common.pages.physicists"),
    getContentEntriesBySlug("glossary", article.related, locale),
  ]);
  const body = termBody(article, locale);
  let section = 0;

  return (
    <>
      <Section index={++section} title={t("sectionDefinition")}>
        <Parts parts={body.definition} pictures={pictures} />
      </Section>

      {body.sections.map((s) => (
        <Section key={s.title} index={++section} title={s.title}>
          <Parts parts={s.parts} pictures={pictures} />
        </Section>
      ))}

      {article.formulas.length > 0 && (
        <Section index={++section} title={t("sectionFormulas")}>
          <div className="not-prose grid gap-3">
            {article.formulas.map((formula) => (
              <FormulaCard
                key={formula.tex}
                formula={formula}
                locale={locale}
                topicLabel={(topic) => tPeople("topicLink", { topic })}
              />
            ))}
          </div>
        </Section>
      )}

      <Section index={++section} title={article.table.title[locale]}>
        {article.table.intro ? <p>{article.table.intro[locale]}</p> : null}
        <ExhibitTable table={article.table} locale={locale} />
      </Section>

      <Section index={++section} title={t("sectionTimeline")}>
        <Timeline
          items={article.timeline.map((event) => ({
            year: cellText(event.year, locale),
            title: <ContentInline inlines={parseInlines(event.title[locale])} />,
            text: <ContentInline inlines={parseInlines(event.text[locale])} />,
          }))}
        />
      </Section>

      <Section index={++section} title={t("sectionQuestions")}>
        {article.questions.map((q) => (
          <div key={q.question.en} className="mb-7 last:mb-0">
            <h3 className="mt-0">{q.question[locale]}</h3>
            <p>
              <ContentInline inlines={parseInlines(q.answer[locale])} />
            </p>
          </div>
        ))}
      </Section>

      {related.length > 0 && (
        <Section index={++section} title={t("sectionRelated")}>
          <TermCards terms={related} />
        </Section>
      )}

      {article.links.length > 0 && (
        <Section index={++section} title={tPeople("sectionElsewhere")}>
          <SourceLinks
            links={article.links.map((link) => ({
              url: link.url,
              label: link.label[locale],
              publisher: link.publisher,
            }))}
          />
        </Section>
      )}
    </>
  );
}
