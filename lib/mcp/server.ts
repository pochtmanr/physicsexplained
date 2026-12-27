import "server-only";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { defaultLocale, type Locale } from "@/i18n/config";
import { loadExportable } from "@/lib/present/load";
import { contentMarkdown, type ContentMarkdownOptions } from "@/lib/present/markdown";
import { slidesToOutline } from "@/lib/present/outline";
import { buildSlides } from "@/lib/present/slides";
import { SITE } from "@/lib/seo/config";
import { toTitleCase } from "@/lib/seo/title";
import { pathParts, searchCatalog, suggestCatalog, topicList } from "./catalog";
import { equationMarkdown, loadEquationCard } from "./equation-card";
import { figureCard, figureMarkdown, getFigure } from "./figures";
import { formulaCard, getFormula } from "./formulas";
import { calculationPrompt, experimentPrompt, lessonPrompt, quizPrompt, worksheetPrompt } from "./prompts";
import { resolveReferences, standaloneBlocks } from "./references";
import { registerConstantTools } from "./tools/constants";
import { registerEquationTools } from "./tools/equations";
import { registerExampleTools } from "./tools/examples";
import { registerFigureTools } from "./tools/figure";
import { registerPlotTools } from "./tools/plot";
import { localeArg as locale, problem, READ_ONLY, text } from "./tools/shared";
import { registerTimelineTools } from "./tools/timeline";
import { registerWidget } from "./widgets/register";

/** "force" → "Force"; a title that opens with a symbol ("v(t)") is left alone. */
const capitalised = (title: string) => title.replace(/^\p{Ll}(?=\p{Ll})/u, (letter) => letter.toUpperCase());

/** An article as it reads away from its page: numbered references in words, titles in title case. */
const standalone: NonNullable<ContentMarkdownOptions["prepare"]> = (entry, path, lang) => ({
  title: capitalised(toTitleCase(entry.title)),
  subtitle: entry.subtitle && resolveReferences(entry.subtitle, { topic: path, locale: lang }),
  blocks: standaloneBlocks(entry.blocks, path, lang),
});
const articleMarkdown = (parts: string[], lang: Locale) => contentMarkdown(parts, lang, { prepare: standalone, prepareBlocks: standaloneBlocks });

/** The first line of a Markdown page, without the "# ". */
const titleOf = (markdown: string, fallback: string) => /^#\s+(.+)$/m.exec(markdown)?.[1]?.trim() ?? fallback;

/**
 * A page as Markdown by its site path ("relativity/time-dilation",
 * "dictionary/entropy", "physicists/emmy-noether", "equations/coulombs-law").
 */
async function pageMarkdown(parts: string[], lang: Locale): Promise<string | null> {
  if (parts.length === 2 && parts[0] === "equations") {
    const card = await loadEquationCard(parts[1], lang);
    return card ? equationMarkdown(card) : null;
  }
  return articleMarkdown(parts, lang);
}
const NOT_FOUND =
  "Nothing is published at that path. Use `search` or `list_topics` to find the right one.";

export const MCP_INSTRUCTIONS = [
  `${SITE.name} (${SITE.baseUrl}) is a visual-first physics reference: long-form topic articles by branch, an index of equations, a dictionary of terms and physicist biographies, with live interactive figures.`,
  "`search` or `list_topics` finds a page; `get_article`, `get_term`, `get_physicist` and `fetch` return its full text as Markdown; `get_lesson_outline` returns a slide-by-slide outline a teacher can present.",
  "`show_examples` lists questions to start from. `show_equation`, `solve_equation`, `plot_function` and `show_timeline` draw a card in the conversation where the host supports it, and return the same content as text everywhere. `show_figure` runs one of the site's interactive figures or playgrounds in the conversation where the host allows it, and returns its caption and addresses everywhere; `search` with kind \"figure\" finds them. `get_constant` returns CODATA 2022 values; `solve_equation` evaluates an indexed equation for given numbers; its result can be explored further by plotting the same expression with `plot_function`. `search` with kind \"equation\" covers the equations index and the formulas inside topic and dictionary articles; `show_equation` shows either.",
  "Every article can be shown in class as slides with its figures running at /present/{path}, and printed from /handout/{path}.",
  "Each result carries the address of the page it came from, for citing.",
].join(" ");

/**
 * The public, read-only MCP server: the site's articles for a teacher's own
 * assistant. A fresh one is made per request (there are no sessions).
 */
export function createPhysicsMcpServer(): McpServer {
  const server = new McpServer(
    { name: "physics-explained", title: SITE.name, version: "2.0.0", websiteUrl: SITE.buildUrl("/connect") },
    { instructions: MCP_INSTRUCTIONS },
  );

  server.registerTool(
    "search",
    {
      title: "Search Physics.explained",
      description:
        "Find topic articles, equations, dictionary terms and physicists by title or summary, in English or Hebrew, by name or by a question in plain words. Returns each match's `id` (the page path the other tools and `fetch` take), kind, title, one-line summary and page address. With kind \"equation\" it also returns the numbered equations inside topic articles and the formulas of dictionary articles (ids starting \"formulas/\"), which `show_equation` and `fetch` take. Interactive figures and playgrounds are searched with kind \"figure\"; their ids are what `show_figure` takes. When nothing matches, `results` is empty and `suggestions` lists the closest pages, which may be about something else.",
      inputSchema: {
        query: z.string().min(1).max(200).describe("Words to look for, e.g. \"pendulum period\"."),
        kind: z
          .enum(["topic", "equation", "dictionary", "physicist", "figure"])
          .optional()
          .describe("Only this kind. Figures, and the formulas inside articles, are returned only when asked for."),
        limit: z.number().int().min(1).max(25).optional().describe("Most results (default 8)."),
        locale: locale.describe("Language of the titles: en or he. Left out, a query in Hebrew is answered in Hebrew and any other in English."),
      },
      outputSchema: {
        suggestions: z
          .array(z.object({ id: z.string(), title: z.string(), url: z.string(), kind: z.string() }))
          .optional()
          .describe("Only when nothing matched: the closest pages, as guesses."),
        results: z.array(
          z.object({ id: z.string(), title: z.string(), url: z.string(), kind: z.string(), summary: z.string() }),
        ),
      },
      annotations: READ_ONLY,
    },
    async ({ query, kind, limit, locale: lang }) => {
      // The shape ChatGPT's connectors expect of a `search` tool: an object
      // with `results`, repeated as a JSON string in the text content.
      const results = searchCatalog(query, kind, limit ?? 8, lang).map((h) => ({
        id: h.id,
        title: h.title,
        url: h.url,
        kind: h.kind,
        summary: h.summary,
      }));
      const near = results.length === 0 ? suggestCatalog(query, kind, 5, lang) : [];
      const found = {
        results,
        ...(near.length > 0 ? { suggestions: near.map(({ id, title, url, kind: k }) => ({ id, title, url, kind: k })) } : {}),
      };
      return { ...text(JSON.stringify(found)), structuredContent: found };
    },
  );

  server.registerTool(
    "fetch",
    {
      title: "Fetch a page",
      description:
        "The full text of one page as Markdown, by the `id` a search result carries: a topic article (\"relativity/time-dilation\"), an equation (\"equations/coulombs-law\"), a dictionary term (\"dictionary/entropy\") or a physicist (\"physicists/emmy-noether\"). For a formula of an article (\"formulas/relativity/time-dilation/EQ.02\") it returns the formula with the article's words about it. For a live figure (\"figures/DampedPendulumScene\", \"play/black-hole\") it returns the caption and addresses. A page address works too.",
      inputSchema: {
        id: z.string().min(1).max(300).describe("A search result's id, or a page address."),
        locale: locale.describe("Language of the text: en or he. Left out, an address under /he/ is read in Hebrew and anything else in English."),
      },
      outputSchema: {
        id: z.string(),
        title: z.string(),
        text: z.string(),
        url: z.string(),
        metadata: z.record(z.string(), z.string()).nullable(),
      },
      annotations: READ_ONLY,
    },
    async ({ id, locale: asked }) => {
      const parts = pathParts(id);
      const lang: Locale = asked ?? (/^(?:https?:\/\/[^/]+)?\/he\//.test(id.trim()) ? "he" : defaultLocale);
      // A live figure has no page of its own: its text is the caption with
      // the addresses, and the page to cite is the article it is in.
      const figure = parts.length === 2 ? getFigure(parts.join("/")) : undefined;
      if (figure) {
        const card = figureCard(figure, lang);
        const page = {
          id: card.id,
          title: card.title,
          text: figureMarkdown(card, lang),
          url: card.url,
          metadata: { source: SITE.name, kind: card.kind, live: card.embedUrl },
        };
        return { ...text(JSON.stringify(page)), structuredContent: page };
      }
      // A formula of an article: the formula, the article's words and its page.
      const formula = getFormula(parts.join("/"));
      if (formula) {
        const card = formulaCard(formula, lang);
        const page = {
          id: formula.id,
          title: card.name,
          text: equationMarkdown(card),
          url: card.url,
          metadata: { source: SITE.name, kind: "formula" },
        };
        return { ...text(JSON.stringify(page)), structuredContent: page };
      }
      const markdown = parts.length === 2 ? await pageMarkdown(parts, lang) : null;
      if (!markdown) return problem(NOT_FOUND);
      const page = {
        id: parts.join("/"),
        title: titleOf(markdown, parts[1]),
        text: markdown,
        // The address the text itself cites: English where there is no translation.
        url: /^(?:Source|מקור): (\S+)$/m.exec(markdown)?.[1] ?? SITE.localizedUrl(`/${parts.join("/")}`, lang),
        metadata: { source: SITE.name },
      };
      return { ...text(JSON.stringify(page)), structuredContent: page };
    },
  );

  server.registerTool(
    "list_topics",
    {
      title: "List topic articles",
      description:
        "The published topic articles, grouped by branch and module, each with its `path` and reading time. Pass a branch slug (e.g. \"classical-mechanics\") for one branch; leave it out for all.",
      inputSchema: {
        branch: z.string().max(80).optional().describe("Branch slug, e.g. \"relativity\"."),
      },
      annotations: READ_ONLY,
    },
    async ({ branch }) => {
      const list = topicList(branch);
      return list ? text(list) : problem(`No published branch "${branch}". Call list_topics without a branch to see them all.`);
    },
  );

  server.registerTool(
    "get_article",
    {
      title: "Read a topic article",
      description:
        "The full text of a topic article as Markdown: sections, equations in LaTeX, figure captions and links. `path` is \"branch/topic\" as returned by search or list_topics; a page address works too.",
      inputSchema: {
        path: z.string().min(1).max(300).describe("e.g. \"classical-mechanics/the-simple-pendulum\"."),
        locale,
      },
      annotations: READ_ONLY,
    },
    async ({ path, locale: lang }) => {
      const parts = pathParts(path);
      if (parts[0] === "dictionary" || parts[0] === "physicists" || parts[0] === "equations") {
        return problem("That is not a topic article. Use get_term, get_physicist or show_equation for it.");
      }
      const markdown = await articleMarkdown(parts, lang ?? defaultLocale);
      return markdown ? text(markdown) : problem(NOT_FOUND);
    },
  );

  server.registerTool(
    "get_term",
    {
      title: "Read a dictionary term",
      description:
        "A dictionary term as Markdown: definition, and for full articles the formulas, a data table, a timeline and common questions with answers. `slug` as returned by search, e.g. \"entropy\".",
      inputSchema: {
        slug: z.string().min(1).max(300).describe("e.g. \"doppler-effect\"."),
        locale,
      },
      annotations: READ_ONLY,
    },
    async ({ slug, locale: lang }) => {
      const markdown = await articleMarkdown(["dictionary", pathParts(slug).at(-1) ?? ""], lang ?? defaultLocale);
      return markdown ? text(markdown) : problem(NOT_FOUND);
    },
  );

  server.registerTool(
    "get_physicist",
    {
      title: "Read a physicist's biography",
      description:
        "A physicist's biography as Markdown, with contributions, major works and formulas, in English or Hebrew. A physicist with no Hebrew biography comes back in English. `slug` as returned by search, e.g. \"emmy-noether\".",
      inputSchema: {
        slug: z.string().min(1).max(300).describe("e.g. \"isaac-newton\"."),
        locale,
      },
      annotations: READ_ONLY,
    },
    async ({ slug, locale: lang }) => {
      const markdown = await articleMarkdown(["physicists", pathParts(slug).at(-1) ?? ""], lang ?? defaultLocale);
      return markdown ? text(markdown) : problem(NOT_FOUND);
    },
  );

  server.registerTool(
    "get_lesson_outline",
    {
      title: "Get a slide-by-slide lesson outline",
      description:
        "A topic article or dictionary term cut into slides, one idea each: slide titles, key points, equations in LaTeX and where the live figures are. Includes the address where the same slides open ready to present. `path` is \"branch/topic\" or \"dictionary/slug\".",
      inputSchema: {
        path: z.string().min(1).max(300).describe("e.g. \"relativity/time-dilation\" or \"dictionary/entropy\"."),
        locale,
      },
      annotations: READ_ONLY,
    },
    async ({ path, locale: lang }) => {
      const parts = pathParts(path);
      const language: Locale = lang ?? defaultLocale;
      const doc = await loadExportable(parts, language);
      if (!doc) return problem(`${NOT_FOUND} Outlines exist for topic articles and dictionary terms.`);
      const textLanguage = doc.localeFallback ? defaultLocale : language;
      return text(
        slidesToOutline(buildSlides({ ...doc, ...standalone(doc, doc.pagePath.slice(1), textLanguage) }), {
          locale: textLanguage,
          baseUrl: SITE.baseUrl,
          url: SITE.localizedUrl(doc.pagePath, language),
          presentUrl: SITE.localizedUrl(`/present${doc.pagePath}`, language),
        }),
      );
    },
  );

  registerWidget(server);
  registerEquationTools(server);
  registerPlotTools(server);
  registerTimelineTools(server);
  registerFigureTools(server);
  registerConstantTools(server);
  registerExampleTools(server);

  const topic = z.string().describe("A topic or term, by name or path, e.g. \"the simple pendulum\".");
  const user = (value: string) => ({
    messages: [{ role: "user" as const, content: { type: "text" as const, text: value } }],
  });

  server.registerPrompt(
    "lesson_presentation",
    {
      title: "Lesson presentation",
      description: "Plan a slide-by-slide lesson from one article.",
      argsSchema: {
        topic,
        level: z.string().optional().describe("Who the class is, e.g. \"ages 15-17\"."),
        minutes: z.string().optional().describe("Lesson length in minutes (default 45)."),
      },
    },
    ({ topic: subject, level, minutes }) => user(lessonPrompt(subject, level, minutes)),
  );

  server.registerPrompt(
    "worksheet",
    {
      title: "Worksheet",
      description: "Write a printable worksheet with an answer key from one article.",
      argsSchema: { topic, level: z.string().optional().describe("Who the class is.") },
    },
    ({ topic: subject, level }) => user(worksheetPrompt(subject, level)),
  );

  server.registerPrompt(
    "quiz",
    {
      title: "Quiz",
      description: "Write a short multiple-choice quiz from one article.",
      argsSchema: { topic, questions: z.string().optional().describe("How many questions (default 8).") },
    },
    ({ topic: subject, questions }) => user(quizPrompt(subject, questions)),
  );

  server.registerPrompt(
    "worked_calculation",
    {
      title: "Worked calculation",
      description: "Solve a problem from its equation, then show how the result depends on an input.",
      argsSchema: { problem: z.string().describe("The problem, with its numbers.") },
    },
    ({ problem: question }) => user(calculationPrompt(question)),
  );

  server.registerPrompt(
    "explore_experiment",
    {
      title: "Explore an experiment",
      description: "Open a live figure and tie it to the equation behind it.",
      argsSchema: { topic },
    },
    ({ topic: subject }) => user(experimentPrompt(subject)),
  );

  return server;
}
