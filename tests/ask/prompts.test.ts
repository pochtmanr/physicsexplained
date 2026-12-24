import { describe, expect, it } from "vitest";
import { SYSTEM_PROMPT_BASE } from "@/lib/ask/prompts";

describe("Text and formulas in the tutor prompt", () => {
  it("keeps its backslashes", () => {
    for (const tex of ["\\theta \\approx 0", "9.8\\ \\text{m/s}^2", "\\frac, \\sqrt", "Never \\( \\) or \\[ \\]"]) {
      expect(SYSTEM_PROMPT_BASE).toContain(tex);
    }
    // An unescaped \t, \f or \b in the template would turn into a control character.
    expect(SYSTEM_PROMPT_BASE).not.toMatch(/[\t\f\v\x08\r]/);
  });

  it("states the format once", () => {
    expect(SYSTEM_PROMPT_BASE.match(/^Text and formulas:$/gm)).toHaveLength(1);
    expect(SYSTEM_PROMPT_BASE).not.toContain("prose with inline LaTeX");
  });
});
