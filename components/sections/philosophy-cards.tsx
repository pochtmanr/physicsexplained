import type { CSSProperties, ReactNode } from "react";
import { Link } from "@/i18n/navigation";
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

// Graded depth: the second card carries a stronger cyan undertone.
const TINTS = [3, 8] as const;

// Accuracy, then open source. (The site's intuition-first idea is said by the
// section intro and the other home sections, so it has no card of its own.)
const FIGURES = [AccuracyFigure, OpenFigure] as const;

export function PhilosophyCards({ rules }: PhilosophyCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
      {rules.map((rule, i) => {
        const Figure = FIGURES[i] ?? AccuracyFigure;
        const href = i === 1 ? GITHUB_HREF : undefined;
        return (
          <Reveal key={rule.label} index={i} className="h-full">
            <RuleCard
              rule={rule}
              href={href}
              external={i === 1}
              cyanPct={TINTS[i] ?? TINTS[TINTS.length - 1]}
              figure={<Figure />}
            />
          </Reveal>
        );
      })}
    </div>
  );
}

interface RuleCardProps {
  rule: Rule;
  href?: string;
  external: boolean;
  cyanPct: number;
  figure: ReactNode;
}

function RuleCard({ rule, href, external, cyanPct, figure }: RuleCardProps) {
  const style = {
    background: `color-mix(in srgb, var(--color-cyan) ${cyanPct}%, var(--color-surface-3))`,
  } as CSSProperties;

  const body: ReactNode = (
    <>
      <div className={`${surface.well} ${styles.figure}`} aria-hidden="true">
        {figure}
      </div>
      <div className="px-3 pb-3 pt-5 md:px-4 md:pb-4">
        <div className="font-mono text-xs uppercase tracking-wider text-[var(--color-cyan-dim)]">
          {rule.label}
        </div>
        <h3 className={`${styles.title} mt-3 text-xl text-[var(--color-fg-0)] md:text-2xl`}>
          {rule.title}
        </h3>
        <p className="mt-3 text-sm text-[var(--color-fg-1)] md:text-base">{rule.body}</p>
      </div>
      {rule.cta ? (
        <div className="mt-auto px-3 pb-4 pt-4 md:px-4 md:pb-5">
          <span className={buttonVariants({ variant: "primary", size: "cta-row", className: styles.github })}>
            <GitHubMark className="size-4 shrink-0" />
            {rule.cta}
          </span>
        </div>
      ) : (
        <div className="mt-auto flex flex-wrap gap-2 px-3 pb-4 pt-4 font-mono text-[11px] uppercase tracking-wider text-[var(--color-fg-3)] md:px-4 md:pb-5">
          <span className={styles.chip}>odex</span>
          <span className={styles.chip}>Newton-Raphson</span>
          <span className={styles.chip}>analytic</span>
        </div>
      )}
    </>
  );

  const className = `${styles.card} group`;
  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className} style={style}>
        {body}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={className} style={style}>
        {body}
      </Link>
    );
  }
  return (
    <div className={className} style={style}>
      {body}
    </div>
  );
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

/** A branch-and-merge history: the code is public. */
function OpenFigure() {
  return (
    <svg viewBox="0 0 280 120" className={styles.svg}>
      <path d="M 20 70 H 260" className={styles.curve} />
      <path d="M 80 70 C 100 70, 100 36, 124 36 H 172 C 196 36, 196 70, 216 70" className={styles.arc} />
      {[20, 80, 140, 216, 260].map((x) => (
        <circle key={x} cx={x} cy="70" r="5" className={styles.dot} />
      ))}
      <circle cx="148" cy="36" r="5" className={styles.dotAlt} />
      <text x="260" y="112" textAnchor="end" className={styles.note}>
        fork · improve · merge
      </text>
    </svg>
  );
}
