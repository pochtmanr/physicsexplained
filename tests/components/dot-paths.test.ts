import { describe, it, expect } from "vitest";
import { dotPaths } from "@/components/sections/dot-paths";

describe("dotPaths", () => {
  it("groups dots into one path per opacity step, faintest first", () => {
    const out = dotPaths([
      { cx: 10, cy: 10, r: 1, opacity: 1 },
      { cx: 20, cy: 10, r: 0.5, opacity: 0.31 },
      { cx: 30, cy: 10, r: 1, opacity: 0.98 },
    ]);
    expect(out.map((p) => p.opacity)).toEqual(["0.30", "1.00"]);
    expect(out[1].d.match(/M/g)).toHaveLength(2);
    expect(out[0].d).toBe("M19.5 10a0.5 0.5 0 1 0 1 0a0.5 0.5 0 1 0 -1 0");
  });

  it("skips invisible dots", () => {
    expect(dotPaths([{ cx: 0, cy: 0, r: 1, opacity: 0 }])).toEqual([]);
  });
});
