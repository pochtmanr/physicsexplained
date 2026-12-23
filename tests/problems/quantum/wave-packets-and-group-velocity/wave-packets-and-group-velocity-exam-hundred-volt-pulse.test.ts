import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/quantum/wave-packets-and-group-velocity/wave-packets-and-group-velocity-exam-hundred-volt-pulse";

describe("wave-packets-and-group-velocity-exam-hundred-volt-pulse", () => {
  it("computes v_g", () => {
    expect(solve().v_g).toBeCloseTo(5.9308, 3);
  });
  it("computes v_p", () => {
    expect(solve().v_p).toBeCloseTo(2.9654, 3);
  });
  it("computes v_rest", () => {
    expect(solve().v_rest).toBeCloseTo(50.55, 2);
  });
  it("computes t_2", () => {
    expect(solve().t_2).toBeCloseTo(29.909, 2);
  });
  it("computes d", () => {
    expect(solve().d).toBeCloseTo(177.39, 0);
  });
});
