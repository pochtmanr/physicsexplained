import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { defaultLocale, type Locale } from "@/i18n/config";
import { SITE } from "@/lib/seo/config";
import { sampleFunctions, sampleParametric, type CurveSummary } from "../plot";
import { widgetDir, widgetLabels } from "../widgets/labels";
import { localeArg, problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

const expr = z.string().min(1).max(200);
const point = z.object({ at: z.number(), value: z.number() }).nullable();

const WORDS = {
  en: {
    range: (name: string, from: number, to: number) => `${name} from ${from} to ${to}`,
    up: "grows without limit near", down: "falls without limit near", first: "the first", of: "of", notDrawn: "no positive values, so nothing can be drawn on a logarithmic axis",
    lowest: "lowest sampled value", highest: "highest sampled value", at: "at", end: "an end of the range",
    zero: "crosses zero near", constant: "constant at", none: "no real values on this range",
    broken: "it jumps or diverges here, so these are not a true minimum or maximum",
    log: "Only positive coordinates appear on logarithmic axes.",
    note: "Read from samples of each curve, not solved exactly: a feature narrower than the spacing of the samples, or a point where the curve touches zero without crossing it, can be missed.",
    graph: "Graph", parametric: "Parametric curve",
  },
  he: {
    range: (name: string, from: number, to: number) => `${name} בין ${from} ל־${to}`,
    up: "עולה בלי גבול ליד", down: "יורדת בלי גבול ליד", first: "הראשונות", of: "מתוך", notDrawn: "אין ערכים חיוביים, ולכן אין מה לשרטט על ציר לוגריתמי",
    lowest: "הערך הנמוך ביותר שנדגם", highest: "הערך הגבוה ביותר שנדגם", at: "כאשר", end: "קצה הטווח",
    zero: "חוצה את האפס ליד", constant: "קבוע בערך", none: "אין ערכים ממשיים בטווח הזה",
    broken: "העקומה קופצת או מתבדרת כאן, ולכן אלה אינם מינימום או מקסימום אמיתיים",
    log: "על ציר לוגריתמי מופיעות רק קואורדינטות חיוביות.",
    note: "הערכים נקראו מדגימות של כל עקומה ולא מפתרון מדויק: פרט צר מהמרווח בין הדגימות, או נקודה שבה העקומה נוגעת באפס בלי לחצות אותו, עלולים להתפספס.",
    graph: "גרף", parametric: "עקומה פרמטרית",
  },
} as const;

function describe(summary: CurveSummary, variable: string, ends: readonly number[], logY: boolean, w: (typeof WORDS)[Locale]): string {
  const { min, max, divergesAt } = summary;
  if (!min && !max && divergesAt.up === null && divergesAt.down === null) return `- ${summary.label}: ${w.none}`;
  if (logY && max && max.value <= 0) return `- ${summary.label}: ${w.notDrawn}`;
  if (min && max && min.value === max.value) return `- ${summary.label}: ${w.constant} ${min.value}`;
  const place = (at: number) => `${w.at} ${variable} = ${at}${ends.includes(at) ? ` (${w.end})` : ""}`;
  const parts = [
    min && `${w.lowest} ${min.value} ${place(min.at)}`,
    max && `${w.highest} ${max.value} ${place(max.at)}`,
    divergesAt.up !== null && `${w.up} ${variable} = ${divergesAt.up}`,
    divergesAt.down !== null && `${w.down} ${variable} = ${divergesAt.down}`,
    summary.zeros.length > 0 &&
      `${w.zero} ${variable} = ${summary.zeros.join(", ")}${summary.zeroCount > summary.zeros.length ? ` (${w.first} ${summary.zeros.length} ${w.of} ${summary.zeroCount})` : ""}`,
    summary.discontinuous && divergesAt.up === null && divergesAt.down === null && w.broken,
  ].filter(Boolean);
  return `- ${summary.label}: ${parts.join("; ")}`;
}

export function registerPlotTools(server: McpServer): void {
  registerAppTool(
    server,
    "plot_function",
    {
      title: "Plot a function",
      description:
        "Draw a graph: up to four curves y = f(variable) on shared axes, or one parametric curve (x(t), y(t)). Expressions are plain arithmetic with ^ for powers and functions such as sin, cos, tan, exp, log, sqrt, abs (e.g. \"A*exp(-g*t)*cos(w*t)\"); give every other name a number in `params`. Returns each curve's lowest and highest sampled values and where it crosses zero, as well as the picture; these are read from samples, not solved exactly. Use it to show how a quantity depends on another.",
      inputSchema: {
        curves: z
          .array(z.object({ expr, label: z.string().max(60).optional() }))
          .min(1)
          .max(4)
          .optional()
          .describe("The functions to draw against `variable`. Leave out for a parametric curve."),
        parametric: z
          .object({ x: expr, y: expr, label: z.string().max(60).optional() })
          .optional()
          .describe("A parametric curve: x and y as functions of `variable`. Use instead of `curves`."),
        variable: z
          .string()
          .regex(/^[A-Za-z][A-Za-z0-9_]{0,15}$/)
          .optional()
          .describe("The independent variable's name in the expressions (default \"x\"; \"t\" for parametric)."),
        from: z.number().describe("Start of the variable's range."),
        to: z.number().describe("End of the variable's range."),
        params: z.record(z.string(), z.number()).optional().describe("Values of the other names, e.g. {\"A\": 1, \"g\": 0.2}."),
        title: z.string().max(80).optional(),
        x_label: z.string().max(40).optional().describe("Axis label with unit, e.g. \"t (s)\"."),
        y_label: z.string().max(40).optional().describe("Axis label with unit, e.g. \"x (m)\"."),
        x_scale: z.enum(["linear", "log"]).optional().describe("Horizontal axis scale (default linear). A logarithmic axis shows only positive coordinates."),
        y_scale: z.enum(["linear", "log"]).optional().describe("Vertical axis scale (default linear). A logarithmic axis shows only positive coordinates."),
        locale: localeArg,
      },
      outputSchema: {
        kind: z.enum(["function", "parametric"]),
        variable: z.string(),
        from: z.number(),
        to: z.number(),
        curves: z.array(z.object({ label: z.string(), min: point, max: point, zeros: z.array(z.number()), zeroCount: z.number().describe("All zeros found; `zeros` lists at most 12."), discontinuous: z.boolean(), divergesAt: z.object({ up: z.number().nullable(), down: z.number().nullable() }) })),
        sampled: z.literal(true).describe("Extremes and zeros are read from samples, not solved exactly."),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Drawing the graph", "Graph ready"),
    },
    async ({ curves, parametric, variable, from, to, params, title, x_label, y_label, x_scale, y_scale, locale }) => {
      const lang = locale ?? defaultLocale;
      const w = WORDS[lang];
      if (!curves === !parametric) {
        return problem("Give either `curves` (functions of the variable) or `parametric` (x and y), not both.");
      }
      const name = variable ?? (parametric ? "t" : "x");
      const result = parametric
        ? sampleParametric({ ...parametric, variable: name, domain: [from, to], params })
        : sampleFunctions({ curves: curves ?? [], variable: name, domain: [from, to], params, sampling: x_scale });
      if (!result.ok) return problem(result.reason);

      const heading = title ?? (result.kind === "parametric" ? w.parametric : w.graph);
      const markdown = [
        `${heading}, ${w.range(name, from, to)}:`,
        ...(x_scale === "log" || y_scale === "log" ? [`x: ${x_scale ?? "linear"}, y: ${y_scale ?? "linear"}. ${w.log}`] : []),
        ...result.summary.map((s) => describe(s, result.kind === "parametric" ? "x" : name, result.kind === "parametric" ? [] : [Number(from.toPrecision(6)), Number(to.toPrecision(6))], y_scale === "log", w)),
        w.note,
      ].join("\n");
      return widgetResult(
        markdown,
        { kind: result.kind, variable: name, from, to, curves: result.summary, sampled: true as const },
        {
          type: "graph",
          dir: widgetDir(lang),
          url: SITE.localizedUrl("/connect", lang),
          labels: widgetLabels(lang),
          kind: result.kind,
          title: heading,
          xLabel: x_label ?? (result.kind === "parametric" ? "x" : name),
          yLabel: y_label ?? (result.kind === "parametric" ? "y" : ""),
          xScale: x_scale,
          yScale: y_scale,
          series: result.series,
        },
      );
    },
  );
}
