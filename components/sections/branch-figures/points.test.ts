import { describe, expect, it } from "vitest";
import {
  BRANCH_FIGURE_KINDS,
  VIEW_H,
  VIEW_W,
  dotOf,
  figurePoints,
  isBranchFigureKind,
  posePoint,
  type PosedPoint,
} from "./points";

describe("branch figures", () => {
  it("recognises branch slugs only", () => {
    expect(isBranchFigureKind("relativity")).toBe(true);
    expect(isBranchFigureKind("alchemy")).toBe(false);
  });

  it.each(BRANCH_FIGURE_KINDS)("%s builds the same points every time", (kind) => {
    const points = figurePoints(kind);
    expect(points.length).toBeGreaterThan(100);
    expect(points.length).toBeLessThan(700);
    expect(figurePoints(kind)).toBe(points);
  });

  it.each(BRANCH_FIGURE_KINDS)("%s stays inside its drawing space as it moves", (kind) => {
    const out: PosedPoint = { x: 0, y: 0, z: 0, light: 1, size: 1 };
    for (const t of [0, 1.6, 7.3, 42, 1234.5]) {
      for (const p of figurePoints(kind)) {
        posePoint(kind, p, t, out);
        const dot = dotOf(out);
        expect(Number.isFinite(dot.cx) && Number.isFinite(dot.cy)).toBe(true);
        expect(dot.cx).toBeGreaterThanOrEqual(0);
        expect(dot.cx).toBeLessThanOrEqual(VIEW_W);
        expect(dot.cy).toBeGreaterThanOrEqual(0);
        expect(dot.cy).toBeLessThanOrEqual(VIEW_H);
        expect(dot.r).toBeGreaterThan(0);
        expect(dot.opacity).toBeGreaterThan(0);
        expect(dot.opacity).toBeLessThanOrEqual(1);
      }
    }
  });
});
