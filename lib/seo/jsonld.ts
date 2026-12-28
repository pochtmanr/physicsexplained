import { SITE } from "./config";

const PUBLISHER = {
  "@type": "Organization" as const,
  name: SITE.name,
  url: SITE.baseUrl,
  logo: {
    "@type": "ImageObject" as const,
    url: `${SITE.baseUrl}/icon-512.png`,
  },
  ...(SITE.sameAs.length > 0 ? { sameAs: [...SITE.sameAs] } : {}),
};

/** The company that owns and operates the site. */
const COMPANY = {
  "@type": "Organization" as const,
  name: SITE.company.name,
  url: SITE.company.url,
  sameAs: [...SITE.company.sameAs],
};

export function buildOrganizationJsonLd() {
  return {
    "@context": "https://schema.org",
    ...PUBLISHER,
    description: SITE.tagline,
    email: SITE.company.email,
    parentOrganization: COMPANY,
  };
}

export interface IosAppJsonLdOptions {
  /** The site's own page about the app; it becomes `url`, the store stays `installUrl`. */
  pageUrl?: string;
  description?: string;
  inLanguage?: string;
  /** Absolute URLs of screenshots shown on the page. */
  screenshots?: readonly string[];
}

/** The native iPhone / iPad app, a free download on the App Store. */
export function buildIosAppJsonLd(opts: IosAppJsonLdOptions = {}) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE.iosApp.name,
    description: opts.description ?? SITE.tagline,
    applicationCategory: "EducationalApplication",
    operatingSystem: "iOS 26, iPadOS 26",
    url: opts.pageUrl ?? SITE.iosApp.url,
    installUrl: SITE.iosApp.url,
    downloadUrl: SITE.iosApp.url,
    isAccessibleForFree: true,
    ...(opts.inLanguage ? { inLanguage: opts.inLanguage } : {}),
    ...(opts.screenshots?.length ? { screenshot: [...opts.screenshots] } : {}),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: COMPANY,
  };
}

export function buildAboutPageJsonLd(url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    url,
    name: `About ${SITE.name}`,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.baseUrl },
    mainEntity: { ...PUBLISHER, parentOrganization: COMPANY },
  };
}

export interface ArticleParams {
  url: string;
  headline: string;
  description: string;
  datePublished?: string;
  dateModified?: string;
  locale: string;
  image?: string;
  about?: string[];
}

export function buildArticleJsonLd(p: ArticleParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: p.headline,
    description: p.description,
    url: p.url,
    image: p.image,
    inLanguage: p.locale,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    mainEntityOfPage: p.url,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.baseUrl },
    author: { "@type": "Organization", name: SITE.name, url: SITE.baseUrl },
    publisher: PUBLISHER,
    about: p.about?.map((name) => ({ "@type": "Thing", name })),
  };
}

export interface BreadcrumbItem {
  name: string;
  url?: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      ...(item.url ? { item: item.url } : {}),
    })),
  };
}

export interface PersonParams {
  url: string;
  name: string;
  birthDate?: string;
  deathDate?: string;
  nationality?: string;
  description?: string;
  image?: string;
  sameAs?: string[];
  knowsAbout?: string[];
}

export function buildPersonJsonLd(p: PersonParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    url: p.url,
    name: p.name,
    birthDate: p.birthDate,
    deathDate: p.deathDate,
    nationality: p.nationality,
    description: p.description,
    image: p.image,
    sameAs: p.sameAs,
    knowsAbout: p.knowsAbout,
  };
}

export interface DefinedTermParams {
  url: string;
  name: string;
  description: string;
  slug: string;
}

export function buildDefinedTermJsonLd(p: DefinedTermParams) {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTerm",
    name: p.name,
    description: p.description,
    url: p.url,
    termCode: p.slug,
    inDefinedTermSet: {
      "@type": "DefinedTermSet",
      name: `${SITE.name} dictionary`,
      url: `${SITE.baseUrl}/dictionary`,
    },
  };
}

export interface CollectionPageParams {
  url: string;
  name: string;
  description: string;
  /** Omit for very large collections; pass numberOfItems instead. */
  items?: { name: string; url: string }[];
  numberOfItems?: number;
}

export function buildCollectionPageJsonLd(p: CollectionPageParams) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    url: p.url,
    name: p.name,
    description: p.description,
    isPartOf: { "@type": "WebSite", name: SITE.name, url: SITE.baseUrl },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: p.numberOfItems ?? p.items?.length ?? 0,
      ...(p.items
        ? {
            itemListElement: p.items.map((item, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: item.name,
              url: item.url,
            })),
          }
        : {}),
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE.name,
    // Helps Google settle on a site name to show above results.
    alternateName: [...SITE.alternateNames],
    url: SITE.baseUrl,
    description: SITE.tagline,
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE.baseUrl}/dictionary?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

/** Questions and answers shown on the page, as a FAQPage. */
export function buildFaqPageJsonLd(items: readonly FaqItem[], inLanguage: string) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

export interface SimulationParams {
  url: string;
  name: string;
  description: string;
  locale: string;
  /** Absolute URL of the picture. */
  image: string;
  datePublished: string;
  /** Subjects it teaches. */
  about: string[];
  /** Only when the page shows the same average and count. */
  rating?: { average: number; count: number };
}

/** A playground: a free simulation that runs in the browser. */
export function buildSimulationJsonLd(p: SimulationParams) {
  return {
    "@context": "https://schema.org",
    "@type": ["WebApplication", "LearningResource"],
    url: p.url,
    name: p.name,
    description: p.description,
    image: p.image,
    inLanguage: p.locale,
    datePublished: p.datePublished,
    applicationCategory: "EducationalApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    learningResourceType: "Simulation",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    about: p.about.map((name) => ({ "@type": "Thing", name })),
    publisher: PUBLISHER,
    ...(p.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: p.rating.average,
            ratingCount: p.rating.count,
            bestRating: 5,
            worstRating: 1,
          },
        }
      : {}),
  };
}

export interface BlogPostingParams {
  url: string;
  /** News is marked up as NewsArticle, every other kind as BlogPosting. */
  news: boolean;
  headline: string;
  description: string;
  locale: string;
  images: string[];
  datePublished: string;
  dateModified: string;
  author: { name: string; url: string; sameAs?: readonly string[] };
  section: string;
  keywords: string[];
  wordCount: number;
  /** The sources the post cites. */
  citations: { name: string; url: string }[];
  /** Pages of the site the post is about (terms, topics) and people it mentions. */
  about: { type: "DefinedTerm" | "Article" | "Person"; name: string; url: string }[];
  /** Left out until the post has them. */
  likeCount?: number;
  commentCount?: number;
}

export function buildBlogPostingJsonLd(p: BlogPostingParams) {
  const things = (type: BlogPostingParams["about"][number]["type"][]) =>
    p.about
      .filter((item) => type.includes(item.type))
      .map((item) => ({ "@type": item.type, name: item.name, url: item.url }));
  const about = things(["DefinedTerm", "Article"]);
  const mentions = things(["Person"]);
  const interactions = [
    ...(p.likeCount !== undefined
      ? [{ "@type": "InteractionCounter", interactionType: "https://schema.org/LikeAction", userInteractionCount: p.likeCount }]
      : []),
    ...(p.commentCount !== undefined
      ? [{ "@type": "InteractionCounter", interactionType: "https://schema.org/CommentAction", userInteractionCount: p.commentCount }]
      : []),
  ];
  return {
    "@context": "https://schema.org",
    "@type": p.news ? "NewsArticle" : "BlogPosting",
    headline: p.headline,
    description: p.description,
    url: p.url,
    mainEntityOfPage: { "@type": "WebPage", "@id": p.url },
    image: p.images,
    inLanguage: p.locale,
    datePublished: p.datePublished,
    dateModified: p.dateModified,
    author: {
      "@type": "Person",
      name: p.author.name,
      url: p.author.url,
      ...(p.author.sameAs?.length ? { sameAs: [...p.author.sameAs] } : {}),
    },
    publisher: PUBLISHER,
    isPartOf: { "@type": "Blog", name: `${SITE.name} blog`, url: `${SITE.baseUrl}/blog` },
    articleSection: p.section,
    ...(p.keywords.length > 0 ? { keywords: p.keywords.join(", ") } : {}),
    wordCount: p.wordCount,
    isAccessibleForFree: true,
    ...(p.citations.length > 0
      ? { citation: p.citations.map((c) => ({ "@type": "CreativeWork", name: c.name, url: c.url })) }
      : {}),
    ...(about.length > 0 ? { about } : {}),
    ...(mentions.length > 0 ? { mentions } : {}),
    ...(p.commentCount !== undefined ? { commentCount: p.commentCount } : {}),
    ...(interactions.length > 0 ? { interactionStatistic: interactions } : {}),
  };
}

export interface BlogParams {
  url: string;
  name: string;
  description: string;
  locale: string;
  posts: { headline: string; url: string; datePublished: string }[];
}

/** The blog's main page: the blog itself and its newest posts. */
export function buildBlogJsonLd(p: BlogParams) {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: p.name,
    description: p.description,
    url: p.url,
    inLanguage: p.locale,
    publisher: PUBLISHER,
    blogPost: p.posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.headline,
      url: post.url,
      datePublished: post.datePublished,
    })),
  };
}

export interface ProfilePageParams {
  url: string;
  name: string;
  description: string;
  jobTitle: string;
  image?: string;
  sameAs: readonly string[];
}

/** An author's page. */
export function buildProfilePageJsonLd(p: ProfilePageParams) {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: p.url,
    mainEntity: {
      "@type": "Person",
      name: p.name,
      description: p.description,
      jobTitle: p.jobTitle,
      url: p.url,
      image: p.image,
      worksFor: { "@type": "Organization", name: SITE.name, url: SITE.baseUrl },
      ...(p.sameAs.length > 0 ? { sameAs: [...p.sameAs] } : {}),
    },
  };
}
