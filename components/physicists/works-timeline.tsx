import clsx from "clsx";
import type { ReactNode } from "react";
import type { MajorWork } from "@/lib/content/types";
import styles from "./physicist.module.css";

/** Dated entries down a line. */
export function Timeline({
  items,
  titleClassName,
}: {
  items: readonly { year: string; title: ReactNode; text?: ReactNode }[];
  titleClassName?: string;
}) {
  return (
    <ol className={clsx(styles.timeline, "not-prose m-0 max-w-[var(--article-measure,60rem)] list-none p-0 ps-1")}>
      {items.map((item, i) => (
        <li key={i}>
          <div className="font-mono text-sm leading-7 tabular-nums text-[var(--color-cyan-dim)]">
            <bdi>{item.year}</bdi>
          </div>
          <div className="min-w-0">
            <div
              className={clsx(
                "text-lg leading-7 font-semibold text-[var(--color-fg-0)]",
                titleClassName,
              )}
            >
              <bdi>{item.title}</bdi>
            </div>
            {item.text ? (
              <p className="mt-1 max-w-[var(--article-measure,72ch)] text-[var(--color-fg-1)]">{item.text}</p>
            ) : null}
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Books and papers down a dated line. */
export function WorksTimeline({ works }: { works: readonly MajorWork[] }) {
  return (
    <Timeline
      titleClassName="italic"
      items={works.map(({ title, year, description }) => ({ title, year, text: description }))}
    />
  );
}
