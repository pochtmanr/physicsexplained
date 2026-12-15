import { dotPaths } from "../dot-paths";
import { MagnetarMotion } from "./magnetar-motion";
import {
  FIT_BOX,
  STILL_TIME,
  VIEW,
  createDot,
  createFrame,
  createPosedPoint,
  dotOf,
  frameAt,
  posePoint,
  stillPoints,
} from "./magnetar-points";

/** With far fewer dots than the canvas, the still draws each a little larger. */
const STILL_DOT_SCALE = 1.2;

interface StillDot {
  cx: number;
  cy: number;
  r: number;
  opacity: number;
  z: number;
}

function StillFigure() {
  const frame = frameAt(STILL_TIME, createFrame());
  const posed = createPosedPoint();
  const dot = createDot();
  const dots: StillDot[] = [];

  for (const p of stillPoints()) {
    posePoint(p, frame, posed);
    if (posed.light <= 0) continue;
    dotOf(posed, dot);
    dots.push({
      cx: dot.cx,
      cy: dot.cy,
      r: dot.r * STILL_DOT_SCALE,
      opacity: dot.opacity,
      z: posed.z,
    });
  }
  dots.sort((a, b) => a.z - b.z);

  const inset = (VIEW - FIT_BOX) / 2;
  return (
    <svg viewBox={`${inset} ${inset} ${FIT_BOX} ${FIT_BOX}`} fill="currentColor" aria-hidden="true">
      {dotPaths(dots).map((p) => (
        <path key={p.opacity} d={p.d} opacity={p.opacity} />
      ))}
    </svg>
  );
}

/**
 * The hero's figure: a magnetar as a dot sculpture. Purely decorative, in one
 * colour, which follows `currentColor`.
 */
export function MagnetarFigure({ className }: { className?: string }) {
  return (
    <MagnetarMotion className={className}>
      <StillFigure />
    </MagnetarMotion>
  );
}
