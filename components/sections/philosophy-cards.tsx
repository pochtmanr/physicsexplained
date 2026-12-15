import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import clsx from "clsx";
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

// Accuracy gets a small figure; open source gets the ASCII pendulum as a
// full-card picture. (The site's intuition-first idea is said by the section
// intro and the other home sections, so it has no card of its own.)
const OPEN_PICTURE = "/images/landing/ascii-pendulum.avif";

export function PhilosophyCards({ rules }: PhilosophyCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3">
      {rules.map((rule, i) => {
        const open = i === 1;
        const href = open ? GITHUB_HREF : undefined;
        return (
          <Reveal key={rule.label} index={i} className="h-full">
            <RuleCard
              rule={rule}
              href={href}
              external={open}
              cyanPct={TINTS[i] ?? TINTS[TINTS.length - 1]}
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
  href?: string;
  external: boolean;
  cyanPct: number;
  /** A small figure in a well at the top. */
  figure?: ReactNode;
  /** Or a picture that fills the card, with the copy on a blurred panel over it. */
  picture?: string;
}

function RuleCard({ rule, href, external, cyanPct, figure, picture }: RuleCardProps) {
  const style = picture
    ? undefined
    : ({
        background: `color-mix(in srgb, var(--color-cyan) ${cyanPct}%, var(--color-surface-3))`,
      } as CSSProperties);

  const copy: ReactNode = (
    <>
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

  const body: ReactNode = picture ? (
    <>
      <div className={styles.picture} aria-hidden="true">
        <Image src={picture} alt="" fill sizes="(min-width: 768px) 45vw, 100vw" className={styles.pictureImg} />
      </div>
      <div className={styles.panel}>{copy}</div>
    </>
  ) : (
    <>
      <div className={`${surface.well} ${styles.figure}`} aria-hidden="true">
        {figure}
      </div>
      {copy}
    </>
  );

  const className = clsx(styles.card, picture && styles.pictureCard, "group");
  // The picture is dark, so its card keeps the dark theme's colours in both themes.
  const theme = picture ? "dark" : undefined;
  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className} style={style} data-theme={theme}>
        {body}
      </a>
    );
  }
  if (href) {
    return (
      <Link href={href} className={className} style={style} data-theme={theme}>
        {body}
      </Link>
    );
  }
  return (
    <div className={className} style={style} data-theme={theme}>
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
