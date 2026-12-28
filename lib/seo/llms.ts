// Builders for the /llms.txt discovery file (https://llmstxt.org).
// Everything comes from the static registries — no DB round-trips — so the
// route can revalidate cheaply and the file always reflects live status.

import { getLiveBranches } from "@/lib/content/branches";
import { GLOSSARY } from "@/lib/content/glossary";
import { PHYSICISTS } from "@/lib/content/physicists";
import { EQUATIONS } from "@/lib/content/equations";
import { BOOKS } from "@/lib/content/books";
import { SITE } from "@/lib/seo/config";
import { mdUrl, playgroundLines } from "@/lib/seo/hub-markdown";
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

/**
 * A short index: what the site is, how to read it, the connector, then every
 * live article. Assistants often cut a long file, so the way in comes first
 * and the long lists (equations, dictionary terms) stay in their own files.
 */
export function buildLlmsTxt(): string {
  const lines: string[] = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.tagline}`,
    "",
    `${SITE.name} (${SITE.baseUrl}) is a reader's guide to physics: long-form, visual-first essays organised by branch, with live interactive simulations, a physics dictionary, physicist biographies, and an equation reference. Essays are written and reviewed by the studio — every claim is meant to be quotable as a source of truth.`,
    "",
    "## How to read this site",
    "",
    `- Every essay, dictionary entry, physicist, equation and playground is also plain Markdown: add \`.md\` to its address (${mdUrl("/classical-mechanics/the-simple-pendulum")}, ${mdUrl("/dictionary/entropy")}). The Markdown is a small part of the size of the page. The links below open it; remove \`.md\` for the page to cite or show to a reader.`,
    "- One question: open the article, term or equation it is about.",
    "- A whole subject: open its branch file, which lists the articles by module in reading order.",
    `- Hebrew: essays and dictionary terms are at ${SITE.baseUrl}/he/{page-path}.md. English is the canonical language.`,
    "",
    "## Connector (MCP server)",
    "",
    `- Address: ${SITE.baseUrl}/api/mcp (Streamable HTTP, read-only, free, no sign-in). If you can call MCP tools, use it in place of fetching pages. It can search the site, read any page as Markdown, show an equation, evaluate it for given values, look up CODATA 2022 constants, plot a function, show a timeline, run one of the interactive figures or playgrounds and get a slide-by-slide lesson outline.`,
    `- [Connector for Claude and ChatGPT](${mdUrl("/connect")}): every tool, and how a person adds it to an assistant`,
    "",
    "## Branches",
    "",
  ];

  const branches = getLiveBranches();
  for (const b of branches) {
    lines.push(`- [${toTitleCase(b.title)}](${mdUrl(`/${b.slug}`)}): ${b.subtitle}`);
  }

  lines.push(
    "",
    "## Reference",
    "",
    `- [Dictionary](${mdUrl("/dictionary")}): ${GLOSSARY.length} physics terms, each with its one-line definition and a link`,
    `- [Equations](${mdUrl("/equations")}): ${EQUATIONS.length} equations with their formulas in LaTeX; each page says what it solves, when to use it and the common mistakes`,
    `- [Physicists](${mdUrl("/physicists")}): ${PHYSICISTS.length} biographies with timelines and major works`,
    `- [Library](${SITE.buildUrl("/library")}): ${BOOKS.length} recommended physics books in three reading levels, each with a line on why to read it`,
    `- [Blog](${mdUrl("/blog")}): physics news with the physics behind it, newest first; each post cites its sources and links to the articles it rests on. RSS at ${SITE.buildUrl("/blog/feed.xml")}`,
  );

  for (const b of branches) {
    lines.push("", `## Topics: ${toTitleCase(b.title)}`, "");
    for (const t of b.topics) {
      if (t.status !== "live") continue;
      lines.push(`- [${toTitleCase(t.title)}](${mdUrl(`/${b.slug}/${t.slug}`)}): ${t.subtitle}`);
    }
  }

  lines.push(
    "",
    "## Playgrounds",
    "",
    `- [All playgrounds](${mdUrl("/play")}): free interactive physics simulations; /run after a playground's page address opens the simulation`,
    ...playgroundLines(),
    "",
    "## For teachers",
    "",
    `- [For teachers](${SITE.buildUrl("/teach")}): how to present an article in class, print it, or plan a lesson from it`,
    `- Class mode: any topic or dictionary page as slides with its figures running, at ${SITE.baseUrl}/present/{page-path}; a printable sheet at ${SITE.baseUrl}/handout/{page-path}`,
    "",
    "## About",
    "",
    `- [About ${SITE.name}](${SITE.buildUrl("/about")}): who makes the site and how to get in touch (${SITE.company.email})`,
    `- [Support](${SITE.buildUrl("/support")}): answers about plans, payments, cancelling, accounts, the iOS app and Physics.Ask, and the form that reaches the team`,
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
    `- [Full corpus (Markdown)](${SITE.buildUrl("/llms-full.txt")}): every live essay in one file of plain Markdown; over 2 MB`,
    `- [Dictionary articles (Markdown)](${SITE.buildUrl("/llms-dictionary.txt")}): every full dictionary article in one file of plain Markdown; also large`,
    `- [Sitemap](${SITE.buildUrl("/sitemap.xml")})`,
    "",
  );

  return lines.join("\n");
}
