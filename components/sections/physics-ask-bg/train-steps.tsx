import styles from "./train-steps.module.css";

// A worked problem in miniature: the steps are maths, so they read the same
// in every language.
const STEPS: ReadonlyArray<{ expr: string; mark: "ok" | "no" | "now" }> = [
  { expr: "t = v₀ / g = 1.22 s", mark: "ok" },
  { expr: "h = v₀ t = 14.7 m", mark: "no" },
  { expr: "h = v₀² / 2g = 7.35 m", mark: "now" },
];

/**
 * Decorative: a short column of checked steps, as on a practice problem.
 * Sits in the flow beside the train card's copy (see `bandAside`).
 */
export function TrainSteps() {
  return (
    <ol aria-hidden="true" className={styles.list}>
      {STEPS.map((s, i) => (
        <li key={s.expr} className={styles[s.mark]}>
          <span className={styles.n}>{i + 1}</span>
          <span className={styles.expr}>{s.expr}</span>
          <span className={styles.mark}>{s.mark === "ok" ? "✓" : s.mark === "no" ? "✗" : "▍"}</span>
        </li>
      ))}
    </ol>
  );
}
