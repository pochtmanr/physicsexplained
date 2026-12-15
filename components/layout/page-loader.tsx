"use client";

import { useId } from "react";
import clsx from "clsx";
import { ThinkingOrb } from "thinking-orbs";
import styles from "./page-loader.module.css";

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
 * Centred page loader: the "working" state of thinking-orbs (MIT, Jakub
 * Antalik), dots on tilted orbits, the same family as the Doppler loader.
 *
 * The package only draws black or white. It is pinned to white ink, and an SVG
 * filter repaints every dot in --color-cyan, so it follows the theme. The
 * package draws a still frame under reduced motion. The whole loader fades in
 * after 150ms, so a fast navigation never flashes it.
 */
export function PageLoader({ label, srLabel, fill, className }: PageLoaderProps) {
  const filterId = `orb-tint-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <div role="status" aria-live="polite" className={clsx(styles.root, fill && styles.fill, className)}>
      <span className="sr-only">{srLabel ?? label}</span>

      <div className={styles.inner} aria-hidden="true">
        <svg width="0" height="0" className={styles.defs} focusable="false">
          <filter id={filterId} colorInterpolationFilters="sRGB">
            <feFlood className={styles.flood} />
            <feComposite in2="SourceAlpha" operator="in" />
          </filter>
        </svg>
        <ThinkingOrb
          state="working"
          size={64}
          theme="dark"
          aria-hidden="true"
          className={styles.orb}
          style={{ filter: `url(#${filterId})` }}
        />
        <span className={styles.label}>{label}</span>
      </div>
    </div>
  );
}
