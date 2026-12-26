import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { constantLine, CONSTANTS, CONSTANTS_SOURCE, findConstants } from "../constants";
import { problem, READ_ONLY, text } from "./shared";

export function registerConstantTools(server: McpServer): void {
  server.registerTool(
    "get_constant",
    {
      title: "Look up a physical constant",
      description:
        "The recommended value of a physical constant (CODATA 2022, as published by NIST): value, standard uncertainty or \"exact\", and SI unit. Use it whenever a calculation needs a constant. `name` is a name, symbol or id, e.g. \"Planck constant\", \"epsilon_0\", \"electron mass\". An ambiguous name such as \"g\" returns every match.",
      inputSchema: {
        name: z.string().min(1).max(80).describe("Name, symbol or id of the constant."),
      },
      outputSchema: {
        constants: z.array(
          z.object({
            id: z.string(),
            name: z.string(),
            symbolLatex: z.string(),
            value: z.number(),
            printed: z.string(),
            uncertainty: z.string().nullable(),
            exact: z.boolean(),
            unit: z.string(),
          }),
        ),
        source: z.string(),
        sourceUrl: z.string(),
      },
      annotations: READ_ONLY,
    },
    async ({ name }) => {
      const found = findConstants(name).slice(0, 8);
      if (found.length === 0) {
        return problem(`No constant matches "${name}". Available: ${CONSTANTS.map((k) => k.id).join(", ")}.`);
      }
      return {
        ...text(`${found.map(constantLine).join("\n")}\nSource: ${CONSTANTS_SOURCE.url}`),
        structuredContent: {
          constants: found.map((k) => ({
            id: k.id,
            name: k.name,
            symbolLatex: k.symbol,
            value: k.value,
            printed: k.printed,
            uncertainty: k.uncertainty,
            exact: k.uncertainty === null,
            unit: k.unit,
          })),
          source: CONSTANTS_SOURCE.label,
          sourceUrl: CONSTANTS_SOURCE.url,
        },
      };
    },
  );
}
