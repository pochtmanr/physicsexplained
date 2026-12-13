import clsx from "clsx";
import type { MajorWork } from "@/lib/content/types";
import styles from "./physicist.module.css";

/** Books and papers down a dated line. */
export function WorksTimeline({ works }: { works: readonly MajorWork[] }) {
  return (
    <ol className={clsx(styles.timeline, "not-prose m-0 max-w-[60rem] list-none p-0 ps-1")}>
      {works.map((work, i) => (
        <li key={i}>
          <div className="font-mono text-sm leading-7 tabular-nums text-[var(--color-cyan-dim)]">
            <bdi>{work.year}</bdi>
          </div>
          <div className="min-w-0">
            <div className="text-lg leading-7 font-semibold italic text-[var(--color-fg-0)]">
              <bdi>{work.title}</bdi>
            </div>
            {work.description ? (
              <p className="mt-1 max-w-[72ch] text-[var(--color-fg-1)]">{work.description}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}
