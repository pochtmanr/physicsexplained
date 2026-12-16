import type { CSSProperties, ReactNode } from "react";
import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { ArrowRight, type AppIcon } from "@/components/ui/icons";
import surface from "@/components/sections/surface.module.css";
import styles from "./entry-card.module.css";

interface Props {
  href: string;
  title: string;
  body?: string;
  /** Short label above the title, e.g. the category or the years. */
  label?: ReactNode;
  /** Shown before the label, and again large and faint in the corner. */
  icon?: AppIcon;
  /** Replaces the small icon before the label, e.g. a portrait. */
  lead?: ReactNode;
  /** The card's own colour (any CSS colour). Cyan when omitted. */
  accent?: string;
  heading?: "h2" | "h3";
}

/**
 * A dictionary term or a physicist in an index grid. The same size and shape
 * as a topic card on a branch page: label and round arrow, title, one line of
 * text. The whole card is the link.
 */
export function EntryCard({
  href,
  title,
  body,
  label,
  icon: Icon,
  lead,
  accent,
  heading: Heading = "h3",
}: Props) {
  return (
    <Link
      href={href}
      style={accent ? ({ "--card-accent": accent } as CSSProperties) : undefined}
      className={clsx(surface.card, styles.card)}
    >
      {Icon ? <Icon size={128} aria-hidden="true" className={styles.mark} /> : null}
      <div className={styles.head}>
        <div className={styles.eyebrow}>
          {lead ?? (Icon ? <Icon size={16} aria-hidden="true" className="shrink-0" /> : null)}
          {label ? <span className="min-w-0">{label}</span> : null}
        </div>
        <span aria-hidden="true" className={styles.arrow}>
          <ArrowRight size={14} />
        </span>
      </div>
      <Heading className={styles.title} title={title}>
        {title}
      </Heading>
      {body ? <p className={styles.body}>{body}</p> : null}
    </Link>
  );
}
