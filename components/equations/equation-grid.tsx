"use client";

import { useEffect, useState } from "react";
import clsx from "clsx";
import { Link } from "@/i18n/navigation";
import { ArrowRight } from "@/components/ui/icons";
import { CopyTexButton } from "@/components/math/copy-tex-button";
import surface from "@/components/sections/surface.module.css";
import dict from "@/components/dictionary/dictionary.module.css";

export interface EquationCard {
  slug: string;
  name: string;
  blurb: string;
  latex: string;
}

const KATEX_OPTIONS = { throwOnError: false, displayMode: false } as const;

/**
 * The formula's markup for the first render.
 *
 * On the server it is drawn with KaTeX. In the browser it is read back from
 * the page the server sent, so the markup of 200 formulas travels once, in the
 * HTML, and is not repeated in the data React hydrates from (which is what
 * made this page 2.9 MB). The `typeof window` test is resolved at build time,
 * so KaTeX itself stays out of the browser bundle.
 *
 * Null when there is no server markup: the page was reached by a link inside
 * the site, and the formula is drawn after KaTeX has loaded.
 */
function firstMarkup(id: string, tex: string): string | null {
  if (typeof window === "undefined") {
    const katex = require("katex") as typeof import("katex");
    return katex.renderToString(tex, KATEX_OPTIONS);
  }
  return document.getElementById(id)?.innerHTML || null;
}

function Formula({ slug, tex }: { slug: string; tex: string }) {
  const id = `equation-formula-${slug}`;
  const [markup, setMarkup] = useState(() => firstMarkup(id, tex));

  useEffect(() => {
    if (markup !== null) return;
    let live = true;
    void import("katex").then((katex) => {
      if (live) setMarkup(katex.default.renderToString(tex, KATEX_OPTIONS));
    });
    return () => {
      live = false;
    };
  }, [markup, tex]);

  return (
    <div
      id={id}
      dir="ltr"
      className="mt-3 overflow-x-auto overflow-y-hidden py-2 text-start [scrollbar-width:thin] text-lg text-[var(--color-fg-0)]"
      dangerouslySetInnerHTML={{ __html: markup ?? "" }}
    />
  );
}

/** The cards of the equation list. Every name, link and formula is in the server HTML. */
export function EquationGrid({ items }: { items: readonly EquationCard[] }) {
  return (
    <ul className="grid grid-cols-1 gap-2 md:grid-cols-2 md:gap-3 lg:grid-cols-3">
      {items.map((e, i) => (
        <li key={e.slug}>
          <Link href={`/equations/${e.slug}`} className={clsx(surface.card, dict.term)}>
            <div className="flex items-start justify-between gap-3">
              <span className="pt-1 ui-eyebrow text-xs text-[var(--color-cyan-dim)]">
                EQ.{String(i + 1).padStart(2, "0")}
              </span>
              <span className="flex items-center gap-1.5">
                <CopyTexButton tex={e.latex} small />
                <span aria-hidden="true" className={dict.arrow}>
                  <ArrowRight size={14} />
                </span>
              </span>
            </div>
            <Formula slug={e.slug} tex={e.latex} />
            <h2
              className={clsx(
                dict.title,
                "mt-3 text-xl uppercase leading-[1.15] tracking-tight text-[var(--color-fg-0)] break-words md:text-2xl",
              )}
            >
              {e.name}
            </h2>
            {e.blurb ? (
              <p className="mt-3 line-clamp-2 text-sm text-[var(--color-fg-1)]">{e.blurb}</p>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
