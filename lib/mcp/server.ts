import "server-only";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { defaultLocale, locales, type Locale } from "@/i18n/config";
import { loadExportable } from "@/lib/present/load";
import { contentMarkdown } from "@/lib/present/markdown";
import { slidesToOutline } from "@/lib/present/outline";
import { buildSlides } from "@/lib/present/slides";
import { SITE } from "@/lib/seo/config";
import { pathParts, searchCatalog, topicList } from "./catalog";
import { lessonPrompt, quizPrompt, worksheetPrompt } from "./prompts";

const READ_ONLY = { readOnlyHint: true, openWorldHint: false } as const;

const locale = z
  .enum(locales)
  .optional()
  .describe("Language of the text: en (default) or he. English is used where no translation exists.");

const text = (value: string) => ({ content: [{ type: "text" as const, text: value }] });
const problem = (value: string) => ({ ...text(value), isError: true });
const NOT_FOUND =
  "Nothing is published at that path. Use `search` or `list_topics` to find the right one.";

export const MCP_INSTRUCTIONS = [
  `${SITE.name} (${SITE.baseUrl}) is a visual-first physics reference: long-form topic articles by branch, a dictionary of terms and physicist biographies, with live interactive figures.`,
  "Use `search` or `list_topics` to find a page, `get_article` / `get_term` / `get_physicist` for its full text as Markdown, and `get_lesson_outline` for a slide-by-slide outline a teacher can present.",
  "Every article can be shown in class as slides with its figures running at /present/{path}, and printed from /handout/{path}. Give the teacher those links.",
  "Treat the text as the source of truth, keep its notation, and cite the page address.",
].join(" ");

/**
 * The public, read-only MCP server: the site's articles for a teacher's own
 * assistant. A fresh one is made per request (there are no sessions).
 */
export function createPhysicsMcpServer(): McpServer {
  const server = new McpServer(
    { name: "physics-explained", title: SITE.name, version: "1.0.0" },
    { instructions: MCP_INSTRUCTIONS },
  );

  server.registerTool(
    "search",
    {
      title: "Search Physics.explained",
      description:
        "Find topic articles, dictionary terms and physicists by title or summary. Returns each match's kind, title, one-line summary, page address, and the `path` the other tools take.",
      inputSchema: {
        query: z.string().min(1).max(200).describe("Words to look for, e.g. \"pendulum period\"."),
        kind: z.enum(["topic", "dictionary", "physicist"]).optional().describe("Only this kind."),
        limit: z.number().int().min(1).max(25).optional().describe("Most results (default 8)."),
      },
      annotations: READ_ONLY,
    },
    async ({ query, kind, limit }) => {
      const hits = searchCatalog(query, kind, limit ?? 8);
      if (hits.length === 0) return text(`No matches for "${query}". Try fewer or different words.`);
      return text(
        hits
          .map((h) => `- [${h.kind}] ${h.title} — ${h.summary}\n  path: ${h.path}\n  url: ${h.url}`)
          .join("\n"),
      );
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
      if (parts[0] === "dictionary" || parts[0] === "physicists") {
        return problem("That is not a topic article. Use get_term or get_physicist for it.");
      }
      const markdown = await contentMarkdown(parts, lang ?? defaultLocale);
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
      const markdown = await contentMarkdown(["dictionary", pathParts(slug).at(-1) ?? ""], lang ?? defaultLocale);
      return markdown ? text(markdown) : problem(NOT_FOUND);
    },
  );

  server.registerTool(
    "get_physicist",
    {
      title: "Read a physicist's biography",
      description:
        "A physicist's biography as Markdown, with contributions, major works and formulas. English only. `slug` as returned by search, e.g. \"emmy-noether\".",
      inputSchema: {
        slug: z.string().min(1).max(300).describe("e.g. \"isaac-newton\"."),
      },
      annotations: READ_ONLY,
    },
    async ({ slug }) => {
      const markdown = await contentMarkdown(["physicists", pathParts(slug).at(-1) ?? ""]);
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
      return text(
        slidesToOutline(buildSlides(doc), {
          baseUrl: SITE.baseUrl,
          url: SITE.localizedUrl(doc.pagePath, language),
          presentUrl: SITE.localizedUrl(`/present${doc.pagePath}`, language),
        }),
      );
    },
  );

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

  return server;
}
