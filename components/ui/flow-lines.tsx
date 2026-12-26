import type { CSSProperties } from "react";
import { clsx } from "clsx";
import styles from "./flow-lines.module.css";

/**
 * Where the line pattern sits in one place: zoomed in, turned and shifted.
 * Worked out from the seed, so every place differs but a given one never
 * changes between the server's render and the next.
 */
function flowPlacement(seed: string, scale: number): CSSProperties {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619);
  const next = () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
  return {
    "--flow-zoom": `${Math.round((240 + next() * 120) * scale)}%`,
    "--flow-turn": `${Math.round(next() * 360)}deg`,
    "--flow-x": `${Math.round((next() - 0.5) * 24)}%`,
    "--flow-y": `${Math.round((next() - 0.5) * 24)}%`,
  } as CSSProperties;
}

interface Props {
  /** Any stable name; it decides how the pattern is zoomed, turned and shifted. */
  seed: string;
  /**
   * `stage` (default): the grey of the App Store screenshots.
   * `grid`: the faint graticule colour, as on the hero and on Ask.
   */
  tone?: "stage" | "grid";
  /** `page`: the wide drawing, filling a page area edge to edge; `seed` and `scale` do not apply. */
  size?: "stage" | "page";
  /** Draws the pattern this many times larger, so its curves are wider apart. */
  scale?: number;
  /**
   * A chosen piece of the drawing in place of the seed's: `zoom` is the
   * drawing's width in percent of the area's, `turn` in degrees, `x` and `y`
   * the shift in percent of the drawing's own size.
   */
  place?: { zoom: number; turn: number; x: number; y: number };
  className?: string;
}

/**
 * The curved flow lines of the App Store screenshots, as a backdrop. Put it in
 * a positioned parent that clips (`overflow: hidden`).
 */
export function FlowLines({ seed, tone = "stage", size = "stage", scale = 1, place, className }: Props) {
  const placement = place
    ? ({
        "--flow-zoom": `${place.zoom}%`,
        "--flow-turn": `${place.turn}deg`,
        "--flow-x": `${place.x}%`,
        "--flow-y": `${place.y}%`,
      } as CSSProperties)
    : flowPlacement(seed, scale);
  return (
    <span
      aria-hidden="true"
      className={clsx(
        styles.flow,
        tone === "grid" && styles.grid,
        size === "page" && styles.page,
        className,
      )}
      style={size === "page" ? undefined : placement}
    />
  );
}
