import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { BranchFigure } from "./branch-figures/branch-figure";
import type { BranchFigureKind } from "./branch-figures/points";
import styles from "./branch-card.module.css";
import surface from "./surface.module.css";

interface Props {
  href: string;
  /** Section number, e.g. "§ 01". */
  eyebrow: string;
  /** Short status chip, e.g. "12 topics" or "Coming soon". */
  chip: string;
  title: string;
  body: string;
  /** The branch's dot figure. Omit for a branch that has none. */
  figure?: BranchFigureKind;
  /** `play` tints the card magenta, for branches that are not live yet. */
  tone?: "ask" | "play";
}

/** A branch of physics on the home page. The whole card is the link. */
export function BranchCard({ href, eyebrow, chip, title, body, figure, tone = "ask" }: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        surface.card,
        styles.card,
        tone === "play" && surface.tonePlay,
        tone === "play" && styles.tonePlay,
      )}
    >
      <div className={styles.inner}>
        <div className={styles.text}>
          <div className={styles.meta}>
            <span className={styles.eyebrow}>{eyebrow}</span>
            <span className={styles.chip}>{chip}</span>
          </div>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.copy}>{body}</p>
        </div>
        <div className={styles.well}>
          <span aria-hidden="true" className={styles.arrow}>
            →
          </span>
          {figure ? <BranchFigure kind={figure} className={styles.figure} /> : null}
        </div>
      </div>
    </Link>
  );
}
