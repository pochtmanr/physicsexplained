import { useId, type CSSProperties } from "react";
import clsx from "clsx";
import styles from "./page-loader.module.css";

/** Ellipse used for every orbit, centred on the nucleus (viewBox -100..100). */
const ORBIT_D = "M -78 0 A 78 26 0 1 1 78 0 A 78 26 0 1 1 -78 0";

/** Three tilted orbits. `phase` staggers the electrons; `rest` parks them
 *  (as a stroke-dashoffset, 0..100) when motion is reduced. */
const ORBITS = [
  { tilt: -30, dur: 2.6, phase: 0, rest: -12, tone: "cyan" },
  { tilt: 30, dur: 3.1, phase: -1.1, rest: -45, tone: "cyan" },
  { tilt: 90, dur: 3.6, phase: -2.3, rest: -78, tone: "magenta" },
] as const;

/** Dots in each comet: the head plus a fading phosphor trail. */
const TRAIL = 9;

/** Six nucleons around a centre one, alternating colour. */
const NUCLEONS = [
  { x: 0, y: 0, tone: "cyan" },
  ...Array.from({ length: 6 }, (_, i) => {
    const a = (i * Math.PI) / 3;
    return {
      x: +(4.6 * Math.cos(a)).toFixed(2),
      y: +(4.6 * Math.sin(a)).toFixed(2),
      tone: i % 2 ? "cyan" : "magenta",
    };
  }),
];

/** Three periods of a sine across a 136×20 box, as chained quadratics. */
const SINE_D = `M 0 10 Q 11.33 1 22.67 10 ${Array.from({ length: 5 }, (_, i) => `T ${(22.67 * (i + 2)).toFixed(2)} 10`).join(" ")}`;

export interface PageLoaderProps {
  /** Visible mono label, e.g. "Loading" (the ellipsis is animated). */
  label: string;
  /** Text announced to assistive tech. Defaults to `label`. */
  srLabel?: string;
  /** Fill the parent instead of the viewport below the nav. */
  fill?: boolean;
  className?: string;
}

/**
 * Centred page loader: an atom drawn in phosphor dots, three electrons with
 * fading trails gliding round tilted orbits, inside a ring with a sweeping
 * highlight, and an oscilloscope trace over the label. Pure CSS/SVG, safe to
 * render from a server component. Fades in after 150ms.
 */
export function PageLoader({ label, srLabel, fill, className }: PageLoaderProps) {
  const haloId = `page-loader-halo-${useId().replace(/:/g, "")}`;

  return (
    <div
      role="status"
      aria-live="polite"
      className={clsx(styles.root, fill && styles.fill, className)}
    >
      <span className="sr-only">{srLabel ?? label}</span>

      <div className={styles.inner} aria-hidden="true">
        <div className={styles.stage}>
          <svg className={styles.atom} viewBox="-100 -100 200 200" focusable="false">
            <defs>
              <radialGradient id={haloId}>
                <stop offset="0%" stopColor="var(--color-cyan)" stopOpacity="0.55" />
                <stop offset="45%" stopColor="var(--color-cyan)" stopOpacity="0.16" />
                <stop offset="100%" stopColor="var(--color-cyan)" stopOpacity="0" />
              </radialGradient>
            </defs>

            {ORBITS.map((o) => (
              <g key={o.tilt} transform={`rotate(${o.tilt})`}>
                <path className={styles.orbitRing} d={ORBIT_D} />
                {Array.from({ length: TRAIL }, (_, i) => (
                  <path
                    key={i}
                    d={ORBIT_D}
                    pathLength={100}
                    className={clsx(
                      styles.electron,
                      o.tone === "magenta" && styles.electronMagenta,
                      i > 0 && styles.trail,
                    )}
                    strokeWidth={6 - i * 0.55}
                    strokeOpacity={1 - i * 0.1}
                    style={
                      {
                        "--dur": `${o.dur}s`,
                        // Each trail dot runs the same loop slightly later.
                        "--delay": `${(o.phase + i * o.dur * 0.014).toFixed(3)}s`,
                        "--rest": o.rest,
                      } as CSSProperties
                    }
                  />
                ))}
                {/* White-hot core on the head. */}
                <path
                  d={ORBIT_D}
                  pathLength={100}
                  className={clsx(styles.electron, styles.core)}
                  strokeWidth={2.4}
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

            <circle className={styles.halo} r={26} fill={`url(#${haloId})`} />
            <g className={styles.nucleus}>
              {NUCLEONS.map((n, i) => (
                <circle
                  key={i}
                  cx={n.x}
                  cy={n.y}
                  r={2.9}
                  className={n.tone === "magenta" ? styles.nucleonMagenta : styles.nucleonCyan}
                />
              ))}
            </g>
          </svg>
        </div>

        <div className={styles.readout}>
          <svg className={styles.scope} viewBox="0 0 136 20" focusable="false">
            <path className={styles.scopeBase} d={SINE_D} />
            <path className={styles.scopeTrace} d={SINE_D} pathLength={100} />
          </svg>
          <span className={styles.label}>
            {label}
            <span className={styles.ellipsis}>
              <span>.</span>
              <span>.</span>
              <span>.</span>
            </span>
          </span>
        </div>
      </div>
    </div>
  );
}
