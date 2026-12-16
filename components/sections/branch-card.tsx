import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { branchIcon } from "@/components/ui/branch-icons";
import { BranchFigure } from "./branch-figures/branch-figure";
import type { BranchFigureKind } from "./branch-figures/points";
import styles from "./branch-card.module.css";
import surface from "./surface.module.css";

interface Props {
  href: string;
  /** The branch's slug: picks its icon, shown before the eyebrow. */
  slug?: string;
  /** Section number, e.g. "§ 01". */
  eyebrow: string;
  /** Status chip at the bottom of the card, e.g. "Coming soon". Replaces `footer`. */
  chip?: string;
  title: string;
  body: string;
  /** Line at the bottom of the card, e.g. "12 topics". */
  footer?: string;
  /** The branch's dot figure. Omit for a branch that has none. */
  figure?: BranchFigureKind;
  /** `play` tints the card magenta, for branches that are not live yet. */
  tone?: "ask" | "play";
}

/** A branch of physics on the home page. The whole card is the link. */
export function BranchCard({ href, slug, eyebrow, chip, title, body, footer, figure, tone = "ask" }: Props) {
  const Icon = slug ? branchIcon(slug) : undefined;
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
          <span className={styles.eyebrow}>
            {Icon ? <Icon size={22} aria-hidden="true" swap className={styles.icon} /> : null}
            {eyebrow}
          </span>
          <h3 className={styles.title}>{title}</h3>
          <p className={styles.copy}>{body}</p>
          {footer || chip ? (
            <p className={styles.footer}>
              {chip ? <span className={styles.chip}>{chip}</span> : footer}
            </p>
          ) : null}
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
