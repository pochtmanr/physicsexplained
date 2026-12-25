import type { CSSProperties } from "react";
import { BranchFigureMotion } from "./branch-figure-motion";
import styles from "./branch-figure.module.css";
import type { BranchFigureKind } from "./points";
import { STILL_VIEW_BOX, stillFigureUrl, stillPaths } from "./still";

function StillFigure({ kind }: { kind: BranchFigureKind }) {
  return (
    <svg viewBox={STILL_VIEW_BOX} fill="currentColor" aria-hidden="true">
      {stillPaths(kind).map((p) => (
        <path key={p.opacity} d={p.d} opacity={p.opacity} />
      ))}
    </svg>
  );
}

/**
 * A branch of physics as a small dot sculpture. Decorative: the card it sits
 * on carries the name. Colour follows `currentColor`.
 *
 * The still picture (shown until the animation runs, and with reduced motion)
 * is written into the page by default. `still="file"` loads it as a file and
 * paints it through a CSS mask: the same picture, but 15 to 45 KB less HTML
 * each, for figures in lists further down a page.
 */
export function BranchFigure({
  kind,
  className,
  still = "inline",
}: {
  kind: BranchFigureKind;
  className?: string;
  still?: "inline" | "file";
}) {
  return (
    <BranchFigureMotion kind={kind} className={className}>
      {still === "file" ? (
        <span
          className={styles.still}
          style={{ "--still": `url(${stillFigureUrl(kind)})` } as CSSProperties}
        />
      ) : (
        <StillFigure kind={kind} />
      )}
    </BranchFigureMotion>
  );
}
