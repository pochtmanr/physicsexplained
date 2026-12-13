import clsx from "clsx";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { getEquation } from "@/lib/content/equations";
import { SECTION_TAG } from "@/components/sections/section-shell";
import surface from "@/components/sections/surface.module.css";
import { Tex } from "./math-text";

interface Props {
  locale: string;
  equationSlugs: readonly string[];
}

/** The equations a problem leans on, each rendered and linked to its page. */
export async function EquationRail({ locale, equationSlugs }: Props) {
  const equations = equationSlugs.map(getEquation).filter((eq) => eq !== undefined);
  if (equations.length === 0) return null;
  const t = await getTranslations({ locale, namespace: "common.problems" });
  return (
    <nav aria-label={t("equations")} className={clsx(surface.tray, "not-prose my-2 p-2 md:my-3 md:p-3")}>
      <div className={clsx(SECTION_TAG, "px-1 pb-2")}>{t("equations")}</div>
      <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
        {equations.map((eq) => (
          <li key={eq.slug} className="min-w-0 max-w-full">
            <Link
              href={`/equations/${eq.slug}`}
              className={clsx(
                surface.card,
                "nav-link flex min-h-11 max-w-full items-center overflow-x-auto px-4 py-2 text-sm text-[var(--color-fg-0)] outline-none [scrollbar-width:none]",
                "focus-visible:ring-2 focus-visible:ring-[var(--color-cyan)]/50 motion-reduce:transition-none",
              )}
            >
              <Tex tex={eq.latex} />
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
