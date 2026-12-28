import clsx from "clsx";
import { getTranslations } from "next-intl/server";
import { defaultLocale, type Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { branchName, postCardLabels } from "@/components/blog/labels";
import { PostBody } from "@/components/blog/post-body";
import { PostCard } from "@/components/blog/post-card";
import { SourceLinks } from "@/components/content/source-links";
import { ArticleLayout } from "@/components/layout/article-layout";
import { AsideLinks, type AsideLink } from "@/components/layout/aside-links";
import { Callout } from "@/components/layout/callout";
import { TopicHeader } from "@/components/layout/topic-header";
import { JsonLd } from "@/components/seo/jsonld";
import { buttonVariants } from "@/components/ui/button";
import { ArrowLeft, Gamepad2 } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { getBlogAuthor } from "@/lib/blog/authors";
import { formatBlogDate, wasUpdated } from "@/lib/blog/format";
import { BLOG_PATH, blogPath, tagLabel } from "@/lib/blog/paths";
import { getBlogIndex, getPostsById } from "@/lib/blog/queries";
import { relatedPostIds } from "@/lib/blog/related";
import { readingMinutes } from "@/lib/blog/text";
import type { BlogPost } from "@/lib/blog/types";
import { resolveTopics } from "@/lib/content/branches";
import { getContentEntriesBySlug } from "@/lib/content/fetch";
import { getPlaygroundInfo } from "@/lib/content/playgrounds";
import type { BranchSlug } from "@/lib/content/types";
import { SITE } from "@/lib/seo/config";
import { buildBlogPostingJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { figureImageUrl } from "@/lib/storage-url";

/** A full address for a picture: bucket paths already are one, site files are not. */
function absoluteImage(src: string): string {
  const url = figureImageUrl(src);
  return url.startsWith("/") ? SITE.buildUrl(url) : url;
}

/**
 * A post as a reader sees it: header with the cover, byline, the text, its
 * sources, the pages of the site it is about, its author and what to read
 * next. The post's page and the editor's preview of a draft both show this.
 */
export async function PostView({
  post,
  locale,
  preview = false,
}: {
  post: BlogPost;
  locale: Locale;
  /** A draft shown to its editor: no structured data, and a note saying so. */
  preview?: boolean;
}) {
  const description = post.seoDescription ?? post.summary;

  const [t, tPlay, labels, index, terms, physicists, branch] = await Promise.all([
    getTranslations("blog"),
    getTranslations("play"),
    postCardLabels(locale),
    getBlogIndex(),
    getContentEntriesBySlug("glossary", post.related.terms, locale),
    getContentEntriesBySlug("physicist", post.related.physicists, locale),
    post.branch ? branchName(post.branch, locale) : null,
  ]);

  const author = getBlogAuthor(post.author);
  const topics = resolveTopics(
    post.related.topics.flatMap((ref) => {
      const [branchSlug, topicSlug] = ref.split("/");
      return branchSlug && topicSlug ? [{ branchSlug: branchSlug as BranchSlug, topicSlug }] : [];
    }),
  ).filter(({ branch: b, topic }) => b.status === "live" && topic.status === "live");
  const playgrounds = post.related.playgrounds.filter((p) => getPlaygroundInfo(p) !== undefined);

  const indexRow = index.find((row) => row.id === post.id && row.locale === defaultLocale);
  const related = indexRow ? await getPostsById(relatedPostIds(indexRow, index), locale) : [];

  const asideLinks: AsideLink[] = [
    ...physicists.map((p) => ({ type: "physicist" as const, label: p.title, href: `/physicists/${p.slug}` })),
    ...topics.map(({ branch: b, topic, href }) => ({
      type: "topic" as const,
      label: topic.title,
      sublabel: b.title,
      href,
    })),
    ...terms.map((term) => ({ type: "term" as const, label: term.title, href: `/dictionary/${term.slug}` })),
  ];

  const url = SITE.localizedUrl(blogPath.post(post.slug), locale);
  const published = formatBlogDate(post.publishedAt, locale);
  const updated = wasUpdated(post.publishedAt, post.updatedAt) ? formatBlogDate(post.updatedAt, locale) : null;
  const minutes = readingMinutes(post.wordCount);
  const categoryLabel = t(`categories.${post.category}.label`);
  const cover = post.cover;

  return (
    <ArticleLayout aside={asideLinks.length > 0 ? <AsideLinks links={asideLinks} /> : undefined}>
      {preview ? null : (
      <JsonLd
        data={buildBlogPostingJsonLd({
          url,
          news: post.category === "news",
          headline: post.title,
          description,
          locale,
          images: cover ? [absoluteImage(cover.src)] : [],
          datePublished: post.publishedAt,
          dateModified: post.updatedAt,
          author: {
            name: author?.name ?? SITE.name,
            url: author ? SITE.localizedUrl(blogPath.author(author.slug), locale) : SITE.baseUrl,
            sameAs: author?.sameAs,
          },
          section: categoryLabel,
          keywords: post.tags.map(tagLabel),
          wordCount: post.wordCount,
          citations: post.sources.map((s) => ({ name: s.title, url: s.url })),
          about: [
            ...terms.map((term) => ({
              type: "DefinedTerm" as const,
              name: term.title,
              url: SITE.localizedUrl(`/dictionary/${term.slug}`, locale),
            })),
            ...topics.map(({ topic, href }) => ({
              type: "Article" as const,
              name: topic.title,
              url: SITE.localizedUrl(href, locale),
            })),
            ...physicists.map((p) => ({
              type: "Person" as const,
              name: p.title,
              url: SITE.localizedUrl(`/physicists/${p.slug}`, locale),
            })),
          ],
        })}
      />
      )}
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name: categoryLabel, url: SITE.localizedUrl(blogPath.category(post.category), locale) },
          { name: post.title },
        ])}
      />

      {preview ? (
        <p
          role="status"
          data-article-slot="breadcrumb"
          className="mb-2 rounded-[var(--radius-tile)] border border-[var(--color-magenta)] px-4 py-2 text-sm text-[var(--color-fg-0)]"
        >
          {t("previewNote")}
        </p>
      ) : (
      <nav aria-label="Breadcrumb" data-article-slot="breadcrumb" className="flex min-w-0 items-center gap-3 px-1 pb-2 md:pb-3">
        <ol className="m-0 flex min-w-0 list-none items-center gap-1.5 p-0 text-[13px] text-[var(--color-fg-2)]">
          <li className="shrink-0">
            <Link href={BLOG_PATH} className="nav-link hover:text-[var(--color-cyan)]">
              {t("title")}
            </Link>
          </li>
          <li aria-hidden="true" className="text-[var(--color-fg-3)]">/</li>
          <li className="min-w-0 truncate">
            <Link href={blogPath.category(post.category)} className="nav-link hover:text-[var(--color-cyan)]">
              {categoryLabel}
            </Link>
          </li>
        </ol>
      </nav>
      )}

      <TopicHeader
        eyebrow={
          <>
            {categoryLabel}
            <span aria-hidden="true"> · </span>
            <time dateTime={post.publishedAt}>{published}</time>
            <span aria-hidden="true"> · </span>
            {t("card.minutes", { count: minutes })}
          </>
        }
        title={post.title}
        subtitle={post.summary}
        wideMedia
        media={
          cover ? (
            <figure className="m-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={figureImageUrl(cover.src)}
                alt={cover.alt}
                width={cover.width}
                height={cover.height}
                fetchPriority="high"
                decoding="async"
                className="aspect-[16/9] w-full rounded-[var(--radius-tray)] bg-[var(--color-surface-2)] object-cover"
              />
              {cover.credit ? (
                <figcaption className="px-2 pt-1.5 text-end text-xs text-[var(--color-fg-3)]">{cover.credit}</figcaption>
              ) : null}
            </figure>
          ) : undefined
        }
      />

      <p className="mb-8 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--color-fg-2)] md:mb-10">
        {author ? (
          <Link
            href={blogPath.author(author.slug)}
            rel="author"
            className="nav-link font-medium text-[var(--color-fg-0)] underline decoration-[var(--color-fg-4)] underline-offset-[3px] hover:decoration-[var(--color-cyan)]"
          >
            {t("post.by", { name: author.name })}
          </Link>
        ) : null}
        <span>{t("post.published", { date: published })}</span>
        {updated ? (
          <span>
            <time dateTime={post.updatedAt}>{t("post.updated", { date: updated })}</time>
          </span>
        ) : null}
      </p>

      {post.correction ? (
        <Callout variant="note">
          <p>
            <strong>{t("post.correction")}:</strong> {post.correction}
          </p>
        </Callout>
      ) : null}

      <PostBody blocks={post.blocks} />

      {post.sources.length > 0 ? (
        <section aria-labelledby="post-sources" className="mb-14 md:mb-20">
          <h2 id="post-sources" className="text-2xl leading-[1.15] tracking-tight text-[var(--color-fg-0)] md:text-3xl">
            {t("post.sources")}
          </h2>
          <p className="mt-2 mb-3 max-w-[60ch] text-sm text-[var(--color-fg-2)]">{t("post.sourcesIntro")}</p>
          <SourceLinks
            links={post.sources.map((s) => ({
              url: s.url,
              label: s.title,
              publisher: s.publisher ?? new URL(s.url).hostname.replace(/^www\./, ""),
            }))}
          />
        </section>
      ) : null}

      {(post.branch && branch) || playgrounds.length > 0 || post.tags.length > 0 ? (
        <section aria-labelledby="post-on-site" className="mb-14 md:mb-20">
          <h2 id="post-on-site" className="ui-eyebrow text-xs text-[var(--color-fg-3)]">
            {t("post.onTheSite")}
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {post.branch && branch ? (
              <li>
                <Link href={blogPath.branch(post.branch)} className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
                  {t("post.inBranch", { branch })}
                </Link>
              </li>
            ) : null}
            {playgrounds.map((p) => (
              <li key={p}>
                <Link href={`/play/${p}`} className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
                  <Gamepad2 aria-hidden="true" size={14} className="shrink-0" />
                  <span>{tPlay(`${p}.title`)}</span>
                </Link>
              </li>
            ))}
            {post.tags.map((tag) => (
              <li key={tag}>
                <Link href={blogPath.tag(tag)} className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
                  #{tagLabel(tag)}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      {author ? (
        <section aria-labelledby="post-author" className={clsx(surface.card, "mb-14 p-5 md:mb-20 md:p-7")}>
          <h2 id="post-author" className="ui-eyebrow text-xs text-[var(--color-fg-3)]">
            {t("post.aboutAuthor")}
          </h2>
          <p className="mt-3 text-lg font-medium text-[var(--color-fg-0)]">{author.name}</p>
          <p className="text-sm text-[var(--color-fg-2)]">{author.role[locale]}</p>
          <p className="mt-3 max-w-[60ch] text-[var(--color-fg-1)]">{author.bio[locale]}</p>
          <p className="mt-4">
            <Link
              href={blogPath.author(author.slug)}
              className="nav-link text-sm font-medium text-[var(--color-cyan)] underline-offset-4 hover:underline"
            >
              {t("post.allBy", { name: author.name })}
            </Link>
          </p>
        </section>
      ) : null}

      {related.length > 0 ? (
        <section aria-labelledby="post-related" className="mb-10">
          <h2 id="post-related" className="mb-4 text-2xl leading-[1.15] tracking-tight text-[var(--color-fg-0)] md:text-3xl">
            {t("post.related")}
          </h2>
          <ol className={clsx(surface.tray, "grid grid-cols-1 gap-2 p-2 md:grid-cols-3 md:gap-3 md:p-3")}>
            {related.map((card) => (
              <li key={card.id}>
                <PostCard card={card} locale={locale} labels={labels} />
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      <div>
        <Link href={BLOG_PATH} className={buttonVariants({ variant: "ghost", size: "sm", className: "nav-link" })}>
          <ArrowLeft aria-hidden="true" size={14} className="shrink-0 rtl:-scale-x-100" />
          <span>{t("backToBlog")}</span>
        </Link>
      </div>
    </ArticleLayout>
  );
}
