import { describe, expect, it } from "vitest";
import { PLOT_SAMPLES, sampleFunctions, sampleParametric } from "@/lib/mcp/plot";

describe("sampleFunctions", () => {
  it("samples a curve and finds its extremes and zeros", () => {
    const result = sampleFunctions({ curves: [{ expr: "x^2 - 4" }], variable: "x", domain: [-3, 3] });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.series[0].points).toHaveLength(PLOT_SAMPLES + 1);
    const [summary] = result.summary;
    expect(summary.min).toEqual({ at: 0, value: -4 });
    expect(summary.max?.value).toBe(5);
    expect(summary.zeros).toHaveLength(2);
    expect(summary.zeros[0]).toBeCloseTo(-2, 3);
    expect(summary.zeros[1]).toBeCloseTo(2, 3);
  });

  it("takes parameters and several curves", () => {
    const result = sampleFunctions({
      curves: [{ expr: "A*cos(w*t)", label: "position" }, { expr: "-A*w*sin(w*t)" }],
      variable: "t",
      domain: [0, 1],
      params: { A: 2, w: Math.PI },
    });
    expect(result.ok && result.series.map((s) => s.label)).toEqual(["position", "-A*w*sin(w*t)"]);
    expect(result.ok && result.summary[0].max).toEqual({ at: 0, value: 2 });
  });

  it("leaves a gap where the function has no real value", () => {
    const result = sampleFunctions({ curves: [{ expr: "sqrt(x)" }], variable: "x", domain: [-1, 1] });
    expect(result.ok && result.series[0].points[0]).toEqual([-1, null]);
    expect(result.ok && result.series[0].points.at(-1)).toEqual([1, 1]);
  });

  it("names a symbol that has no value", () => {
    const result = sampleFunctions({ curves: [{ expr: "exp(-gamma*t)" }], variable: "t", domain: [0, 1] });
    expect(!result.ok && result.reason).toContain('"gamma"');
  });

  it.each([
    "import('fs')",
    "zeros(30000, 30000)",
    "1:1e9",
    "[1, 2, 3]",
    "createUnit('x')",
    "f(x) = x",
    "x = 5",
    "a.b",
  ])("refuses %s", (expr) => {
    expect(sampleFunctions({ curves: [{ expr }], variable: "x", domain: [0, 1] }).ok).toBe(false);
  });

  it("refuses a bad domain and an over-long expression", () => {
    expect(sampleFunctions({ curves: [{ expr: "x" }], variable: "x", domain: [2, 1] }).ok).toBe(false);
    expect(sampleFunctions({ curves: [{ expr: "x+".repeat(120) + "x" }], variable: "x", domain: [0, 1] }).ok).toBe(false);
  });
});

describe("sampleParametric", () => {
  it("traces a circle", () => {
    const result = sampleParametric({ x: "cos(t)", y: "sin(t)", variable: "t", domain: [0, 2 * Math.PI] });
    expect(result.ok).toBe(true);
    if (!result.ok) return;
    expect(result.kind).toBe("parametric");
    expect(result.summary[0].max?.value).toBeCloseTo(1, 4);
    expect(result.summary[0].zeros).toEqual([]);
  });
});
