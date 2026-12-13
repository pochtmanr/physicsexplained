import clsx from "clsx";
import { Fragment, type ReactNode } from "react";
import surface from "@/components/sections/surface.module.css";
import type { Locale } from "@/i18n/config";
import { Link } from "@/i18n/navigation";
import type { ExhibitFigure } from "@/lib/content/physicist-exhibits";
import { ImageCredit } from "./image-credit";
import { ZoomImage } from "./zoom-image";
import styles from "./physicist.module.css";

function Figure({
  figure,
  locale,
  order,
  termLink,
}: {
  figure: ExhibitFigure;
  locale: Locale;
  order: number;
  termLink?: string;
}) {
  const alt = figure.alt[locale];
  return (
    <figure className={clsx(surface.card, styles.figure, "p-1.5")} style={{ order }}>
      <ZoomImage
        src={figure.src}
        width={figure.width}
        height={figure.height}
        alt={alt}
        title={figure.title[locale]}
        caption={figure.caption[locale]}
        source={figure.source}
      >
        {/* The whole picture, never cropped: these are documents and diagrams. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={figure.src}
          width={figure.width}
          height={figure.height}
          alt={alt}
          loading="lazy"
          className="h-auto w-full object-contain"
        />
      </ZoomImage>
      <figcaption className="px-2 pt-2.5 pb-1.5">
        <span className="block text-sm leading-snug font-semibold text-[var(--color-fg-0)]">
          {figure.title[locale]}
        </span>
        <span className="mt-1 mb-1.5 block text-sm leading-snug text-[var(--color-fg-1)]">
          {figure.caption[locale]}
        </span>
        {figure.term && termLink ? (
          <Link
            href={`/dictionary/${figure.term}`}
            className="mb-1.5 block text-sm leading-snug text-[var(--color-cyan-dim)] underline underline-offset-[3px] transition-colors hover:text-[var(--color-cyan)] motion-reduce:transition-none"
          >
            {termLink}
          </Link>
        ) : null}
        <ImageCredit source={figure.source} />
      </figcaption>
    </figure>
  );
}

/**
 * Blocks of text with pictures beside them. `figures[i].at` is the index of
 * the block a picture belongs to.
 */
export function FigureFlow({
  blocks,
  figures,
  locale,
  termLinks,
}: {
  /** Each renders with the class it is given, as a `p` or a `div`. */
  blocks: readonly ((className: string, style: { order: number }) => ReactNode)[];
  figures: readonly ExhibitFigure[];
  locale: Locale;
  /** The link text for each dictionary term a picture names. */
  termLinks: ReadonlyMap<string, string>;
}) {
  return (
    <div className={styles.container}>
      <div className={styles.flow}>
        {blocks.map((block, i) => (
          <Fragment key={i}>
            {figures
              .filter((figure) => Math.min(figure.at, blocks.length - 1) === i)
              .map((figure) => (
                <Figure
                  key={figure.src}
                  figure={figure}
                  locale={locale}
                  order={2 * i + 1}
                  termLink={figure.term ? termLinks.get(figure.term) : undefined}
                />
              ))}
            {block(styles.block, { order: 2 * i })}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
