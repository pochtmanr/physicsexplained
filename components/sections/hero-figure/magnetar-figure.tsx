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
  cx: string;
  cy: string;
  r: string;
  opacity: string;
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
      cx: dot.cx.toFixed(1),
      cy: dot.cy.toFixed(1),
      r: (dot.r * STILL_DOT_SCALE).toFixed(2),
      opacity: dot.opacity.toFixed(2),
      z: posed.z,
    });
  }
  dots.sort((a, b) => a.z - b.z);

  const inset = (VIEW - FIT_BOX) / 2;
  return (
    <svg viewBox={`${inset} ${inset} ${FIT_BOX} ${FIT_BOX}`} fill="currentColor" aria-hidden="true">
      {dots.map((d, i) => (
        <circle key={i} cx={d.cx} cy={d.cy} r={d.r} opacity={d.opacity} />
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
