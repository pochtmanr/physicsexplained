import type { CSSProperties } from "react";
import styles from "./orbit-rings.module.css";

// A fixed-size drawing (not scaled), so the CSS motion paths below are in the
// same pixels as the SVG.
const W = 280;
const H = 200;
const EARTH = { x: 170, y: 100, r: 30 };

interface Orbit {
  label: string;
  /** Semi-axes, in px. */
  a: number;
  b: number;
  /** Tilt of the orbit on screen, in degrees. */
  tilt: number;
  /** Seconds per lap. */
  period: number;
}

// Lower orbits lap faster, as they do.
const ORBITS: readonly Orbit[] = [
  { label: "ISS", a: 50, b: 15, tilt: -18, period: 7 },
  { label: "HUBBLE", a: 76, b: 24, tilt: 14, period: 11 },
  { label: "SPUTNIK 1", a: 108, b: 34, tilt: -30, period: 17 },
];

/** A closed ellipse around the Earth as two arcs, usable as an SVG `d` and as a CSS `offset-path`. */
function ellipsePath({ a, b, tilt }: Orbit): string {
  const t = (tilt * Math.PI) / 180;
  const dx = a * Math.cos(t);
  const dy = a * Math.sin(t);
  const x0 = (EARTH.x + dx).toFixed(1);
  const y0 = (EARTH.y + dy).toFixed(1);
  const x1 = (EARTH.x - dx).toFixed(1);
  const y1 = (EARTH.y - dy).toFixed(1);
  return `M ${x0} ${y0} A ${a} ${b} ${tilt} 1 1 ${x1} ${y1} A ${a} ${b} ${tilt} 1 1 ${x0} ${y0}`;
}

/**
 * Decorative: three spacecraft on tilted orbits around a wireframe Earth. CSS
 * only, no script; the craft hold still under reduced motion.
 */
export function OrbitRings() {
  return (
    <div aria-hidden="true" className={styles.root}>
      <div className={styles.stage} style={{ width: W, height: H }}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} className={styles.svg}>
          <g className={styles.earth}>
            <circle cx={EARTH.x} cy={EARTH.y} r={EARTH.r} />
            <ellipse cx={EARTH.x} cy={EARTH.y} rx={EARTH.r} ry={EARTH.r * 0.35} />
            <ellipse cx={EARTH.x} cy={EARTH.y} rx={EARTH.r * 0.45} ry={EARTH.r} />
          </g>
          {ORBITS.map((o) => (
            <path key={o.label} d={ellipsePath(o)} className={styles.orbit} />
          ))}
          {ORBITS.map((o) => {
            const t = (o.tilt * Math.PI) / 180;
            return (
              <text
                key={o.label}
                x={EARTH.x - o.a * Math.cos(t) - 4}
                y={EARTH.y - o.a * Math.sin(t) - 6}
                textAnchor="end"
                className={styles.label}
              >
                {o.label}
              </text>
            );
          })}
        </svg>
        {ORBITS.map((o, i) => (
          <span
            key={o.label}
            className={styles.craft}
            style={
              {
                offsetPath: `path("${ellipsePath(o)}")`,
                animationDuration: `${o.period}s`,
                animationDelay: `${-i * 2.3}s`,
              } as CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}
