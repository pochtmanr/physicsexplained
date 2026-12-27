import { describe, it, expect } from "vitest";
import { solve } from "@/lib/problems/thermodynamics/engine-cycles/engine-cycles-exam-a-steam-power-station";

describe("engine-cycles-exam-a-steam-power-station", () => {
  it("matches the hand calculation", () => {
    const s = solve();
    expect(s.x).toBeCloseTo(0.79218, 2);
    expect(s.h4).toBeCloseTo(2084.874, 2);
    expect(s.w_net).toBeCloseTo(1280.126, 2);
    expect(s.q_in).toBeCloseTo(3176.6, 2);
    expect(s.eta).toBeCloseTo(40.2986, 2);
    expect(s.flow).toBeCloseTo(390.586, 2);
  });
});
