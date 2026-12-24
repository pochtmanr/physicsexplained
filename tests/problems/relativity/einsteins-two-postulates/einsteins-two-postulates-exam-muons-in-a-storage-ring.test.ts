import { describe, expect, it } from "vitest";
import { solve } from "@/lib/problems/relativity/einsteins-two-postulates/einsteins-two-postulates-exam-muons-in-a-storage-ring";

describe("einsteins-two-postulates-exam-muons-in-a-storage-ring", () => {
  it("computes beta", () => {
    expect(solve().beta / 0.9994174).toBeCloseTo(1, 5);
  });
  it("computes t_lab", () => {
    expect(solve().t_lab / 64.3721).toBeCloseTo(1, 5);
  });
  it("computes turns", () => {
    expect(solve().turns / 438.52895).toBeCloseTo(1, 5);
  });
  it("computes turns_newton", () => {
    expect(solve().turns_newton / 14.966858).toBeCloseTo(1, 5);
  });
});
