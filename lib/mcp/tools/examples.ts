import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { AUDIENCES, exampleCards, examplesMarkdown, EXAMPLE_WORDS } from "../examples";
import { widgetDir, widgetLabels } from "../widgets/labels";
import { localeArg, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

export function registerExampleTools(server: McpServer): void {
  registerAppTool(
    server,
    "show_examples",
    {
      title: "Show example questions",
      description:
        "Example questions for Physics.explained, each with what comes back, a follow-up question and the page behind it: calculations and model comparisons for professionals, demonstrations and lessons for educators, explanations and simulations for learners. For someone who asks what Physics.explained can do or where to start.",
      inputSchema: {
        audience: z.enum(AUDIENCES).optional().describe("Only the examples for one kind of reader."),
        locale: localeArg,
      },
      outputSchema: {
        examples: z.array(
          z.object({
            title: z.string(),
            audience: z.enum(AUDIENCES),
            prompt: z.string(),
            expect: z.string(),
            followUp: z.string(),
            tool: z.string(),
            url: z.string(),
          }),
        ),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Collecting examples", "Examples ready"),
    },
    async ({ audience, locale }) => {
      const lang = locale ?? defaultLocale;
      const cards = exampleCards(lang, audience);
      return widgetResult(
        examplesMarkdown(cards, lang),
        { examples: cards.map(({ title, audience: a, prompt, expect, followUp, tool, url }) => ({ title, audience: a, prompt, expect, followUp, tool, url })) },
        {
          type: "examples",
          dir: widgetDir(lang),
          url: SITE.localizedUrl("/connect", lang),
          labels: widgetLabels(lang),
          title: EXAMPLE_WORDS[lang].title,
          lead: EXAMPLE_WORDS[lang].lead,
          examples: cards.map(({ title, prompt, expect, url, followUp }) => ({ title, prompt, expect, url, followUp })),
        },
      );
    },
  );
}
