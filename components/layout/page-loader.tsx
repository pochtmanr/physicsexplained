import type { CSSProperties } from "react";
import clsx from "clsx";
import styles from "./page-loader.module.css";

/** Ellipse used for every orbit, centred on the nucleus (viewBox -100..100). */
const ORBIT_D = "M -84 0 A 84 30 0 1 1 84 0 A 84 30 0 1 1 -84 0";

/** Three tilted orbits, one electron each. `phase` staggers the electrons;
 *  `rest` parks them (as a stroke-dashoffset) when motion is reduced. */
const ORBITS = [
  { tilt: -30, dur: 1.8, phase: 0, rest: -12 },
  { tilt: 30, dur: 2.1, phase: -0.8, rest: -45 },
  { tilt: 90, dur: 2.4, phase: -1.6, rest: -78 },
] as const;

export interface PageLoaderProps {
  /** Visible label, e.g. "Loading". */
  label: string;
  /** Text announced to assistive tech. Defaults to `label`. */
  srLabel?: string;
  /** Fill the parent instead of the viewport below the nav. */
  fill?: boolean;
  className?: string;
}

/**
 * Centred page loader: a line-drawn atom in one colour, over its label. Pure
 * CSS/SVG, safe to render from a server component. Fades in after 150ms.
 */
export function PageLoader({ label, srLabel, fill, className }: PageLoaderProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(styles.root, fill && styles.fill, className)}
    >
      <span className="sr-only">{srLabel ?? label}</span>

      <div className={styles.inner} aria-hidden="true">
        <svg className={styles.atom} viewBox="-100 -100 200 200" focusable="false">
          {ORBITS.map((o) => (
            <g key={o.tilt} transform={`rotate(${o.tilt})`}>
              <path className={styles.orbit} d={ORBIT_D} />
              <path
                d={ORBIT_D}
                pathLength={100}
                className={styles.electron}
                style={
                  {
                    "--dur": `${o.dur}s`,
                    "--delay": `${o.phase}s`,
                    "--rest": o.rest,
                  } as CSSProperties
                }
              />
            </g>
          ))}
          <circle className={styles.nucleus} r={9} />
        </svg>
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
}
