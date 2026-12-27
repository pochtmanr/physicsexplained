import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale } from "@/i18n/config";
import { getTermArticle } from "@/lib/content/term-articles";
import { pathParts, searchCatalog, suggestCatalog } from "../catalog";
import { physicistTimeline, termTimeline, timelineMarkdown } from "../timeline";
import { widgetDir, widgetLabels } from "../widgets/labels";
import { localeArg, problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

/** The people, then the terms with a history, that a name written in words can mean. */
function timelineCandidates(name: string): { slug: string; title: string; path: string }[] {
  const pick = (kind: "physicist" | "dictionary") =>
    searchCatalog(name, kind, 5)
      .map((hit) => ({ slug: hit.id.split("/")[1], title: hit.title, path: hit.id }))
      .filter(({ slug }) => kind === "physicist" || (getTermArticle(slug)?.timeline.length ?? 0) > 0);
  const people = pick("physicist");
  return people.length > 0 ? people : pick("dictionary");
}

export function registerTimelineTools(server: McpServer): void {
  registerAppTool(
    server,
    "show_timeline",
    {
      title: "Show a timeline",
      description:
        "A dated timeline from Physics.explained: a physicist's life and major works, or the history of a dictionary term that has a full article. Use it for \"when\" and \"in what order\" questions. `of` accepts a name such as \"Emmy Noether\" or a path from search: \"physicists/isaac-newton\" or \"dictionary/entropy\".",
      inputSchema: {
        of: z.string().min(1).max(300).describe("e.g. \"physicists/emmy-noether\" or \"dictionary/doppler-effect\"."),
        locale: localeArg,
      },
      outputSchema: {
        kind: z.enum(["physicist", "term"]),
        title: z.string(),
        url: z.string(),
        events: z.array(z.object({ when: z.string(), year: z.number().nullable(), title: z.string(), text: z.string() })),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Building the timeline", "Timeline ready"),
    },
    async ({ of, locale }) => {
      const lang = locale ?? defaultLocale;
      const parts = pathParts(of);
      const slug = (parts.at(-1) ?? "").trim().toLowerCase().replace(/[\s_]+/g, "-").replace(/[.,'’]/g, "");
      const head = parts.length > 1 ? parts[0] : null;
      const load = async (name: string) =>
        (head !== "dictionary" ? await physicistTimeline(name, lang) : null) ??
        (head !== "physicists" ? await termTimeline(name, lang) : null);
      let timeline = await load(slug);
      if (!timeline && head === null) {
        // Not a slug: a surname, a Hebrew name, or words. One match is taken; several are listed.
        const named = timelineCandidates(of);
        if (named.length === 1) timeline = await load(named[0].slug);
        else if (named.length > 1) {
          return problem(`"${of}" could be: ${named.map((n) => `${n.title} (${n.path})`).join("; ")}. Ask for one of them by its path.`);
        }
      }
      if (!timeline) {
        const near = suggestCatalog(of, "physicist", 3).map((h) => `${h.title} (${h.id})`);
        return problem(
          `No timeline for "${of}". Timelines exist for physicists and for dictionary terms with a full article.${near.length ? ` Closest: ${near.join("; ")}.` : ""}`,
        );
      }
      const viewLocale = timeline.locale;
      return widgetResult(
        timelineMarkdown(timeline),
        { kind: timeline.kind, title: timeline.title, url: timeline.url, events: timeline.events },
        {
          type: "timeline",
          dir: widgetDir(viewLocale),
          url: timeline.url,
          labels: widgetLabels(viewLocale),
          title: timeline.title,
          subtitle: timeline.subtitle,
          events: timeline.events,
        },
      );
    },
  );
}
