import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/galilean-relativity/galilean-relativity-exam-sound-and-light-on-a-train";

describe("galilean-relativity-exam-sound-and-light-on-a-train", () => {
  it("computes s_along", () => {
    expect(solve().s_along).toBeCloseTo(263, 10);
  });
  it("computes t_out", () => {
    expect(solve().t_out).toBeCloseTo(0.380228, 5);
  });
  it("computes t_total", () => {
    expect(solve().t_total).toBeCloseTo(0.616635, 5);
  });
  it("computes excess_sound", () => {
    expect(solve().excess_sound).toBeCloseTo(5.752861, 5);
  });
  it("computes excess_light", () => {
    expect(solve().excess_light).toBeCloseTo(7.120602, 4);
  });
});
