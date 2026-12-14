import clsx from "clsx";
import type { CSSProperties, ReactNode } from "react";
import { PAGE_SHELL } from "@/lib/layout";
import surface from "@/components/sections/surface.module.css";
import styles from "./article.module.css";

/**
 * An article page (topic, equation, physicist, dictionary term): one rounded
 * shell as wide as the home page sections. The breadcrumb and the header
 * card (`TopicHeader`) span the shell; the rest of the article runs down the
 * first column, with the aside's tray at the end from `lg`. Placement is in
 * article.module.css.
 */
export function ArticleLayout({
  children,
  aside,
  asideTopClass,
  evenWidth = false,
}: {
  children: ReactNode;
  aside?: ReactNode;
  /**
   * Extra classes for the aside, e.g. a top offset. The aside now starts
   * level with the first block under the header, so none is needed; kept for
   * callers that pass one.
   */
  asideTopClass?: string;
  /** Text fills the column, level with figures and tables, not 72 characters. */
  evenWidth?: boolean;
}) {
  return (
    <main className={clsx(PAGE_SHELL, "pt-2 pb-12 md:pt-4 md:pb-16")}>
      <article
        className={clsx(surface.shell, styles.grid, styles.measure, "p-2 pb-8 md:p-4 md:pb-12")}
        style={evenWidth ? ({ "--article-measure": "100%" } as CSSProperties) : undefined}
      >
        {children}
        {aside ? <aside className={clsx(styles.aside, asideTopClass)}>{aside}</aside> : null}
      </article>
    </main>
  );
}
