import { ArrowRight } from "@/components/ui/icons";
import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import styles from "./see-all-card.module.css";
import surface from "./surface.module.css";

interface Props {
  href: string;
  /** e.g. "See all". */
  label: string;
  /** Optional mono line under the label, e.g. "24 terms". */
  meta?: string;
  /** `play` uses the magenta hover, like the playground cards. */
  tone?: "ask" | "play";
  className?: string;
}

/**
 * The last tile in a section's card grid: spans the whole row as a slim bar,
 * so grids of any column count stay even. Label at the start, a round arrow
 * at the end.
 */
export function SeeAllCard({ href, label, meta, tone = "ask", className }: Props) {
  return (
    <Link
      href={href}
      className={clsx(
        surface.card,
        styles.card,
        tone === "play" && surface.tonePlay,
        tone === "play" && styles.tonePlay,
        "col-span-full",
        className,
      )}
    >
      <span className={styles.text}>
        <span className={styles.label}>{label}</span>
        {meta ? <span className={styles.meta}>{meta}</span> : null}
      </span>
      <span aria-hidden="true" className={styles.arrow}>
        <ArrowRight size={16} />
      </span>
    </Link>
  );
}
