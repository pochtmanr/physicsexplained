import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import surface from "@/components/sections/surface.module.css";
import styles from "./problem-nav.module.css";
import { ArrowLeft, ArrowRight } from "@/components/ui/icons";

export interface ProblemNavLink {
  href: string;
  label: string;
  title: string;
}

/**
 * The end of a problem page: back (the previous problem, or the topic when
 * this is the first) and the next problem, as the article's prev/next cards.
 */
export function ProblemNav({ label, prev, next }: { label: string; prev: ProblemNavLink; next?: ProblemNavLink }) {
  return (
    <nav aria-label={label} data-article-foot="" className="mt-12 grid grid-cols-1 gap-2 md:mt-16 md:grid-cols-2 md:gap-3">
      <Link href={prev.href} rel="prev" className={clsx(surface.card, styles.card, styles.prev, "nav-link")}>
        <span aria-hidden="true" className={styles.arrow}><ArrowLeft size={16} /></span>
        <span className={styles.text}>
          <span className={styles.label}>{prev.label}</span>
          <span className={styles.title}>{prev.title}</span>
        </span>
      </Link>
      {next ? (
        <Link href={next.href} rel="next" className={clsx(surface.card, styles.card, styles.next, "nav-link")}>
          <span className={styles.text}>
            <span className={styles.label}>{next.label}</span>
            <span className={styles.title}>{next.title}</span>
          </span>
          <span aria-hidden="true" className={styles.arrow}><ArrowRight size={16} /></span>
        </Link>
      ) : null}
    </nav>
  );
}
