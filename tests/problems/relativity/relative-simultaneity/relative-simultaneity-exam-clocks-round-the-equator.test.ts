import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/relative-simultaneity/relative-simultaneity-exam-clocks-round-the-equator";

describe("relative-simultaneity-exam-clocks-round-the-equator", () => {
  it("computes v", () => {
    expect(solve().v).toBeCloseTo(465.0838, 3);
  });
  it("computes d", () => {
    expect(solve().d).toBeCloseTo(1113.171, 3);
  });
  it("computes step", () => {
    expect(solve().step).toBeCloseTo(5.76001, 3);
  });
  it("computes total", () => {
    expect(solve().total).toBeCloseTo(207.36, 2);
  });
  it("computes error", () => {
    expect(solve().error).toBeCloseTo(62.1666, 2);
  });
});
