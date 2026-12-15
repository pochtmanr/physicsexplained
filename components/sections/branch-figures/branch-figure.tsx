import { dotPaths } from "../dot-paths";
import { BranchFigureMotion } from "./branch-figure-motion";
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

function StillFigure({ kind }: { kind: BranchFigureKind }) {
  const posed = figurePoints(kind).map((p) => {
    const out: PosedPoint = { x: 0, y: 0, z: 0, light: 1, size: 1 };
    posePoint(kind, p, STILL_TIME, out);
    return out;
  });
  posed.sort((a, b) => a.z - b.z);

  return (
    <svg
      viewBox={`${(VIEW_W - FIT_BOX) / 2} ${(VIEW_H - FIT_BOX) / 2} ${FIT_BOX} ${FIT_BOX}`}
      fill="currentColor"
      aria-hidden="true"
    >
      {dotPaths(posed.map(dotOf)).map((p) => (
        <path key={p.opacity} d={p.d} opacity={p.opacity} />
      ))}
    </svg>
  );
}

/**
 * A branch of physics as a small dot sculpture. Decorative: the card it sits
 * on carries the name. Colour follows `currentColor`.
 */
export function BranchFigure({
  kind,
  className,
}: {
  kind: BranchFigureKind;
  className?: string;
}) {
  return (
    <BranchFigureMotion kind={kind} className={className}>
      <StillFigure kind={kind} />
    </BranchFigureMotion>
  );
}
