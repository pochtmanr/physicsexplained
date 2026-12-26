import clsx from "clsx";
import katex from "katex";
import surface from "@/components/sections/surface.module.css";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import { resolveTopics } from "@/lib/content/branches";
import { CopyTexButton } from "@/components/math/copy-tex-button";
import type { ExhibitFormula } from "@/lib/content/physicist-exhibits";
// Only pages that show maths load KaTeX's stylesheet.
import "katex/dist/katex.min.css";

/** A formula with its meaning in words and the topic that derives it. */
export function FormulaCard({
  formula,
  locale,
  topicLabel,
  className,
}: {
  formula: ExhibitFormula;
  locale: Locale;
  topicLabel: (topic: string) => string;
  className?: string;
}) {
  const html = katex.renderToString(formula.tex, { throwOnError: true, displayMode: true });
  const topic = formula.topic ? resolveTopics([formula.topic])[0] : undefined;
  return (
    <div className={clsx(surface.card, className, "group/formula relative px-4 py-4 md:px-5")}>
      <CopyTexButton
        tex={formula.tex}
        className="absolute end-2 top-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/formula:opacity-100 [@media(hover:hover)]:focus-visible:opacity-100 [@media(hover:hover)]:data-[copied]:opacity-100"
      />
      <div
        dir="ltr"
        className="overflow-x-auto overflow-y-hidden py-1 [scrollbar-width:thin] [&_.katex-display]:my-2"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <p className="mt-2 mb-0 text-[var(--color-fg-1)]">{formula.text[locale]}</p>
      {topic ? (
        <p className="mt-2 mb-0 text-sm">
          <Link
            href={topic.href}
            className="text-[var(--color-cyan-dim)] underline underline-offset-[3px] transition-colors hover:text-[var(--color-cyan)] motion-reduce:transition-none"
          >
            {topicLabel(topic.topic.title)}
          </Link>
        </p>
      ) : null}
    </div>
  );
}
