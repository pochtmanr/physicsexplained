import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale } from "@/i18n/config";
import { pathParts } from "../catalog";
import { physicistTimeline, termTimeline, timelineMarkdown } from "../timeline";
import { widgetDir, widgetLabels } from "../widgets/labels";
import { localeArg, problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

export function registerTimelineTools(server: McpServer): void {
  registerAppTool(
    server,
    "show_timeline",
    {
      title: "Show a timeline",
      description:
        "A dated timeline from Physics.explained: a physicist's life and major works, or the history of a dictionary term that has a full article. Use it for \"when\" and \"in what order\" questions. `of` is a path from search: \"physicists/isaac-newton\" or \"dictionary/entropy\".",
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
      const slug = parts.at(-1) ?? "";
      const head = parts.length > 1 ? parts[0] : null;
      const timeline =
        (head !== "dictionary" ? await physicistTimeline(slug, lang) : null) ??
        (head !== "physicists" ? await termTimeline(slug, lang) : null);
      if (!timeline) {
        return problem(
          `No timeline for "${of}". Timelines exist for physicists and for dictionary terms with a full article; use search to find the path.`,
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
