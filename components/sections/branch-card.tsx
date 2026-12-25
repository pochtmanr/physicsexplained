import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { branchIcon } from "@/components/ui/branch-icons";
import { ArrowRight } from "@/components/ui/icons";
import { ComingSoonChip } from "@/components/ui/coming-soon-chip";
import { BranchFigure } from "./branch-figures/branch-figure";
import type { BranchFigureKind } from "./branch-figures/points";
import styles from "./branch-card.module.css";
import surface from "./surface.module.css";

interface Props {
  href: string;
  /** The branch's slug: picks its icon, shown above the title. */
  slug?: string;
  /** Status chip at the bottom of the card, e.g. "Coming soon". Replaces `footer`. */
  chip?: string;
  title: string;
  body: string;
  /** Line at the bottom of the card, e.g. "12 topics". */
  footer?: string;
  /** The branch's dot figure. Omit for a branch that has none. */
  figure?: BranchFigureKind;
  /**
   * Load the figure's still picture as a file instead of writing it into the
   * page. For cards below the first screen, where its arriving a moment later
   * is not seen.
   */
  figureFromFile?: boolean;
  /** `play` tints the card magenta, for branches that are not live yet. */
  tone?: "ask" | "play";
}

/** A branch of physics on the home page. The whole card is the link. */
export function BranchCard({ href, slug, chip, title, body, footer, figure, figureFromFile = false, tone = "ask" }: Props) {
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
          <h3 className={styles.title}>
            {Icon ? <Icon size={28} aria-hidden="true" swap className={styles.icon} /> : null}
            <span className="min-w-0">{title}</span>
          </h3>
          <p className={styles.copy}>{body}</p>
          {footer || chip ? (
            <p className={styles.footer}>
              {chip ? <ComingSoonChip label={chip} /> : footer}
            </p>
          ) : null}
        </div>
        <div className={styles.well}>
          <span aria-hidden="true" className={styles.arrow}>
            <ArrowRight size={14} />
          </span>
          {figure ? <BranchFigure
              kind={figure}
              className={styles.figure}
              still={figureFromFile ? "file" : "inline"}
            /> : null}
        </div>
      </div>
    </Link>
  );
}
