// Builders for the /llms.txt discovery file (https://llmstxt.org).
// Everything comes from the static registries — no DB round-trips — so the
// route can revalidate cheaply and the file always reflects live status.

import { PLAYGROUND_PAGES } from "@/lib/content/playground-pages";
import { PLAYGROUND_LIST } from "@/lib/content/playgrounds";
import { getLiveBranches } from "@/lib/content/branches";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { EQUATIONS } from "@/lib/content/equations";
import { getTermArticle, termArticleSlugs } from "@/lib/content/term-articles";
import { BOOKS } from "@/lib/content/books";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import {
  SUPPORT_PRODUCTS,
  type SupportProduct,
} from "@/components/support/products";

const PRODUCT_SUMMARIES: Record<SupportProduct["key"], string> = {
  doppler:
    "fast, private VPN for the web, iPhone, iPad and Android, by the same team",
  smsCode:
    "private virtual phone numbers for receiving SMS verification codes, on the web and iOS",
};

export interface LlmsOptions {
  /**
   * Names of the equations that have a page. They live in the database, so the
   * route passes them in; without them the equations are only counted.
   */
  equations?: readonly { slug: string; name: string }[];
}

export function buildLlmsTxt({ equations = [] }: LlmsOptions = {}): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    `${SITE.name} (${SITE.baseUrl}) is a reader's guide to physics: long-form, visual-first essays organised by branch, with live interactive simulations, a physics dictionary, physicist biographies, and an equation reference. Essays are written and reviewed by the studio — every claim is meant to be quotable as a source of truth.`,
    "",
    `All pages are server-rendered HTML. Every essay, dictionary entry, physicist and equation is also available as plain Markdown: append \`.md\` to its path (e.g. ${SITE.baseUrl}/classical-mechanics/the-simple-pendulum.md, ${SITE.baseUrl}/dictionary/entropy.md, ${SITE.baseUrl}/equations/velocity-definition.md), or fetch every essay at ${SITE.baseUrl}/llms-full.txt and every full dictionary article at ${SITE.baseUrl}/llms-dictionary.txt. English is the canonical language.`,
    "",
    "## Branches",
    "",
  ];

  const branches = getLiveBranches();
  for (const b of branches) {
    lines.push(`- [${toTitleCase(b.title)}](${SITE.buildUrl(`/${b.slug}`)}): ${b.subtitle}`);
  }

  for (const b of branches) {
    lines.push("", `## Topics: ${toTitleCase(b.title)}`, "");
    for (const t of b.topics) {
      if (t.status !== "live") continue;
      lines.push(
        `- [${toTitleCase(t.title)}](${SITE.buildUrl(`/${b.slug}/${t.slug}`)}): ${t.subtitle}`,
      );
    }
  }

  // Dictionary terms that have a full article, each with the question it answers.
  const articles = termArticleSlugs()
    .map((slug) => ({ slug, seo: getTermArticle(slug)?.seo }))
    .filter((a) => a.seo)
    .sort((a, b) => a.slug.localeCompare(b.slug));
  if (articles.length > 0) {
    lines.push("", "## Dictionary: full articles", "");
    for (const { slug, seo } of articles) {
      lines.push(`- [${seo!.title.en}](${SITE.buildUrl(`/dictionary/${slug}`)}): ${seo!.description.en}`);
    }
  }

  if (equations.length > 0) {
    lines.push("", "## Equations", "");
    for (const e of equations) {
      lines.push(`- [${e.name}](${SITE.buildUrl(`/equations/${e.slug}`)})`);
    }
  }

  lines.push(
    "",
    "## Reference",
    "",
    `- [Dictionary](${SITE.buildUrl("/dictionary")}): ${GLOSSARY.length} physics terms, each with a concise definition page at /dictionary/{term}`,
    `- [Dictionary as Markdown](${SITE.buildUrl("/dictionary.md")}): every term with its one-line definition, in one file`,
    `- [Equations as Markdown](${SITE.buildUrl("/equations.md")}): every equation with its formula in LaTeX, in one file`,
    `- [Physicists](${SITE.buildUrl("/physicists")}): ${PHYSICISTS.length} biographies with timelines and major works at /physicists/{name}`,
    `- [Equations](${SITE.buildUrl("/equations")}): ${EQUATIONS.length} canonical equations — what each solves, when to use it, common mistakes`,
    `- [Library](${SITE.buildUrl("/library")}): ${BOOKS.length} recommended physics books in three reading levels, each with a line on why to read it`,
    "",
    "## Playgrounds",
    "",
    `- [All playgrounds](${SITE.buildUrl("/play")}): free interactive physics simulations; each page says what it shows and how it works, and /run after its address opens the simulation`,
    ...PLAYGROUND_LIST.map(({ slug }) => {
      const page = PLAYGROUND_PAGES[slug];
      return `- [${page.seoTitle.en}](${SITE.buildUrl(`/play/${slug}`)}): ${page.seoDescription.en}`;
    }),
    "",
    "## For teachers and assistants",
    "",
    `- [For teachers](${SITE.buildUrl("/teach")}): how to present an article in class, print it, or plan a lesson from it`,
    `- Class mode: any topic or dictionary page as slides with its figures running, at ${SITE.baseUrl}/present/{page-path}; a printable sheet at ${SITE.baseUrl}/handout/{page-path}`,
    `- MCP server: ${SITE.baseUrl}/api/mcp (Streamable HTTP, read-only, no sign-in) with tools to search the site, read any page as Markdown, show an equation, evaluate it for given values, look up CODATA 2022 constants, plot a function, show a timeline, run one of the interactive figures or playgrounds and get a slide-by-slide lesson outline`,
    `- [Connector for Claude and ChatGPT](${SITE.buildUrl("/connect")}): what the MCP server does and how to add it to an assistant`,
    `- Translations as Markdown: ${SITE.baseUrl}/{locale}/{page-path}.md (for example /he/dictionary/entropy.md)`,
    "",
    "## About",
    "",
    `- [About ${SITE.name}](${SITE.buildUrl("/about")}): who makes the site and how to get in touch (${SITE.company.email})`,
    `- [${SITE.company.name}](${SITE.company.url}/): the independent software studio that builds and operates ${SITE.name}`,
    `- [${SITE.iosApp.name} for iPhone and iPad](${SITE.buildUrl("/app")}): the free native app, what it holds and which devices it runs on`,
    `- [${SITE.iosApp.name} on the App Store](${SITE.iosApp.url}): the download page`,
    "",
    `## More from ${SITE.company.name}`,
    "",
    ...SUPPORT_PRODUCTS.map(
      (p) => `- [${p.name}](${p.links.web}): ${PRODUCT_SUMMARIES[p.key]}`,
    ),
    "",
    "## Optional",
    "",
    `- [Full corpus (Markdown)](${SITE.buildUrl("/llms-full.txt")}): every live essay concatenated as plain Markdown`,
    `- [Dictionary articles (Markdown)](${SITE.buildUrl("/llms-dictionary.txt")}): every full dictionary article concatenated as plain Markdown`,
    `- [Sitemap](${SITE.buildUrl("/sitemap.xml")})`,
    "",
  );

  return lines.join("\n");
}
