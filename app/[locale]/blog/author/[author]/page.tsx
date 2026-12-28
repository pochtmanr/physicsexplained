import type { Metadata } from "next";
import clsx from "clsx";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { locales, type Locale } from "@/i18n/config";
import { BlogListView } from "@/components/blog/list-view";
import { JsonLd } from "@/components/seo/jsonld";
import { UserRound } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import { BLOG_AUTHORS, getBlogAuthor } from "@/lib/blog/authors";
import { blogListMetadata } from "@/lib/blog/metadata";
import { BLOG_PATH, blogPath } from "@/lib/blog/paths";
import { listPosts } from "@/lib/blog/queries";
import { PAGE_SHELL } from "@/lib/layout";
import { SITE } from "@/lib/seo/config";
import { buildBreadcrumbJsonLd, buildProfilePageJsonLd } from "@/lib/seo/jsonld";

export const revalidate = 600;

interface PageProps {
  params: Promise<{ locale: Locale; author: string }>;
}

export function generateStaticParams() {
  return locales.flatMap((locale) => BLOG_AUTHORS.map((a) => ({ locale, author: a.slug })));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, author: slug } = await params;
  const author = getBlogAuthor(slug);
  if (!author) return {};
  const t = await getTranslations({ locale, namespace: "blog" });
  return blogListMetadata({
    path: blogPath.author(slug),
    locale,
    title: t("author.title", { name: author.name }),
    description: t("author.description", { name: author.name }),
  });
}

export default async function BlogAuthorPage({ params }: PageProps) {
  const { locale, author: slug } = await params;
  setRequestLocale(locale);
  const author = getBlogAuthor(slug);
  if (!author) notFound();
  const [t, list] = await Promise.all([
    getTranslations("blog"),
    listPosts(locale, { filter: { author: slug } }),
  ]);
  const url = SITE.localizedUrl(blogPath.author(slug), locale);

  return (
    <>
      <JsonLd
        data={buildProfilePageJsonLd({
          url,
          name: author.name,
          description: author.bio[locale],
          jobTitle: author.role[locale],
          image: author.image ? SITE.buildUrl(author.image) : undefined,
          sameAs: author.sameAs,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: t("post.breadcrumbHome"), url: SITE.localizedUrl("/", locale) },
          { name: t("title"), url: SITE.localizedUrl(BLOG_PATH, locale) },
          { name: author.name },
        ])}
      />
      <BlogListView
        locale={locale}
        icon={UserRound}
        title={author.name}
        intro={author.role[locale]}
        cards={list.cards}
        total={list.total}
        listTitle={t("latest")}
      >
        <section className={`${PAGE_SHELL} mt-2 md:mt-4`}>
          <div className={clsx(surface.shell, "px-6 py-7 md:px-10 md:py-10")}>
            <p className="ui-eyebrow text-xs text-[var(--color-fg-3)]">{t("author.eyebrow")}</p>
            <p className="mt-3 max-w-[60ch] text-lg text-[var(--color-fg-0)]">{author.bio[locale]}</p>
            {author.sameAs.length > 0 ? (
              <ul aria-label={t("author.profiles")} className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
                {author.sameAs.map((href) => (
                  <li key={href}>
                    <a
                      href={href}
                      rel="me noreferrer"
                      target="_blank"
                      className="nav-link text-[var(--color-cyan)] underline-offset-4 hover:underline"
                    >
                      <bdi>{new URL(href).hostname.replace(/^www\./, "")}</bdi>
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </section>
      </BlogListView>
    </>
  );
}
