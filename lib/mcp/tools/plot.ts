import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { registerAppTool } from "@modelcontextprotocol/ext-apps/server";
import { z } from "zod";
import { SITE } from "@/lib/seo/config";
import { sampleFunctions, sampleParametric, type CurveSummary } from "../plot";
import { widgetLabels } from "../widgets/labels";
import { problem, READ_ONLY, widgetResult, widgetToolMeta } from "./shared";

const expr = z.string().min(1).max(200);
const point = z.object({ at: z.number(), value: z.number() }).nullable();

function describe(summary: CurveSummary, variable: string): string {
  const parts = [
    summary.min ? `minimum ${summary.min.value} at ${variable} = ${summary.min.at}` : null,
    summary.max ? `maximum ${summary.max.value} at ${variable} = ${summary.max.at}` : null,
    summary.zeros.length > 0 ? `zero at ${variable} = ${summary.zeros.join(", ")}` : null,
  ].filter(Boolean);
  return `- ${summary.label}: ${parts.join("; ") || "no real values on this domain"}`;
}

export function registerPlotTools(server: McpServer): void {
  registerAppTool(
    server,
    "plot_function",
    {
      title: "Plot a function",
      description:
        "Draw a graph: up to four curves y = f(variable) on shared axes, or one parametric curve (x(t), y(t)). Expressions are plain arithmetic with ^ for powers and functions such as sin, cos, tan, exp, log, sqrt, abs (e.g. \"A*exp(-g*t)*cos(w*t)\"); give every other name a number in `params`. Returns the curves' minimum, maximum and zeros as well as the picture. Use it to show how a quantity depends on another.",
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
      },
      outputSchema: {
        kind: z.enum(["function", "parametric"]),
        variable: z.string(),
        from: z.number(),
        to: z.number(),
        curves: z.array(z.object({ label: z.string(), min: point, max: point, zeros: z.array(z.number()) })),
      },
      annotations: READ_ONLY,
      _meta: widgetToolMeta("Drawing the graph", "Graph ready"),
    },
    async ({ curves, parametric, variable, from, to, params, title, x_label, y_label }) => {
      if (!curves === !parametric) {
        return problem("Give either `curves` (functions of the variable) or `parametric` (x and y), not both.");
      }
      const name = variable ?? (parametric ? "t" : "x");
      const result = parametric
        ? sampleParametric({ ...parametric, variable: name, domain: [from, to], params })
        : sampleFunctions({ curves: curves ?? [], variable: name, domain: [from, to], params });
      if (!result.ok) return problem(result.reason);

      const heading = title ?? (result.kind === "parametric" ? "Parametric curve" : "Graph");
      const markdown = [
        `${heading}, ${name} from ${from} to ${to}:`,
        ...result.summary.map((s) => describe(s, result.kind === "parametric" ? "x" : name)),
      ].join("\n");
      return widgetResult(
        markdown,
        { kind: result.kind, variable: name, from, to, curves: result.summary },
        {
          type: "graph",
          dir: "ltr",
          url: SITE.baseUrl,
          labels: widgetLabels("en"),
          kind: result.kind,
          title: title ?? "",
          xLabel: x_label ?? (result.kind === "parametric" ? "x" : name),
          yLabel: y_label ?? (result.kind === "parametric" ? "y" : ""),
          series: result.series,
        },
      );
    },
  );
}
