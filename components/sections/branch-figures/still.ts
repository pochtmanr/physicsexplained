import { dotPaths, type DotPath } from "../dot-paths";
import {
  FIT_BOX,
  VIEW_H,
  VIEW_W,
  dotOf,
  figurePoints,
  posePoint,
  type BranchFigureKind,
  type PosedPoint,
} from "./points";

/** The moment the still version shows: far enough in that every figure reads clearly. */
const STILL_TIME = 1.6;

export const STILL_VIEW_BOX = `${(VIEW_W - FIT_BOX) / 2} ${(VIEW_H - FIT_BOX) / 2} ${FIT_BOX} ${FIT_BOX}`;

/** The still figure as a few paths, one per opacity step. */
export function stillPaths(kind: BranchFigureKind): DotPath[] {
  const posed = figurePoints(kind).map((p) => {
    const out: PosedPoint = { x: 0, y: 0, z: 0, light: 1, size: 1 };
    posePoint(kind, p, STILL_TIME, out);
    return out;
  });
  posed.sort((a, b) => a.z - b.z);
  return dotPaths(posed.map(dotOf));
}

/** Where the still figure is served as a file (app/figures/branch/[file]/route.ts). */
export function stillFigureUrl(kind: BranchFigureKind): string {
  return `/figures/branch/${kind}.svg`;
}

/**
 * The still figure as a whole SVG document, for use as a CSS mask: only its
 * alpha matters, the colour comes from the element it masks.
 */
export function stillFigureSvg(kind: BranchFigureKind): string {
  const paths = stillPaths(kind)
    .map((p) => `<path d="${p.d}" opacity="${p.opacity}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${STILL_VIEW_BOX}">${paths}</svg>`;
}
