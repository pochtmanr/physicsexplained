import clsx from "clsx";
import type { ReactNode } from "react";
import surface from "@/components/sections/surface.module.css";
import styles from "./equation-block.module.css";

export interface EquationBlockProps {
  /** The number the text refers to, e.g. "EQ.01". Left out: no number. */
  id?: string;
  /** The formula, usually KaTeX output. */
  children: ReactNode;
  className?: string;
}

/**
 * A formula set apart from the text: centred in an article card, with its
 * number at the end of the row as in a textbook. A formula wider than the
 * card scrolls sideways beside the number. Inside a callout it has no card of
 * its own. Width comes from the article's measure (`data-measure`, see
 * components/layout/article.module.css).
 */
export function EquationBlock({ id, children, className }: EquationBlockProps) {
  return (
    <div
      data-measure=""
      data-equation=""
      className={clsx(surface.card, styles.equation, id && styles.numbered, className)}
    >
      <div dir="ltr" className={styles.formula}>
        <div className={styles.inner}>{children}</div>
      </div>
      {id ? <span className={styles.number}><bdi>{id}</bdi></span> : null}
    </div>
  );
}
