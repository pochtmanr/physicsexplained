import { parse } from "mathjs";
import { describe, expect, it } from "vitest";
import { ellipticK } from "@/lib/math/elliptic";
import { checkSafeExpr } from "@/lib/math/safe-expr";
import { sampleFunctions } from "@/lib/mcp/plot";
import { SOLVER_SAFE_OPTIONS } from "@/lib/mcp/solve";

describe("ellipticK", () => {
  it("matches tabulated values", () => {
    expect(ellipticK(0)).toBeCloseTo(Math.PI / 2, 14);
    expect(ellipticK(0.5)).toBeCloseTo(1.6857503548125961, 12);
    expect(ellipticK(Math.SQRT1_2)).toBeCloseTo(1.8540746773013719, 12);
    expect(ellipticK(-0.5)).toBe(ellipticK(0.5));
  });

  it("agrees with direct integration", () => {
    for (const k of [0.3, 0.8, 0.99]) {
      const n = 200000;
      let sum = 0;
      for (let i = 0; i < n; i++) {
        const phi = ((i + 0.5) / n) * (Math.PI / 2);
        sum += 1 / Math.sqrt(1 - k * k * Math.sin(phi) ** 2);
      }
      expect(ellipticK(k)).toBeCloseTo((sum * Math.PI) / 2 / n, 7);
    }
  });

  it("is not a number at or beyond the modulus 1", () => {
    expect(ellipticK(1)).toBeNaN();
    expect(ellipticK(-1.2)).toBeNaN();
    expect(ellipticK(NaN)).toBeNaN();
  });
});

describe("ellipk in expressions", () => {
  it("is allowed for the solver's stored expressions only", () => {
    const node = parse("4*sqrt(L/g)*ellipk(sin(theta0/2))");
    expect(checkSafeExpr(node, SOLVER_SAFE_OPTIONS)).toEqual({ ok: true });
    expect(checkSafeExpr(node).ok).toBe(false);
  });

  it("is refused in a plot expression", () => {
    const plot = sampleFunctions({ curves: [{ expr: "ellipk(x)" }], variable: "x", domain: [0, 0.9] });
    expect(plot.ok).toBe(false);
  });
});
