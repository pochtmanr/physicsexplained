"use client";
import { scaleLayout, type ScaleComparison } from "./presets";

/** Below this radius (px) a circle gets a dashed ring around it so it can be found. */
const FIND_RADIUS = 2;

export interface ScaleColors {
  shadow: string;
  horizon: string;
  ref: string;
  sun: string;
  line: string;
}

/**
 * The horizon beside a familiar object, both to true scale. Shapes only: the
 * labels sit in the legend under it, so the drawing can mirror in RTL.
 */
export function ScaleDiagram({
  comparison,
  colors,
  label,
}: {
  comparison: ScaleComparison;
  colors: ScaleColors;
  label: string;
}) {
  const { width, height, baseline, horizon, ref } = scaleLayout(comparison.ratio);
  const orbit = comparison.ref.kind === "orbit";
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      role="img"
      aria-label={label}
      className="block h-auto w-full rtl:-scale-x-100"
    >
      <line
        x1={0}
        x2={width}
        y1={baseline + 0.5}
        y2={baseline + 0.5}
        stroke={colors.line}
        strokeWidth={1}
        strokeDasharray="2 3"
      />
      <circle
        cx={horizon.cx}
        cy={horizon.cy}
        r={Math.max(horizon.r - 0.6, 0.5)}
        fill={colors.shadow}
        stroke={colors.horizon}
        strokeWidth={1.2}
      />
      {orbit ? (
        <>
          <circle
            cx={ref.cx}
            cy={ref.cy}
            r={Math.max(ref.r - 0.6, 0.5)}
            fill="none"
            stroke={colors.ref}
            strokeWidth={1.2}
            strokeDasharray="3 2.5"
          />
          {/* The Sun at the centre of the orbit, as a marker; not to scale. */}
          <circle cx={ref.cx} cy={ref.cy} r={1.4} fill={colors.sun} />
        </>
      ) : (
        <circle cx={ref.cx} cy={ref.cy} r={Math.max(ref.r, 0.5)} fill={colors.ref} />
      )}
      {[horizon, ref]
        .filter((c) => c.r < FIND_RADIUS)
        .map((c, i) => (
          <circle
            key={i}
            cx={c.cx}
            cy={c.cy}
            r={6}
            fill="none"
            stroke={colors.line}
            strokeWidth={0.8}
            strokeDasharray="1.5 1.5"
          />
        ))}
    </svg>
  );
}
