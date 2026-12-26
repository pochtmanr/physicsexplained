import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale } from "@/i18n/config";
import { checkFigureParams, type FigureParams } from "@/lib/embed/figure-params";
import { figureCard, figureMarkdown, resolveFigure, suggestFigures } from "../figures";
import { widgetDir, widgetLabels } from "../widgets/labels";
import { localeArg, problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

const NO_FIGURE = (name: string) => {
  const near = suggestFigures(name).map((f) => `${f.id} (${f.title})`);
  return `No live figure matches "${name}".${
    near.length ? ` Closest: ${near.join("; ")}.` : ' Use search with kind "figure" to find one.'
  }`;
};

export function registerFigureTools(server: McpServer): void {
  registerAppTool(
    server,
    "show_figure",
    {
      title: "Show a live figure",
      description:
        "One interactive figure or playground from Physics.explained, running in the conversation: an animated, accurate simulation from an article (a damped pendulum, field lines of a dipole, a light clock) or a full playground (orbital mechanics, black hole, electric field lab). Use it when seeing a phenomenon move explains it better than text, or when a simulation is asked for. Returns the figure's caption and the addresses of the live figure and of its article, which work where the figure cannot be shown inline. `figure` is an id from search with kind \"figure\" (e.g. \"figures/DampedPendulumScene\", \"play/black-hole\") or words describing it. A few figures accept starting settings in `params`; the result lists the names and ranges a figure accepts, and most accept none.",
      inputSchema: {
        figure: z
          .string()
          .min(1)
          .max(200)
          .describe('Id or words, e.g. "figures/DampedPendulumScene", "play/orbital-mechanics" or "double slit".'),
        params: z
          .record(z.string().max(40), z.union([z.number(), z.boolean(), z.string().max(60)]))
          .optional()
          .describe(
            'Starting settings, only for a figure whose result lists some, e.g. { "theta0": 1.2, "length": 2 }. Leave out to show the figure as its article does.',
          ),
        locale: localeArg,
      },
      outputSchema: {
        id: z.string(),
        kind: z.enum(["figure", "playground"]),
        title: z.string(),
        figLabel: z.string().nullable(),
        caption: z.string(),
        url: z.string(),
        articleTitle: z.string().nullable(),
        liveUrl: z.string(),
        params: z.array(
          z.object({
            name: z.string(),
            type: z.enum(["number", "boolean", "choice"]),
            description: z.string(),
            min: z.number().nullable(),
            max: z.number().nullable(),
            options: z.array(z.string()).nullable(),
          }),
        ),
        applied: z.record(z.string(), z.union([z.number(), z.boolean(), z.string()])).nullable(),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Loading the figure", "Figure ready"),
    },
    async ({ figure, params, locale }) => {
      const lang = locale ?? defaultLocale;
      const found = resolveFigure(figure);
      if (!found) return problem(NO_FIGURE(figure));
      // Settings are checked against the scene's schema before they go into an address.
      let chosen: FigureParams | null = null;
      if (params && Object.keys(params).length > 0) {
        const checked =
          found.kind === "figure"
            ? checkFigureParams(found.key, params)
            : ({ ok: false, error: "A playground takes no settings." } as const);
        if (!checked.ok) {
          return problem(`${found.id} (${found.title}) cannot be shown with these params. ${checked.error} Call it without params to show it as its article does.`);
        }
        chosen = checked.params;
      }
      const card = figureCard(found, lang, chosen);
      return widgetResult(
        figureMarkdown(card, lang),
        {
          id: card.id,
          kind: card.kind,
          title: card.title,
          figLabel: card.figLabel,
          caption: card.caption,
          url: card.url,
          articleTitle: card.articleTitle,
          liveUrl: card.embedUrl,
          params: card.params,
          applied: card.applied,
        },
        {
          type: "figure",
          dir: widgetDir(lang),
          url: card.url,
          labels: widgetLabels(lang),
          kind: card.kind,
          title: card.title,
          figLabel: card.figLabel,
          caption: card.caption,
          embedUrl: card.embedUrl,
          articleTitle: card.articleTitle,
        },
      );
    },
  );
}
