import type { ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
import { buttonVariants } from "@/components/ui/button";
import { GitHubMark } from "@/components/ui/github-mark";
import { Reveal } from "@/components/layout/reveal";
import surface from "./surface.module.css";
import styles from "./philosophy-cards.module.css";

interface Rule {
  label: string;
  title: string;
  body: string;
  cta?: string;
}

interface PhilosophyCardsProps {
  rules: readonly Rule[];
}

export const GITHUB_HREF = "https://github.com/pochtmanr/physicsexplained";

// Accuracy gets a small figure; open source gets the ASCII pendulum as a
// picture. (The site's intuition-first idea is said by the section
// intro and the other home sections, so it has no card of its own.)
const OPEN_PICTURE = "/images/landing/ascii-pendulum.avif";

export function PhilosophyCards({ rules }: PhilosophyCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
      {rules.map((rule, i) => {
        const open = i === 1;
        return (
          <Reveal key={rule.label} index={i} className="h-full">
            <RuleCard
              rule={rule}
              href={open ? GITHUB_HREF : undefined}
              figure={open ? undefined : <AccuracyFigure />}
              picture={open ? OPEN_PICTURE : undefined}
            />
          </Reveal>
        );
      })}
    </div>
  );
}

interface RuleCardProps {
  rule: Rule;
  /** An outside link; the card is a plain block without one. */
  href?: string;
  /** A small figure in the well. */
  figure?: ReactNode;
  /** Or a picture that fills the well. */
  picture?: string;
}

/**
 * One rule, laid out as a branch card: the words at the start, the figure or
 * picture in a well beside them (below them on a narrow card).
 */
function RuleCard({ rule, href, figure, picture }: RuleCardProps) {
  const body: ReactNode = (
    <div className={styles.inner}>
      <div className={styles.text}>
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {rule.label}
        </div>
        <h3 className={styles.title}>{rule.title}</h3>
        <p className={styles.copy}>{rule.body}</p>
        <div className={styles.footer}>
          {rule.cta ? (
            <span className={buttonVariants({ variant: "primary", size: "sm", className: styles.github })}>
              <GitHubMark className="size-4 shrink-0" />
              {rule.cta}
            </span>
          ) : (
            <span className="flex flex-wrap gap-2 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)]">
              <span className={styles.chip}>odex</span>
              <span className={styles.chip}>Newton-Raphson</span>
              <span className={styles.chip}>analytic</span>
            </span>
          )}
        </div>
      </div>
      <div className={clsx(styles.well, picture && styles.pictureWell)} aria-hidden="true">
        {picture ? (
          <Image src={picture} alt="" fill sizes="(min-width: 768px) 20vw, 100vw" className={styles.pictureImg} />
        ) : (
          <div className={styles.figure}>{figure}</div>
        )}
      </div>
    </div>
  );

  const className = clsx(surface.card, styles.card);
  if (href) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {body}
      </a>
    );
  }
  return <div className={className}>{body}</div>;
}

/* Small decorative figures, one per rule. Inline SVG, a few nodes each. */

/** A solver's curve passing exactly through measured points. */
function AccuracyFigure() {
  const pts = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
    const x = 20 + i * 30;
    // A damped cosine, the pendulum's angle over time.
    const y = 60 - 40 * Math.exp(-i * 0.18) * Math.cos(i * 0.9);
    return [x, y] as const;
  });
  const d = Array.from({ length: 121 }, (_, k) => {
    const s = k / 15;
    const x = 20 + s * 30;
    const y = 60 - 40 * Math.exp(-s * 0.18) * Math.cos(s * 0.9);
    return `${k ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 280 120" className={styles.svg}>
      <line x1="20" y1="60" x2="260" y2="60" className={styles.axis} />
      <path d={d} className={styles.curve} />
      {pts.map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3.5" className={styles.dot} />
      ))}
      <text x="260" y="112" textAnchor="end" className={styles.note}>
        θ(t) · error &lt; 10⁻³
      </text>
    </svg>
  );
}
